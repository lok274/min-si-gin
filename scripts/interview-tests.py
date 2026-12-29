"""Exercise the built catalogue and its local iCalendar download with a fixed date."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from datetime import datetime, timezone
import os
from playwright.sync_api import expect, sync_playwright

DIST = Path(__file__).resolve().parents[1] / 'dist'


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


def verify(browser, site, width):
    page = browser.new_page(viewport={"width":width, "height":740}, locale="zh-HK",
                            timezone_id="Asia/Hong_Kong", reduced_motion="reduce",
                            is_mobile=width < 600, has_touch=width < 600)
    page.clock.set_fixed_time(datetime(2026, 12, 26, 8, 0, tzinfo=timezone.utc))
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.on("response", lambda resp: errors.append(resp.url) if resp.status >= 400 else None)
    page.set_default_timeout(7000)
    page.goto(site)
    loc = page.locator
    search = loc("#catalog-search")
    card = loc("#catalog-results .course-tile")
    notice = loc("dialog [data-interview]")
    close = loc('dialog [data-action=close]')

    def fits():
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert page.evaluate("!document.querySelector('dialog[open]') || document.querySelector('dialog').scrollWidth <= document.querySelector('dialog').clientWidth + 1")

    def library(code):
        search.fill(code)
        expect(card).to_have_count(1)
        card.locator(".tile-more summary").click()
        card.locator("[data-library]").click()
        expect(notice).to_be_visible()
        fits()

    try:
        expect(loc("#catalog-count")).to_contain_text("974")
        for code in ("JS1102","JS2940","JS2950"):
            library(code)
            expect(notice).to_have_attribute("data-interview","conflict")
            assert notice.locator("a").count() >= 2
            if code=="JS2940":
                expect(notice).to_contain_text("7 月底")
                expect(notice.locator("[data-reminder]")).to_have_count(0)
            loc("dialog [data-admissions]").click()
            expect(notice).to_have_attribute("data-interview","conflict")
            close.click()

        search.fill("8C110-LC")
        expect(card).to_have_count(0)
        loc(".review-matches [data-change-info]").click()
        expect(notice).to_contain_text("不收新生")
        expect(loc('dialog [data-start-course]')).to_have_count(0)
        close.click()
        loc("[data-action=toggle-filters]").click()
        loc("[data-catalog-query=收生異動]").click()
        expect(loc("#catalog-count")).to_contain_text("27 個")
        expect(card.locator("[data-start-course]")).to_have_count(0)
        search.fill("停收")
        expect(loc("#catalog-count")).to_contain_text("16 個")
        search.fill("測量及物業管理高級文憑")
        expect(card).to_have_count(1)
        expect(card).to_contain_text("測量學高級文憑")
        loc(".review-matches [data-change-info]").click()
        notice.locator("[data-library]").click()
        expect(loc("dialog .admission-card")).to_contain_text("測量學高級文憑")
        close.click()

        loc("#catalog-year").select_option("2027/28")
        search.fill("停收")
        loc('[data-catalog-query="keep-year"]').click()
        expect(loc("#catalog-year")).to_have_value("2027/28")
        expect(search).to_have_value("")
        expect(loc("#catalog-count")).to_contain_text("599 個")
        search.fill("停收")
        loc('[data-year-switch="changes"]').click()
        expect(loc("#catalog-count")).to_contain_text("16 個")
        loc("#catalog-year").select_option("")
        expect(search).to_have_value("")
        expect(loc("#catalog-count")).to_contain_text("974 個")
        library("DS125113K")
        expect(notice).to_have_attribute("data-interview","possible")
        notice.locator("[data-review-details] > summary").click()
        expect(notice.locator("[data-review-details]")).to_contain_text("一年級")
        expect(notice.locator("[data-review-details]")).to_contain_text("勿套用授課語言")
        fits()
        close.click()
        library("IT114105K")
        expect(notice).to_have_attribute("data-interview","unknown")
        notice.locator("[data-review-details] > summary").click()
        expect(notice.locator("[data-review-details]")).to_contain_text("申請文件")
        close.click()
        library("HT114105")
        expect(notice).to_have_attribute("data-interview","assessment")
        expect(notice).to_contain_text("體能")
        close.click()
        library("CE114303")
        expect(notice).to_contain_text("2027-02-28")
        with page.expect_download() as downloaded:
            notice.locator("[data-reminder]").click()
        data = Path(downloaded.value.path()).read_bytes()
        assert b"DTSTART;VALUE=DATE:20270228\r\n" in data
        assert b"DTEND;VALUE=DATE:20270301\r\n" in data and b"BEGIN:VALARM" in data
        assert "交表" in data.decode().replace("\r\n ","")
        close.click()

        loc("[data-action=toggle-filters]").click()
        loc("[data-interview-calendar]").click()
        loc("[data-calendar-school]").select_option("職業訓練局（VTC）")
        expect(loc("dialog article:visible")).to_have_count(2)
        expect(loc("[data-calendar-count]")).to_contain_text("2 項")
        fits()
        loc("dialog article:visible [data-library]").first.click()
        expect(notice).to_contain_text("2027-02-28")
        close.click()
        library("JS3648")
        expect(notice).to_contain_text("按甄選邀請")
        expect(notice).to_contain_text("設小組面試")
        notice.locator('[data-topic=collaboration]').click()
        expect(loc("body")).to_have_attribute("data-page","5")
        fits()
        assert not errors, errors
        print("PASS",width,"intake changes, conflicts, programme dates, calendar download and targeted practice",flush=True)
    finally:
        page.context.close()


if __name__=="__main__":
    with ThreadingHTTPServer(('127.0.0.1',0),partial(StaticFiles,directory=str(DIST))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=["--disable-webgl"])
            try:
                for size in [320,390,1366]:
                    verify(browser,f"http://127.0.0.1:{server.server_port}/",size)
            finally:
                browser.close()
                server.shutdown()

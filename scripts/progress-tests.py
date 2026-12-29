"""Stage 24: replay, opt-in history, weekly countdown and shared handover."""
from datetime import datetime, timezone
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import os
import re
from playwright.sync_api import sync_playwright, expect

DIST = Path(os.getenv("PROGRESS_DIST", Path(__file__).resolve().parents[1] / "dist"))


class Server(SimpleHTTPRequestHandler):
    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except (BrokenPipeError, ConnectionResetError):
            # Navigating away cancels in-flight scene assets.
            pass

    def log_message(self, *args):
        pass


def verify(browser, site, width):
    page = browser.new_page(viewport={"width": width, "height": 810}, locale="zh-HK",
                            reduced_motion="reduce", is_mobile=width < 600, service_workers="block")
    page.set_default_timeout(7000)
    page.clock.set_fixed_time(datetime(2026, 12, 31, 16, 2, tzinfo=timezone.utc))
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append(r.status) if r.status >= 400 else None)

    def guard(route):
        if route.request.method == "GET" and route.request.url.startswith(site):
            return route.continue_()
        errors.append(route.request.url)
        route.abort()

    page.context.route("**/*", guard)
    loc = page.locator
    click = lambda selector: loc(selector).click()
    enter = ".planner-home [data-planner=progress]"
    hub = ".pg-report [data-planner=progress]"

    def fits():
        assert not errors, errors
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert page.evaluate("[...document.querySelectorAll('dialog[open]')].every(d=>d.scrollWidth<=d.clientWidth+1)")

    def tab(name):
        click(".pg-tabs [data-pg-tab=" + name + "]")

    def answer():
        if not loc("#typed").count():
            click("[data-mode=type]")
        loc("#typed").fill("PRIVATE 練習例子，我曾經製作一個水樽，讓同學試用。")
        click("[data-action=submit]")

    try:
        page.goto(site)
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        click(enter)
        expect(loc(".pg-skill")).to_have_count(4)
        fits()
        loc("[data-pg-filter]").fill("NOTFOUNDZZ")
        expect(loc("[data-pg-results]")).to_contain_text("0 個結果")
        loc("[data-pg-filter]").fill("it114105")
        option = loc("[data-pg-course] option:not([disabled])").first
        loc("[data-pg-course]").select_option(option.get_attribute("value"))
        expect(loc("[data-pg-results]")).to_contain_text("IT114105")
        tab("count")
        loc("[data-pg-date]").fill("2027-01-03")
        expect(loc(".pg-body h3").last).to_contain_text("尚餘 2 日")
        expect(loc(".pg-task")).to_have_count(3)
        click("[data-pg-check='0']")
        click("[data-pg-done]")
        tab("skills")
        tab("count")
        expect(loc("[data-pg-check='0']")).to_be_checked()
        expect(loc("[data-pg-done]")).to_be_checked()
        fits()
        tab("skills")
        click("[data-pg-train=intro]")
        expect(loc(".prompt h1")).to_be_visible()
        prompt = loc(".prompt h1").text_content()
        answer()
        answer()
        expect(loc(".pg-reflections select")).to_have_count(4)
        fits()
        click(hub)
        expect(loc(".pg-body .plan-overview")).to_contain_text("已記錄 0 次")
        page.keyboard.press("Escape")
        loc("[data-progress-rating='0']").select_option("1")
        click("[data-progress-report=save]")
        loc("[data-progress-rating='2']").select_option("2")
        click("[data-progress-report=save]")
        expect(loc(".pg-response")).to_contain_text("已更新")
        click(".pg-report summary")
        click("[data-progress-report=intro]")
        click(hub)
        expect(loc(".pg-body .plan-overview")).to_contain_text("已記錄 1 次")
        expect(loc(".pg-skill").first).to_contain_text("表達　想加強")
        tab("history")
        expect(loc(".pg-body")).to_contain_text("2027-01-01")
        expect(loc(".pg-body")).not_to_contain_text("PRIVATE")
        tab("stars")
        expect(loc(".pg-body")).to_contain_text(prompt)
        fits()
        click("[data-pg-repeat]")
        click("[data-action=confirm-exit]")
        expect(loc(".prompt h1")).to_have_text(prompt)
        answer()
        answer()
        loc("[data-progress-rating='0']").select_option("2")
        click("[data-progress-report=save]")
        click(hub)
        expect(loc(".pg-body")).to_contain_text("由想加強到已做到")
        assert "PRIVATE" not in page.evaluate("JSON.stringify([localStorage,sessionStorage])")
        tab("stars")
        click("[data-pg-remove]")
        expect(loc("[data-pg-repeat]")).to_have_count(0)
        tab("history")
        page.once("dialog", lambda d: d.accept())
        loc("[data-pg-delete]").first.click()
        expect(loc("[data-pg-delete]")).to_have_count(1)
        fits()
        print("PASS", width, "weekly countdown, task, self-review, save, replay, trend and delete", flush=True)
        if width != 390:
            return
        page.goto(site)
        loc("#catalog-search").fill("JS3648")
        if not loc("#catalog-results .tile-more").first.evaluate("e=>e.open"):
            loc("#catalog-results .tile-more summary").first.click()
        loc("#catalog-results [data-library]").first.click()
        loc("dialog [data-bookmark]").first.click()
        loc("[data-edit=date]").fill("2027-01-04")
        loc("dialog .tool-switch > summary").click()
        click("dialog [data-planner=progress]")
        tab("count")
        click("[data-pg-import]")
        expect(loc("[data-pg-date]")).to_have_value("2027-01-04")
        expect(loc("[data-pg-results]")).to_contain_text("JS3648")
        print("PASS imported date and course from signed-up programmes", flush=True)
        page.goto(site)
        loc("#catalog-search").fill("JS3648")
        if not loc("#catalog-results .tile-more").first.evaluate("e=>e.open"):
            loc("#catalog-results .tile-more summary").first.click()
        loc("#catalog-results [data-careers]").first.click()
        loc("#career-lang").select_option("cmn")
        loc(".role-detail [data-career-start]").first.click()
        expect(loc(".prompt h1")).to_be_visible()
        prompt = loc(".prompt h1").text_content()
        answer()
        answer()
        click("[data-progress-report=save]")
        expect(loc(".pg-response")).to_contain_text("已加入")
        click(".pg-report summary")
        click("[data-progress-report=motive]")
        expect(loc(".pg-response")).to_contain_text("已加入收藏")
        click(hub)
        tab("stars")
        expect(loc(".pg-body")).to_contain_text(prompt)
        click("[data-pg-repeat]")
        click("[data-action=confirm-exit]")
        expect(loc(".prompt h1")).to_have_text(prompt)
        print("PASS saved career prompt and exact replay", flush=True)
        page.goto(site)
        loc("#catalog-search").fill("IT114105")
        loc("#catalog-results [data-start-course]").first.click()
        loc("#interviewer-style").select_option("friendly")
        venue = re.search(r"outside Room (\w+), Block (\w+)", loc(".interview-email").inner_text())
        click('[data-step="4"]')
        click(f'[data-venue="{venue[2]} 座 {venue[1]} 室"]')
        click("[data-action=show-documents]")
        expect(loc("[data-action=enter]")).to_be_enabled(timeout=16000)
        click("[data-action=enter]")
        expect(loc(".prompt h1")).to_be_visible()
        prompt = loc(".prompt h1").text_content()
        answer()
        for _ in range(13):
            click("[data-action=skip]")
        click('[data-step="6"]')
        expect(loc(".pg-favs button")).to_have_count(11)
        click("[data-progress-report=save]")
        click(".pg-report summary")
        click("[data-progress-report=intro]")
        click(hub)
        tab("history")
        expect(loc(".pg-body")).to_contain_text("已回答 1 / 14")
        tab("stars")
        expect(loc(".pg-body")).to_contain_text(prompt)
        fits()
        print("PASS full interview, 11 favourites offered, optional follow-up omitted", flush=True)
        page.goto(site + "?shared=1")
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        click(enter)
        expect(loc(".pg-body .plan-overview")).to_contain_text("已記錄 0 次")
        expect(loc("[data-pg-portfolio]")).to_have_count(0)
        tab("count")
        loc("[data-pg-date]").fill("2026-12-31")
        expect(loc(".pg-body")).to_contain_text("日期已過")
        loc("[data-pg-date]").fill("2027-01-01")
        expect(loc(".pg-task")).to_have_count(1)
        click("[data-pg-check='1']")
        page.once("dialog", lambda d: d.accept())
        click("[data-pg-handover]")
        expect(loc("dialog")).to_be_hidden()
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        click(enter)
        tab("count")
        expect(loc("[data-pg-check='1']")).not_to_be_checked()
        expect(loc("[data-pg-date]")).to_have_value("")
        fits()
        print("PASS past and today, shared handover", flush=True)
    finally:
        page.context.close()


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Server, directory=str(DIST))) as http:
        Thread(target=http.serve_forever, daemon=True).start()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"), args=["--disable-webgl"])
            try:
                for width in (390, 320, 1366):
                    verify(browser, f"http://127.0.0.1:{http.server_port}/", width)
            finally:
                browser.close()
                http.shutdown()

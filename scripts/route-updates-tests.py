"""Exercise the occupational and update tools on the built site with disposable browser profiles."""
from datetime import datetime, timezone
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import subprocess
import os
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

PROJECT = Path(__file__).resolve().parents[1]
DIST = Path(os.getenv("ROUTE_DIST",str(PROJECT/"dist")))



class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


def verify(browser, site, width):
    page = browser.new_page(viewport={"width": width, "height": 800}, locale="zh-HK",
                            timezone_id="Asia/Hong_Kong", reduced_motion="reduce",
                            is_mobile=width < 600, has_touch=width < 600, service_workers="block")
    page.clock.set_fixed_time(datetime(2026, 12, 26, 8, 0, tzinfo=timezone.utc))
    page.set_default_timeout(7000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)

    def local_get(route):
        r = route.request
        if r.method == "GET" and r.url.startswith(site):
            return route.continue_()
        errors.append((r.method, r.url))
        route.abort()

    page.context.route("**/*", local_get)
    loc = page.locator
    def click(selector):
        loc(selector).click()

    def fits():
        a,b = loc("dialog").evaluate("el=>[el.scrollWidth,el.clientWidth]")
        assert a <= b + 1, (a,b)
        assert not errors,errors

    try:
        page.goto(site)
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        click(".planner-home [data-planner=role]")
        loc("#occupation-query").fill("物理治療師")
        loc("#occupation-role").select_option("物理治療師")
        expect(loc("[data-occ-route]")).to_contain_text("無障礙通道")
        expect(loc("[data-occ-hours]")).to_contain_text("每週約 48 小時")
        expect(loc("[data-occ-hours] a")).to_have_attribute("href","https://lifeplanning.edb.gov.hk/tc/career/career-information/18.html#nav-career-134")
        click("[data-occ-steps]")
        code = loc("#occupation-course option:checked").inner_text().split(" · ")[0]
        expect(loc("[data-occ-requirement]")).to_contain_text(code)
        fits()
        click("[data-occ-junior]")
        expect(loc("#jr-course")).to_have_value(code)
        click("[data-prev-tool]")
        expect(loc("#occupation-query")).to_have_value("物理治療師")
        if width == 390:
            click("[data-occ-goal]")
            job = loc('[data-folio-field="job"]')
            expect(job).to_have_value("物理治療師")
            job.fill("護士")
            click("[data-folio-role]")
            expect(loc("#occupation-query")).to_have_value("護士")
            expect(loc("[data-occ-detail] h3")).to_contain_text("護士")
            click("[data-prev-tool]")
            job.fill("無此測試職稱")
            click("[data-folio-role]")
            expect(loc("#occupation-query")).to_have_value("無此測試職稱")
            expect(loc("[data-occ-detail]")).to_have_count(0)
            loc("#occupation-query").fill("物理治療師")
            loc("#occupation-role").select_option("物理治療師")
        click("[data-occ-dse]")
        expect(loc("[data-planning=dse]")).to_contain_text("正在查核")
        click("[data-prev-tool]")
        loc("[data-occ-related]").first.click()
        expect(loc("#occupation-role")).not_to_have_value("物理治療師")
        click("[data-occ-updates]")
        expect(loc("[data-update-count]")).to_contain_text("指定課程")
        expect(loc("[data-update-index]")).to_have_count(1)
        click("[data-update-filter=notice]")
        count = loc("[data-update-count]")
        expect(count).to_contain_text("共 13 項")
        click("[data-update-page='1']")
        expect(count).to_contain_text("第 7 至 12")
        # A single-course visit reached through the list cannot replace the earlier page.
        card = loc("[data-update-index]").nth(2)
        row = card.get_attribute("data-update-index")
        saved = loc(f'[data-update-index="{row}"] [data-update-save]')
        saved.click()
        saved.click()
        click("[data-application] [data-planner=updates]")
        expect(count).to_contain_text("指定課程")
        expect(loc("[data-update-index]")).to_have_attribute("data-update-index", row)
        click("[data-prev-tool]")
        expect(loc("[data-application] [data-planner=updates]")).to_be_focused()
        click("[data-quick]")
        expect(loc("#lesson-form")).to_be_visible()
        click("[data-plan-back]")
        expect(loc("[data-quick]")).to_be_focused()
        click("[data-prev-tool]")
        expect(count).to_contain_text("第 7 至 12")
        expect(loc("#update-type")).to_have_value("notice")
        expect(saved).to_be_focused()
        expect(saved).to_be_in_viewport()
        saved.click()
        page.once("dialog", lambda dialog: dialog.accept())
        click("[data-unsave]")
        click("[data-prev-tool]")
        expect(saved).to_have_text("加入清單")
        click("[data-update-filter=intake]")
        announcement = loc("[data-update-course]").last
        announcement.click()
        expect(loc("#dialog-title")).to_have_text("收生異動")
        click("[data-plan-back]")
        expect(announcement).to_be_focused()
        expect(announcement).to_be_in_viewport()
        expect(loc("#update-type")).to_have_value("intake")
        click("[data-update-filter=recent]")
        loc("#update-year").select_option("2027/28")
        loc("#update-school").select_option(label="香港理工大學")
        loc("#update-query").fill("JS3569")
        expect(count).to_contain_text("其他類別有 1 項")
        click("[data-update-broaden]")
        expect(loc("#update-type")).to_have_value("all")
        expect(loc("#update-year")).to_have_value("2027/28")
        expect(loc("#update-school")).to_have_value("香港理工大學")
        expect(loc("#update-query")).to_have_value("JS3569")
        expect(loc("[data-update-index]")).to_contain_text("JS3569")
        fits()
        click("[data-update-filter=conflict]")
        expect(loc(".updates-counts [aria-current=true]")).to_have_attribute("data-update-filter","conflict")
        expect(count).to_contain_text("共 3 項")
        loc("#update-query").fill("JS1102")
        expect(count).to_contain_text("共 1 項")
        expect(loc("[data-update-index]")).to_contain_text("聯招")
        click("[data-update-save]")
        click("[data-update-course]")
        expect(loc("dialog")).to_contain_text("JS1102")
        click("dialog [data-careers]")
        expect(loc(".path-view")).to_be_visible()
        click("[data-plan-back]")
        expect(loc("#update-query")).to_have_value("JS1102")
        expect(loc("[data-update-course]")).to_be_focused()
        click("[data-update-filter=years]")
        expect(count).to_contain_text("共 34 項")
        first = loc("[data-update-pair]").first
        expect(first).to_contain_text("2026/27")
        expect(first).to_contain_text("2027/28")
        fits()
        click("[data-update-filter=unknown]")
        loc("#update-year").select_option("2027/28")
        expect(count).to_contain_text("共 120 項")
        click("dialog [data-action=close]")
        expect(loc("[data-saved-alert]").first).to_contain_text("1 項")
        loc("[data-saved-alert]").first.click()
        expect(count).to_contain_text("共 1 項")
        expect(loc("[data-update-index]")).to_contain_text("JS1102")
        if width == 390:
            click(".updates-scan summary")
            upload = loc("#update-scan")
            upload.set_input_files({"name":"latest.json", "mimeType":"application/json", "buffer":report()})
            scan = loc("[data-update-scan-body]")
            expect(scan).to_contain_text("424 項課程")
            click("[data-update-filter=scan]")
            expect(count).to_contain_text("共 424 項")
            expect(loc("[data-update-results] img")).to_have_count(0)
            upload.set_input_files({"name":"fake.json", "mimeType":"application/json", "buffer":b"{}"})
            expect(loc("[data-update-file-status]")).to_contain_text("原有資料已保留")
            expect(scan).to_contain_text("424 項課程")
            # Unload the scan during a second visit. Back must not resurrect it.
            loc("dialog .tool-switch > summary").click()
            click("dialog nav [data-planner=list]")
            click("[data-application] [data-planner=updates]")
            click("[data-update-unload]")
            expect(scan).to_be_empty()
            click("[data-prev-tool]")
            click("[data-prev-tool]")
            expect(scan).to_be_empty()
            expect(loc("#update-type")).to_have_value("recent")
            expect(loc("#update-type option[value=scan]")).to_have_count(0)
            click("[data-update-filter=intake]")
            expect(count).to_contain_text("共 27 項")
            expect(loc("[data-update-save]")).to_have_count(0)
            page.clock.set_fixed_time(datetime(2027, 1, 9, 8, 0, tzinfo=timezone.utc))
            page.goto(site+"?shared=1")
            loc(".other-tools > summary").wait_for()
            if not loc(".other-tools[open]").count():
                loc(".other-tools > summary").click()
            click(".planner-home [data-planner=updates]")
            expect(loc("[data-update-alerts]")).to_contain_text("0 項")
            click("[data-update-filter=due]")
            expect(count).to_contain_text("共 974 項")
            expect(loc("[data-update-warning]").first).to_contain_text("兩星期")
            expect(loc("[data-update-scan-body]")).to_be_empty()
        fits()
        print("PASS", width, "career to junior, DSE and related jobs, alerts, filtered admissions, cohort comparison", flush=True)
    finally:
        page.context.close()


def report():
    script = """
    import {checkSources} from './scripts/check-interview-sources.mjs';
    const data=await checkSources({checkedOn:'2026-12-26',offline:true});
    for(const s of data.sources)s.status='initial';
    data.summary.initial=data.sources.length;data.summary.skipped=0;
    data.courses[0].note='<img onerror=bad>';
    console.log(JSON.stringify(data));
    """
    return subprocess.check_output(["node", "--input-type=module", "-e", script], cwd=PROJECT)


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(StaticFiles, directory=str(DIST))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=["--disable-webgl"])
                try:
                    for width in (390,320,1366):
                        verify(browser,f"http://127.0.0.1:{server.server_port}/",width)
                finally:
                    browser.close()
        finally:
            server.shutdown()

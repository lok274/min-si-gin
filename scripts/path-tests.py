"""Check return navigation and course-specific tuition calculations in 升學路線."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

DIST = Path(os.getenv("ROUTE_DIST", Path(__file__).resolve().parents[1] / "dist"))


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


def verify(browser, site, width):
    page = browser.new_page(viewport={"width": width, "height": 800}, locale="zh-HK",
                            timezone_id="Asia/Hong_Kong", reduced_motion="reduce",
                            is_mobile=width < 600, has_touch=width < 600, service_workers="block")
    page.set_default_timeout(7000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(site) else route.abort())
    loc = page.locator
    search = loc("#route-search")
    select = loc("#route-select")
    annual = loc("#route-annual")
    query = "護理 2027/28"

    def choose(code):
        select.select_option(select.locator("option").filter(has_text=code).get_attribute("value"))
        expect(loc("[data-route-index] header")).to_contain_text(code)

    def check_return():
        expect(search).to_have_value(query)
        expect(select.locator("option:checked")).to_contain_text("JS3337")
        expect(loc("[data-route-index] header")).to_contain_text("JS3337")
        expect(loc('[data-branch="2"]')).to_have_attribute("aria-pressed", "true")
        expect(annual).to_be_visible()
        expect(annual).to_have_value("40000")
        expect(loc("#route-years")).to_have_value("2.5")
        expect(loc("[data-total]")).to_contain_text("100,000")
        assert loc("dialog").evaluate("el => el.scrollWidth <= el.clientWidth + 1")

    try:
        page.goto(site)
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        loc(".planner-home [data-planner=path]").click()
        search.fill(query)
        choose("JS3337")
        loc('[data-branch="2"]').click()
        loc("details:has(#route-annual) summary").click()
        annual.fill("40000")
        loc("#route-years").fill("2.5")
        loc("[data-route-dse]").click()
        expect(loc("[data-planning=dse]")).to_contain_text("精神健康護理學")
        loc("[data-prev-tool]").click()
        check_return()
        loc("[data-route-course]").click()
        loc("[data-plan-back]").click()
        check_return()

        # A second route opened via another tool must not change the earlier visit.
        if width == 390:
            loc("[data-route-save]").click()
            loc("[data-route-save]").click()
            loc("[data-plan-route]").click()
            expect(search).to_have_value("")
            expect(annual).to_have_value("49500")
            search.fill("JS3648")
            choose("JS3648")
            loc("[data-prev-tool]").click()
            loc("[data-prev-tool]").click()
            check_return()

        choose("JS3648")
        expect(search).to_have_value(query)
        expect(annual).to_have_value("49500")
        expect(annual).to_be_hidden()
        expect(loc('[data-branch="0"]')).to_have_attribute("aria-pressed", "true")
        search.fill("未有這個課程")
        expect(select).to_be_disabled()
        loc("[data-route-course]").click()
        loc("[data-plan-back]").click()
        expect(select).to_be_disabled()
        expect(loc("[data-route-index] header")).to_contain_text("JS3648")
        if width == 390:
            alternative = loc("[data-alternative]").first
            loc("details:has([data-alternative]) summary").first.click()
            other = alternative.locator("option").nth(1).get_attribute("value")
            alternative.select_option(other)
            expect(select).to_have_value(other)
            expect(select).to_be_focused()
            expect(search).to_have_value("")
        loc("details:has(#route-annual) summary").click()
        annual.fill("32601")
        loc("dialog [data-action=close]").click()
        loc("#shared-device").check()
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        loc(".planner-home [data-planner=path]").click()
        expect(search).to_have_value("")
        expect(annual).to_be_hidden()
        expect(annual).to_have_value("49500")
        assert not errors, errors
        print("PASS", width, "route filters, details, branch and tuition isolation", flush=True)
    finally:
        page.context.close()


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(StaticFiles, directory=str(DIST))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"), args=["--disable-webgl"])
                try:
                    for width in (390, 320, 1366):
                        verify(browser, f"http://127.0.0.1:{server.server_port}/", width)
                finally:
                    browser.close()
        finally:
            server.shutdown()

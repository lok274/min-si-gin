"""Stage 26 browser regression: provider search, automatic simulated styles, validation and recovery."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
import re
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

DIST = Path(__file__).resolve().parents[1] / "dist"


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


def verify(browser, site, width):
    page = browser.new_page(viewport={"width": width, "height": 844}, locale="zh-HK",
                            timezone_id="Asia/Hong_Kong", reduced_motion="reduce",
                            is_mobile=width < 600, has_touch=width < 600, service_workers="block")
    page.set_default_timeout(10000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)
    def local_get(route):
        if route.request.method == "GET" and route.request.url.startswith(site):
            return route.continue_()
        errors.append((route.request.method, route.request.url))
        route.abort()
    page.context.route("**/*", local_get)
    loc = page.locator
    close = lambda: loc("dialog [data-action=close]").click()
    try:
        page.goto(site)
        search, count = loc("#catalog-search"), loc("#catalog-count")
        search.fill("VTC課程")
        expect(count).to_contain_text("共 112 個")
        loc("[data-catalog-page='2']").click()
        expect(count).to_contain_text("16–30")
        search.fill("IVE")
        expect(count).to_contain_text("共 112 個")
        expect(loc("#catalog-query-note")).to_contain_text("未逐項分拆")
        search.fill("THEi")
        expect(count).to_contain_text("共 32 個")
        expect(loc("#catalog-query-note")).not_to_contain_text("未逐項分拆")
        search.fill("VTC 高級文憑課程")
        expect(count).to_contain_text("共 112 個")
        loc("#catalog-year").select_option("2026/27")
        expect(count).to_contain_text("名錄另有 112 個")
        loc("[data-catalog-query=clear-filters]").click()
        expect(count).to_contain_text("共 112 個")
        search.fill("IT114105")
        loc("#catalog-results [data-start-course]").first.click()
        expect(loc("#interviewer-style")).to_have_value("auto")
        expect(loc("#style-description")).to_contain_text("嚴謹型")
        expect(loc("#style-description")).to_contain_text("不代表真實教授")
        loc("#interviewer-style").select_option("friendly")
        expect(loc("#style-description")).to_contain_text("日常例子")
        loc("#interviewer-style").select_option("auto")
        expect(loc("#style-description")).to_contain_text("嚴謹型")
        if width==390:
            room,block=re.search(r"outside Room (\w+), Block (\w+)",loc(".interview-email").inner_text()).groups()
            loc("[data-step='4']").click()
            loc(f"[data-venue='{block} 座 {room} 室']").click()
            loc("[data-action=show-documents]").click()
            expect(loc("[data-action=enter]")).to_be_enabled(timeout=16000)
            loc("[data-action=enter]").click()
            expect(loc(".active-style")).to_contain_text("自動 · 嚴謹型")
            loc("[data-action=skip]").click()
            expect(loc(".prompt h1")).to_contain_text("具體課程")
            page.goto(site)
        else:
            loc(".back[data-step='0']").click()
        search.fill("JS3648")
        loc("#catalog-results [data-start-course]").first.click()
        expect(loc("#interviewer-style")).to_have_value("auto")
        expect(loc("#style-description")).to_contain_text("質疑型")
        loc(".back[data-step='0']").click()
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        loc(".planner-home [data-planner=path]").click()
        loc("#route-search").fill("VTC課程")
        expect(loc("[data-route-count]")).to_contain_text("共 112 項")
        expect(loc("#route-select option")).to_have_count(113)
        target=loc("#route-select option").filter(has_text="IT114105 ·")
        loc("#route-select").select_option(target.get_attribute("value"))
        expect(loc("[data-route-index] header")).to_contain_text("IT114105")
        loc("details:has(#route-years) summary").click()
        loc("#route-years").fill("2.3")
        expect(loc("#route-years")).to_have_attribute("aria-invalid","true")
        loc("#route-years").fill("2.5")
        loc("#route-annual").fill("40000")
        expect(loc("[data-total]")).to_contain_text("100,000")
        expect(loc("#route-years")).not_to_have_attribute("aria-invalid","true")
        loc("#route-search").fill("VTC 2027/28 2026/27")
        expect(loc("[data-route-count]")).to_contain_text("每次只可搜尋一個學年")
        loc("dialog .tool-switch > summary").click()
        loc("dialog .planner-nav [data-planner=dse]").click()
        loc("#dse-zh").select_option("4")
        loc("#dse-en").select_option("3")
        loc("#dse-math").select_option("4")
        loc("#dse-csd").select_option("pass")
        loc("#dse-subject-1").select_option("bio")
        loc("#dse-grade-1").select_option("4")
        loc("#dse-subject-2").select_option("bio")
        loc("#dse-grade-2").select_option("3")
        loc("[data-dse-check]").click()
        expect(loc("#dse-subject-2")).to_have_attribute("aria-invalid","true")
        expect(loc("#dse-subject-2")).to_be_focused()
        loc("#dse-subject-2").select_option("chem")
        loc("[data-dse-check]").click()
        expect(loc("#dse-subject-2")).not_to_have_attribute("aria-invalid","true")
        loc("#dse-query").fill("VTC課程")
        expect(loc("#dse-count")).to_contain_text("共 112 個")
        loc("#dse-query").fill("HKDI")
        expect(loc("#dse-count")).to_contain_text("未逐項分拆")
        loc("dialog .tool-switch > summary").click()
        loc("dialog .planner-nav [data-planner=updates]").click()
        loc("#update-type").select_option("all")
        loc("#update-query").fill("VTC課程")
        expect(loc("[data-update-count]")).to_contain_text("共 112 項")
        loc("#update-year").select_option("2026/27")
        loc("#update-query").fill("VTC 2027/28")
        expect(loc("[data-update-count]")).to_contain_text("不一致")
        loc("#update-year").select_option("")
        loc("#update-query").fill("IVE")
        expect(loc("[data-update-count]")).to_contain_text("共 112 項")
        expect(loc("[data-update-count]")).to_contain_text("未逐項分拆")
        assert loc("dialog").evaluate("d=>d.scrollWidth<=d.clientWidth+1"), width
        close()
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), width
        assert not errors, errors
        print("PASS", width, "VTC across catalogue, DSE, routes, updates; automatic interviewer, focus and invalid inputs", flush=True)
    finally:
        page.context.close()


def failed_load(browser, site):
    page=browser.new_page(viewport={"width":390,"height":844}, reduced_motion="reduce")
    page.set_default_timeout(10000)
    attempted=[]
    def handler(route):
        if not route.request.url.startswith(site):
            return route.abort()
        if "/assets/education-path-" in route.request.url:
            attempted.append(route.request.url)
            return route.abort()
        route.continue_()
    page.route("**/*",handler)
    loc=page.locator
    try:
        page.goto(site)
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        loc(".planner-home [data-planner=dse]").click()
        loc("#dse-zh").select_option("4")
        loc("dialog .tool-switch > summary").click()
        loc("dialog .planner-nav [data-planner=path]").click()
        expect(loc("[data-planning=path] [role=alert]")).to_contain_text("未能載入")
        expect(loc("[data-retry-tool]")).to_be_focused()
        expect(loc("[data-planning=path]")).not_to_have_attribute("aria-busy","true")
        loc("[data-retry-tool]").click()
        expect(loc("[data-planning=path] [role=alert]")).to_contain_text("未能載入")
        loc("[data-prev-tool]").click()
        expect(loc("#dse-zh")).to_have_value("4")
        assert attempted, "the failure was not injected"
        print("PASS blocked lazy-load recovery returns to the original tool without losing input",flush=True)
    finally:
        page.context.close()


if __name__=="__main__":
    with ThreadingHTTPServer(("127.0.0.1",0),partial(StaticFiles,directory=str(DIST))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=["--disable-webgl"])
                try:
                    site=f"http://127.0.0.1:{server.server_port}/"
                    for width in (390,320,1366):
                        verify(browser,site,width)
                    failed_load(browser,site)
                finally:
                    browser.close()
        finally:
            server.shutdown()

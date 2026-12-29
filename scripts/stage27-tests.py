"""Stage 27 cross-tool checks against the local build only."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import expect, sync_playwright

DIST = Path(__file__).resolve().parents[1] / "dist"


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def verify(browser, site, width):
    page=browser.new_page(viewport={"width":width,"height":800}, locale="zh-HK",
                          has_touch=width<600, reduced_motion="reduce")
    errors=[]
    page.on("pageerror", lambda e:errors.append(str(e)))
    page.on("response", lambda r:errors.append(r.url) if r.status>=400 else None)
    page.route("**/*",lambda r:r.continue_() if r.request.method=="GET" and r.request.url.startswith(site) else r.abort())
    page.set_default_timeout(12000)
    loc=page.locator
    def tool(name):
        loc("dialog .tool-switch > summary").click()
        loc(f"dialog .planner-nav [data-planner={name}]").click()
    try:
        page.goto(site+"?shared=1")
        search=loc("#catalog-search")
        for text,count in [("VTC 軟件工程課程",2),("軟件工程VTC",2),("VTC2027/28",112),
                           ("VTC-IT114105",2),("IT114105-K",1),("VTC（軟件工程）",2),
                           ("VTC：軟件工程",2),("VTC 2027—28",112),("VTC資訊科技課程",11),("HKDI設計課程",26),("ＩＴ－１１４１０５",2)]:
            search.fill(text)
            expect(loc("#catalog-count")).to_contain_text(f"共 {count} 個")
            if "HKDI" in text:
                expect(loc("#catalog-query-note")).to_contain_text("未逐項分拆")
        matches=loc("#catalog-results [data-start-course]")
        first=matches.first.get_attribute("data-start-course")
        expect(loc("#catalog-results .course-tile").first).not_to_contain_text("IT114105K")
        expect(loc("#catalog-results .course-tile").nth(1)).to_contain_text("IT114105K")
        matches.first.click()
        expect(loc("#style-description")).to_contain_text("測試與除錯")
        loc("#interviewer-style").select_option("friendly")
        expect(loc("#style-description")).not_to_contain_text("測試與除錯")
        loc(".back[data-step='0']").click()
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        loc(".planner-home [data-planner=path]").click()
        loc("#route-search").fill("VTC-IT114105")
        expect(loc("#route-select option").nth(1)).to_have_attribute("value",first)
        loc("#route-select").select_option(first)
        loc("details:has(#route-years) summary").click()
        loc("#route-years").fill("2.0")
        loc("#route-annual").fill("1e4")
        expect(loc("#route-annual")).to_have_attribute("aria-invalid","true")
        expect(loc("[data-total]")).not_to_contain_text("預計全期")
        loc("#route-annual").fill("40000")
        expect(loc("[data-total]")).to_contain_text("80,000")
        tool("dse")
        for key,value in [("zh","4"),("en","3"),("math","4"),("csd","pass"),("subject-1","bio"),
                          ("grade-1","5"),("subject-2","chem"),("grade-2","U")]:
            loc("#dse-"+key).select_option(value)
        loc("[data-dse-check]").click()
        loc("#dse-query").fill("JS3648")
        expect(loc(".dse-comparison")).to_contain_text("U 不計入")
        loc("#dse-grade-2").select_option("4")
        expect(loc("#dse-results")).to_contain_text("重新配對")
        expect(loc("[data-dse-result]")).to_have_count(0)
        loc("[data-dse-check]").click()
        expect(loc("#dse-query")).to_have_value("JS3648")
        expect(loc(".dse-comparison")).to_contain_text("試算 193 分")
        loc("#dse-level").select_option("學士")
        loc("#dse-status").select_option("pass")
        loc("#dse-history").check()
        loc("#dse-grade-2").select_option("5")
        expect(loc("[data-dse-result]")).to_have_count(0)
        loc("[data-dse-check]").click()
        expect(loc("#dse-query")).to_have_value("JS3648")
        expect(loc("#dse-level")).to_have_value("學士")
        expect(loc("#dse-status")).to_have_value("pass")
        expect(loc("#dse-history")).to_be_checked()
        expect(loc("[data-dse-result]")).to_have_count(1)
        expect(loc(".dse-comparison")).not_to_contain_text("試算 193 分")
        loc("#dse-level").select_option("")
        loc("#dse-status").select_option("all")
        loc("#dse-history").uncheck()
        loc("#dse-query").fill("VTC-IT114105")
        expect(loc("[data-dse-index]").first).to_have_attribute("data-dse-index",first)
        tool("updates")
        loc("#update-type").select_option("all")
        loc("#update-query").fill("VTC-IT114105")
        expect(loc("[data-update-index]").first).to_have_attribute("data-update-index",first)
        expect(loc("[data-update-index]")).to_have_count(2)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert page.evaluate("Object.keys(localStorage).length === 0 && Object.keys(sessionStorage).length === 0")
        assert not errors,errors
        print("PASS",width,"normalised search, code priority across four tools, style, fee, U, recalculation, shared privacy",flush=True)
    finally:
        page.context.close()


if __name__=="__main__":
    with ThreadingHTTPServer(("127.0.0.1",0),partial(Handler,directory=str(DIST))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=["--disable-webgl"])
                try:
                    for width in (320,390,1366):
                        verify(browser,f"http://127.0.0.1:{server.server_port}/",width)
                finally:
                    browser.close()
        finally:
            server.shutdown()

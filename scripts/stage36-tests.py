"""Grade-specific guidance, focus, undo and shared-device privacy."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import expect, sync_playwright
from stage38_support import activity_mode

DIST = Path(__file__).resolve().parents[1] / "dist"


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def verify(browser, site, width):
    page = browser.new_page(viewport={"width":width,"height":790}, locale="zh-HK",
                            has_touch=width<600, is_mobile=width<600, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.route("**/*",lambda r:r.continue_() if r.request.method=="GET" and r.request.url.startswith(site) else r.abort())
    page.set_default_timeout(15000)
    loc = page.locator
    def button(name):
        return page.get_by_role("button", name=name, exact=True)
    def begin(grade):
        page.goto(site+"?shared=1")
        button(grade).click()
        loc({"中三":"[data-entry-action=junior]","中四":"[data-entry-action=role]","中五":"[data-entry-action=dse]","中六":"[data-entry-action=catalogue]"}[grade]).click()
    def check(label):
        assert not errors, errors
        assert page.evaluate("!localStorage.length && !sessionStorage.length")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        print("PASS",width,label,flush=True)

    def activate(control):
        control.evaluate("el=>el.style.fontSize='200%'")
        assert control.evaluate("el=>el.scrollWidth<=el.clientWidth+1 && el.offsetHeight>=44")
        if width==320:
            control.press("Enter")
        else:
            control.click()

    try:
        page.goto(site+"?shared=1")
        activity_mode(page)
        loc("#jr-query").fill("畫畫")
        page.get_by_text("唔知點開始？睇個例子").click()
        expect(loc(".jr-example")).to_contain_text("跑手")
        activate(loc("[data-j-start]"))
        expect(loc(".jr-try")).to_be_focused()
        expect(loc(".jr-try")).to_be_in_viewport()
        check("高中試活動 由示例移至活動")

        page.goto(site+"?shared=1")
        activity_mode(page, compare=True)
        loc(".jr-more summary").click()
        loc("#jr-group").select_option("科學教育")
        loc("#jr-query").fill("做實驗 xyz")
        activate(button("試搜「做實驗」"))
        expect(loc("[data-j-count]")).to_be_focused()
        expect(loc(".jr-card")).to_have_count(3)
        button("復原搜尋").click()
        expect(loc("#jr-query")).to_have_value("做實驗 xyz")
        expect(loc("#jr-group")).to_have_value("科學教育")
        button("返回修改關鍵字").click()
        expect(loc("#jr-query")).to_be_focused()
        check("高中比較活動 保留學習領域及復原搜尋")

        begin("中三")
        loc("#jr-query").fill("做實驗")
        for name in ("生物","化學"):
            button(name+" · 首選").click()
        loc("[data-j-step=compare]").click()
        first=loc("[data-j-combination='0']")
        for name in ("生物","化學"):
            first.get_by_label("首選 "+name+" 選科欄").select_option("1")
        chem=first.get_by_label("首選 化學 選科欄")
        activate(button("檢查化學的選科欄"))
        expect(chem).to_be_focused()
        expect(chem).to_be_in_viewport()
        chem.select_option("2")
        expect(first.locator("[data-j-locate]")).to_have_count(0)
        button("復原欄次").click()
        expect(chem).to_have_value("1")
        expect(chem).to_be_focused()
        expect(first.locator("[data-j-locate]")).to_have_count(2)
        check("中三 定位撞欄科目及復原修改")

        begin("中四")
        jobs=loc("#occupation-query")
        jobs.fill("護理 xyz")
        expect(loc("[data-occ-help] select option").first).to_contain_text("護理")
        activate(button("查看職業例子"))
        expect(loc("[data-occ-count]")).to_be_focused()
        expect(loc("[data-occ-detail]")).to_be_visible()
        button("復原搜尋").click()
        expect(jobs).to_have_value("護理 xyz")
        button("返回修改職業名稱").click()
        expect(jobs).to_be_focused()
        check("中四 工作範疇、職業例子及復原")
        jobs.fill("動物福利項目主任")
        paid=loc("#occupation-with-pay")
        paid.check()
        button("取消薪酬篩選").click()
        expect(paid).not_to_be_checked()
        expect(jobs).to_have_value("動物福利項目主任")
        expect(loc("[data-occ-detail]")).to_be_visible()
        button("復原搜尋").click()
        expect(paid).to_be_checked()
        check("中四 保留職業名稱及復原薪酬篩選")

        begin("中五")
        loc("#dse-zh").select_option("4")
        loc("[data-dse-check]").click()
        query=loc("#dse-query")
        query.fill("VTC 軟件工程 xyz")
        activate(loc("#dse-shorter"))
        expect(loc("#dse-count")).to_be_focused()
        expect(loc("[data-dse-result]")).to_have_count(2)
        button("復原搜尋").click()
        expect(query).to_have_value("VTC 軟件工程 xyz")
        expect(loc("#dse-zh")).to_have_value("4")
        loc("#dse-edit").press("Enter")
        expect(query).to_be_focused()
        check("中五 縮短關鍵字、保留成績及復原")

        begin("中六")
        search=loc("#catalog-search")
        search.fill("VTC 軟件工程 xyz")
        shorter=loc("[data-action=shorter-catalogue]")
        activate(shorter)
        expect(loc("#catalog-count")).to_be_focused()
        expect(loc("#catalog-results .course-tile")).to_have_count(2)
        button("復原搜尋").click()
        expect(search).to_have_value("VTC 軟件工程 xyz")
        button("返回修改關鍵字").click()
        expect(search).to_be_focused()
        search.fill("VTC 2027/28 xyz")
        expect(shorter).to_have_count(0)
        check("中六 修改及復原關鍵字，不移除指定學年")
    finally:
        page.context.close()


if __name__ == "__main__":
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

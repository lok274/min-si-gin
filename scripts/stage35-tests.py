"""Verify reversible catalogue and DSE filter suggestions."""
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
        loc("[data-entry-action=dse]" if grade=="中五" else "[data-entry-action=catalogue]").click()
    def check(label):
        assert not errors, errors
        assert page.evaluate("!localStorage.length && !sessionStorage.length")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        print("PASS",width,label,flush=True)

    def activate(control):
        expect(control).to_contain_text("查看 2 個課程")
        control.evaluate("el=>el.style.fontSize='200%'")
        assert control.evaluate("el=>el.scrollWidth<=el.clientWidth+1 && el.offsetHeight>=44")
        if width==320:
            control.press("Enter")
        else:
            control.click()

    try:
        begin("中六")
        search=loc("#catalog-search")
        funding=loc("#catalog-funding")
        year=loc("#catalog-year")
        relax=loc("[data-action=relax-catalogue]")
        undo=loc("[data-action=undo-catalogue]")
        cards=loc("#catalog-results .course-tile")
        loc("[data-action=toggle-filters]").click()
        year.select_option("2027/28")
        funding.select_option("sssdp")
        search.fill("VTC 軟件工程")
        expect(relax).to_contain_text("資助類別")
        activate(relax)
        expect(loc("#catalog-count")).to_be_focused()
        expect(cards).to_have_count(2)
        expect(search).to_have_value("VTC 軟件工程")
        expect(year).to_have_value("2027/28")
        undo.press("Enter")
        expect(funding).to_have_value("sssdp")
        expect(cards).to_have_count(0)
        expect(loc("#catalog-count")).to_be_focused()
        check("只放寬資助類別及復原")
        funding.select_option("")
        year.select_option("2026/27")
        expect(relax).to_contain_text("學年")
        activate(relax)
        expect(cards).to_have_count(2)
        expect(year).to_have_value("")
        search.fill("zzzzzzzzzz")
        expect(undo).to_have_count(0)
        expect(relax).to_have_count(0)
        check("放寬學年及更改搜尋後取消復原")

        begin("中五")
        loc("#dse-zh").select_option("4")
        loc("[data-dse-check]").click()
        query=loc("#dse-query")
        query.fill("VTC 軟件工程")
        level=loc("#dse-level")
        history=loc("#dse-history")
        level.select_option(label="學士")
        history.check()
        action=loc("#dse-relax")
        expect(action).to_contain_text("歷屆平均")
        expect(action).to_contain_text("課程程度")
        activate(action)
        expect(loc("#dse-count")).to_be_focused()
        expect(loc("[data-dse-result]")).to_have_count(2)
        expect(history).not_to_be_checked()
        expect(level).to_have_value("")
        loc("#dse-undo").click()
        expect(history).to_be_checked()
        expect(level).to_have_value("學士")
        expect(query).to_have_value("VTC 軟件工程")
        expect(loc("#dse-zh")).to_have_value("4")
        expect(loc("[data-dse-result]")).to_have_count(0)
        check("DSE 同時放寬兩項及復原，保留關鍵字和成績")
        action.click()
        loc("#dse-status").select_option("fail")
        expect(loc("#dse-undo")).to_be_hidden()
        query.fill("zzzzzzzzzz")
        expect(action).to_have_count(0)
        check("修改條件及無關鍵字結果時不提供無效操作")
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

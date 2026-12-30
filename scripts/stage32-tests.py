"""Stage 32 reading, keyboard and error recovery using visible labels against the local build only."""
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
    page=browser.new_page(viewport={"width":width,"height":800}, locale="zh-HK",
                          has_touch=width<600, is_mobile=width<600, reduced_motion="reduce")
    errors=[]
    page.on("pageerror", lambda e:errors.append(str(e)))
    page.on("response", lambda r:errors.append(r.url) if r.status>=400 else None)
    page.route("**/*",lambda r:r.continue_() if r.request.method=="GET" and r.request.url.startswith(site) else r.abort())
    page.set_default_timeout(12000)
    loc=page.locator
    def button(label):
        return page.get_by_role("button",name=label,exact=True)
    def enlarged():
        # Double the current text, including labels with a fixed pixel size.
        page.evaluate("""() => {
          const nodes=Array.from(document.querySelectorAll('body *')).filter(e=>e.getClientRects().length);
          const sizes=nodes.map(e=>parseFloat(getComputedStyle(e).fontSize));
          nodes.forEach((e,i)=>e.style.setProperty('font-size',sizes[i]*2+'px','important'));
        }""")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        assert loc("dialog[open]").evaluate_all("ds=>ds.every(d=>d.scrollWidth<=d.clientWidth+1)")
    def begin(grade):
        page.goto(site+"?shared=1")
        button(grade).click()
        if grade in ("中三","中四","中五"):expect(loc(".choice-doors button")).to_have_count(2)
        else:expect(loc("[data-suggestion] button")).to_have_count(1)
        expect(loc(".home-grid")).to_be_hidden()
        if grade!="中六":expect(loc("#catalog-search")).to_be_hidden()
        loc({"中三":"[data-entry-action=junior]","中四":"[data-entry-action=role]","中五":"[data-entry-action=dse]"}.get(grade,"[data-entry-action]")).click()
        if grade!="中六":
            expect(loc("[data-planning]")).not_to_have_attribute("aria-busy","true")
            expect(loc("[data-retry-tool]")).to_have_count(0)
    try:
        page.goto(site+"?shared=1")
        expect(loc("#scene-mode")).to_have_value("static")
        expect(loc(".other-tools")).to_be_visible()
        expect(loc(".home-grid")).to_be_hidden()
        loc(".other-tools summary").focus()
        page.keyboard.press("Enter")
        expect(loc(".home-grid button:visible")).to_have_count(9)
        assert loc(".home-grid button, .entry-options button").evaluate_all("es=>es.every(e=>e.getBoundingClientRect().height>=44)")
        enlarged()
        page.goto(site+"?shared=1")
        activity_mode(page)
        expect(loc(".jr-card .jr-actions").first).to_be_hidden()
        expect(loc("#jr-group")).to_be_hidden()
        page.get_by_label("搜尋科目或活動").fill("畫畫")
        expect(loc(".jr-try")).to_contain_text("海報")
        enlarged()
        if width==320:expect(loc(".jr-steps")).to_have_css("position","static")
        page.goto(site+"?shared=1")
        activity_mode(page, compare=True)
        loc(".jr-more summary").click()
        loc("#jr-group").select_option("科學教育")
        loc(".jr-more summary").click()
        expect(loc(".jr-more summary")).to_contain_text("科學教育")
        button("清除篩選").click()
        expect(loc("#jr-query")).to_be_focused()
        expect(loc(".jr-card")).to_have_count(22)
        begin("中三")
        page.get_by_label("搜尋科目或活動").fill("生物")
        button("生物 · 首選").click()
        expect(button("生物 · 首選")).to_have_attribute("aria-pressed","true")
        expect(loc("[data-j-message]")).to_contain_text("已加入")
        enlarged()
        begin("中四")
        page.get_by_label("搜職業名稱").fill("護士")
        expect(loc("[data-occ-steps]")).to_have_class("cta small")
        expect(loc("[data-occ-detail]")).to_contain_text("日常工作例子")
        enlarged()
        begin("中五")
        loc("#dse-zh").select_option("4")
        loc("#dse-subject-1").select_option("bio")
        loc("#dse-grade-2").select_option("5")
        for field,hint,value in [("grade-1","請揀等級","3"),("subject-2","請揀科目","chem")]:
            button("配對課程").click()
            target=loc("#dse-"+field)
            expect(target).to_be_focused()
            expect(target).to_have_attribute("aria-describedby","dse-error")
            expect(loc("#dse-error")).to_contain_text(hint)
            expect(loc("#dse-error")).to_be_in_viewport()
            expect(loc("#dse-form [aria-invalid=true]")).to_have_count(1)
            target.select_option(value)
            expect(loc("#dse-error")).to_be_hidden()
            expect(loc("#dse-zh")).to_have_value("4")
        button("配對課程").click()
        expect(loc("#dse-heading")).to_be_focused()
        expect(loc("[data-dse-result]").first).to_be_visible()
        enlarged()
        begin("中六")
        page.get_by_label("搜尋課程",exact=True).fill("VTC 軟件工程")
        loc("[data-start-course]").first.click()
        email=loc(".interview-email")
        for label in ["報到時間","報到地點","面試語言","要帶的文件","最近一期成績表"]:
            expect(email).to_contain_text(label)
        expect(email).to_contain_text("outside Room")
        enlarged()
        assert page.evaluate("!localStorage.length && !sessionStorage.length")
        assert not errors,errors
        print("PASS",width,"six grades, reduced motion, 200% text, keyboard, error recovery and notice",flush=True)
    finally:
        page.context.close()


if __name__=="__main__":
    with ThreadingHTTPServer(("127.0.0.1",0),partial(Handler,directory=str(DIST))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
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

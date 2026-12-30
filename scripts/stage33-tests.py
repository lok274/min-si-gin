"""Six grade journeys using the same student controls, including mis-taps and interrupted work."""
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
        assert page.evaluate("!localStorage.length && !sessionStorage.length")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        assert loc("dialog[open]").evaluate_all("ds=>ds.every(d=>d.scrollWidth<=d.clientWidth+1)")
        assert not errors, errors
        print("PASS",width,label,flush=True)
    def enlarge():
        page.evaluate("""() => {
          const nodes=[...document.querySelectorAll('body *')].filter(el=>el.getClientRects().length);
          const px=nodes.map(el=>parseFloat(getComputedStyle(el).fontSize));
          nodes.forEach((el,i)=>el.style.setProperty('font-size',px[i]*2+'px','important'));
        }""")
    try:
        page.goto(site+"?shared=1")
        activity_mode(page)
        page.get_by_label("搜尋科目或活動").fill("畫畫")
        expect(loc(".jr-try span")).to_have_count(2)
        expect(loc(".jr-try span").last).to_contain_text("請同學")
        loc(".jr-card summary").first.press("Enter")
        loc(".jr-card summary").first.press("Enter")
        expect(loc(".jr-try")).to_be_visible()
        check("高中試活動 分段閱讀、展開及收起後繼續")
        page.goto(site+"?shared=1")
        activity_mode(page, compare=True)
        page.get_by_label("搜尋科目或活動").fill("做實驗")
        expect(loc(".jr-card h4")).to_have_text(["生物","化學","物理"])
        expect(loc(".jr-card .jr-try b")).to_have_text(["試一試"]*3)
        expect(loc(".jr-card").get_by_text("想一想",exact=True)).to_have_count(3)
        check("高中比較活動 逐科對照活動和興趣")
        begin("中三")
        page.get_by_label("搜尋科目或活動").fill("做實驗")
        for label in ["生物 · 首選","化學 · 首選","物理 · 後備"]:
            button(label).click()
        expect(loc(".jr-basket div").first).to_contain_text("生物")
        expect(loc(".jr-basket div").last).to_contain_text("物理")
        loc(".jr-steps button").filter(has_text="比較組合").click()
        for subject in ["生物","化學"]:
            page.get_by_label("首選 "+subject+" 選科欄").select_option("1")
        expect(loc(".jr-warning").first).to_contain_text("改欄或換科")
        page.get_by_label("首選 化學 選科欄").select_option("2")
        expect(loc(".jr-warning").first).to_contain_text("未見同欄重複")
        expect(loc('[data-j-combination="1"]')).to_contain_text("物理")
        check("中三 修改撞欄，保留後備")
        begin("中四")
        page.get_by_label("搜職業名稱").fill("護士")
        summary=page.get_by_text("工作環境、特質和工時",exact=True)
        expect(summary.locator("..")).not_to_have_attribute("open","")
        summary.press("Enter")
        expect(summary.locator("..").get_by_text("工作環境",exact=True)).to_be_visible()
        loc("[data-occ-steps]").click()
        expect(loc("[data-occ-route]")).to_be_focused()
        check("中四 閱讀工作環境後定位試做任務")
        begin("中五")
        for key,value in (("zh","4"),("en","2"),("math","1")):
            loc("#dse-"+key).select_option(value)
        loc("[data-dse-check]").click()
        loc("#dse-query").fill("JS3648")
        first=loc(".dse-first")
        expect(first).to_contain_text("先留意英文")
        expect(first).to_contain_text("相差 1 級")
        expect(loc(".dse-details summary")).to_contain_text("另有")
        loc(".dse-details summary").press("Enter")
        expect(loc(".dse-details .dse-gaps")).to_contain_text("數學必修")
        expect(loc(".dse-details a").first).to_be_visible()
        loc("#dse-en").select_option("U")
        loc("[data-dse-check]").click()
        expect(first).to_contain_text("預計U")
        expect(first).not_to_contain_text("相差")
        loc("#dse-en").select_option("")
        loc("#dse-math").select_option("4")
        loc("[data-dse-check]").click()
        expect(first).to_contain_text("未填英文")
        expect(first).not_to_contain_text("相差")
        enlarge()
        check("中五 多個差距、U、未填、完整條件和來源、放大文字")
        begin("中六")
        page.get_by_label("搜尋課程",exact=True).fill("VTC 軟件工程")
        loc("#catalog-results [data-quick]").first.click()
        loc("#lesson-form [name=topic]").select_option("intro")
        loc("[data-launch]").click()
        submit=button("確認回答 →")
        expect(submit).to_be_disabled()
        options=loc("[data-answer]")
        expect(options).to_have_count(3)
        assert options.evaluate_all("es=>es.every(e=>e.getBoundingClientRect().height>=48)")
        positions = options.evaluate_all("es=>es.map(e=>e.offsetTop)")
        options.first.click()
        assert positions == options.evaluate_all("es=>es.map(e=>e.offsetTop)")
        expect(loc(".choice-status")).to_contain_text("已選 A")
        expect(loc(".scene-header")).to_contain_text("1 / 2")
        options.nth(1).press("Space")
        expect(options.nth(1)).to_be_focused()
        expect(loc(".choice[aria-pressed=true]")).to_have_count(1)
        button("打字").click()
        button("選擇題").click()
        expect(loc(".choice-status")).to_contain_text("已選 B")
        loc(".question-tools summary").click()
        button("解釋題目").click()
        expect(loc("dialog[open]")).to_be_visible()
        page.keyboard.press("Escape")
        expect(options.nth(1)).to_have_attribute("aria-pressed","true")
        loc("[data-action=skip]").click()
        expect(loc("dialog[open]")).to_contain_text("草稿")
        button("繼續編輯").click()
        expect(options.nth(1)).to_have_attribute("aria-pressed","true")
        submit.dblclick()
        expect(loc(".scene-header")).to_contain_text("2 / 2")
        loc("[data-mode=type]").click()
        loc("#typed").fill("我會先問同學，再記低遇到的問題。")
        loc("[data-action=previous]").click()
        expect(options.nth(1)).to_have_attribute("aria-pressed","true")
        enlarge()
        check("中六 改選、轉模式、問清題意、取消跳過、連按及放大")
        submit.press("Enter")
        expect(loc("#typed")).to_have_value("我會先問同學，再記低遇到的問題。")
        submit.press("Enter")
        expect(loc(".report-cards h2").first).to_have_text("原答摘錄")
        expect(loc(".coach-evidence blockquote")).to_have_text("我會先問同學，再記低遇到的問題。")
        expect(loc(".report-cards h2").last).to_contain_text("下一步練習")
        check("中六 保留追問草稿，確認後回顧")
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

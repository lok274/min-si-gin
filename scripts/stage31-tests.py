"""Stage 31 student journeys using visible labels against the local build only."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os, re
from pathlib import Path
from threading import Thread
from playwright.sync_api import expect, sync_playwright
from stage38_support import activity_mode, tool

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
    def begin(grade,task):
        page.goto(site+"?shared=1")
        button(grade).click()
        keys=loc(".planner-home [data-planner]").evaluate_all("els=>els.map(e=>e.dataset.planner)")
        if grade in ("中三","中五"):
            assert keys==(["junior"] if grade=="中三" else ["dse","match"])
            expect(loc(".choice-doors button")).to_have_count(2)
            button(task).click()
            expect(loc(".tool-switch")).to_have_count(0)
            return
        assert len(set(keys))==len(keys)==9
        expect(loc("[data-suggestion] button")).to_have_count(1)
        button(task).click()
        if grade!="中六":
            expect(loc(".tool-switch nav")).to_be_hidden()
            expect(loc(".tool-switch button")).to_have_count(8)
            expect(loc(".tool-switch button[data-planner="+keys[0]+"]")).to_have_count(0)
    def fits():
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        assert loc("dialog[open]").evaluate_all("ds=>ds.every(d=>d.scrollWidth<=d.clientWidth+1)")
        assert not errors,errors
    def search(text):
        page.get_by_label("搜尋科目或活動").fill(text)
    def report(grade):
        fits()
        assert page.evaluate("!localStorage.length && !sessionStorage.length")
        print("PASS",width,grade,flush=True)
    def switch(name):
        menu=loc(".tool-switch")
        # Tap the visible sticky control without Playwright scrolling to its flow position.
        summary=menu.locator("summary")
        expect(summary).to_be_in_viewport()
        box=summary.bounding_box()
        point=(box["x"]+box["width"]/2,box["y"]+box["height"]/2)
        if width<600:page.touchscreen.tap(*point)
        else:page.mouse.click(*point)
        expect(menu.locator("nav")).to_be_in_viewport()
        fits()
        menu.get_by_role("button",name=name).click()
        expect(loc("[data-planning]")).not_to_have_attribute("aria-busy","true")
        expect(loc("[data-retry-tool]")).to_have_count(0)
    def before(first,second):
        # Measure both in the same frame even if a scroll is still settling.
        assert first.evaluate("(a,b)=>a.getBoundingClientRect().top<b.getBoundingClientRect().top",
                              second.element_handle())
    try:
        page.goto(site+"?shared=1")
        activity_mode(page)
        search("畫畫")
        card=loc(".jr-card").filter(has_text="視覺藝術")
        expect(card.locator(".jr-actions")).to_be_hidden()
        card.get_by_text("我適合讀這科嗎？").click()
        before(card.locator(".jr-try"),card.locator(".jr-actions"))
        explore=card.get_by_role("button",name="按這些興趣看大專課程 →")
        explore.click()
        button("← 返回初中選科").click()
        expect(explore).to_be_focused()
        expect(explore).to_be_in_viewport()
        expect(page.get_by_label("搜尋科目或活動")).to_have_value("畫畫")
        report("高中試活動 試活動、探索興趣及返回原科目")
        page.goto(site+"?shared=1")
        activity_mode(page, compare=True)
        search("做實驗")
        expect(loc(".jr-card h4")).to_have_text(["生物","化學","物理"])
        expect(loc(".jr-card").first.get_by_text("可探索的方向")).to_be_visible()
        switch("職業探索")
        page.get_by_label("搜職業名稱").fill("護士")
        # The full task menu opens from S5. Its career view starts with requirements.
        expect(loc("[data-audience=apply]")).to_have_attribute("aria-pressed","true")
        before(loc("[data-route-requirements]"),loc("[data-route-subjects]"))
        before(loc("[data-route-subjects]"),loc("[data-route-activity]"))
        switch("初中選科")
        expect(loc("[data-prev-tool]")).to_have_count(0)
        expect(page.get_by_label("搜尋科目或活動")).to_have_value("做實驗")
        report("高中比較活動 比較實驗、試工作任務及切回原工具")
        begin("中三","揀高中選修科")
        search("做實驗")
        for label in ("生物 · 首選","化學 · 首選","物理 · 後備"):
            button(label).click()
            expect(loc(".jr-card [data-j-message]")).to_have_count(1)
            expect(loc("[data-j-message]")).to_contain_text("已加入")
        page.get_by_role("button",name=re.compile("比較組合")).click()
        main=loc("[data-j-combination='0']")
        expect(loc("[data-j-combination='1']")).to_contain_text("物理")
        for subject in ("生物","化學"):
            main.get_by_label("首選 "+subject+" 選科欄").select_option(label="第 1 欄")
        expect(main.locator(".jr-warning")).to_contain_text("同在第 1 欄")
        before(main.locator(".jr-warning"),main.locator(".jr-slots"))
        main.get_by_label("首選 化學 選科欄").select_option(label="第 2 欄")
        expect(main.locator(".jr-warning")).to_contain_text("未見同欄重複")
        report("中三 首選、後備、單次確認及修正撞欄")
        page.goto(site+"?shared=1")
        button("中六").click()
        tool(page,"role")
        page.get_by_label("搜職業名稱").fill("我想做護士")
        before(loc("#occupation-course"),loc("[data-route-requirements]"))
        path=loc("[data-occ-path]")
        path.scroll_into_view_if_needed()
        path.click()
        button("← 返回職業探索").click()
        expect(path).to_be_focused()
        expect(path).to_be_in_viewport()
        expect(page.get_by_label("搜職業名稱")).to_have_value("我想做護士")
        y=path.bounding_box()["y"]
        switch("面試訓練")
        page.get_by_label("找練習課程").fill("IT114105")
        page.get_by_label("練習語言").select_option(label="英文")
        button("練習紀錄").click()
        switch("升學路線")
        button("← 返回面試訓練").click()
        expect(button("練習紀錄")).to_have_attribute("aria-pressed","true")
        button("能力與練習").click()
        expect(page.get_by_label("找練習課程")).to_have_value("IT114105")
        expect(page.get_by_label("練習語言")).to_have_value("en")
        button("← 返回職業探索").click()
        expect(path).to_be_in_viewport()
        assert abs(path.bounding_box()["y"]-y)<5
        report("中六 職業入行條件、訓練篩選與多層返回")
        begin("中五","升學規劃")
        expect(loc(".dse-pair")).to_have_count(6)
        assert loc(".dse-pair").evaluate_all("""els=>els.length>=6&&els.every(e=>{
            const [a,b]=Array.from(e.querySelectorAll("select"),s=>s.getBoundingClientRect());
            return a.height>=44&&b.height>=44&&a.right<=b.left&&Math.abs(a.top-b.top)<2
        })""")
        for label,value in [("中國語文","4"),("英國語文","3"),("數學必修","4"),("公民科","達標"),
                            ("選修 1","生物"),("等級 1","4"),("選修 2","化學"),("等級 2","3")]:
            page.get_by_role("combobox",name=label,exact=True).select_option(label=value)
        button("配對課程").click()
        query=page.get_by_label("搜尋院校、課程或編號")
        query.fill("VTC 軟件工程")
        expect(loc("[data-dse-result]")).to_have_count(2)
        loc("#dse-level").select_option(label="學士")
        expect(loc("#dse-cards")).to_contain_text("可試放寬「課程程度」")
        expect(query).to_have_value("VTC 軟件工程")
        loc("#dse-level").select_option(label="所有程度")
        expect(loc("[data-dse-result]")).to_have_count(2)
        loc("[data-dse-path]").last.click()
        button("← 返回DSE 配對").click()
        expect(loc("[data-dse-path]").last).to_be_focused()
        expect(query).to_have_value("VTC 軟件工程")
        report("中五 雙欄輸入、篩選提示與返回原課程")
        begin("中六","揀課程練面試")
        page.get_by_label("搜尋課程",exact=True).fill("VTC 軟件工程")
        page.locator("#catalog-year").select_option("2026/27")
        expect(loc("#catalog-count")).to_contain_text("可試放寬「學年」")
        loc("[data-catalog-query=clear-filters]").click()
        expect(loc("#catalog-results .course-tile")).to_have_count(2)
        loc("#catalog-results [data-start-course]").first.click()
        email=loc(".interview-email")
        before(email.get_by_text("Check-in time",exact=True),email.get_by_text("Documents to bring"))
        before(email.get_by_text("Documents to bring"),loc("#interviewer-style"))
        email.locator("summary").click()
        expect(email.locator(".email-metadata")).to_be_visible()
        room,block=re.search(r"outside Room (\w+), Block (\w+)",email.inner_text()).groups()
        loc("[data-step='4']").click()
        button("原地查看通知").click()
        expect(loc("dialog .interview-email")).to_contain_text(room)
        button("關閉").click()
        button(f"{block} 座 {room} 室").click()
        expect(button("出示文件 →")).to_be_enabled()
        report("中六 核對學年、通知及報到地點")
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

"""Stage 30 student journeys using visible labels against the local build only."""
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
        if grade=="中三":
            assert keys==["junior"]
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
    try:
        page.goto(site+"?shared=1")
        activity_mode(page)
        search("我鍾意畫畫")
        card=page.get_by_role("article").filter(has_text="視覺藝術")
        expect(card).to_have_count(1)
        activity=card.locator(".jr-try")
        expect(activity).to_contain_text("海報")
        if width==390:
            expect(activity).to_be_in_viewport()
        card.get_by_text("我適合讀這科嗎？").click()
        expect(card.get_by_text("可探索的方向")).to_be_visible()
        button("關閉").click()
        expect(loc("[data-task-menu]")).to_be_focused()
        report("高中試活動 畫畫及海報活動")
        page.goto(site+"?shared=1")
        activity_mode(page, compare=True)
        search("做實驗")
        expect(loc(".jr-card h4")).to_have_text(["生物","化學","物理"])
        tasks=loc(".jr-card .jr-try").all_inner_texts()
        assert len(set(tasks))==3
        search("電腦科")
        expect(loc(".jr-card h4")).to_have_text("資訊及通訊科技")
        search("煮嘢食")
        expect(loc(".jr-card h4")).to_contain_text("食品")
        button("清除篩選").click()
        expect(loc(".jr-card")).to_have_count(22)
        report("高中比較活動 比較活動及清除篩選")
        begin("中三","揀高中選修科")
        search("實驗")
        for subject in ("生物","化學"):
            button(subject+" · 首選").click()
        expect(loc("[data-j-step=compare]")).to_have_count(1)
        page.get_by_role("button",name=re.compile("比較組合")).click()
        expect(loc("[data-j-step=pick]")).to_have_count(1)
        main=loc("[data-j-combination='0']")
        for subject in ("生物","化學"):
            main.get_by_label("首選 "+subject+" 選科欄").select_option(label="第 1 欄")
        expect(main.locator(".jr-warning")).to_contain_text("同在第 1 欄")
        main.get_by_label("首選 化學 選科欄").select_option(label="第 2 欄")
        expect(main.locator(".jr-warning")).to_contain_text("未見同欄重複")
        main.get_by_role("button",name="從首選移除化學").click()
        expect(main.get_by_role("button",name="從首選移除生物")).to_be_focused()
        page.get_by_role("button",name=re.compile("校本選科")).click()
        expect(button("套用並安排欄次")).to_have_count(1)
        expect(loc("[data-j-step=compare]")).to_have_count(1)
        report("中三 檢查並修正撞欄")
        page.goto(site+"?shared=1")
        button("中六").click()
        tool(page,"role")
        page.get_by_label("搜職業名稱").fill("我想做護士")
        expect(loc("[data-occ-detail] h3")).to_contain_text("護士")
        button("看看入行準備 ↓").click()
        expect(loc("[data-occ-route]")).to_contain_text("試做一項工作任務")
        page.get_by_text("切換工具",exact=True).click()
        loc(".tool-switch").get_by_role("button",name="升學路線").click()
        expect(loc(".route-map article").last).to_contain_text("畢業後")
        button("← 返回職業探索").click()
        expect(page.get_by_label("搜職業名稱")).to_have_value("我想做護士")
        report("中六 職業、路線與返回")
        page.goto(site+"?shared=1")
        button("中六").click()
        tool(page,"dse")
        for label,value in [("中國語文","4"),("英國語文","3"),("數學必修","4"),("公民科","達標"),
                            ("選修 1","生物"),("等級 1","4"),("選修 2","化學"),("等級 2","3")]:
            page.get_by_role("combobox",name=label,exact=True).select_option(label=value)
        button("配對課程").click()
        page.get_by_label("搜尋院校、課程或編號").fill("VTC 軟件工程")
        expect(loc("[data-dse-result]").first).to_contain_text("IT114105")
        page.get_by_text("切換工具",exact=True).click()
        loc(".tool-switch").get_by_role("button",name="生涯檔案").click()
        loc(".folio details summary").click()
        loc("[data-goal=zh]").select_option("5")
        expect(loc("[data-goal-gap]")).to_contain_text("預計 4 → 目標 5")
        report("中六 試配成績及目標差距")
        begin("中六","揀課程練面試")
        expect(page.get_by_label("搜尋課程",exact=True)).to_be_focused()
        page.get_by_label("搜尋課程",exact=True).fill("VTC 軟件工程")
        cards=loc("#catalog-results .course-tile")
        expect(cards).to_have_count(2)
        expect(cards.first).to_contain_text("IT114105")
        expect(cards.last).to_contain_text("IT114105K")
        expect(cards.first.get_by_text("完整面試 →")).to_be_visible()
        cards.first.get_by_role("button",name="5 分鐘短練").click()
        button("開始短練 →").click()
        for answer in ["我會先比較兩份資料，再檢查實際結果。","我會請同學試用，記低遇到的問題。"]:
            if not loc("#typed").count():button("打字").click()
            loc("#typed").fill(answer)
            if loc("[data-cite=none]").count():loc("[data-cite=none]").click()
            button("確認回答 →").click()
        expect(loc("#drill-progress")).to_contain_text("已練主題")
        report("中六 區分課程及完成短練")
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

"""Student workflows after Stage 37, from primary action to next step."""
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
    page = browser.new_page(viewport={"width":width,"height":700 if width==320 else 790}, locale="zh-HK",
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
    def activate(control):
        control.evaluate("el=>el.style.fontSize='200%'")
        assert control.evaluate("el=>el.scrollWidth<=el.clientWidth+1 && el.offsetHeight>=44")
        if width==320:
            control.press("Enter")
        else:
            control.click()
    def check(label):
        assert not errors, errors
        assert page.evaluate("!localStorage.length && !sessionStorage.length")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        assert loc("dialog[open]").evaluate_all("ds=>ds.every(d=>d.scrollWidth<=d.clientWidth+1)")
        print("PASS",width,label,flush=True)

    try:
        page.goto(site+"?shared=1")
        activity_mode(page)
        expect(loc(".jr-card")).to_have_count(3)
        button("查看全部 22 個選項").click()
        expect(loc(".jr-card")).to_have_count(22)
        loc(".jr-example summary").click()
        activate(loc("[data-j-start]"))
        expect(loc("[data-j-subject=art] .jr-try")).to_be_focused()
        expect(loc(".jr-try")).to_contain_text("海報")
        button("再試一個活動").click()
        button("電腦及遊戲").click()
        expect(loc("[data-j-subject=ict]")).to_be_visible()
        check("高中試活動 興趣、完整名錄及海報示例直達")

        page.goto(site+"?shared=1")
        activity_mode(page, compare=True)
        loc("#jr-query").fill("生物")
        loc("[data-pair-id=bio]").click()
        loc("#jr-query").fill("化學")
        loc("[data-pair-id=chem]").click()
        panel=loc("[data-j-pair]")
        expect(panel.locator("h3")).to_be_focused()
        expect(panel).to_contain_text("樹蔭")
        expect(panel).to_contain_text("鐵製品")
        expect(loc(".jr-basket")).to_be_hidden()
        button("兩科都想了解").click()
        button("← 返回初中選科").click()
        expect(panel).to_contain_text("2/2")
        button("換走生物").click()
        expect(panel).to_contain_text("1/2")
        check("高中比較活動 跨搜尋詞對照、探索及返回")

        begin("中三")
        loc("#jr-query").fill("做實驗")
        for name in ["生物","化學"]:
            button(name+" · 首選").click()
        button("下一步 · 查欄次").click()
        plan=loc('[data-j-combination="0"]')
        for key in ["bio","chem"]:
            plan.locator("[data-j-block="+key+"]").select_option("1")
        expect(loc("[data-move-id]")).to_have_count(0)
        plan.get_by_text("保留生物，換走化學").click()
        plan.locator("[data-replace=chem]").select_option("phy")
        plan.locator("[data-swap=chem]").click()
        expect(plan.locator("[data-j-block=bio]")).to_have_value("1")
        expect(plan.locator("[data-j-block=phy]")).to_have_value("")
        button("復原換科").click()
        expect(plan.locator("[data-j-block=chem]")).to_have_value("1")
        plan.locator("[data-j-block=chem]").select_option("2")
        loc('[data-plan-guide="2"]').click()
        for name in ["生物","物理"]:
            button(name+" · 後備").click()
        button("下一步 · 查欄次").click()
        reserve=loc('[data-j-combination="1"]')
        for slot,key in enumerate(["bio","phy"],1):
            reserve.locator("[data-j-block="+key+"]").select_option(str(slot))
        loc('[data-plan-guide="4"]').click()
        expect(loc(".jr-tasks summary")).to_be_focused()
        expect(loc("[data-j-analysis]")).to_have_count(0)
        expect(loc("[data-j-diff]")).to_contain_text("化學")
        expect(loc("[data-j-diff]")).to_contain_text("物理")
        check("中三 未載入校本表不猜欄次，換科、復原及比較後備組合")

        # A fictional timetable with biology in columns 2/3 and chemistry in 2.
        page.goto("about:blank")
        page.goto(site+"?shared=1#school=123060201020101020104000000040000000400000200001s03")
        expect(loc(".jr-school-status")).to_contain_text("從分享連結載入")
        for key in ["bio","chem"]:
            loc(f'[data-j-add={key}][data-j-plan="0"]').click()
        loc("[data-j-step=compare]").click()
        bio=plan.locator("[data-j-block=bio]")
        bio.select_option("2")
        move=plan.locator("[data-move-id]")
        expect(move).to_have_count(1)
        expect(move).to_have_attribute("data-slot","3")
        activate(move)
        expect(bio).to_be_focused()
        expect(bio).to_be_in_viewport()
        expect(bio).to_have_value("3")
        expect(plan.locator("[data-j-block=chem]")).to_have_value("2")
        expect(move).to_have_count(0)
        button("復原欄次").click()
        expect(bio).to_have_value("2")
        check("中三 依校本表建議空欄及復原")

        begin("中四")
        jobs=loc("#occupation-query")
        for term,role in [("我想整game","遊戲"),("我想幫人","社會工作者"),("我鍾意動物","獸醫")]:
            jobs.fill(term)
            expect(loc("#occupation-role")).to_contain_text(role)
        jobs.fill("xyzxyz")
        expect(loc("[data-occ-help] select")).to_have_value("")
        expect(button("查看職業例子")).to_be_disabled()
        jobs.fill("我鍾意動物")
        activate(button("看日常工作及入行準備"))
        expect(loc("[data-occ-detail] h3")).to_be_focused()
        check("中四 口語探索及無關結果不預選")

        begin("中五")
        loc("#dse-zh").select_option("4")
        button("繼續填英文").click()
        expect(loc("#dse-en")).to_be_focused()
        button("先看初步結果").click()
        loc("#dse-query").fill("VTC 軟件工程")
        row=loc("[data-dse-result]").first
        expect(row).to_contain_text("尚欠成績")
        row.locator("summary").first.click()
        row.locator("[data-dse-fill=en]").click()
        expect(loc("#dse-en")).to_be_focused()
        loc("#dse-en").select_option("3")
        activate(button("更新並返回課程"))
        expect(row.locator("h4")).to_be_focused()
        expect(row.locator(".dse-details[open]")).to_have_count(1)
        expect(loc("#dse-query")).to_have_value("VTC 軟件工程")
        row.locator("[data-dse-fill=math]").click()
        loc("#dse-math").select_option("4")
        button("取消補填").click()
        expect(loc("#dse-math")).to_have_value("")
        expect(loc("#dse-en")).to_have_value("3")
        check("中五 補填、復原、焦點及展開要求")

        loc("#dse-status").select_option("review")
        row.locator("[data-dse-fill=math]").click()
        loc("#dse-en").select_option("1")
        button("更新並返回課程").click()
        expect(loc("#dse-notice")).to_be_focused()
        expect(loc("#dse-notice")).to_contain_text("已不符合目前篩選")
        expect(loc("#dse-status")).to_have_value("review")
        expect(loc("#dse-query")).to_have_value("VTC 軟件工程")
        expect(loc("#dse-en")).to_have_value("1")
        loc("#dse-status").select_option("fail")
        expect(loc("#dse-notice")).to_be_hidden()
        expect(row).to_contain_text("未達已列科目要求")
        check("中五 成績變更令課程不符篩選時保留條件及提示")

        if width==320:
            begin("中五")
            loc("#dse-zh").select_option("4")
            button("先看初步結果").click()
            loc("#dse-more").click()
            cards=loc("[data-dse-index]")
            expect(cards).to_have_count(16)
            key=cards.filter(has=loc("[data-dse-fill=en]")).last.get_attribute("data-dse-index")
            selected=loc(f'[data-dse-index="{key}"]')
            selected.locator("summary").first.click()
            selected.locator("[data-dse-fill=en]").click()
            for field,value in [("en","3"),("math","4"),("csd","pass"),
                                ("subject-1","bio"),("grade-1","4"),("subject-2","chem"),("grade-2","4")]:
                loc("#dse-"+field).select_option(value)
            button("更新並返回課程").click()
            expect(selected.locator("h4")).to_be_focused()
            expect(selected.locator(".dse-details[open]")).to_have_count(1)
            for count in [24,32,40]:
                loc("#dse-more").click()
                ids=cards.evaluate_all("els=>els.map(el=>el.dataset.dseIndex)")
                assert len(ids)==len(set(ids))==count and ids.count(key)==1
            check("中五 補填後由 16 項繼續載入至 40 項，原課程及其他課程不重複")

        begin("中六")
        search=loc("#catalog-search")
        search.fill("我想讀護理")
        expect(loc("#catalog-results .course-tile").first).to_be_visible()
        search.fill("整game")
        expect(loc("#catalog-query-note")).to_contain_text("遊戲")
        search.fill("VTC 軟件工程")
        loc("#catalog-results [data-quick]").first.click()
        expect(loc("[data-launch]")).to_be_in_viewport()
        expect(loc("#lesson-summary")).to_contain_text("廣東話")
        activate(loc("[data-launch]"))
        for answer in ["我會比較兩份資料。","我會先記低意見。"]:
            if not loc("#typed").count():button("打字").click()
            loc("#typed").fill(answer)
            if loc("[data-cite=none]").count():loc("[data-cite=none]").click()
            button("確認回答 →").click()
        expect(loc(".short-retry button")).to_be_visible()
        expect(loc(".pg-report")).to_be_hidden()
        loc(".extra-review > summary").click()
        expect(loc(".pg-report")).to_be_visible()
        check("中六 即時開始、重答及展開自評")
    finally:
        page.context.close()


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1",0),partial(Handler,directory=str(DIST))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=["--disable-webgl"])
                try:
                    for width in (320,390,412,1366):
                        verify(browser,f"http://127.0.0.1:{server.server_port}/",width)
                finally:
                    browser.close()
        finally:
            server.shutdown()

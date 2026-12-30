"""Task entry and contextual next actions in Stage 38."""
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
        loc({"中三":"[data-entry-action=junior]","中四":"[data-entry-action=role]","中五":"[data-entry-action=dse]"}.get(grade,"[data-entry-action]")).click()
    def check(label):
        assert not errors, errors
        assert page.evaluate("!localStorage.length && !sessionStorage.length")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        assert loc("dialog[open]").evaluate_all("ds=>ds.every(d=>d.scrollWidth<=d.clientWidth+1)")
        print("PASS",width,label,flush=True)

    def menu():
        loc("[data-task-menu]").click()
        expect(loc("[data-student-task]")).to_have_count(8)
    def task(key):
        menu()
        loc(f'[data-student-task="{key}"]').click()
    def close():
        loc('#dialog [data-action="close"]').click()
    def next_actions(kind):
        panel=loc(f'[data-next-steps="{kind}"]').first
        expect(panel).to_be_visible()
        assert 1<=panel.locator("button").count()<=3
        return panel

    try:
        page.goto(site+"?shared=1")
        menu()
        if width==320:
            loc(".task-grid").evaluate("grid=>grid.querySelectorAll('button').forEach(b=>b.style.fontSize='200%')")
        check("八個任務可直接選擇，保留年級和教師入口")
        page.keyboard.press("Escape")
        expect(loc("[data-task-menu]")).to_be_focused()
        task("unsure")
        expect(loc(".jr-card")).to_have_count(3)
        close()
        expect(loc("[data-audience][aria-pressed=true]")).to_have_count(0)
        task("match")
        expect(loc("[data-guide-submit]")).to_be_visible()
        close()
        task("role")
        expect(loc("#occupation-query")).to_be_visible()
        next_actions("occupation")
        close()
        task("dse")
        loc("#dse-zh").select_option("4")
        button("先看初步結果").click()
        next_actions("dse")
        close()
        task("catalogue")
        expect(loc("#catalog-search")).to_be_focused()
        task("quick")
        expect(loc("#lesson-summary")).to_contain_text("IT114105")
        button("自行揀課程").click()
        expect(loc("#catalog-search")).to_be_focused()
        loc("#catalog-search").fill("JS3648")
        task("quick")
        expect(loc("#lesson-summary")).to_contain_text("JS3648")
        close()
        expect(loc("#catalog-search")).to_have_value("JS3648")
        check("未選年級直接探索、配對和短練，可保留課程搜尋")

        button("教師").click()
        task("activity")
        loc("#jr-query").fill("畫畫")
        panel=next_actions("activity")
        panel.locator("[data-j-related=design]").click()
        expect(loc("[data-j-subject=design] .jr-try")).to_be_focused()
        button("復原搜尋").click()
        loc("[data-j-role=art]").click()
        expect(loc("#occupation-role")).to_have_value("平面設計師")
        button("← 返回初中選科").click()
        expect(loc("#jr-query")).to_have_value("畫畫")
        close()
        task("subjects")
        expect(loc("[data-j-add=art]").first).to_be_visible()
        close()
        expect(button("教師")).to_have_attribute("aria-pressed","true")
        check("完整工具 試相關活動、了解職業及跨任務保留身分")

        page.goto(site+"?shared=1")
        activity_mode(page, compare=True)
        loc("#jr-query").fill("做實驗")
        for key in ["bio","chem"]:
            loc(f"[data-pair-id={key}]").click()
        next_actions("pair").locator("[data-j-role=chem]").click()
        expect(loc("#occupation-role")).to_have_value("化學師")
        button("← 返回初中選科").click()
        expect(loc("[data-j-pair]")).to_contain_text("2/2")
        check("高中比較活動 對照後探索職業及返回原組合")

        begin("中三")
        loc("[data-j-step=compare]").click()
        next_actions("plan").locator('[data-plan-guide="0"]').click()
        loc("#jr-query").fill("做實驗")
        for name in ["生物","化學"]:
            button(name+" · 首選").click()
        button("下一步 · 查欄次").click()
        expect(next_actions("plan").locator('[data-plan-guide="1"]')).to_be_visible()
        for slot,key in enumerate(["bio","chem"],1):
            loc(f'[data-j-block="{key}"]').select_option(str(slot))
        expect(next_actions("plan").locator('[data-plan-guide="2"]')).to_be_visible()
        expect(loc("[data-j-jump],#jr-course-search")).to_have_count(0)
        loc('[data-plan-guide="2"]').click()
        expect(loc("[data-j-message]")).to_contain_text("加入後備")
        check("中三 按選科進度建議首選、核對欄次及排後備")

        begin("中四")
        loc("#occupation-query").fill("護士")
        panel=next_actions("occupation")
        loc("[data-occ-entry]").press("Enter")
        expect(loc("[data-occ-qualification]")).to_be_visible()
        panel.locator("[data-occ-task]").click()
        expect(loc("[data-occ-activity]")).to_be_focused()
        expect(loc("[data-occ-activity]")).to_be_in_viewport()
        check("中四 定位護士入職資格及工作任務")

        page.goto(site+"?shared=1")
        begin("中五")
        loc("#dse-zh").select_option("4")
        button("先看初步結果").click()
        for term in ["JS3648","VTC 軟件工程"]:
            loc("#dse-query").fill(term)
            next_actions("dse").locator("[data-dse-compare]").click()
        pair=loc("#dse-pair")
        expect(pair.locator("h4")).to_be_focused()
        expect(pair).to_contain_text("JS3648")
        expect(pair).to_contain_text("IT114105")
        before=pair.inner_text()
        loc("[data-dse-fill=en]").first.click()
        loc("#dse-en").select_option("1")
        button("更新並返回課程").click()
        expect(pair).to_contain_text("未達已列科目要求")
        assert before!=pair.inner_text()
        expect(pair.locator("[data-compare-remove]")).to_have_count(2)
        pair.locator("[data-compare-remove]").first.click()
        expect(loc("#dse-query")).to_be_focused()
        expect(pair).to_contain_text("1/2")
        loc("[data-dse-reset]").click()
        expect(loc("#dse-zh")).to_have_value("")
        expect(loc(".dse-pair-card")).to_have_count(0)
        check("中五 跨搜尋比較兩課程、按新成績更新及清除")

        page.goto(site+"?shared=1")
        button("中六").click()
        loc("[data-entry-action=catalogue]").click()
        loc("[data-try-quick]").click()
        loc("[data-launch]").click()
        for answer in ["我會先對照資料再作決定。","我會查閱資料的來源。"]:
            if not loc("#typed").count():button("打字").click()
            loc("#typed").fill(answer)
            if loc("[data-cite=none]").count():loc("[data-cite=none]").click()
            button("確認回答 →").click()
        panel=next_actions("practice")
        panel.locator("[data-read-answer]").click()
        expect(loc(".reference-answer summary").first).to_be_focused()
        panel.locator("[data-full-drill]").click()
        button("保留練習").click()
        expect(loc(".short-retry")).to_be_visible()
        panel.locator("[data-full-drill]").click()
        button("清除並繼續").click()
        expect(loc("body")).to_have_attribute("data-page","2")
        expect(loc("#screen")).to_contain_text("IT114105")
        check("中六 重溫答題重點，確認後才清除短練及轉完整面試")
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

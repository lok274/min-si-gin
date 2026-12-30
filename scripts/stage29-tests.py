"""Stage 29 cross-tool checks against the local build only."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os, re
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
        grades=["start","explore","choose","senior","plan","apply"]
        labels=["中一","中二","中三","中四","中五","中六"]
        active=loc('[data-audience][aria-pressed=true]')
        def choose(i):
            loc(f"[data-audience={grades[i]}]").click()
            expect(active).to_have_text(labels[i])
            expect(loc("[data-study-title]")).to_have_text(labels[i])
            buttons=loc(".planner-home [data-planner]")
            if i<2:
                expect(buttons).to_have_count(0)
                expect(loc(".course-section,[data-task-menu]")).to_have_count(0)
                expect(loc("[data-fair-open=interests]")).to_be_visible()
                return
            expect(buttons).to_have_count(1 if i==2 else 2)
            expect(loc(".course-section,[data-task-menu]")).to_have_count(0)
            expect(loc("[data-entry-action]")).to_have_count(2)
            expect(buttons.first).to_have_attribute("data-planner",["junior","role","dse","list"][i-2])
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        def close():
            assert loc("dialog").evaluate("d=>d.scrollWidth<=d.clientWidth+1")
            loc("dialog [data-action=close]").click()
        def act(action):
            loc(f"[data-action={action}]").first.click()
        expect(loc("[data-audience]")).to_have_count(7)
        expect(active).to_have_count(0)
        for i in range(6):
            choose(i)
            if i<2:continue
            loc("[data-entry-action]").first.click()
            if i<3:
                expect(loc("#jr-query")).to_be_visible()
                expect(loc("[data-j-topics]")).to_be_visible()
                expect(loc("[data-j-grade],.tool-switch")).to_have_count(0)
                loc(".jr-steps [data-j-step=pick]").click()
                add=loc("[data-j-add=bio][data-j-plan='0']")
                add.click()
                expect(add).to_have_attribute("aria-pressed","true")
                loc(".jr-steps [data-j-step=compare]").click()
                expect(loc("[data-j-combination='0']")).to_contain_text("生物")
                expect(loc(".jr-warning").first).to_be_visible()
            elif i==3:
                loc("[data-career-topic=做實驗]").click()
                expect(loc("[data-occ-detail]")).to_be_visible()
                loc("[data-occ-goal]").click()
                expect(loc("[data-career-field=direction]")).to_have_value("化學師")
                expect(loc(".tool-switch,#occupation-course")).to_have_count(0)
            elif i==4:
                loc("#dse-zh").select_option("4")
                loc("[data-dse-check]").click()
                loc("[data-dse-save]").first.click()
                loc("[data-study-mode=plan]").click()
                expect(loc("[data-study-choice]")).to_have_count(1)
                expect(loc(".tool-switch")).to_have_count(0)
            else:
                expect(loc("[data-planning=list]")).to_contain_text("0 個課程")
                close()
                loc("[data-entry-action=catalogue]").click()
                expect(loc("#catalog-search")).to_be_focused()
                loc("#screen [data-step='0']").click()
                loc("[data-audience=teacher]").click()
                expect(loc(".planner-home [data-planner]")).to_have_count(9)
                expect(loc(".planner-home [data-count-plan]")).to_have_text("0")
                loc(".other-tools > summary").click()
                loc(".planner-home [data-planner=dse]").click()
                expect(loc("#dse-zh")).to_have_value("")
                loc("#dse-zh").select_option("4")
                tool("path")
                expect(loc(".route-map article").last).to_contain_text("畢業後")
                loc("[data-route-save]").first.click()
                tool("portfolio")
                loc(".folio details summary").click()
                loc("[data-goal=zh]").select_option("5**")
                expect(loc("[data-goal-gap]")).to_contain_text("預計 4 → 目標 5**")
                loc("[data-folio-field=experiences]").fill("活動示例")
                tool("path")
                expect(loc(".route-map + article")).to_contain_text("其他起點")
                close()
                expect(loc(".planner-home [data-count-plan]")).to_have_text("1")
                loc(".other-tools > summary").wait_for()
                if not loc(".other-tools[open]").count():
                    loc(".other-tools > summary").click()
                loc(".planner-home [data-planner=portfolio]").click()
                expect(loc("[data-folio-field=experiences]")).to_have_value("活動示例")
                tool("dse")
                expect(loc("#dse-zh")).to_have_value("4")
                tool("list")
                page.once("dialog",lambda d:d.accept())
                loc("[data-hand-over]").click()
                expect(active).to_have_count(0)
                expect(loc(".planner-home [data-count-plan]")).to_have_text("0")
                break
            close()
        choose(2)
        loc("[data-entry-action=junior]").click()
        expect(loc("[data-j-step=pick]")).to_have_attribute("aria-current","step")
        close()
        loc("[data-audience=explore]").click()
        expect(loc("dialog")).to_be_hidden()
        expect(active).to_have_text("中二")
        print("PASS",width,"six grades, tool priority, retained work and shared reset",flush=True)
        if width==390:
            i=5
            choose(i)
            loc("[data-entry-action=catalogue]").click()
            loc("#catalog-search").fill("VTC-IT114105")
            loc("#catalog-results [data-start-course]").first.click()
            expect(loc("[data-practice-focus]")).to_contain_text(labels[i])
            expect(loc("#interviewer-style")).to_have_value("auto")
            room,block=re.search(r"outside Room (\w+), Block (\w+)",loc(".interview-email").inner_text()).groups()
            loc("[data-step='4']").click()
            loc(f"[data-venue='{block} 座 {room} 室']").click()
            act("show-documents")
            expect(loc("[data-action=enter]")).to_be_enabled(timeout=20000)
            act("enter")
            act("skip")
            expect(loc(".prompt h1")).to_be_visible()
            if not loc("#typed").count():loc("[data-mode=type]").click()
            loc("#typed").fill("我鍾意電腦，因為可以幫到人。")
            act("submit")
            for _ in range(13):act("skip")
            loc('[data-step="6"]').click()
            expect(loc("#report-feedback")).to_contain_text("下一步練習 · "+labels[i])
            expect(loc(".self-checks")).to_be_visible()
            loc(".brand").click()
            act("confirm-exit")
            expect(loc("#catalog-search")).to_be_visible()
            loc("#screen [data-step='0']").click()
            expect(active).to_have_text("中六")
            print("PASS",width,labels[i],"VTC automatic interview and report",flush=True)
        assert page.evaluate("!localStorage.length && !sessionStorage.length")
        assert not errors,errors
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

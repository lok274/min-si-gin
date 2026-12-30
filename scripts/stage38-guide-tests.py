"""Stage 38C walkthroughs on top of real forms, using synthetic student input."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import expect, sync_playwright
from stage38_support import activity_mode, tool

DIST = Path(__file__).resolve().parents[1] / "dist"


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def verify(browser, site, width):
    mobile = width < 600
    page = browser.new_page(viewport={"width": width, "height": 700 if mobile else 820},
                            locale="zh-HK", has_touch=mobile, is_mobile=mobile, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.route("**/*", lambda r: r.continue_() if r.request.method == "GET" and
               r.request.url.startswith(site) else r.abort())
    # A demonstration must never request permission or activate recording.
    page.add_init_script("""{
      window.micRequests = 0;
      if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = async () => {
        ++window.micRequests;
        throw new Error("Unexpected recording request");
      };
    }""")
    page.set_default_timeout(15000)
    loc = page.locator
    guide = loc("dialog[data-student-guide]")
    action = guide.locator

    def button(name):
        return page.get_by_role("button", name=name, exact=True)

    def begin(grade):
        page.goto(site + "?shared=1")
        button(grade).click()
        loc("[data-entry-action=dse]" if grade=="中五" else "[data-entry-action]").click()

    def fit():
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        assert loc("dialog[open]").evaluate_all("ds=>ds.every(d=>d.scrollWidth<=d.clientWidth+1)")

    def check(label):
        assert not errors, errors
        assert page.evaluate("!localStorage.length && !sessionStorage.length")
        assert page.evaluate("window.micRequests === 0")
        fit()
        print("PASS", width, label, flush=True)

    def activate(control):
        if mobile:
            control.tap()
        else:
            control.press("Enter")

    def open_help(kind):
        trigger = loc(f'button[data-help-guide="{kind}"]')
        activate(trigger)
        expect(guide).to_be_visible()
        assert guide.evaluate("el=>el.contains(document.activeElement)")
        expect(action("[data-guide-body]")).not_to_be_empty()
        expect(action("[data-guide-mode=steps]")).to_contain_text("教我點做")
        expect(action("[data-guide-mode=demo]")).to_contain_text("示範一次")
        expect(action("[data-guide-mode=terms]")).to_contain_text("我睇唔明")
        expect(action("[data-guide-try]")).to_contain_text("我想自己試")
        fit()
        return trigger

    def exit_help(trigger, escape=False):
        if escape:
            page.keyboard.press("Escape")
        else:
            activate(action("[data-guide-try]"))
        expect(guide).to_have_count(0)
        expect(trigger).to_be_focused()

    def demo(kind, complete=False):
        trigger = open_help(kind)
        activate(action("[data-guide-mode=demo]"))
        body = action("[data-guide-body]")
        first = body.inner_text()
        activate(action("[data-guide-next]"))
        assert body.inner_text() != first
        if complete:
            activate(action("[data-guide-next]"))
            fit()
            activate(action("[data-guide-repeat]"))
            assert body.inner_text() == first
        exit_help(trigger)

    try:
        page.goto(site+"?shared=1")
        activity_mode(page, compare=True)
        loc("#jr-query").fill("做實驗")
        for key in ("bio", "chem"):
            loc(f"[data-pair-id={key}]").click()
        demo("junior")
        expect(loc("#jr-query")).to_have_value("做實驗")
        expect(loc("[data-j-pair]")).to_contain_text("2/2")
        button("兩科都想了解").click()
        choices = loc('input[name="areas"]:checked')
        expect(choices.first).to_be_checked()
        before = choices.evaluate_all("els=>els.map(e=>e.value)")
        assert before
        exit_help(open_help("match"), escape=True)
        assert choices.evaluate_all("els=>els.map(e=>e.value)") == before
        button("← 返回初中選科").click()
        expect(loc("[data-j-pair]")).to_contain_text("2/2")
        check("高中比較活動 示範不改兩科對照，Esc 只關閉導覽，保留興趣及返回路徑")

        page.goto(site+"?shared=1")
        button("中六").click()
        tool(page,"role")
        loc("#occupation-query").fill("我鍾意動物")
        job = loc("#occupation-role").input_value()
        assert job
        demo("role")
        expect(loc("#occupation-role")).to_have_value(job)
        expect(loc("#occupation-query")).to_have_value("我鍾意動物")
        check("中六 保留職業及口語搜尋詞")

        begin("中五")
        loc("#dse-zh").select_option("5")
        button("先看初步結果").click()
        loc("#dse-query").fill("VTC 軟件工程")
        row = loc("[data-dse-result]").first
        row.locator("summary").first.click()
        demo("dse", complete=True)
        expect(loc("#dse-zh")).to_have_value("5")
        expect(loc("#dse-en")).to_have_value("")
        expect(loc("#dse-query")).to_have_value("VTC 軟件工程")
        expect(row.locator(".dse-details[open]")).to_have_count(1)
        open_help("dse")
        body = action("[data-guide-body]")
        first = body.inner_text()
        activate(action("[data-guide-mode=terms]"))
        assert body.inner_text() != first
        if mobile:
            guide.evaluate("""el=>{
              const elements=[...el.querySelectorAll('button,p,dd,dt,h2,h3')];
              const sizes=elements.map(e=>parseFloat(getComputedStyle(e).fontSize));
              elements.forEach((e,i)=>e.style.fontSize=2*sizes[i]+'px');
            }""")
        fit()
        activate(action("[data-guide-mode=steps]"))
        activate(action("[data-guide-next]"))
        activate(action("[data-guide-back]"))
        assert body.inner_text() == first
        activate(action("[data-guide-focus]"))
        expect(guide).to_have_count(0)
        expect(loc("#dse-zh")).to_be_focused()
        expect(loc("#dse-zh")).to_be_in_viewport()
        check("中五 重播示範、詞語解釋、逐步返回及定位，成績與要求不變")

        begin("中六")
        loc("#catalog-search").fill("VTC 軟件工程")
        exit_help(open_help("catalogue"), escape=True)
        expect(loc("#catalog-search")).to_have_value("VTC 軟件工程")
        loc("#catalog-results [data-quick]").first.click()
        seconds = loc('#lesson-form [name="seconds"]')
        seconds.select_option("45")
        demo("practice")
        expect(seconds).to_have_value("45")
        loc("[data-launch]").click()
        if not loc("#typed").count():
            button("打字").click()
        draft = "我會先比較兩份資料，再找出不同的地方。"
        loc("#typed").fill(draft)
        timer = loc("#screen .timer")
        if "暫停" not in timer.inner_text():
            timer.click()
        expect(timer).to_contain_text("暫停")
        demo("interview", complete=True)
        expect(timer).to_contain_text("繼續計時")
        expect(loc("#typed")).to_have_value(draft)
        check("中六 保留選課、短練設定及作答草稿，導覽時暫停計時")
    finally:
        page.context.close()


def check_local_recording(browser, port):
    # Loopback and a simulated microphone only. No recording on the live site.
    site = f"http://127.0.0.1:{port}/"
    page = browser.new_page(viewport={"width": 390, "height": 800}, is_mobile=True,
                            has_touch=True, permissions=["microphone"], reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route("**/*", lambda route: route.continue_() if route.request.method == "GET" and
               route.request.url.startswith((site, "blob:" + site)) else route.abort())
    page.set_default_timeout(15000)
    loc = page.locator
    try:
        page.goto(site + "?shared=1")
        loc("[data-task-menu]").click()
        loc("[data-student-task=quick]").click()
        loc('#lesson-form [name="seconds"]').select_option("45")
        loc("[data-launch]").click()
        loc("[data-mode=mic]").click()
        loc("[data-action=record]").click()
        expect(loc("[data-action=stop-record]")).to_be_visible()
        page.wait_for_timeout(650)
        loc("[data-help-guide=interview]").click()
        expect(loc("dialog[data-student-guide]")).to_be_visible()
        expect(loc("[data-action=stop-record]")).to_have_count(0)
        loc("[data-guide-mode=demo]").click()
        page.go_back()
        expect(loc("dialog[data-student-guide]")).to_have_count(0)
        expect(loc("#dialog")).to_be_hidden()
        expect(loc("#screen .timer")).to_contain_text("繼續計時")
        clip = loc(".mic-panel audio")
        expect(clip).to_be_visible()
        assert clip.evaluate("async el=>(await (await fetch(el.src)).blob()).size>0")
        assert not errors, errors
        assert page.evaluate("!localStorage.length && !sessionStorage.length")
        print("PASS 390 模擬錄音時開啟指引會停錄，按瀏覽器返回保留錄音及暫停計時", flush=True)
    finally:
        page.context.close()


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(DIST))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"), args=["--disable-webgl",
                    "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"])
                try:
                    check_local_recording(browser, server.server_port)
                    for width in (320, 1366):
                        verify(browser, f"http://127.0.0.1:{server.server_port}/", width)
                finally:
                    browser.close()
        finally:
            server.shutdown()

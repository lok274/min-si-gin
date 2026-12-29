"""Automatic interview, recording reuse, narrow retry comparison and shared device exit."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import re
from threading import Thread
from playwright.sync_api import expect, sync_playwright


def verify(browser, site, width):
    page=browser.new_page(viewport={"width":width,"height":844}, locale="zh-HK", reduced_motion="reduce",
                          permissions=["microphone"], is_mobile=True, has_touch=True)
    errors=[]
    page.on("pageerror", lambda e:errors.append(str(e)))
    page.on("response", lambda r:errors.append(r.url) if r.status>=400 else None)
    page.set_default_timeout(15000)
    loc=page.locator

    def act(name):
        loc(f'[data-action="{name}"]').first.click()

    def submit(text):
        if not loc("#typed").count():
            loc("[data-mode=type]").click()
        loc("#typed").fill(text)
        act("submit")

    try:
        page.add_init_script("""{
          const urls = window.clipURLs = new Set();
          const create = URL.createObjectURL.bind(URL), revoke = URL.revokeObjectURL.bind(URL);
          URL.createObjectURL = blob => {
            const url = create(blob);
            if (blob.type.startsWith('audio')) urls.add(url);
            return url;
          };
          URL.revokeObjectURL = url => { urls.delete(url); revoke(url); };
        }""")
        page.goto(site+"?shared=1")
        for turn in range(2):
            loc("#catalog-search").fill("VTC-IT114105")
            loc("#catalog-results [data-start-course]").first.click()
            expect(loc("#interviewer-style")).to_have_value("auto")
            room,block=re.search(r"outside Room (\w+), Block (\w+)",loc(".interview-email").inner_text()).groups()
            loc("[data-step='4']").click()
            loc(f"[data-venue='{block} 座 {room} 室']").click()
            act("show-documents")
            expect(loc("[data-action=enter]")).to_be_enabled(timeout=20000)
            act("enter")
            loc("[data-mode=mic]").click()
            for _ in range(2):
                act("record")
                loc("[data-action=stop-record]").wait_for()
                page.wait_for_timeout(450)
                act("stop-record")
                loc(".mic-panel audio").wait_for()
                assert page.evaluate("clipURLs.size") == 1
            act("submit")
            assert page.evaluate("clipURLs.size") == 0
            for _ in range(4):
                act("skip")
            submit("我未試過，唔知點做。")
            title=loc(".prompt h1").inner_text()
            assert "registration system" in title and title.count("?")==1, title
            loc(".prompt details summary").filter(has_text="查看中文題意").click()
            expect(loc(".prompt details[open]")).to_contain_text("報名系統")
            for _ in range(8):
                act("skip")
            loc('[data-step="6"]').click()
            expect(loc("#report-feedback")).to_contain_text("澄清")
            assert page.evaluate("clipURLs.size") == 1
            loc("#retry-select").select_option("scenario")
            loc("#retry-buttons [data-retry-topic]:not([data-change-context])").click()
            submit("I would test the form and compare completion rates. "+"x"*920)
            assert loc(".prompt h1").inner_text().count("?")==1
            submit("I would check for differences between devices.")
            expect(loc(".comparison[open] .retry-hint")).to_contain_text("已嘗試作答")
            expect(loc(".attempt").first).to_contain_text(title)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            loc("#note-scenario").fill("練習筆記")
            page.set_viewport_size({"width":width,"height":360})
            page.wait_for_function("""() => {
                const box=document.activeElement.getBoundingClientRect();
                return document.activeElement.id==='note-scenario' && box.top>=0 && box.bottom<=visualViewport.height+1;
            }""")
            page.set_viewport_size({"width":width,"height":844})
            loc(".brand").click()
            act("confirm-exit")
            expect(loc("#catalog-search")).to_be_visible()
            assert page.evaluate("clipURLs.size===0 && !localStorage.length && !sessionStorage.length")
            expect(loc("body")).not_to_contain_text("練習筆記")
            print("PASS",width,turn+1,"shared interview, retakes, report, long answer, keyboard, cleanup",flush=True)
        assert not errors,errors
    finally:
        page.context.close()


if __name__=="__main__":
    dist=Path(__file__).resolve().parents[1]/"dist"
    with ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(dist))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=[
              "--disable-webgl","--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"])
            try:
                verify(browser,f"http://127.0.0.1:{server.server_port}/",320)
            finally:
                browser.close()
                server.shutdown()

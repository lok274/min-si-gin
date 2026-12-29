"""Run after npm run build. Uses Playwright Chromium, a synthetic mic and a local server."""
from functools import partial
from http.server import ThreadingHTTPServer
import os
from pathlib import Path
import re
import runpy
from tempfile import TemporaryDirectory
from threading import Thread

from playwright.sync_api import expect, sync_playwright

# Share the existing synthetic WAV fixture and local-only server handler.
fixtures = runpy.run_path(str(Path(__file__).with_name("search-voice-tests.py")))
DIST = fixtures["DIST"]


def exercise(pw, site, signal):
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"), args=[
        "--disable-webgl", "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream",
        "--use-file-for-fake-audio-capture=" + str(signal)
    ])
    errors = []
    def local_only(route):
        request = route.request
        if request.method == "GET" and request.url.startswith((site, "blob:" + site)):
            route.continue_()
        else:
            errors.append("Blocked " + request.url)
            route.abort()

    def new_page():
        page = browser.new_page(viewport={"width": 390, "height": 844}, locale="zh-HK",
                                is_mobile=True, has_touch=True, reduced_motion="reduce",
                                service_workers="block", permissions=["microphone"])
        page.set_default_timeout(9000)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda response: errors.append(response.url) if response.status >= 400 else None)

        page.context.route("**/*", local_only)
        loc = page.locator
        timer = loc(".timer")
        status = loc("#speech-status")
        clip = loc(".mic-panel audio")
        badge = loc("#timer-mic-state")
        recording = loc("[data-action=stop-record]")

        return page, loc, timer, status, clip, badge, recording

    page, loc, timer, status, clip, badge, recording = new_page()

    def action(name):
        loc(f'[data-action="{name}"]').first.click()

    def tool(name):
        if not loc(".question-tools[open]").count():
            loc(".question-tools summary").click()
        action(name)

    def mode(name):
        loc(f'[data-mode="{name}"]').click()

    def arrive(code):
        page.goto(site + "?shared=1")
        loc("#catalog-search").fill(code)
        loc("#catalog-results [data-start-course]").first.click()
        loc("#interviewer-style").select_option("timed")
        room, block = re.search(r"outside Room (\w+), Block (\w+)", loc(".interview-email").inner_text()).groups()
        loc('[data-step="4"]').click()
        loc(f'[data-venue="{block} 座 {room} 室"]').click()
        action("show-documents")
        expect(loc("[data-action=enter]")).to_be_enabled(timeout=15000)
        action("enter")
        expect(timer).to_contain_text("暫停")

    def remaining():
        return int(timer.inner_text().split(" ")[0])

    def recorded_size():
        return clip.evaluate("async audio => (await (await fetch(audio.src)).blob()).size")

    def background(hidden):
        # Headless tabs can all report visible, so explicitly drive the handler.
        page.evaluate("""hidden => {
          if (hidden) Object.defineProperty(document, 'hidden', {configurable:true, value:true});
          else delete document.hidden;
          document.dispatchEvent(new Event('visibilitychange'));
        }""", hidden)

    try:
        print("Chromium", browser.version, flush=True)
        arrive("IT114105")
        for dialog in ("reference", "clarify"):
            tool(dialog)
            expect(timer).to_contain_text("繼續計時")
            before = timer.text_content()
            page.wait_for_timeout(1100)
            assert timer.text_content() == before
            action("close")
            action("timer")
        print("PASS reading both the course card and clarification pauses the countdown", flush=True)

        action("timer")
        page.clock.install()
        action("timer")
        # Advance the idle part with the browser clock. The real 45 s
        # countdown is covered separately in training-tests.py.
        page.clock.run_for((remaining() - 5) * 1000)
        page.evaluate("""() => {
          const request = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
          const probe = window.probe = {pending:false, deny:false, starts:0, stops:0, streams:[]};
          navigator.mediaDevices.getUserMedia = async (...args) => {
            if (probe.deny) throw new DOMException("Permission denied", "NotAllowedError");
            if (probe.pending) {
              probe.pending = false;
              await new Promise(resolve => { probe.grant = resolve; });
            }
            const stream = await request(...args);
            probe.streams.push(stream);
            return stream;
          };
          for (const method of ['start', 'stop']) {
            const original = MediaRecorder.prototype[method];
            MediaRecorder.prototype[method] = function (...args) {
              probe[method + 's']++;
              return original.apply(this, args);
            };
          }
        }""")
        mode("mic")
        page.evaluate("probe.pending = true")
        before = remaining()
        action("record")
        expect(timer).to_be_disabled()
        page.clock.run_for(7000)
        expect(timer).to_contain_text("不計時")
        assert page.evaluate("probe.starts") == 0
        page.evaluate("probe.grant()")
        recording.wait_for()
        assert abs(remaining() - before) <= 1
        expect(badge).to_have_text("咪已開啟")
        # Capture real audio before advancing the remaining virtual seconds.
        # Avoid racing a 5 s assertion timeout against exactly 5 s of virtual time.
        page.wait_for_timeout(800)
        page.clock.run_for(remaining()*1000 + 1)
        expect(timer).to_have_text("時間到 · 重設")
        clip.wait_for()
        expect(badge).to_have_text("咪已關閉")
        expect(status).to_contain_text("不會自動交卷")
        assert page.evaluate("[probe.starts,probe.stops]") == [1, 1]
        expect(loc(".scene-header")).to_contain_text("1 /")
        old_size = recorded_size()
        assert old_size > 0
        print("PASS permission wait is free, deadline stops once without submission", flush=True)

        page.evaluate("probe.pending = true")
        action("record")
        expect(status).to_be_empty()
        action("cancel-record-request")
        page.evaluate("probe.grant()")
        page.wait_for_function("probe.streams.length === 2 && probe.streams[1].getTracks()[0].readyState === 'ended'")
        assert page.evaluate("probe.starts") == 1
        page.evaluate("probe.deny = true")
        action("record")
        expect(loc(".mic-error")).to_contain_text("權限")
        assert recorded_size() == old_size
        page.evaluate("probe.deny = false")
        action("record")
        recording.wait_for()
        assert 44 <= remaining() <= 45
        expect(status).to_be_empty()
        expect(loc(".mic-panel")).not_to_contain_text("90 秒")
        page.wait_for_timeout(1300)
        action("timer")
        clip.wait_for()
        expect(timer).to_contain_text("繼續計時")
        expect(badge).to_have_text("咪已關閉")
        action("timer")
        expect(timer).to_contain_text("暫停計時")
        expect(badge).to_have_text("咪已關閉")
        assert page.evaluate("[probe.starts,probe.stops]") == [2, 2]
        print("PASS delayed cancellation, denial, full retake and timer-only resume", flush=True)

        clip.evaluate("audio => audio.play()")
        page.wait_for_function("document.querySelector('audio').currentTime > 0")
        background(True)
        assert clip.evaluate("audio => audio.paused")
        expect(timer).to_contain_text("繼續計時")
        background(False)
        action("record")
        recording.wait_for()
        page.wait_for_timeout(650)
        background(True)
        clip.wait_for()
        expect(badge).to_have_text("咪已關閉")
        assert page.evaluate("probe.streams.every(s=>s.getTracks().every(t=>t.readyState==='ended'))")
        background(False)
        action("submit")
        expect(loc(".scene-header")).to_contain_text("2 /")
        mode("mic")
        action("record")
        recording.wait_for()
        page.wait_for_timeout(600)
        mode("type")
        expect(loc("#typed")).to_be_visible()
        mode("mic")
        assert recorded_size() > 0
        action("record")
        recording.wait_for()
        page.wait_for_timeout(600)
        action("previous")
        expect(loc(".scene-header")).to_contain_text("1 /")
        action("submit")
        expect(loc(".scene-header")).to_contain_text("2 /")
        assert recorded_size() > 0
        assert page.evaluate("localStorage.length") == 0
        print("PASS hidden tab, offline playback, mode changes and question navigation retain clips", flush=True)

        arrive("JS8507")
        for _ in range(15):
            if loc(".interview-activity").count():
                break
            action("skip")
        expect(loc(".interview-activity")).to_contain_text("45")
        assert not re.search(r"一分鐘|one.minute|about a minute", loc("#screen").inner_text(), re.I)
        print("PASS demonstration duration follows the interview limit", flush=True)

        for seconds, language in [(30, "yue"), (45, "en"), (60, "cmn"), (90, "en")]:
            # A separate classroom visit uses a native clock, not the clock we
            # advanced while testing permission delays in the interview.
            page.close()
            page, loc, timer, status, clip, badge, recording = new_page()
            page.goto(site + "?shared=1")
            loc("#catalog-search").fill("JS8507")
            if not loc("#catalog-results .tile-more").first.evaluate("e=>e.open"):
                loc("#catalog-results .tile-more summary").first.click()
            loc("#catalog-results [data-teacher]").first.click()
            loc("#lesson-form [name=topic]").select_option("practical")
            loc("#lesson-form [name=lang]").select_option(language)
            loc("#lesson-form [name=seconds]").select_option(str(seconds))
            expect(loc("#lesson-brief .interview-activity")).to_contain_text(str(seconds))
            loc("[data-launch]").click()
            page.goto(loc("#lesson-link").input_value())
            action("join-lesson")
            expect(loc(".interview-activity")).to_contain_text(str(seconds))
            assert not re.search(r"一分鐘|one.minute|about a minute", loc("#screen").text_content(), re.I)
            assert seconds - 1 <= remaining() <= seconds
            mode("mic")
            action("record")
            recording.wait_for()
            page.wait_for_timeout(600)
            action("stop-record")
            clip.wait_for()
            action("record")
            recording.wait_for()
            assert seconds - 1 <= remaining() <= seconds
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.wait_for_timeout(500)
            action("stop-record")
            clip.wait_for()
            assert recorded_size()>0
        assert not errors, errors
        print("PASS teacher previews, linked lessons and retakes at 30/45/60/90 seconds", flush=True)
    finally:
        if errors:
            print("Browser errors:", errors, flush=True)
        browser.close()


if __name__ == "__main__":
    assert (DIST / "index.html").is_file(), "Run npm run build first"
    with TemporaryDirectory() as temp:
        signal = Path(temp) / "timer-microphone.wav"
        fixtures["write_signal"](signal)
        with ThreadingHTTPServer(("127.0.0.1", 0), partial(fixtures["Handler"], directory=str(DIST))) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                with sync_playwright() as playwright:
                    exercise(playwright, f"http://127.0.0.1:{server.server_port}/", signal)
            finally:
                server.shutdown()

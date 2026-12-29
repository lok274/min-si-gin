"""Run after npm run build with Python Playwright and Chromium.

Set CHROMIUM_PATH for a separate Chromium installation. Only a generated
test signal is recorded. No hardware microphone or external server is used.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import random
import re
import struct
from tempfile import TemporaryDirectory
from threading import Thread
from urllib.parse import urlparse
import wave

from playwright.sync_api import expect, sync_playwright

DIST = Path(__file__).resolve().parents[1] / "dist"


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


def write_signal(path):
    rng = random.Random(1)
    with wave.open(str(path), "wb") as wav:
        wav.setparams((1, 2, 48000, 0, "NONE", "not compressed"))
        # One second before the first sound and a two-second internal pause.
        for seconds, amplitude in [(1, 0), (2, 0.30), (2, 0), (4, 0.15)]:
            samples = (int(rng.uniform(-amplitude, amplitude) * 32767)
                       for _ in range(seconds * 48000))
            wav.writeframes(b"".join(struct.pack("<h", sample) for sample in samples))


def settle(page):
    page.wait_for_selector("#screen:not([data-scene-motion])")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.viewport_size


def action(page, name):
    page.locator(f'[data-action="{name}"]').first.click()


def search_tests(page):
    loc = page.locator
    search = loc("#catalog-search")
    count = loc("#catalog-count")
    year = loc("#catalog-year")

    def query(text, expected):
        search.fill(text)
        expect(count).to_contain_text(f"共 {expected} 個" if expected else "搵唔到")

    search.wait_for()
    for width in [320, 375, 390, 540, 768]:
        page.set_viewport_size({"width": width, "height": 844})
        settle(page)
    page.set_viewport_size({"width": 390, "height": 844})
    for text, total in [("港大", 60), ("中文大學", 73), ("VTC課程", 112), ("IVE", 112),
                        ("理大護理", 2), ("PolyU nursing", 2),
                        ("SSSDP2026/27", 32), ("SSSDP 2026/27", 32)]:
        query(text, total)
    expect(search).to_be_focused()
    expect(year).to_have_value("2026/27")
    query("SSSDP", 94)
    expect(year).to_have_value("")
    year.select_option("2027/28")
    query("SSSDP 2026/27", 0)
    expect(year).to_have_value("2027/28")
    loc('[data-year-switch="2026/27"]').click()
    expect(year).to_have_value("2026/27")
    expect(search).to_have_value("SSSDP")
    expect(count).to_contain_text("共 32 個")
    query("SSSDP 2027/28", 0)
    loc("[data-catalog-query=keep-year]").click()
    expect(count).to_contain_text("共 32 個")
    action(page, "reset-catalogue")
    action(page, "toggle-filters")
    loc("#catalog-interview").select_option("group")
    expect(count).to_contain_text("共 42 個")
    query("香港理工大學", 8)
    query("港大", 0)
    loc("[data-catalog-query=clear-filters]").click()
    expect(count).to_contain_text("共 60 個")
    action(page, "reset-catalogue")
    action(page, "toggle-filters")
    loc('[data-catalog-query="小組面試"]').click()
    expect(count).to_contain_text("共 42 個")
    action(page, "reset-catalogue")
    query("IT114105", 2)
    print("PASS search, year conflicts, interview filters, reset and five widths", flush=True)


def arrive(page):
    loc = page.locator
    loc("#catalog-results [data-start-course]").first.click()
    settle(page)
    room, block = re.search(r"outside Room (\w+), Block (\w+)", loc(".interview-email").inner_text()).groups()
    loc('[data-step="4"]').click()
    settle(page)
    loc(f'[data-venue="{block} 座 {room} 室"]').click()
    action(page, "show-documents")
    settle(page)
    expect(loc("[data-action=enter]")).to_be_enabled(timeout=15000)
    action(page, "enter")
    settle(page)


def ask_for_time(page):
    if not page.locator(".question-tools[open]").count():
        page.locator(".question-tools summary").click()
    action(page, "think")
    expect(page.locator("#speech-status")).to_contain_text("咪高峰已停止")
    expect(page.locator("[data-action=stop-record]")).to_have_count(0)


def voice_tests(page):
    loc = page.locator
    # Keep real browser MediaRecorder and Web Audio. Delay one permission
    # response and observe both recording starts and release of native tracks.
    page.evaluate("""() => {
      const probe = window.micProbe = {starts: 0, streams: [], hold: false};
      const request = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
      navigator.mediaDevices.getUserMedia = async (...args) => {
        if (probe.hold) {
          probe.hold = false;
          await new Promise(resolve => { probe.grant = resolve; });
        }
        const stream = await request(...args);
        probe.streams.push(stream);
        return stream;
      };
      const start = MediaRecorder.prototype.start;
      MediaRecorder.prototype.start = function (...args) {
        probe.starts++;
        return start.apply(this, args);
      };
    }""")

    def released(total_streams, starts):
        page.wait_for_function("""n => micProbe.streams.length === n && micProbe.streams.every(
          stream => stream.getAudioTracks().length && stream.getAudioTracks().every(
            track => track.readyState === 'ended'))""", arg=total_streams)
        assert page.evaluate("micProbe.starts") == starts, "Unexpected MediaRecorder start"
        expect(loc("#voice-meter")).to_have_count(0)

    loc("[data-mode=mic]").click()
    action(page, "record")
    loc("#voice-meter").wait_for()
    # Follow the two bursts instead of relying on an exact start-up delay.
    for condition in ["> 0.15", "< 0.03", "> 0.15"]:
        page.wait_for_function(f"document.querySelector('#voice-meter').value {condition}")
    page.wait_for_timeout(1100)
    ask_for_time(page)
    loc(".mic-panel audio").wait_for()
    released(1, 1)
    bars = loc(".voice-wave line")
    expect(bars).to_have_count(60)
    heights = bars.evaluate_all("lines => lines.map(l => Number(l.getAttribute('y1')))")
    assert min(heights) < 12 and max(heights) >= 22, heights
    duration, delay, pauses = loc(".voice-feedback dd").all_inner_texts()
    seconds = float(re.search(r"[\d.]+", duration).group())
    wait = float(re.search(r"[\d.]+", delay).group())
    assert 5 <= seconds <= 9 and 0.5 <= wait <= 1.5 and pauses == "1 次", (duration, delay, pauses)
    settle(page)
    action(page, "submit")
    settle(page)
    action(page, "previous")
    settle(page)
    expect(bars).to_have_count(60)
    expect(loc(".voice-feedback dd")).to_have_text([duration, delay, pauses])
    print("PASS live meter, pause via 請老師稍等, playback and saved waveform:",
          duration, delay, pauses, flush=True)

    action(page, "submit")
    settle(page)
    loc("[data-mode=mic]").click()
    page.evaluate("micProbe.hold = true")
    action(page, "record")
    expect(loc(".mic-panel")).to_contain_text("允許咪高峰")
    page.wait_for_function("typeof micProbe.grant === 'function'")
    ask_for_time(page)
    expect(loc("[data-action=record]")).to_be_enabled()
    page.evaluate("micProbe.grant()")
    released(2, 1)
    expect(loc(".mic-panel audio, .voice-feedback, [data-action=stop-record]")).to_have_count(0)
    expect(loc("[data-action=submit]")).to_be_disabled()
    print("PASS 請老師稍等 during permission request, late stream released without recording", flush=True)

    # The stale response must not block a new deliberate recording.
    action(page, "record")
    loc("#voice-meter").wait_for()
    page.wait_for_timeout(600)
    action(page, "stop-record")
    loc(".mic-panel audio").wait_for()
    released(3, 2)
    expect(loc(".voice-feedback")).to_contain_text("錄音較短")
    expect(loc(".voice-feedback dd")).to_have_count(1)
    print("PASS fresh recording, explicit stop and short-sample fallback", flush=True)


def exercise(pw, address, wav_path):
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"), args=[
        "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream",
        "--disable-webgl", "--use-file-for-fake-audio-capture=" + str(wav_path)
    ])
    try:
        page = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True,
                                has_touch=True, locale="zh-HK", permissions=["microphone"],
                                reduced_motion="reduce")
        page.set_default_timeout(8000)
        errors, requests = [], []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda response: errors.append(response.url) if response.status >= 400 else None)
        page.on("request", lambda request: requests.append((request.method, request.url)))
        print("Chromium", browser.version, flush=True)
        page.goto(address)
        search_tests(page)
        arrive(page)
        voice_tests(page)
        assert not errors, errors
        assert all(method == "GET" and (urlparse(url).hostname == "127.0.0.1"
                   or urlparse(url).scheme in ("blob", "data")) for method, url in requests), requests
    finally:
        browser.close()


if __name__ == "__main__":
    assert (DIST / "index.html").is_file(), "Run npm run build first"
    with TemporaryDirectory() as temp:
        signal = Path(temp) / "test-microphone.wav"
        write_signal(signal)
        with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(DIST))) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                with sync_playwright() as playwright:
                    exercise(playwright, f"http://127.0.0.1:{server.server_port}/", signal)
            finally:
                server.shutdown()

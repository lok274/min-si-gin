"""Shared test harness for Stage 38D–F. Only same-site GETs, isolated browser profiles."""
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


@contextmanager
def student(browser, site, width, height=None, *, shared=True, fake_mic=False):
    if fake_mic:
        assert site.startswith("http://127.0.0.1:")
    phone = width <= 820
    page = browser.new_page(viewport={"width": width, "height": height or (645 if width == 320 else 790)},
                            locale="zh-HK", has_touch=phone, is_mobile=phone,
                            permissions=["microphone"] if fake_mic else [], reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    def handle(route):
        req = route.request
        if req.method == "GET" and req.url.startswith((site, "blob:" + site)):
            return route.continue_()
        errors.append(req.method + " " + req.url)
        route.abort()
    page.route("**/*", handle)
    page.set_default_timeout(12000)
    def check(label):
        assert not errors, errors
        if shared:
            assert page.evaluate("!localStorage.length && !sessionStorage.length")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        assert page.locator("dialog[open]").evaluate_all("ds=>ds.every(d=>d.scrollWidth<=d.clientWidth+1)")
        print("PASS", width, label, flush=True)
    try:
        page.goto(site + ("?shared=1" if shared else ""))
        expect(page.locator("[data-task-menu]")).to_be_visible()
        yield page, check
        assert not errors, errors
    finally:
        page.context.close()


def tool(page, tab):
    expect(page.locator("[data-planner-home]")).to_be_visible()
    if not page.locator(".other-tools[open]").count() and page.locator(f".home-grid [data-planner={tab}]").count():
        page.locator(".other-tools summary").click()
    page.locator(f".planner-home [data-planner={tab}]").click()
    expect(page.locator(f"[data-planning={tab}]:not([aria-busy])")).to_be_attached()


def close(page):
    page.locator('#dialog .dialog-head [data-action="close"]').click()
    expect(page.locator("#dialog")).to_be_hidden()


def task(page, key):
    page.locator("[data-task-menu]").click()
    page.locator(f"[data-student-task={key}]").click()


def activity_mode(page, *, compare=False):
    # Use the full task menu to explore unrelated tools across years.
    page.locator("[data-audience=teacher]").click()
    task(page, "activity")
    expect(page.locator("[data-planning=junior]:not([aria-busy])")).to_be_visible()
    if compare:
        page.locator("[data-j-activity-mode]").click()
    expect(page.locator(".jr-task b")).to_have_text("比較活動" if compare else "試活動")


def run(verify, *, widths=(320, 390, 412, 1366), local=None):
    dist = Path(__file__).resolve().parents[1] / "dist"
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(dist))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        site = f"http://127.0.0.1:{server.server_port}/"
        try:
            with sync_playwright() as pw:
                args = ["--disable-webgl"]
                if local:
                    args += ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"]
                browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"), args=args)
                try:
                    if local:
                        local(browser, site)
                    for width in widths:
                        verify(browser, site, width)
                finally:
                    browser.close()
        finally:
            server.shutdown()

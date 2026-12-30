"""Stage 20–21. Exercise target comparisons, school sharing and rendered QR codes."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit
import io
import os
import json

from playwright.sync_api import expect, sync_playwright
from PIL import Image
import zxingcpp

DIST = Path(os.getenv("DIST_DIR", Path(__file__).resolve().parents[1] / "dist"))


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


def verify(browser, site, width):
    page = browser.new_page(viewport={"width": width, "height": 820}, locale="zh-HK",
                            reduced_motion="reduce", service_workers="block",
                            is_mobile=width < 600, has_touch=width < 600)
    page.set_default_timeout(9000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)

    def local(route):
        r = route.request
        if r.method == "GET" and r.url.startswith((site, "blob:" + site.rsplit("/", 2)[0])):
            return route.continue_()
        errors.append((r.method, r.url))
        route.abort()

    page.context.route("**/*", local)
    loc = page.locator

    def step(section):
        loc(f".jr-steps [data-j-step={section}]").click()

    def grid(key):
        loc(f"[data-grid-action={key}]").click()

    def confirm(selector):
        dialogs = []

        def yes(d):
            dialogs.append(d.message)
            d.accept()

        page.once("dialog", yes)
        loc(selector).first.click()
        assert len(dialogs) == 1

    def fit():
        assert loc("dialog").evaluate("d=>d.scrollWidth<=d.clientWidth+1"), width
        assert loc("body").evaluate("b=>b.scrollWidth<=innerWidth+1"), width
        assert not errors, errors

    try:
        page.goto(site + "?name=PRIVATE&result=PRIVATE#PRIVATE")
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        loc(".planner-home [data-planner=junior]").click()
        step("compare")
        loc("[data-j-example]").click()
        assert loc("[data-j-total] .jr-counters b").all_text_contents() == ["90", "9", "326", "6", "82", "17", "326", "6"]
        expect(loc("[data-j-shift=loss]")).to_contain_text("9 個")
        expect(loc("[data-j-shift=gain]")).to_contain_text("1 個")
        loc("[data-j-shift=loss]").click()
        expect(loc("[data-j-tally]")).to_contain_text("第 1 / 2")
        loc("[data-j-next]").click()
        expect(loc("[data-j-next]")).to_be_disabled()
        expect(loc(".jr-list article")).to_have_count(1)
        loc("[data-j-shift=gain]").click()
        expect(loc(".jr-list")).to_contain_text("JS8007")
        loc("[data-j-target=JS8007]").click()
        expect(loc("#jr-course")).to_have_value("JS8007")
        loc("[data-j-chart] summary").click()
        expect(loc("[data-j-chart] progress")).to_have_count(22)
        loc("[data-j-field=醫療及健康]").click()
        expect(loc("[data-j-region]")).to_have_value("醫療及健康")
        fit()
        loc("[data-j-example-course=JS1801]").click()
        first = loc('[data-j-combination="0"]')
        reserve = loc('[data-j-combination="1"]')
        first.locator("[data-j-block=chem]").select_option("closed")
        result = loc("[data-j-reference] [data-j-result]").first
        expect(result).to_contain_text("目前未能安排")
        expect(result).not_to_contain_text("已選齊")
        loc('[data-j-suggest="0"]').click()
        expect(loc("[data-j-proposals]")).to_contain_text("找不到合適方案")
        first.locator("[data-j-block=chem]").select_option("2")
        loc('[data-j-suggest="1"]').click()
        expect(loc(".jr-proposal").first).to_contain_text("1 次改動")
        expect(loc(".jr-proposal").first).to_contain_text("加入化學")
        confirm("[data-j-adopt]")
        expect(reserve.locator("[data-j-remove=chem]")).to_be_visible()
        loc("#jr-course").select_option("JS1202")
        loc('[data-j-suggest="0"]').click()
        expect(loc("[data-j-proposals]")).to_contain_text("另有條件")
        expect(loc("[data-j-adopt]")).to_have_count(0)
        print("PASS", width, "431 examples, changes, fields, targets, manual conflict and conditional review", flush=True)
        step("school")
        grid("example")
        loc("[data-grid-query]").fill("ICT")
        expect(loc(".jr-grid-cells fieldset:visible")).to_have_count(1)
        loc("[data-grid-all]").click()
        expect(loc(".jr-grid-cells fieldset:visible")).to_have_count(24)
        loc(".jr-grid-editor [name=max]").select_option("2")
        loc('.jr-grid-editor [name=bio][value="2"]').check()
        fit()
        confirm(".jr-grid-editor [type=submit]")
        expect(first.locator("[data-j-block=bio]")).to_have_value("3")
        first.locator("[data-j-block=bio]").select_option("2")
        expect(first.locator(".jr-warning")).to_contain_text("同在第 2 欄")
        first.locator("[data-j-arrange]").click()
        expect(first.locator("[data-j-block=bio]")).to_have_value("3")
        first.locator("[data-j-ext]").select_option("M2")
        expect(first.locator("[data-j-block=M2]")).to_have_value("1")
        loc("[data-j-backup]").click()
        expect(loc("[data-j-backup-options] [data-j-adopt]").first).to_be_visible()
        confirm("[data-j-backup-options] [data-j-adopt]")
        expect(reserve.locator("[data-j-remove]")).to_have_count(2)
        expect(reserve.locator(".jr-warning")).to_contain_text("未見同欄重複")
        fit()
        step("school")
        with page.expect_download() as info:
            grid("export")
        raw = info.value.path().read_bytes()
        exported = json.loads(raw)
        assert exported["slots"]["bio"] == ["2", "3"] and exported["max"] == 2
        assert set(exported) == {"slots", "min", "max", "version"}
        grid("share")
        shared = loc("[data-grid-share] input").input_value()
        link = urlsplit(shared)
        assert link.query == "shared=1" and "PRIVATE" not in shared and link.fragment.startswith("school=")
        qr = loc(".jr-grid-qr svg")
        qr.scroll_into_view_if_needed()
        decoded = zxingcpp.read_barcode(Image.open(io.BytesIO(qr.screenshot())).convert("RGB"))
        assert decoded and decoded.text == shared
        fit()
        if width == 390:
            confirm("[data-grid-action=off]")
            file = loc("[data-grid-input]")
            file.set_input_files({"name":"bad.json", "mimeType":"application/json", "buffer":b'{"version":7}'})
            expect(loc("[data-grid-notice]")).to_contain_text("未能讀取")
            expect(loc("[data-grid-action=share]")).to_have_count(0)
            file.set_input_files({"name":"good.json", "mimeType":"application/json", "buffer":raw})
            expect(loc("[data-grid-notice]")).to_contain_text("已讀取檔案")
            loc(".jr-grid-editor [type=submit]").first.click()
            expect(first.locator("[data-j-block=bio]")).to_have_value("3")
            step("school")
            grid("share")
            expect(loc("[data-grid-share] input")).to_have_value(shared)
        page.goto(shared)
        expect(loc("#shared-device")).to_be_disabled()
        expect(loc(".jr-school-status")).to_contain_text("從分享連結載入")
        expect(loc("[data-j-add][aria-pressed=true]")).to_have_count(0)
        loc("[data-j-offered]").check()
        expect(loc("[data-j-subject]")).to_have_count(12)
        loc("[data-j-all]").click()
        expect(loc("[data-j-subject]")).to_have_count(22)
        for id in ["bio","chem","phy"]:
            loc(f'[data-j-add={id}][data-j-plan="0"]').click()
        expect(loc("[data-j-message]")).to_contain_text("超出")
        step("compare")
        expect(first.locator(".jr-warning")).to_contain_text("選修數目須為 2 科")
        expect(loc("[data-audience=choose]")).to_have_attribute("aria-pressed", "true")
        expect(loc("[data-next-steps=plan]")).to_contain_text("目前未能安排")
        expect(loc("[data-j-reference],[data-j-analysis]")).to_have_count(0)
        page.reload()
        expect(loc(".jr-school-status")).to_contain_text("從分享連結載入")
        expect(loc("[data-j-add][aria-pressed=true]")).to_have_count(0)
        assert page.evaluate("() => localStorage.length===0 && sessionStorage.length===0")
        page.goto(site + "?shared=1&test=invalid#school=1")
        expect(loc(".jr-school-status")).to_contain_text("分享連結無效")
        fit()
        print("PASS", width, "school alternatives, M2, JSON, QR decoding, reload, privacy and malformed links", flush=True)
    finally:
        page.context.close()


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(StaticFiles, directory=str(DIST))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"), args=["--disable-webgl"])
            try:
                for width in (390, 320, 1366):
                    verify(browser, f"http://127.0.0.1:{server.server_port}/", width)
            finally:
                browser.close()
                server.shutdown()

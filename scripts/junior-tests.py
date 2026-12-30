"""Exercise the junior subject explorer on the built site with disposable browser profiles."""
import io
import unicodedata
from pypdf import PdfReader
from datetime import datetime, timezone
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

DIST = Path(__file__).resolve().parents[1] / "dist"


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


def verify(browser, site, width):
    page = browser.new_page(viewport={"width": width, "height": 800}, locale="zh-HK",
                            timezone_id="Asia/Hong_Kong", reduced_motion="reduce",
                            is_mobile=width < 600, has_touch=width < 600, service_workers="block")
    page.clock.set_fixed_time(datetime(2026, 12, 26, 8, 0, tzinfo=timezone.utc))
    page.set_default_timeout(7000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)

    def local_get(route):
        r = route.request
        if r.method == "GET" and r.url.startswith(site):
            return route.continue_()
        errors.append((r.method, r.url))
        route.abort()

    page.context.route("**/*", local_get)
    loc = page.locator
    home = loc(".planner-home [data-planner=junior]")
    cards = loc("[data-j-subject]")
    basket = loc("[data-j-basket]")
    primary = loc('[data-j-combination="0"]')
    reserve = loc('[data-j-combination="1"]')
    warning = primary.locator(".jr-warning")
    reference = loc("[data-j-reference]")

    def step(name):
        loc(f"[data-j-step={name}]").first.click()

    def choose(subject, plan, pressed=True):
        btn = loc(f'[data-j-add="{subject}"][data-j-plan="{plan}"]')
        btn.click()
        expect(btn).to_have_attribute("aria-pressed", str(pressed).lower())

    def stored():
        return page.evaluate("() => [Object.entries(localStorage), Object.entries(sessionStorage)]")

    def empty():
        expect(loc('[data-j-grade="3"]')).to_have_attribute("aria-pressed", "true")
        step("pick")
        expect(loc("#jr-query")).to_have_value("")
        expect(loc("[data-j-add][aria-pressed=true]")).to_have_count(0)
        step("compare")
        expect(loc("[data-j-example]")).to_be_visible()
        expect(loc("[data-j-remove]")).to_have_count(0)
        expect(loc("[data-j-progress]")).to_have_text("0 / 4")
        for ext in ("0", "1"):
            expect(loc(f'[data-j-ext="{ext}"]')).to_have_value("")
        fits()

    def fits():
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), width
        assert loc("dialog").evaluate("d => d.scrollWidth <= d.clientWidth + 1"), width
        assert not errors, errors

    def confirm(selector, phrase):
        prompts = []

        def accept(dialog):
            prompts.append((dialog.type, dialog.message))
            dialog.accept()

        page.once("dialog", accept)
        loc(selector).click()
        assert len(prompts) == 1 and prompts[0][0] == "confirm" and phrase in prompts[0][1], prompts

    try:
        page.goto(site)
        expect(home).to_be_hidden()
        initial = stored()
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        expect(home).to_be_visible()
        home.click()
        if width == 390:
            expect(loc(".jr-guide")).to_have_attribute("href", "./Junior-Subject-Guide.pdf")
            res = page.request.get(site + "Junior-Subject-Guide.pdf")
            assert res.status == 200 and res.headers["content-type"].startswith("application/pdf")
            assert len(PdfReader(io.BytesIO(res.body())).pages) == 4
        expect(loc(".jr-basics")).to_contain_text("4 科核心")
        for grade, year in ((1, "中一"), (2, "中二")):
            loc(f'[data-j-grade="{grade}"]').click()
            expect(loc("dialog")).to_be_hidden()
            expect(loc("[data-audience][aria-pressed=true]")).to_have_text(year)
            expect(loc("[data-fair-open=interests]")).to_be_visible()
            loc("[data-audience=teacher]").click()
            loc(".other-tools > summary").click()
            home.click()
            step("intro")
        expect(loc("[data-j-grade][aria-pressed=true]")).to_have_text("中三")
        expect(loc(".jr-lead h3")).to_contain_text("後備")
        fits()

        step("pick")
        expect(cards).to_have_count(22)
        expect(loc("[data-j-subject=apl]")).to_contain_text("乙類")
        expect(loc("[data-j-subject=lang]")).to_contain_text("丙類")
        loc("#jr-query").fill("實驗")
        assert cards.count() >= 3
        loc("#jr-query").fill("")
        loc(".jr-more summary").click()
        loc("#jr-group").select_option("科學教育")
        expect(cards).to_have_count(3)
        loc("#jr-query").fill("ＢＩＯＬＯＧＹ")
        loc("#jr-area").select_option("醫療及健康")
        expect(cards).to_have_count(1)
        expect(cards.locator("h4")).to_have_text("生物")
        cards.locator("summary").click()
        expect(cards.locator(".jr-try")).to_be_visible()
        expect(cards.locator("a")).to_have_attribute("rel", "noopener noreferrer")
        fits()
        choose("bio", 0)
        choose("bio", 1)
        loc("#jr-area").select_option("商業及金融")
        expect(cards).to_have_count(0)
        loc("[data-j-all]").click()
        expect(cards).to_have_count(22)
        expect(loc("#jr-query")).to_have_value("")
        expect(loc("#jr-area")).to_have_value("")
        expect(loc("#jr-group")).to_have_value("")
        choose("chem", 0)
        choose("econ", 1)
        expect(basket).to_contain_text("首選 2/3")
        expect(basket).to_contain_text("後備 2/3")

        if width == 390:
            choose("food", 1)
            choose("living", 1, False)
            expect(loc("[data-j-message]")).to_contain_text("科技與生活只算一科")
            choose("art", 1, False)
            expect(loc("[data-j-message]")).to_contain_text("最多放三科")
            choose("food", 1, False)
            loc("#jr-query").fill("biology")
            cards.locator("summary").click()
            cards.locator("[data-j-explore]").click()
            expect(loc(".guide [name=areas]:checked")).to_have_count(2)
            expect(loc("[data-guide-result]").first).to_be_visible()
            loc("dialog .tool-switch > summary").click()
            loc("dialog .planner-nav [data-planner=junior]").click()
            expect(loc("#jr-query")).to_have_value("biology")
            expect(basket).to_contain_text("生物、化學")
        fits()

        step("compare")
        expect(loc("[data-j-diff]")).to_contain_text("兩邊都選了 生物")
        expect(loc("[data-j-diff]")).to_contain_text("只在後備 經濟")
        expect(loc(".jr-reference")).to_contain_text("2027/28")
        primary.locator("[data-j-block=bio]").select_option("1")
        primary.locator("[data-j-block=chem]").select_option("1")
        expect(warning).to_contain_text("生物、化學同在第 1 欄")
        primary.locator("[data-j-block=chem]").select_option("closed")
        expect(warning).to_contain_text("未開辦")
        primary.locator("[data-j-block=chem]").select_option("2")
        expect(warning).to_contain_text("未見同欄重複")
        expect(reserve.locator("[data-j-block=bio]")).to_have_value("")
        fits()

        loc("[data-j-example-course=JS1801]").click()
        expect(reference).to_contain_text("須同時修讀生物和化學")
        covered = reference.locator("[data-j-result=covered]")
        missing = reference.locator("[data-j-result=missing]")
        expect(covered).to_contain_text("首選")
        expect(covered).to_contain_text("已選齊")
        expect(missing).to_contain_text("後備")
        expect(missing).to_contain_text("還需選化學")
        expect(reference).to_contain_text("不能判斷入學資格")
        expect(reference.locator('a[href$="/JS1801/"]')).to_have_attribute("rel", "noopener noreferrer")
        loc("[data-j-example-course=JS4733]").click()
        expect(missing).to_have_count(2)
        expect(missing.first).to_contain_text("還需選 M1 或 M2")
        primary.locator("[data-j-ext]").select_option("M1")
        expect(covered).to_contain_text("首選")
        expect(missing).to_contain_text("後備")
        primary.locator("[data-j-block=M1]").select_option("1")
        expect(warning).to_contain_text("生物、M1同在第 1 欄")
        primary.locator("[data-j-ext]").select_option("M2")
        expect(primary.locator("[data-j-block=M1]")).to_have_count(0)
        expect(primary.locator("[data-j-block=M2]")).to_have_value("")
        primary.locator("[data-j-block=M2]").select_option("other")
        reserve.locator("[data-j-ext]").select_option("M1")
        expect(warning).to_contain_text("未見同欄重複")
        expect(reference).not_to_contain_text("還需選 M1 或 M2")
        expect(covered).to_have_count(2)
        expect(loc("[data-j-diff]")).to_contain_text("化學、M2")
        expect(loc("[data-j-diff]")).to_contain_text("經濟、M1")
        fits()
        assert stored() == initial
        print("PASS", width, "junior, filters, choices, blocks, M1/M2, JS1801 and JS4733", flush=True)

        if width == 1366:
            page.evaluate("""() => {window.print=()=>window.lastPrint=document.querySelector(".jr-print").outerHTML}""")
            loc("[data-j-print]").click()
            expect(loc(".jr-print")).to_have_count(0)
            sheet=page.evaluate("window.lastPrint")
            assert "生物" in sheet and "化學" in sheet and "JS4733" not in sheet
            page.evaluate("""html=>{document.body.classList.add("printing-lesson");
                document.body.insertAdjacentHTML("beforeend",html)}""",sheet)
            pdf=PdfReader(io.BytesIO(page.pdf(format="A4")))
            assert len(pdf.pages)==1
            content=unicodedata.normalize("NFKC",pdf.pages[0].extract_text())
            assert "選科討論表" in content and "後備" in content and "JS4733" not in content, content
            page.evaluate("""()=>{document.body.classList.remove("printing-lesson");
                document.querySelector(".jr-print").remove()}""")
            print("PASS A4 discussion sheet, selection-only print and cleanup",flush=True)
        if width != 390:
            return
        loc("#jr-course").select_option("JS1801")
        expect(reference.locator("h4")).to_contain_text("JS1801")
        loc("#jr-course-search").fill("ZZZZZZ")
        expect(loc("#jr-course")).to_be_disabled()
        expect(loc("[data-j-example-course][aria-pressed=true]")).to_have_count(0)
        expect(reference).to_contain_text("沒有可比對的例子")
        expect(reference.locator("a")).to_have_count(0)
        loc("#jr-course-search").fill("JS3648")
        expect(loc("#jr-course option:checked")).to_contain_text("JS3648")
        expect(reference).to_contain_text("沒有指定科目")
        loc("#jr-course-search").fill("JS1801")
        expect(reference).to_contain_text("須同時修讀生物和化學")
        loc("[data-j-course-detail]").click()
        expect(loc("dialog .admission-school")).to_contain_text("JS1801")
        loc("dialog [data-plan-back]").click()
        expect(loc("#jr-course-search")).to_have_value("JS1801")
        expect(primary.locator("[data-j-ext]")).to_have_value("M2")
        expect(covered).to_contain_text("首選")
        primary.locator("[data-j-remove=chem]").click()
        expect(reference).not_to_contain_text("已選齊")
        expect(primary.locator("[data-j-block=chem]")).to_have_count(0)
        loc('[data-j-check="2"]').click()
        expect(loc("[data-j-progress]")).to_have_text("1 / 4")
        assert stored() == initial
        page.reload()
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        home.click()
        empty()
        loc("[data-j-example]").click()
        expect(covered).to_contain_text("首選")
        expect(missing).to_contain_text("還需選化學")
        confirm("[data-j-reset]", "清除")
        empty()

        page.goto(site + "?shared=1")
        expect(loc("#shared-device")).to_be_disabled()
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        home.click()
        step("pick")
        loc("#jr-query").fill("電腦")
        choose("ict", 1)
        step("compare")
        reserve.locator("[data-j-ext]").select_option("M2")
        loc('[data-j-check="0"]').click()
        expect(loc("[data-j-progress]")).to_have_text("1 / 4")
        confirm("[data-j-handover]", "交機")
        expect(loc("dialog")).to_be_hidden()
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        home.click()
        empty()
        assert stored() == initial
        print("PASS junior limits, linked interests, programme search, reload and shared handover", flush=True)
    finally:
        page.context.close()


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1",0),partial(StaticFiles,directory=str(DIST))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=["--disable-webgl"])
            try:
                for width in (390,320,1366):
                    verify(browser,f"http://127.0.0.1:{server.server_port}/",width)
            finally:
                browser.close()
                server.shutdown()

"""Stage 19 and 23 navigation, saved plans, printing and handover."""
import io
import json
import os
import subprocess
import unicodedata
from pathlib import Path

from playwright.sync_api import expect, sync_playwright
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
KEY = "min-si-gin.portfolio.v1"


def verify(browser, url, width):
    ctx = browser.new_context(viewport={"width": width, "height": 800}, locale="zh-HK",
                              reduced_motion="reduce", is_mobile=width < 600,
                              has_touch=width < 600, service_workers="block")
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)
    page.set_default_timeout(8500)

    def guard(route):
        req = route.request
        if req.method == "GET" and req.url.startswith((url, "blob:"+url[:-1])):
            return route.continue_()
        errors.append((req.method, req.url))
        route.abort()

    ctx.route("**/*", guard)
    loc = page.locator

    def click(selector):
        loc(selector).click()

    def tab(key):
        if loc("dialog").is_visible():
            click("dialog .tool-switch > summary")
        elif not loc(".other-tools[open]").count():
            click(".other-tools > summary")
        click(("dialog nav " if loc("dialog").is_visible() else ".planner-home ")+f"[data-planner={key}]")

    def fits():
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        if loc("dialog").is_visible():
            assert loc("dialog").evaluate("el=>el.scrollWidth<=el.clientWidth+1")
        assert not errors, errors

    def confirm(selector):
        page.once("dialog", lambda modal: modal.accept())
        click(selector)

    def copy():
        return page.evaluate("key=>localStorage.getItem(key)", KEY)

    def backup():
        with page.expect_download() as action:
            click("[data-folio-export]")
        return action.value.path().read_bytes()

    def upload(data):
        loc("[data-folio-file]").set_input_files({"name": "plan.json", "mimeType": "application/json", "buffer": data})

    job = loc("[data-folio-field=job]")
    try:
        page.goto(url)
        fits()
        for who, first, label in (("start",None,"中一"), ("explore",None,"中二"), ("choose","activity","中三"),
                                  ("senior","role","中四"), ("plan","dse","中五"), ("apply","list","中六"),
                                  ("teacher","school","教師")):
            click(f"[data-audience={who}]")
            expect(loc("[data-audience][aria-pressed=true]")).to_have_text(label)
            if first:
                expect(loc("[data-entry-action]").first).to_have_attribute("data-entry-action", first)
            else:
                expect(loc("[data-entry-action],[data-planner]")).to_have_count(0)
                expect(loc("[data-fair-open=interests]")).to_be_visible()
            fits()
        click("[data-entry-action=school]")
        expect(loc(".jr-grid-editor")).to_be_visible()
        page.keyboard.press("Escape")
        click("[data-entry-action=teacher]")
        expect(loc("[data-teacher-note]")).to_be_visible()
        expect(loc("#catalog-search")).to_be_focused()
        # The full portfolio is available through the teacher or unselected directory.
        tab("match")
        loc("#guide-job").fill("護士")
        loc('.guide [name=year]').select_option("2027/28")
        loc('.guide [name=level]').select_option("學士")
        loc('.guide [name=skills][value="0"]').check()
        click("[data-guide-submit]")
        results = loc("[data-guide-results] h3").first
        expect(results).to_contain_text("· 9")
        click(".guide [data-planner=junior]")
        click(".jr-steps [data-j-step=pick]")
        click("[data-j-subject=bio] summary")
        click("[data-j-explore=bio]")
        expect(loc("[data-area-prompt]")).to_be_visible()
        expect(loc("#guide-job")).to_have_value("護士")
        expect(loc(".guide [name=level]")).to_have_value("學士")
        expect(loc(".guide [name=year]")).to_have_value("2027/28")
        expect(results).to_have_text("值得探索的課程 · 9")
        click("[data-area-choice=merge]")
        expect(loc(".guide [name=areas]:checked")).to_have_count(2)
        expect(results).to_have_text("值得探索的課程 · 9")
        click("[data-prev-tool]")
        click(".jr-steps [data-j-step=compare]")
        click("[data-j-example]")
        click("[data-j-portfolio]")
        expect(loc(".folio")).to_contain_text("生物")
        click("[data-folio-use]")
        expect(job).to_have_value("護士")
        loc('[data-folio-field=experiences]').fill("設計校園導賞地圖 <em>一次</em>")
        loc('[data-folio-field=next]').fill("星期四問老師選科欄")
        loc("[data-folio-query]").fill("JS3648")
        click("[data-folio-add]")
        click("[data-folio-add]")
        expect(loc(".folio-target")).to_have_count(1)
        click("[data-view-goal]")
        click("[data-plan-back]")
        expect(job).to_have_value("護士")
        expect(loc("[data-folio-query]")).to_have_value("JS3648")
        click(".folio details summary")
        expect(loc(".folio details")).to_have_attribute("open","")
        loc('[data-goal=zh]').select_option("5**")
        click("[data-folio-dse]")
        loc("#dse-zh").select_option("4")
        tab("portfolio")
        expect(loc(".folio details")).to_have_attribute("open","")
        expect(loc("[data-goal-gap]")).to_contain_text("預計 4 → 目標 5**")
        assert copy() is None
        fits()
        public = backup()
        assert json.loads(public)["grades"] is None and b'5**' not in public
        loc("[data-folio-include]").check()
        full = backup()
        parsed = json.loads(full)
        assert parsed["grades"]["forecast"]["zh"] == "4"
        assert parsed["grades"]["goals"]["zh"] == "5**"
        assert parsed["junior"]["plans"][0]["ids"] == ["bio", "chem"]
        assert parsed["match"]["year"] == "2027/28"
        confirm("[data-folio-save]")
        assert json.loads(copy()) == parsed
        if width == 1366:
            page.evaluate("() => {window.print=()=>window.printed=document.querySelector('.folio-print').outerHTML}")
            click("[data-folio-print]")
            expect(loc(".folio-print")).to_have_count(0)
            assert page.evaluate("!document.body.classList.contains('printing-lesson')")
            page.evaluate("""()=>{
              document.body.insertAdjacentHTML('beforeend',window.printed);
              document.body.classList.add('printing-lesson')
            }""")
            expect(loc(".folio-print em")).to_have_count(0)
            pdf = PdfReader(io.BytesIO(page.pdf(format="A4")))
            text = unicodedata.normalize("NFKC", "".join(p.extract_text() for p in pdf.pages))
            for phrase in ["護士", "JS3648", "設計校園導賞地圖", "5**", "星期四問老師選科欄"]:
                assert phrase in text, text
            page.evaluate("""()=>{
              document.querySelector('.folio-print').remove()
              document.body.classList.remove('printing-lesson')
            }""")
            print("PASS A4 personal plan, literal text, grade consent and print cleanup")
        page.reload()
        tab("portfolio")
        expect(job).to_have_value("")
        confirm("[data-folio-load]")
        expect(job).to_have_value("護士")
        expect(loc(".folio-target")).to_contain_text("JS3648")
        expect(loc('[data-folio-field=experiences]')).to_have_value("設計校園導賞地圖 <em>一次</em>")
        tab("junior")
        expect(loc("[data-j-combination='0']")).to_contain_text("化學")
        tab("portfolio")
        job.fill("測試")
        upload(b'{"version":0}')
        expect(loc("[data-folio-message]")).to_contain_text("未有匯入")
        expect(job).to_have_value("測試")
        page.once("dialog", lambda modal: modal.accept())
        upload(public)
        expect(job).to_have_value("護士")
        assert json.loads(copy()) == parsed
        fits()
        print("PASS",width,"audience, filters 9→9, back, marks, course details, download and restore",flush=True)
        if width != 390:
            return
        page.goto(url+"?shared=1")
        tab("portfolio")
        expect(loc("[data-folio-load],[data-folio-export],[data-folio-import],[data-folio-save]")).to_have_count(0)
        expect(job).to_have_value("")
        job.fill("共用")
        confirm("[data-folio-hand]")
        tab("portfolio")
        expect(job).to_have_value("")
        assert json.loads(copy()) == parsed
        page.goto(url)
        tab("portfolio")
        confirm("[data-folio-load]")
        confirm("[data-folio-delete]")
        assert copy() is None
        expect(job).to_have_value("護士")
        confirm("[data-folio-clear]")
        expect(job).to_have_value("")
        tab("match")
        expect(loc("#guide-job")).to_have_value("")
        page.keyboard.press("Escape")
        tab("progress")
        click("[data-pg-train=intro]")
        for _ in range(2):
            if not loc("#typed").count():
                click("[data-mode=type]")
            loc("#typed").fill("PRIVATE 我喜歡用心準備校園導賞")
            click("[data-action=submit]")
        loc("[data-progress-rating='0']").select_option("1")
        click("[data-progress-report=save]")
        click(".pg-report [data-planner=progress]")
        click("[data-pg-portfolio]")
        raw = backup()
        assert b"PRIVATE" not in raw
        assert len(json.loads(raw)["progress"]["history"]) == 1
        fits()
        print("PASS shared handover, explicit delete, training to portfolio without answers",flush=True)
    finally:
        ctx.close()


if __name__ == "__main__":
    server = subprocess.Popen(["node", "scripts/preview-local.mjs"], cwd=ROOT, stdout=subprocess.PIPE, text=True)
    try:
        site = server.stdout.readline().split()[1]
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"), args=["--disable-webgl"])
            try:
                for width in [390, 320, 1366]:
                    verify(browser, site, width)
            finally:
                browser.close()
    finally:
        server.terminate()
        server.wait()

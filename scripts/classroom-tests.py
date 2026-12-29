"""Short drills, local-only sharing, QR decoding, print and navigation safeguards.
Run after building with Playwright, Pillow, zxing-cpp and pypdf installed.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit, parse_qs
import io
import os
import unicodedata
from PIL import Image
from playwright.sync_api import expect, sync_playwright
from pypdf import PdfReader
import zxingcpp

DIST = Path(__file__).resolve().parents[1] / "dist"


class Server(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def run(pw, site):
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),
        args=["--disable-webgl", "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"])
    errors, requests = [], []

    def make(width):
        page = browser.new_page(viewport={"width": width, "height": 844}, locale="zh-HK",
            is_mobile=width < 600, reduced_motion="reduce", service_workers="block",
            permissions=["clipboard-write", "clipboard-read", "microphone"])
        page.set_default_timeout(6500)
        page.on('pageerror', lambda exc: errors.append(str(exc)))

        def safe(route):
            req = route.request
            requests.append(req.url)
            if req.method == "GET" and req.url.startswith((site, "blob:"+site)):
                route.continue_()
            else:
                errors.append(req.url)
                route.abort()

        page.route("**/*", safe)
        # Preserve only the printable view for a subsequent PDF rendering test.
        page.add_init_script("""window.print = () => {
            window.lastPrint = document.querySelector('.lesson-print').outerHTML;
        }""")
        return page

    def verify_print(page, title, included, excluded):
        markup = page.evaluate("window.lastPrint")
        assert title in markup and included in markup and excluded not in markup, markup
        assert not page.locator(".lesson-print").count()
        # Render the real CSS with the original dialog and page underneath.
        page.evaluate("""html => {document.body.classList.add("printing-lesson");
            document.body.insertAdjacentHTML('beforeend',html)}""", markup)
        pdf = PdfReader(io.BytesIO(page.pdf(format="A4")))
        assert len(pdf.pages) == 1, len(pdf.pages)
        text = unicodedata.normalize("NFKC", pdf.pages[0].extract_text())
        assert title in text and excluded not in text and "QR" not in text, text[:260]
        page.evaluate("""() => { document.querySelector('.lesson-print').remove();
            document.body.classList.remove('printing-lesson'); }""")

    def fit(page):
        assert not errors, errors
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert page.evaluate("Array.from(document.querySelectorAll('dialog[open]')).every(d=>d.scrollWidth<=d.clientWidth+1)")

    def action(page, key):
        page.locator(f'[data-action="{key}"]').first.click()

    def text(page, answer):
        if not page.locator("#typed").count():
            page.locator("[data-mode=type]").click()
        page.locator("#typed").fill(answer)
        action(page, "submit")

    def end(page):
        page.locator(".brand").click()
        if page.locator("dialog[open]").count():
            action(page, "confirm-exit")
        page.locator("#catalog-search").wait_for()

    teacher = make(390)
    t = teacher.locator
    try:
        teacher.goto(site+"?name=PRIVATE&score=PRIVATE#PRIVATE")
        t("#catalog-search").fill("IT114105")
        assert not any("classroom-qr-" in x for x in requests)
        links = {}
        for topic in ("evidence","collaboration"):
            if not t("#catalog-results .tile-more").first.evaluate("e=>e.open"):
                t("#catalog-results .tile-more summary").first.click()
            t("#catalog-results [data-teacher]").first.click()
            t("select[name=topic]").select_option(topic)
            t("select[name=lang]").select_option("yue")
            t("select[name=round]").select_option("2")
            t("select[name=seconds]").select_option("30")
            expected = t(".lesson-preview > p").first.inner_text()
            locator = ".reading-records dd" if topic=="evidence" else ".candidate-turns li p"
            context = t(".lesson-preview "+locator).all_text_contents()
            assert len(context)==2
            t("[data-launch]").click()
            data = t(".qr-frame svg").screenshot()
            result = zxingcpp.read_barcode(Image.open(io.BytesIO(data)).convert("RGB"))
            link = t("#lesson-link").input_value()
            assert result and result.text == link
            assert set(parse_qs(urlsplit(link).query)) == {"shared", "lesson"} and "PRIVATE" not in link
            links[topic]=link
            fit(teacher)
            t("[data-copy-link]").click()
            expect(t("#copy-status")).to_contain_text("已複製")
            assert teacher.evaluate("navigator.clipboard.readText()")==link
            t('[data-print-blank="1"]').click()
            verify_print(teacher,"教師觀察表","具體例子","PRIVATE")
            t("select[name=round]").select_option("1")
            expect(t("#lesson-link")).to_have_count(0)
            assert context != t(".lesson-preview "+locator).all_text_contents()
            action(teacher, "close")
            for width in (320,1366):
                student = make(width)
                loc = student.locator
                student.goto(link)
                expect(loc(".lesson-welcome")).to_contain_text("共用模式")
                expect(loc(".lesson-welcome")).to_contain_text("30 秒")
                action(student, "join-lesson")
                fit(student)
                expect(loc(".prompt h1")).to_be_visible()
                assert loc(".prompt h1").text_content() == expected
                assert loc(locator).all_text_contents() == context
                expect(loc(".timer")).to_contain_text("暫停")
                assert loc("[data-action=group-toggle]").count()==0
                if topic=="evidence":
                    text(student, "我考慮資料 A 和 B。")
                    expect(loc("dialog")).to_contain_text("你想引用")
                    loc('[data-cite="B"]').click()
                    expect(loc(".prompt h1")).to_contain_text("B")
                else:
                    text(student, "我同意考生 A。")
                expect(loc(".scene-header")).to_contain_text("2 / 2")
                text(student, "PRIVATE 首輪追問")
                expect(loc(".report-intro")).to_contain_text("已回答 2 / 2")
                assert loc(".review").count()==2
                assert not loc(".competency-review").count()
                loc('[data-observe="0"]').fill("原先例子 <b>文字</b>")
                loc('[data-observe="1"]').fill("每次先解釋數據。")
                loc('[data-role="1"]').click()
                expect(loc('[data-observe="0"]')).to_have_value("")
                loc('[data-observe="0"]').fill("教師記錄")
                loc('[data-role="0"]').click()
                expect(loc('[data-observe="0"]')).to_have_value("原先例子 <b>文字</b>")
                loc(".short-retry button").click()
                expect(loc(".scene-header")).to_contain_text("1 / 1")
                expect(loc(".prompt h1")).to_be_visible()
                assert loc(".prompt h1").text_content() == expected
                text(student,"重答時先說理由。")
                expect(loc(".comparison[open]")).to_contain_text("重答時先說理由")
                expect(loc('[data-observe="1"]')).to_have_value("每次先解釋數據。")
                action(student,"print-feedback")
                verify_print(student,"同儕互評表","原先例子","PRIVATE")
                assert student.url==link
                assert student.evaluate("Object.keys(localStorage).length+Object.keys(sessionStorage).length")==0
                fit(student)
                loc('[data-step="9"]').click()
                action(student,"confirm-exit")
                action(student,"join-lesson")
                expect(loc("#typed")).to_have_value("")
                expect(loc(".comparison")).to_have_count(0)
                end(student)
                expect(loc("#shared-device")).to_be_disabled()
                student.close()
            print("PASS decoded QR, same teacher preview and student content in two contexts, print, redo, handover", topic)

        bad = make(320)
        bad.goto(links["evidence"].replace("lesson=v1.","lesson=v2."))
        expect(bad.locator("h1")).to_contain_text("已失效")
        bad.locator(".lesson-welcome button").click()
        expect(bad.locator("#shared-device")).to_be_disabled()
        bad.close()
        print("PASS invalid version fails closed")

        for topic in ("intro","motive","evidence","collaboration"):
            t("#catalog-results [data-quick]").first.click()
            expect(t("#lesson-form [name=topic] option")).to_have_count(4)
            t("[name=topic]").select_option(topic)
            t("[data-launch]").click()
            fit(teacher)
            expect(t(".scene-header")).to_contain_text("1 / 2")
            if topic=="intro":
                t("[data-mode=type]").click()
                t("#typed").fill("PRIVATE 未提交內容")
                t("[data-mode=choice]").click()
                t("[data-answer]").first.click()
                action(teacher,"submit")
                expect(t("dialog")).to_contain_text("另一種回答")
                action(teacher,"close")
                t("[data-mode=type]").click()
                expect(t("#typed")).to_have_value("PRIVATE 未提交內容")
                action(teacher,"submit")
                t("#typed").fill("第二題草稿")
                teacher.go_back()
                expect(t("dialog")).to_contain_text("清除作答")
                action(teacher, "close")
                expect(t("#typed")).to_have_value("第二題草稿")
                action(teacher,"previous")
                expect(t("#typed")).to_have_value("PRIVATE 未提交內容")
                action(teacher,"submit")
                expect(t("#typed")).to_have_value("第二題草稿")
                assert teacher.evaluate("!/PRIVATE|草稿/.test(JSON.stringify([history.state,localStorage,sessionStorage]))")
            elif topic=="motive":
                text(teacher,"我未試過。")
            elif topic=="evidence":
                text(teacher,"我考慮資料 A 及 B。")
                t("[data-cite=none]").click()
            else:
                text(teacher,"我支持考生 A。")
            text(teacher,"我先試做，記錄結果。")
            expect(t("#drill-progress")).to_contain_text("已練主題")
            if topic=="motive":
                expect(t(".self-review")).to_contain_text("探索")
            t(".short-retry button").click()
            text(teacher,"重答練習")
            expect(t(".comparison[open]")).to_contain_text("重答練習")
            fit(teacher)
            end(teacher)
            print("PASS short practice",topic)
        for code,topic in [("JS3648","collaboration"),("IT114105","evidence"),("JS8507","intro")]:
            t("#catalog-search").fill(code)
            if not t("#catalog-results .tile-more").first.evaluate("e=>e.open"):
                t("#catalog-results .tile-more summary").first.click()
            t("#catalog-results [data-library]").first.click()
            bank = t("dialog .library-set").filter(has=t(f'button[data-topic="{topic}"]')).first
            bank.locator("summary").first.click()
            choice = bank.locator(f"button[data-topic={topic}]").last
            expected = choice.evaluate("""b => b.previousElementSibling.querySelector(
              b.innerText.includes('英文') ? 'p[lang=en]' : 'p').textContent""")
            choice.click()
            expect(t(".prompt h1")).to_be_visible()
            assert t(".prompt h1").text_content() == expected
            if topic=="collaboration":
                expect(t(".candidate-turns li")).to_have_count(2)
            if topic=="evidence":
                expect(t(".reading-records dd")).to_have_count(2)
            fit(teacher)
            end(teacher)
        print("PASS exact library shortcuts for intro, group and evidence")
        assert not errors, errors
        print("PASS all local GET requests, answer protection, no script errors")
    finally:
        if errors:
            print(errors[:3])
        browser.close()


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1",0),partial(Server,directory=str(DIST))) as http:
        Thread(target=http.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            run(pw, f"http://127.0.0.1:{http.server_port}/")
        http.shutdown()

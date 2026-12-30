"""Course discovery, safe actions and reading position on narrow and wide screens."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import expect, sync_playwright

DIST = Path(__file__).resolve().parents[1] / "dist"


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def verify(browser, site, width):
    page = browser.new_page(viewport={"width":width,"height":790}, locale="zh-HK",
                            has_touch=width<600, is_mobile=width<600, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.route("**/*",lambda r:r.continue_() if r.request.method=="GET" and r.request.url.startswith(site) else r.abort())
    page.set_default_timeout(15000)
    loc = page.locator
    def button(name):
        return page.get_by_role("button", name=name, exact=True)
    def begin(grade):
        page.goto(site+"?shared=1")
        button(grade).click()
        loc("[data-entry-action=dse]").click()
    def check(label):
        assert page.evaluate("!localStorage.length && !sessionStorage.length")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        assert loc("dialog[open]").evaluate_all("ds=>ds.every(d=>d.scrollWidth<=d.clientWidth+1)")
        assert not errors, errors
        print("PASS",width,label,flush=True)
    def enlarge():
        page.evaluate("""() => {
          const nodes=[...document.querySelectorAll('body *')].filter(el=>el.getClientRects().length);
          const px=nodes.map(el=>parseFloat(getComputedStyle(el).fontSize));
          nodes.forEach((el,i)=>el.style.setProperty('font-size',px[i]*2+'px','important'));
        }""")
    try:
        # Exercise the full directory, including career and teacher links.
        page.goto(site+"?shared=1")
        toggle=loc("[data-action=toggle-filters]")
        funding=loc("#catalog-funding")
        dates=loc("[data-interview-calendar]")
        search=loc("#catalog-search")
        expect(toggle).to_have_attribute("aria-expanded","false")
        expect(dates).to_be_hidden()
        expect(funding).to_be_hidden()
        toggle.click()
        expect(dates).to_be_visible()
        funding.select_option("sssdp")
        toggle.click()
        expect(funding).to_be_visible()
        expect(dates).to_be_hidden()
        search.fill("VTC 軟件工程")
        expect(loc("#catalog-count")).to_contain_text("可試放寬")
        loc("[data-action=reset-catalogue]").click()
        expect(search).to_be_focused()
        expect(search).to_have_value("")
        expect(funding).to_be_hidden()
        check("收起篩選保留已選條件，重設後可直接搜尋")

        search.fill("VTC 軟件工程")
        cards=loc("#catalog-results .course-tile")
        expect(cards).to_have_count(2)
        card=cards.first
        card.locator(".course strong").click()
        expect(search).to_have_value("VTC 軟件工程")
        expect(loc("dialog")).not_to_be_visible()
        expect(card.locator("button:visible")).to_have_count(2)
        assert card.locator(".tile-actions button").evaluate_all("bs=>bs.length===2&&bs.every(b=>b.getBoundingClientRect().height>=48)")
        card.locator(".tile-more summary").press("Enter")
        link=card.locator(".tile-link")
        link.click()
        loc(".library-set summary").first.click()
        path=loc("dialog .library-careers")
        path.scroll_into_view_if_needed()
        top=path.bounding_box()["y"]
        path.click()
        button("← 返回詳情及題庫").click()
        expect(path).to_be_focused()
        expect(loc(".library-set[open]")).to_have_count(1)
        assert abs(path.bounding_box()["y"]-top)<4
        loc("dialog .admission-entry [data-admissions]").click()
        path.click()
        button("← 返回入讀要求").click()
        expect(path).to_be_focused()
        expect(loc("dialog [data-field=admission-course]")).to_be_visible()
        loc("dialog [data-action=close]").click()
        expect(link).to_be_focused()
        cards.last.locator(".tile-more summary").click()
        full=card.locator("[data-start-course]")
        full.click()
        loc("#screen [data-step='0']").click()
        expect(full).to_be_focused()
        expect(loc("#catalog-results .tile-more[open]")).to_have_count(2)
        expect(search).to_have_value("VTC 軟件工程")
        check("點課程名稱不啟動面試，從出路、題庫和通知返回原位")

        card.locator("[data-quick]").click()
        loc("#lesson-form [name=topic]").select_option("intro")
        loc("[data-launch]").click()
        loc("[data-mode=type]").click()
        loc("#typed").fill("我喜歡設計小遊戲。")
        page.go_back()
        expect(button("保留練習")).to_be_focused()
        page.keyboard.press("Enter")
        expect(loc("#typed")).to_have_value("我喜歡設計小遊戲。")
        check("返回時按 Enter 保留短練草稿")

        begin("中五")
        loc("#dse-zh").select_option("4")
        loc("[data-dse-check]").click()
        query=loc("#dse-query")
        query.fill("VTC")
        rows=loc("[data-dse-result]")
        expect(rows).to_have_count(8)
        rows.first.locator(".dse-details summary").click()
        loc("#dse-more").click()
        expect(rows).to_have_count(16)
        expect(rows.first.locator(".dse-details[open]")).to_have_count(1)
        job=rows.last.locator("[data-dse-path]")
        job.click()
        button("← 返回DSE 配對").click()
        expect(job).to_be_focused()
        expect(rows.first.locator(".dse-details[open]")).to_have_count(1)
        expect(query).to_have_value("VTC")
        expect(rows).to_have_count(16)
        loc("#dse-en").select_option("3")
        loc("[data-dse-check]").click()
        expect(query).to_have_value("VTC")
        expect(rows).to_have_count(16)
        check("DSE 載入更多、查看出路、返回及重新配對")

        page.goto(site+"?shared=1")
        button("教師").click()
        loc("[data-entry-action=teacher]").click()
        search.fill("JS3648")
        expect(card.locator("[data-teacher]")).to_be_visible()
        button("中六").click()
        loc("[data-entry-action=catalogue]").click()
        search.fill("JS3648")
        expect(card.locator("[data-teacher], [data-careers]")).to_have_count(0)
        page.goto(site+"?shared=1")
        search.fill("JS3648")
        expect(card.locator("[data-teacher]")).to_be_hidden()
        card.locator(".tile-more summary").click()
        expect(card.locator("[data-teacher]")).to_be_visible()
        enlarge()
        assert card.evaluate("c=>c.scrollWidth<=c.clientWidth+1")
        check("教師直接選同題，學生可展開，文字放大兩倍")

        page.goto(site)
        clear=loc("[data-action=clear-device]")
        clear.click()
        expect(button("保留紀錄")).to_be_focused()
        page.keyboard.press("Enter")
        expect(loc("dialog")).to_be_hidden()
        expect(clear).to_be_focused()
        assert not errors, errors
        print("PASS",width,"清除裝置紀錄預設保留",flush=True)
    finally:
        page.context.close()


if __name__ == "__main__":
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

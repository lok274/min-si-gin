"""Exercise the study planner on the built site with disposable browser profiles."""
from datetime import datetime, timezone
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

DIST = Path(__file__).resolve().parents[1] / "dist"
PLAN_KEY = "min-si-gin.study-plan.v1"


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
    app = loc("[data-application]")
    status = loc("[data-planning=list] [role=status]")
    count = loc(".planner-home [data-count-plan]")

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

    def stored():
        return page.evaluate("key => localStorage.getItem(key)", PLAN_KEY)

    def scores():
        for key, value in (("zh", "4"), ("en", "3"), ("math", "4"), ("csd", "pass"),
                           ("subject-1", "bio"), ("grade-1", "5"), ("subject-2", "chem"),
                           ("grade-2", "4")):
            loc("#dse-" + key).select_option(value)
        loc("#dse-complete").check()
        loc("[data-dse-check]").click()

    def add_from_dse():
        selected = loc("[data-dse-result=pass]")
        expect(selected).to_have_count(1)
        expect(selected).to_contain_text("JS3648")
        expect(selected).to_contain_text("193 分")
        expect(selected).to_contain_text("222.8")
        expect(selected).to_contain_text("並非最低要求或取錄線")
        fits()
        selected.locator("[data-dse-save]").click()
        expect(count).to_have_text("1")
        expect(selected.locator("[data-dse-save]")).to_have_text("查看清單")
        selected.locator("[data-dse-save]").click()
        expect(app).to_contain_text("JS3648")
        fits()

    def restore_file(data):
        with page.expect_file_chooser() as picker:
            loc("[data-import-plan]").click()
        picker.value.set_files({"name":"test.json", "mimeType":"application/json", "buffer":data})

    def start_delayed_import(data):
        # Hold one real file read until the user has closed or cleared the list.
        page.evaluate("""() => {
            const read = File.prototype.text;
            File.prototype.text = function() {
                File.prototype.text = read;
                return new Promise(resolve => {
                    window.finishImport = async () => resolve(await read.call(this));
                });
            };
        }""")
        restore_file(data)

    try:
        page.goto(site)
        expect(count).to_have_text("0")
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        loc(".planner-home [data-planner=match]").click()
        loc('[name=areas][value="醫療及健康"]').check()
        loc('[name=skills][value="0"]').check()
        loc('[name=styles][value="0"]').check()
        loc("#guide-job").fill("護士")
        loc(".guide [name=level]").select_option("學士")
        loc(".guide [name=year]").select_option("2027/28")
        loc("[data-guide-submit]").click()
        hit = loc("[data-guide-result]").filter(has_text="JS3648")
        expect(hit).to_have_count(1)
        for phrase in ("護士", "照顧與健康", "同理及溝通", "與人合作"):
            expect(hit).to_contain_text(phrase)
        fits()
        hit.locator("[data-guide-career]").click()
        expect(loc("#occupation-role")).to_have_value("註冊護士（普通科）")
        expect(loc("#occupation-course option:checked")).to_contain_text("JS3648")
        expect(loc("[data-occ-detail]")).to_contain_text("發展及晉升")
        expect(loc("[data-occ-pay]")).to_contain_text("每月港元")
        expect(loc("[data-occ-pay] dd").first).to_contain_text("$")
        expect(loc("[data-occ-pay] a").first).to_have_attribute("rel", "noopener noreferrer")
        fits()

        loc("[data-occ-path]").click()
        expect(loc("[data-route-index] header")).to_contain_text("JS3648")
        loc('[data-branch="1"]').click()
        expect(loc("[data-branch-info]")).to_contain_text("研究")
        loc('[data-branch="2"]').click()
        expect(loc("[data-branch-info]")).to_contain_text("註冊")
        loc("details:has(#route-annual) summary").click()
        expect(loc("#route-annual")).to_have_value("49500")
        loc("#route-years").fill("5")
        expect(loc("[data-total]")).to_contain_text("247,500")
        loc("#route-years").fill("13")
        expect(loc("[data-total]")).to_contain_text("請輸入")
        loc("#route-years").fill("2.5")
        loc("#route-annual").fill("40000")
        expect(loc("[data-total]")).to_contain_text("100,000")
        fits()
        loc("[data-route-dse]").click()
        expect(loc("#dse-zh")).to_have_value("")
        if width == 390:
            loc("[data-dse-check]").click()
            expect(loc("#dse-error")).to_contain_text("至少一科")
            loc("#dse-ext").select_option("M2")
            loc("[data-dse-check]").click()
            expect(loc("#dse-error")).to_contain_text("同時揀單元及等級")
            loc("#dse-ext-grade").select_option("5*")
            loc("[data-dse-check]").click()
            expect(loc("[data-dse-result=review]")).to_contain_text("未填中文")
            loc("#dse-zh").select_option("5**")
            expect(loc("[data-dse-result]")).to_have_count(0)
            loc("[data-dse-reset]").click()
            for key in ("zh", "ext", "ext-grade"):
                expect(loc("#dse-" + key)).to_have_value("")
        scores()
        expect(loc("#dse-query")).to_have_value("JS3648")
        if width == 390:
            loc("#dse-query").fill("")
            loc("#dse-history").check()
            expect(loc("#dse-count")).to_contain_text("31 個課程")
            loc("#dse-more").click()
            expect(loc("[data-dse-result]")).to_have_count(16)
            # Opening a second DSE view must keep the first visit's filters and position.
            route = loc("[data-dse-path]").nth(9)
            route.click()
            loc("[data-route-dse]").click()
            expect(loc("#dse-history")).not_to_be_checked()
            expect(loc("[data-dse-result]")).to_have_count(1)
            loc("[data-prev-tool]").click()
            expect(loc("[data-route-dse]")).to_be_focused()
            loc("[data-prev-tool]").click()
            expect(loc("#dse-history")).to_be_checked()
            expect(loc("#dse-query")).to_have_value("")
            expect(loc("[data-dse-result]")).to_have_count(16)
            expect(route).to_be_focused()
            expect(route).to_be_in_viewport()
            loc("#dse-history").uncheck()
            loc("#dse-query").fill("JS4238")
            expect(loc("[data-dse-result=fail]")).to_contain_text("M1／M2")
            loc("#dse-query").fill("JS3648")
        add_from_dse()
        expect(loc("[data-remember]")).not_to_be_checked()
        assert stored() is None
        print("PASS", width, "interest, occupation, salary, route, tuition, DSE and shortlist", flush=True)

        if width != 390:
            return
        # Default to memory only. Persist just application facts on explicit opt-in.
        loc("[data-edit=stage]").select_option("3")
        loc("[data-filter-stage]").select_option("2")
        expect(app).to_have_count(0)
        expect(count).to_have_text("1")
        loc("[data-filter-stage]").select_option("3")
        expect(app).to_contain_text("JS3648")
        # The original visit came from a pinned course. Returning should not reset it.
        app.locator(".plan-check summary").click()
        app.locator("[data-planner=updates]").click()
        expect(loc("[data-update-index]")).to_contain_text("JS3648")
        loc("[data-prev-tool]").click()
        expect(loc("[data-filter-stage]")).to_have_value("3")
        expect(app.locator(".plan-check[open]")).to_have_count(0)
        app.locator(".plan-check summary").click()
        loc("[data-edit=deadline]").fill("2027-01-01")
        loc("[data-edit=date]").fill("2027-01-03")
        expect(loc("[data-nearest]")).to_contain_text("護理")
        expect(loc(".plan-overview")).to_contain_text("尚餘 8 日")
        loc('[data-task="1"]').check()
        expect(app.locator("progress")).to_have_attribute("value", "1")
        assert stored() is None
        loc("[data-remember]").check()
        with page.expect_download() as download:
            loc("[data-export-plan]").click()
        payload = Path(download.value.path()).read_bytes()
        backup = json.loads(payload)
        item, = backup["items"]
        identity = json.loads(item["id"])
        assert identity[1] == "JS3648" and identity[3] == "2027/28"
        assert backup == {"format":"min-si-gin.plan", "version":1, "items":[
            {"id":item["id"], "stage":3, "date":"2027-01-03", "deadline":"2027-01-01", "done":[1]}]}
        assert json.loads(stored()) == backup
        start_delayed_import(payload)
        confirm("[data-empty-plan]", "清除")
        page.evaluate("window.finishImport()")
        expect(count).to_have_text("0")
        assert stored() is None
        start_delayed_import(payload)
        loc("dialog [data-action=close]").click()
        page.evaluate("window.finishImport()")
        expect(count).to_have_text("0")
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        loc(".planner-home [data-planner=list]").click()
        restore_file(payload)
        expect(status).to_contain_text("已加入 1 項")
        expect(count).to_have_text("1")
        expect(app.locator("[data-edit=stage]")).to_have_value("3")
        expect(app.locator("progress")).to_have_attribute("value", "1")
        restore_file(b'{"version":0}')
        expect(status).to_contain_text("無法匯入")
        loc("[data-edit=stage]").select_option("4")
        restore_file(payload)
        expect(status).to_contain_text("1 項重複")
        expect(app.locator("[data-edit=stage]")).to_have_value("4")
        loc("[data-remember]").check()
        private_copy = stored()
        # Simulate a newer copy landing before the storage event reaches this tab.
        page.evaluate("([key,v]) => localStorage.setItem(key,v)", [PLAN_KEY,payload.decode()])
        loc("[data-edit=date]").fill("2027-01-04")
        expect(status).to_contain_text("另一個分頁")
        expect(loc("[data-remember]")).not_to_be_checked()
        expect(app.locator("[data-edit=date]")).to_have_value("2027-01-04")
        assert json.loads(stored()) == backup
        page.evaluate("([key,v]) => localStorage.setItem(key,v)", [PLAN_KEY,private_copy])
        page.reload()
        expect(count).to_have_text("1")
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        loc(".planner-home [data-planner=list]").click()
        expect(app.locator("[data-edit=stage]")).to_have_value("4")
        expect(app.locator("[data-edit=date]")).to_have_value("2027-01-03")
        loc("dialog .tool-switch > summary").click()
        loc("dialog [data-planner=dse]").click()
        expect(loc("#dse-zh")).to_have_value("")
        expect(loc("[data-dse-result]")).to_have_count(0)
        print("PASS opt-in storage, countdown, progress, backup, invalid import, merge and reload", flush=True)

        # Use the same profile to ensure the shared entry isolates the private plan.
        page.goto(site + "?shared=1")
        expect(count).to_have_text("0")
        expect(loc("#shared-device")).to_be_disabled()
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        loc(".planner-home [data-planner=match]").click()
        loc("#guide-job").fill("護士")
        loc("dialog .tool-switch > summary").click()
        loc("dialog [data-planner=dse]").click()
        scores()
        loc("#dse-query").fill("JS3648")
        add_from_dse()
        expect(loc("[data-remember],[data-export-plan],[data-import-plan],[data-import-file]")).to_have_count(0)
        loc("dialog .tool-switch > summary").click()
        loc("dialog nav [data-planner=updates]").click()
        loc("[data-update-filter=conflict]").click()
        loc("[data-update-save]").first.click()
        loc("dialog .tool-switch > summary").click()
        loc("dialog [data-planner=list]").click()
        expect(app).to_have_count(2)
        # Returning via the switcher retains the pinned DSE course and its open checklist.
        expect(app.first).to_contain_text("JS3648")
        expect(app.first.locator(".plan-check[open]")).to_have_count(1)
        expect(app.last.locator(".plan-check[open]")).to_have_count(0)
        app.last.locator(".plan-check summary").click()
        app.first.locator('[data-task="1"]').check()
        expect(app.locator(".plan-check[open]")).to_have_count(2)
        confirm("[data-hand-over]", "交機")
        expect(loc("dialog")).to_be_hidden()
        expect(count).to_have_text("0")
        loc(".other-tools > summary").wait_for()
        if not loc(".other-tools[open]").count():
            loc(".other-tools > summary").click()
        loc(".planner-home [data-planner=match]").click()
        expect(loc("#guide-job")).to_have_value("")
        loc("dialog .tool-switch > summary").click()
        loc("dialog [data-planner=dse]").click()
        expect(loc("#dse-zh")).to_have_value("")
        expect(loc("[data-dse-result]")).to_have_count(0)
        assert stored() == private_copy
        page.goto(site)
        expect(count).to_have_text("1")
        assert not errors, errors
        print("PASS shared handover clears grades, preferences and temporary plan, preserves private plan", flush=True)
        page.evaluate("localStorage.setItem('unrelated-key','safe')")
        loc("#shared-device").check()
        expect(count).to_have_text("0")
        assert stored() == private_copy
        loc('[data-action="clear-device"]').click()
        loc('[data-action="confirm-clear-device"]').click()
        assert stored() is None
        assert page.evaluate("localStorage.getItem('unrelated-key')") == "safe"
        page.reload()
        expect(count).to_have_text("0")
        assert not errors, errors
        print("PASS explicit device reset clears the saved plan and leaves unrelated data", flush=True)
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

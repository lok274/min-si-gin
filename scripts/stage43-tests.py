"""S4 career exploration and personal plans. Use disposable browser profiles only."""
import re
from playwright.sync_api import expect
from stage38_support import student, close, tool, run

KEY = "min-si-gin.s4-career.v1"
ADMISSIONS = re.compile(r"升學|聯招|入學|收生|院校更新|就讀課程|課程名錄|面試練習|面試訓練|DSE|JUPAS|JS\d{4}|選修科|生涯檔案|預計成績", re.I)


def focused(page):
    loc = page.locator
    expect(loc("[data-audience=senior]")).to_have_attribute("aria-pressed", "true")
    expect(loc(".course-section,.other-tools,[data-saved-alert],[data-task-menu],[data-fair-mission],"
               "dialog[open] :is(.tool-switch,[data-occ-dse],[data-occ-match],[data-occ-course],"
               "#occupation-course,[data-folio-field],[data-student-guide],[data-dse-check])")).to_have_count(0)
    text = page.title() + loc("body").inner_text()
    text += loc("#screen,dialog[open]").evaluate_all("""roots=>roots.map(root=>root.textContent+
        [...root.querySelectorAll("[aria-label],[title],[placeholder]")].map(n=>
          [n.getAttribute("aria-label"),n.title,n.placeholder].join(" ")).join(" ")).join(" ")""")
    found = ADMISSIONS.search(text)
    assert not found, (found.group(), text[max(0, found.start()-20):found.end()+20])
    clipped = loc("#screen button,dialog[open] button").evaluate_all("""els=>els.filter(e=>{
      const r=e.getBoundingClientRect();
      return r.width && (e.scrollWidth>e.clientWidth+2 || (innerWidth<900 && r.height<43.9));
    }).map(e=>e.innerText)""")
    assert not clipped, clipped


def confirm(page, selector, accept=True):
    seen = []
    def answer(dialog):
        seen.append(dialog.message)
        dialog.accept() if accept else dialog.dismiss()
    page.once("dialog", answer)
    page.locator(selector).click()
    assert len(seen) == 1, selector


def verify(browser, site, width):
    address = site+"?grade=4&shared=1"
    with student(browser, site, width, 320 if width == 668 else None) as (page, check):
        loc = page.locator
        def click(selector):
            loc(selector).click()
        def field(key):
            return loc(f"[data-career-field={key}]")
        def verify_view(label):
            focused(page)
            check(label)
        page.goto(address)
        expect(loc("[data-entry-action] strong")).to_have_text(["職業探索", "生涯規劃"])
        expect(loc("#shared-device")).to_be_disabled()
        if width in (320, 668):
            click(".top [data-large-text]")
        verify_view("中四直達，兩個入口")
        loc("[data-entry-action=role]").press("Enter")
        expect(loc("[data-career-tab][aria-current]")).to_have_text("職業探索")
        expect(loc("#occupation-role")).to_have_value("")
        expect(loc("#occupation-role optgroup")).to_have_count(42)
        expect(loc("#occupation-role optgroup option")).to_have_count(266)
        expect(loc("[data-career-topic][aria-pressed=true]")).to_have_count(0)
        expect(loc("[data-career-examples] button")).to_have_count(3)
        expect(loc("[data-occ-detail]")).to_have_count(0)
        expect(loc("[data-occ-count]")).to_contain_text("266")
        click("[data-career-topic=幫助別人]")
        expect(loc("[data-occ-detail] h3")).to_contain_text("註冊社會工作者")
        expect(loc("[data-occ-detail]")).to_contain_text("另需核對資格")
        expect(loc("[data-occ-detail] h3")).to_be_focused()
        loc(".career-role summary").first.press("Enter")
        expect(loc("[data-occ-hours]")).to_be_visible()
        loc("[data-occ-entry]").press("Enter")
        expect(loc("[data-occ-qualification]")).to_be_visible()
        loc(".career-role summary").filter(has_text="薪酬參考及來源").click()
        pay = loc("[data-occ-pay]")
        expect(pay).to_contain_text("政府社會工作主任職系")
        expect(pay).not_to_contain_text("社會工作助理職系")
        expect(pay.locator("a").first).to_have_attribute("href", re.compile("^https://"))
        verify_view("核對工作條件、資格和薪酬來源")
        click("[data-career-add]")
        click("[data-career-find]")
        expect(loc("#occupation-query")).to_be_focused()
        loc("#occupation-query").fill("我想整game")
        loc("#occupation-role").select_option("遊戲設計師")
        click("[data-career-add]")
        panel = loc(".career-compare")
        expect(panel.locator("summary")).to_contain_text("註冊社會工作者、遊戲設計師")
        expect(panel.locator("h4")).to_have_text(["日常工作","工作環境","常用特質","入職前核對","可以試甚麼？"])
        verify_view("兩個職業並排比較")
        click('[data-career-topic=""]')
        click('[data-career-examples] [data-career-view="廚師"]')
        click("[data-career-add]")
        click("[data-career-cancel]")
        expect(panel).not_to_contain_text("廚師")
        click("[data-career-add]")
        click('[data-career-replace="1"]')
        expect(panel.locator("summary")).to_contain_text("註冊社會工作者、廚師")
        click("[data-occ-task]")
        expect(loc("[data-occ-activity]")).to_be_focused()
        task = loc("[data-occ-activity] p").first.inner_text()
        click("[data-career-task]")
        expect(field("direction")).to_have_value("廚師")
        expect(field("action")).to_have_value(task)
        expect(loc("[data-career-save],[data-career-load],[data-career-delete]")).to_have_count(0)
        field("strengths").fill("我會用圖畫表達想法")
        field("example").fill("自製餐單 <b>記錄</b>")
        boxes = loc(".career-values input")
        for i in range(4):
            boxes.nth(i).click()
        expect(boxes.nth(3)).not_to_be_checked()
        expect(loc(".career-values [role=status]")).to_contain_text("三項")
        loc("[data-career-day]").fill("2028-02-29")
        expect(loc("[data-career-countdown]")).not_to_be_empty()
        click("[data-career-done]")
        loc("[data-career-done]").press("Tab")
        expect(field("reflection")).to_be_focused()
        expect(field("reflection")).to_be_in_viewport(ratio=0.98)
        field("reflection").fill("我最喜歡試菜")
        field("next").fill("請家人提出改進方法")
        verify_view("試做任務、三項工作條件、回顧及下一步")
        click("[data-career-lookup]")
        expect(loc("#occupation-role")).to_have_value("廚師")
        expect(loc("[data-occ-detail] h3")).to_be_focused()
        click("[data-career-topic=畫畫]")
        confirm(page, "[data-occ-goal]", False)
        expect(loc("[data-career-tab][aria-current]")).to_have_text("職業探索")
        click("[data-career-tab=portfolio]")
        expect(field("direction")).to_have_value("廚師")
        expect(loc("[data-career-done]")).to_be_checked()
        expect(loc(".career-values input:checked")).to_have_count(3)
        confirm(page, '[data-career-idea="1"]', False)
        expect(field("action")).to_have_value(task)
        page.evaluate("""()=>{window.print=()=>{
            const sheet=document.querySelector(".career-sheet");
            window.report = {text:sheet.textContent,markup:!!sheet.querySelector('b')};
        }}""")
        click("[data-career-print]")
        report = page.evaluate("window.report")
        for part in ["中四生涯規劃", "廚師", "<b>記錄</b>", task, "2028-02-29", "已完成行動", "試菜", "家人"]:
            assert part in report["text"], part
        assert not report["markup"] and not ADMISSIONS.search(report["text"])
        assert "註冊社會工作者" not in report["text"]
        expect(loc(".career-sheet")).to_have_count(0)
        close(page)
        expect(loc("[data-learning-progress]")).to_contain_text("回顧這次體驗")
        expect(loc("#screen")).not_to_contain_text("試菜")
        expect(loc("#screen")).not_to_contain_text("廚師")
        verify_view("列印只含計劃，首頁隱藏私人文字")
        click("[data-audience=apply]")
        expect(loc("[data-resume=portfolio],[data-resume=role]")).to_have_count(0)
        click("[data-audience=teacher]")
        tool(page, "portfolio")
        expect(loc("[data-folio-field=job]")).to_have_value("")
        loc("[data-folio-field=job]").fill("原有檔案目標")
        close(page)
        click("[data-audience=senior]")
        click("[data-resume=portfolio]")
        expect(field("direction")).to_have_value("廚師")
        expect(field("reflection")).to_have_value("我最喜歡試菜")
        confirm(page, '[data-career-idea="1"]')
        expect(field("action")).to_have_value(re.compile("訪問"))
        expect(loc("[data-career-done]")).not_to_be_checked()
        click("[data-career-tab=role]")
        expect(loc(".career-compare")).to_contain_text("註冊社會工作者、廚師")
        verify_view("中四和完整生涯檔案各自保留進度")
        confirm(page, "[data-career-end]", False)
        expect(loc(".career-compare")).to_be_attached()
        confirm(page, "[data-career-end]")
        expect(loc("dialog[open],[data-resume]")).to_have_count(0)
        tool(page, "portfolio")
        expect(field("direction")).to_have_value("")
        expect(loc("[data-career-done]")).to_be_disabled()
        click('[data-career-idea="0"]')
        expect(field("action")).to_have_value(re.compile("校內活動"))
        expect(field("direction")).to_have_value("")
        click("[data-career-tab=role]")
        expect(loc("#occupation-query")).to_have_value("")
        expect(loc("[data-career-pair]")).to_be_hidden()
        verify_view("交機後清空，未定職業也可以規劃")
        if width == 390:
            for role in ["註冊護士（普通科）","登記護士（普通科）"]:
                loc("#occupation-role").select_option(role)
                click("[data-career-add]")
            expect(panel.locator(".career-common")).to_have_count(4)
            expect(panel.locator(".career-line").first.locator("b")).to_have_count(2)
            click("[data-career-clear]")
            expect(loc("[data-career-pair]")).to_be_hidden()
            verify_view("同一範疇的共同資料只列一次，兩份工作內容各自顯示")
            loc("#occupation-role").select_option("工料測量師")
            loc("#occupation-with-pay").check()
            peers = loc("[data-occ-detail] [data-career-view]")
            expect(peers).to_have_text(["城市規劃師"])
            peers.first.click()
            expect(loc("#occupation-role")).to_have_value("城市規劃師")
            expect(loc("#occupation-with-pay")).to_be_checked()
            click("[data-career-topic=幫助別人]")
            expect(loc("#occupation-with-pay")).to_be_checked()
            expect(loc("#occupation-role")).to_have_value("註冊社會工作者")
            expect(peers).to_have_count(0)
            verify_view("興趣、職業清單及同範疇例子一致套用薪酬篩選")


def private(browser, site):
    with student(browser, site, 390, shared=False) as (page, check):
        loc = page.locator
        def click(selector):
            loc(selector).click()
        def read():
            return page.evaluate("key=>localStorage.getItem(key)", KEY)
        page.goto(site+"?grade=4")
        tool(page, "portfolio")
        click("[data-career-save]")
        status = loc("[data-career-status]")
        expect(status).to_contain_text("先寫下")
        direction = loc("[data-career-field=direction]")
        direction.fill("照顧動物")
        click("[data-career-lookup]")
        expect(loc("#occupation-query")).to_have_value("照顧動物")
        expect(loc("#occupation-role")).to_contain_text("獸醫")
        click("[data-career-add]")
        click("[data-career-tab=portfolio]")
        confirm(page, "[data-career-save]", False)
        assert not read()
        confirm(page, "[data-career-save]")
        stored = read()
        assert "照顧動物" in stored and "獸醫" not in stored
        direction.fill("未儲存的想法")
        confirm(page, "[data-career-load]", False)
        expect(direction).to_have_value("未儲存的想法")
        confirm(page, "[data-career-load]")
        expect(direction).to_have_value("照顧動物")
        confirm(page, "[data-career-reset]")
        expect(direction).to_have_value("")
        assert read() == stored
        page.reload()
        tool(page, "portfolio")
        expect(direction).to_have_value("")
        click("[data-career-load]")
        expect(direction).to_have_value("照顧動物")
        close(page)
        confirm(page, "#shared-device")
        tool(page, "portfolio")
        expect(direction).to_have_value("")
        expect(loc("[data-career-load]")).to_have_count(0)
        confirm(page, "[data-career-end]")
        assert read() == stored
        page.goto(site+"?grade=4&shared=1")
        tool(page, "portfolio")
        expect(direction).to_have_value("")
        direction.fill("另一位學生")
        confirm(page, "[data-career-end]")
        assert read() == stored
        page.goto(site+"?grade=4")
        tool(page, "portfolio")
        click("[data-career-load]")
        expect(direction).to_have_value("照顧動物")
        confirm(page, "[data-career-delete]")
        expect(direction).to_have_value("照顧動物")
        assert not read()
        page.evaluate("key=>localStorage.setItem(key,'{}')", KEY)
        click("[data-career-load]")
        expect(status).to_contain_text("未能讀取")
        expect(direction).to_have_value("照顧動物")
        close(page)
        click("[data-action=clear-device]")
        click("[data-action=confirm-clear-device]")
        assert not read()
        focused(page)
        check("本機儲存、讀取、取消、清除、共用模式及損壞資料")


if __name__ == "__main__":
    run(verify, widths=(320, 390, 668, 1366), local=private)

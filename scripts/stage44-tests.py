"""S5 programme exploration, planning, privacy and handover on isolated profiles."""
import re
from playwright.sync_api import expect
from stage38_support import close, run, student

KEY = "min-si-gin.s5-study.v1"


def confirm(page, selector, accept=True):
    messages = []
    def answer(dialog):
        messages.append(dialog.message)
        dialog.accept() if accept else dialog.dismiss()
    page.once("dialog", answer)
    page.locator(selector).click()
    assert len(messages) == 1, selector
    return messages[0]


def focused(page):
    loc = page.locator
    assert page.title() == "面試見｜中五升學規劃與課程探索"
    expect(loc(".course-section,.other-tools,[data-saved-alert],[data-task-menu],[data-fair-mission],"
               ".tool-switch,[data-occ-detail],[data-j-grade],[data-folio-field],[data-start-course],"
               "[data-quick],[data-teacher],[data-practice-focus],[data-careers]")).to_have_count(0)
    expect(loc("[data-entry-action] strong")).to_have_text(["升學規劃", "課程探索"])
    clipped = loc("#screen button,dialog[open] button").evaluate_all("""els=>els.filter(e=>{
      const r=e.getBoundingClientRect();
      return r.width && (e.scrollWidth>e.clientWidth+2 || (innerWidth<900 && r.height<43.9));
    }).map(e=>e.innerText)""")
    assert not clipped, clipped


def verify(browser, site, width):
    with student(browser, site, width, 335 if width == 668 else None) as (page, check):
        loc = page.locator
        def click(selector):
            loc(selector).click()
        def verify_view(label):
            focused(page)
            check(label)
        page.goto(site + "?grade=5&shared=1")
        expect(loc("[data-audience=plan]")).to_have_attribute("aria-pressed", "true")
        expect(loc("#shared-device")).to_be_disabled()
        if width in (320, 668):
            click(".top [data-large-text]")
        verify_view("中五直達，只顯示兩個入口")
        loc("[data-entry-action=match]").press("Enter")
        expect(loc("[data-study-tab][aria-current]")).to_have_text("課程探索")
        expect(loc("#study-count")).to_contain_text("974")
        expect(loc("#dse-zh")).to_have_count(0)
        click("[data-study-topic=畫畫]")
        expect(loc("#study-note")).to_contain_text("繪畫與設計")
        expect(loc("[data-study-course]")).to_have_count(8)
        click("#study-more")
        expect(loc("[data-study-course]")).to_have_count(16)
        expect(loc("[data-study-course] h4").nth(8)).to_be_focused()
        query = loc("#study-query")
        query.fill("我唔想做護士")
        expect(loc("#study-note")).to_contain_text("否定句")
        expect(loc("[data-study-course]")).to_have_count(0)
        click("[data-study-edit]")
        expect(query).to_be_focused()
        query.fill("2028/29")
        expect(loc("#study-note")).to_contain_text("未收錄")
        click("#study-cards [data-study-clear]")
        expect(query).to_have_value("")
        click("#study-search summary")
        loc("#study-year").select_option("2027/28")
        expect(loc("#study-count")).to_contain_text("599")
        loc("#study-institution").select_option(label="香港理工大學")
        loc("#study-area").select_option("醫療及健康")
        loc("#study-funding").select_option("UGC 資助")
        loc('#study-search input[name=skills][value="0"]').check()
        query.fill("ＪＳ－３６４８")
        expect(loc("#study-count")).to_have_text("找到 1 個課程選項")
        expect(loc("#study-cards")).to_contain_text("同理及溝通")
        verify_view("無成績也可從興趣、學年、資助、強項和課程編號搜尋")
        click("[data-study-view]")
        detail = loc("[data-study-detail]")
        expect(detail).to_contain_text("學習內容例子")
        expect(detail).to_contain_text("第 3 級")
        expect(detail).to_contain_text("不保證取錄")
        expect(detail.locator("a").first).to_have_attribute("href", re.compile("^https://"))
        expect(detail).to_contain_text("HK$49,500")
        click("[data-study-detail] summary")
        expect(detail.locator("output")).to_contain_text("HK$247,500")
        loc("#study-annual").fill("10000")
        expect(detail.locator("output")).to_contain_text("HK$50,000")
        click("[data-study-detail] [data-study-save]")
        click("[data-study-detail] [data-study-compare]")
        loc("[data-study-back]").first.click()
        expect(loc("[data-study-view]")).to_be_focused()
        expect(loc("#study-year")).to_have_value("2027/28")
        click(".study-count [data-study-clear]")
        query.fill("VTC 軟件工程")
        expect(loc("[data-study-course]")).to_have_count(2)
        loc("#study-cards [data-study-compare]").first.click()
        pair = loc(".study-compare")
        expect(pair.locator("summary")).to_be_focused()
        for text in ("JS3648", "IT114105", "學費及資助", "科目要求", "修業期"):
            expect(pair).to_contain_text(text)
        pair.locator("[data-study-save]").last.click()
        expect(loc("[data-study-total]")).to_contain_text("2")
        verify_view("核對課程、來源和學費，跨搜尋保留比較和兩個收藏")
        pair.locator("[data-study-view]").first.click()
        expect(loc("#study-annual")).to_have_value("10000")
        click("[data-study-detail] [data-study-check]")
        expect(loc("[data-study-tab][aria-current]")).to_have_text("升學規劃")
        expect(loc("[data-dse-target]")).to_contain_text("護理")
        loc("#dse-zh").select_option("4")
        click("[data-dse-check]")
        expect(loc("#dse-query")).to_have_value("JS3648")
        expect(loc("[data-dse-result]")).to_have_count(1)
        expect(loc("#dse-pair")).to_contain_text("2/2")
        expect(loc("#dse-pair")).to_contain_text("IT114105")
        click("[data-dse-path]")
        expect(loc("[data-study-fees]")).to_be_focused()
        loc("[data-study-back]").first.click()
        expect(loc("[data-dse-path]")).to_be_focused()
        loc("#dse-zh").select_option("1")
        click("[data-study-tab=match]")
        expect(loc("[data-study-status]")).to_have_count(0)
        expect(query).to_have_value("VTC 軟件工程")
        click("[data-study-tab=dse]")
        click("[data-dse-check]")
        expect(loc("[data-dse-result=fail]")).to_have_count(1)
        click("[data-study-mode=plan]")
        expect(loc("[data-study-choice]")).to_have_count(2)
        expect(loc("[data-study-status=fail]").first).to_be_visible()
        expect(loc("[data-study-copy=save],[data-study-copy=load],[data-study-copy=remove]")).to_have_count(0)
        verify_view("指定課程核對 DSE，改成績後只顯示新配對")
        click(".study-goals summary")
        loc("[data-study-mark=zh]").select_option("5**")
        first = '[data-study-choice="0"]'
        click(first + " [data-study-goal=first]")
        loc("[data-study-goal=backup]").last.click()
        goals = loc("[data-study-targets] p")
        expect(goals.first).to_contain_text("JS3648")
        expect(goals.last).to_contain_text("IT114105")
        confirm(page, first + " [data-study-goal=backup]")
        expect(goals.last).to_contain_text("JS3648")
        confirm(page, first + " [data-study-forget]", False)
        expect(loc("[data-study-choice]")).to_have_count(2)
        expect(loc("[data-study-done]")).to_be_disabled()
        loc("[data-study-field=action]").fill("星期三問老師")
        loc("[data-study-field=reason]").fill("想比較實習安排")
        loc("[data-study-day]").fill("2028-02-29")
        loc("[data-study-done]").check()
        click("[data-study-compare-goals]")
        expect(pair.locator("summary")).to_be_focused()
        expect(pair.locator(".study-line").first.locator("b").first).to_contain_text("IT114105")
        click("[data-study-tab=dse]")
        click("[data-study-mode=routes]")
        expect(loc("[data-study-body]")).to_contain_text("未必能直接升讀三年級")
        click("[data-study-level=副學士]")
        expect(loc("#study-level")).to_have_value("副學士")
        expect(loc("#study-query")).to_have_value("")
        expect(loc(".study-compare")).to_contain_text("IT114105")
        click("[data-study-mode=plan]")
        expect(loc("[data-study-mark=zh]")).to_have_value("5**")
        expect(loc("[data-study-done]")).to_be_checked()
        close(page)
        expect(loc("[data-resume=dse]")).to_be_visible()
        expect(loc("#screen")).not_to_contain_text(re.compile("星期三|JS3648|實習安排|5\\*\\*|IT114105"))
        verify_view("選首選和後備、記下行動和回顧日，首頁不披露內容")
        click("[data-audience=apply]")
        expect(loc("[data-resume=dse],[data-resume=match]")).to_have_count(0)
        click("[data-entry-action=list]")
        click("[data-apply-tab=dse]")
        expect(loc("#dse-zh")).to_have_value("")
        close(page)
        click("[data-audience=plan]")
        click("[data-resume=dse]")
        expect(loc("[data-study-field=action]")).to_have_value("星期三問老師")
        click("[data-study-mode=dse]")
        expect(loc("#dse-zh")).to_have_value("1")
        click("[data-dse-reset]")
        expect(loc("#dse-zh")).to_be_focused()
        expect(loc("#dse-zh")).to_have_value("")
        click("[data-study-mode=plan]")
        expect(loc("[data-study-mark],[data-study-status]")).to_have_count(0)
        expect(loc("[data-study-choice]")).to_have_count(2)
        confirm(page, "[data-study-end]", False)
        expect(loc("[data-study-choice]")).to_have_count(2)
        confirm(page, "[data-study-end]")
        expect(loc("#dialog")).to_be_hidden()
        expect(loc("[data-resume]")).to_have_count(0)
        click("[data-entry-action=match]")
        expect(loc("[data-study-pair]")).to_be_empty()
        expect(loc("#study-level")).to_have_value("")
        click("[data-study-mode=plan]")
        expect(loc("[data-study-choice]")).to_have_count(0)
        expect(loc("[data-study-field=action]")).to_have_value("")
        verify_view("中五和中六分開，清除成績保留收藏，共用交機清除全部暫存")


def private(browser, site):
    with student(browser, site, 390, shared=False) as (page, check):
        loc = page.locator
        def click(selector):
            loc(selector).click()
        def read():
            return page.evaluate("key=>localStorage.getItem(key)", KEY)
        page.goto(site + "?grade=5")
        click("[data-entry-action=dse]")
        loc("#dse-zh").select_option("5**")
        click("[data-dse-check]")
        loc("#dse-query").fill("JS3648")
        click("[data-dse-save]")
        click("[data-dse-save]")
        click("[data-study-goal=first]")
        loc("[data-study-field=reason]").fill("<em>我喜歡實習</em>")
        loc("[data-study-field=action]").fill("核對指定選修")
        loc("[data-study-done]").check()
        assert read() is None
        confirm(page, "[data-study-copy=save]", False)
        assert read() is None
        assert "同一瀏覽器" in confirm(page, "[data-study-copy=save]")
        saved = read()
        assert saved and "JS3648" in saved and "5**" not in saved and "query" not in saved
        page.evaluate("""()=>{window.print=()=>window.printed=document.querySelector('.study-sheet').outerHTML}""")
        click("[data-study-copy=print]")
        expect(loc(".study-sheet")).to_have_count(0)
        sheet = page.evaluate("window.printed")
        assert "核對指定選修" in sheet and "&lt;em&gt;" in sheet and "5**" not in sheet
        page.reload()
        click("[data-entry-action=dse]")
        expect(loc("#dse-zh")).to_have_value("")
        click("[data-study-mode=plan]")
        expect(loc("[data-study-choice]")).to_have_count(0)
        confirm(page, "[data-study-copy=load]")
        expect(loc("[data-study-targets]")).to_contain_text("JS3648")
        expect(loc("[data-study-field=reason]")).to_have_value("<em>我喜歡實習</em>")
        expect(loc("[data-study-done]")).to_be_checked()
        loc("[data-study-field=action]").fill("重新核對")
        expect(loc("[data-study-done]")).not_to_be_checked()
        assert read() == saved
        check("私人裝置明確儲存、載入及列印，副本沒有成績")
        page.goto(site + "?grade=5&shared=1")
        click("[data-entry-action=dse]")
        click("[data-study-mode=plan]")
        expect(loc("[data-study-choice],[data-study-copy=load]")).to_have_count(0)
        confirm(page, "[data-study-end]")
        expect(loc("#dialog")).to_be_hidden()
        assert read() == saved
        page.goto(site + "?grade=5")
        click("[data-entry-action=dse]")
        click("[data-study-mode=plan]")
        confirm(page, "[data-study-copy=remove]")
        assert read() is None
        check("共用入口不讀取或改動私人副本，回私人模式才可刪除")


if __name__ == "__main__":
    run(verify, widths=(320, 390, 668, 1366), local=private)

"""S6 applications and practice. Use only local test data and same-site GETs."""
import re
from playwright.sync_api import expect
from stage38_support import close, run, student

S5 = "min-si-gin.s5-study.v1"
LIST = "min-si-gin.study-plan.v1"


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
    assert page.title() == "面試見｜中六升學申請與面試實戰"
    expect(loc("[data-audience=apply]")).to_have_attribute("aria-pressed", "true")
    expect(loc("[data-entry-action] strong")).to_have_text(["升學申請", "面試實戰"])
    expect(loc(".course-section,.other-tools,[data-saved-alert],[data-task-menu],.fair-entry,"
               "[data-fair-mission],.tool-switch,[data-occ-detail],[data-j-grade],[data-folio-field],"
               "[data-teacher],[data-careers],[data-career-mode]")).to_have_count(0)


def verify(browser, site, width):
    with student(browser, site, width, 335 if width == 668 else None) as (page, check):
        loc = page.locator
        def click(selector):
            loc(selector).click()
        page.goto(site + "?grade=6&shared=1")
        expect(loc("[data-entry-action=list]")).to_be_visible()
        focused(page)
        expect(loc("#shared-device")).to_be_disabled()
        expect(loc("#screen")).not_to_contain_text(re.compile("選科|職業|生涯檔案|嘉年華|DSE|聯招"))
        loc("[data-entry-action=list]").press("Enter")
        expect(loc(".apply-tabs button")).to_have_text(["申請清單","找課程","DSE 配對","院校更新"])
        expect(loc("[data-from-study],[data-remember],[data-export-plan],[data-import-plan]")).to_have_count(0)
        expect(loc("[data-planning=list]")).to_contain_text("只記錄進度")
        click("[data-add-course]")
        query = loc("#apply-query")
        query.fill("JS3648")
        loc("[data-apply-filter=channel]").select_option("direct")
        expect(loc("[data-apply-course]")).to_have_count(0)
        expect(query).to_have_value("JS3648")
        loc("[data-apply-filter=channel]").select_option("jupas")
        loc("[data-apply-filter=year]").select_option("2027/28")
        loc("[data-apply-filter=institution]").select_option(label="香港理工大學")
        result = loc("[data-apply-course]")
        expect(result).to_have_count(1)
        expect(result).to_contain_text("大學聯招（JUPAS）")
        expect(result.locator("a")).to_have_attribute("href",re.compile(r"^https://www\.jupas\.edu\.hk/"))
        click("[data-admissions]")
        expect(loc("dialog")).to_contain_text("HKDSE 最低科目要求")
        expect(loc("[data-teacher],[data-careers],[data-planner=path]")).to_have_count(0)
        click("[data-plan-back]")
        expect(query).to_have_value("JS3648")
        expect(loc("[data-admissions]")).to_be_focused()
        click("[data-bookmark]")
        expect(loc("[data-application] h3")).to_be_focused()
        expect(loc("[data-application] h3")).to_be_in_viewport()
        expect(loc("[data-edit=stage]")).to_have_value("0")
        check("聯招及院校篩選、入讀要求、返回搜尋、新增申請後定位")
        days = page.evaluate("[4,9].map(d=>new Date(Date.now()+86400000*d).toISOString().slice(0,10))")
        loc("[data-edit=deadline]").fill(days[0])
        loc("[data-edit=date]").fill(days[1])
        expect(loc(".plan-overview")).to_contain_text(days[0])
        loc("[data-edit=stage]").select_option("3")
        expect(loc(".plan-overview")).to_contain_text(days[1])
        loc("[data-task='0']").check()
        click("[data-interview-calendar]")
        expect(loc("#dialog")).to_contain_text("面試日程及限期")
        click("[data-plan-back]")
        expect(loc("[data-task='0']")).to_be_checked()
        click("[data-application] [data-planner=updates]")
        expect(loc("[data-update-index]")).to_have_count(1)
        expect(loc("[data-update-index]")).to_contain_text("JS3648")
        expect(loc("#update-scan")).to_be_hidden()
        click("[data-apply-tab=dse]")
        loc("#dse-zh").select_option("5**")
        click("[data-dse-check]")
        loc("#dse-query").fill("JS3648")
        expect(loc("[data-dse-result]")).to_have_count(1)
        expect(loc("[data-dse-path],[data-switch-tool]")).to_have_count(0)
        click("[data-dse-save]")
        expect(loc("[data-edit=date]")).to_have_value(days[1])
        expect(loc("[data-edit=stage]")).to_have_value("3")
        click("[data-apply-tab=find]")
        click("[data-apply-clear]")
        loc("[data-apply-filter=channel]").select_option("unknown")
        expect(result.first).to_contain_text("途徑待核實")
        click("[data-apply-more]")
        expect(result).to_have_count(16)
        loc("[data-apply-filter=channel]").select_option("direct")
        query.fill("VTC 軟件工程")
        expect(result).to_have_count(2)
        expect(result.first).to_contain_text("IT114105")
        expect(result.last).to_contain_text("IT114105K")
        close(page)
        focused(page)
        expect(loc("#screen")).not_to_contain_text(re.compile("JS3648|IT114105|5\\*\\*|軟件工程|"+days[1]))
        click("[data-audience=plan]")
        expect(loc("[data-resume=find],[data-resume=dse],[data-resume=list]")).to_have_count(0)
        click("[data-entry-action=dse]")
        expect(loc("#dse-zh")).to_have_value("")
        close(page)
        click("[data-audience=apply]")
        click("[data-resume=find]")
        expect(query).to_have_value("VTC 軟件工程")
        close(page)
        check("清單進度、個人日期與公開日程、DSE 配對、非聯招及待核實途徑、跨年級保密")
        click("[data-entry-action=catalogue]")
        expect(loc("#catalog-search")).to_be_focused()
        expect(loc("[data-career-mode],[data-teacher],[data-careers]")).to_have_count(0)
        click("[data-training-tab=count]")
        click("[data-pg-import='0']")
        expect(loc("[data-pg-date]")).to_have_value(days[1])
        expect(loc("[data-pg-course]")).to_have_value("0")
        expect(loc(".pg-task")).to_have_count(7)
        expect(loc("[data-pg-portfolio]")).to_have_count(0)
        close(page)
        loc("[data-apply-pick]").select_option("0")
        click("[data-apply-target] [data-library]")
        expect(loc(".library-bank")).to_contain_text("模擬題庫")
        expect(loc("[data-teacher],[data-careers]")).to_have_count(0)
        close(page)
        click("[data-apply-target] [data-start-course]")
        expect(loc(".interview-email")).to_contain_text("Simulated email")
        expect(loc("#screen")).to_contain_text("模擬面試通知")
        expect(loc("[data-practice-focus]")).to_contain_text("中六")
        click("#screen [data-step='0']")
        expect(loc("[data-apply-pick]")).to_have_value("0")
        expect(loc("[data-apply-target] [data-start-course]")).to_be_focused()
        click("[data-apply-target] [data-group-drill]")
        expect(loc("#lesson-summary")).to_contain_text("JS3648")
        expect(loc("#lesson-form [name=topic]")).to_have_value("collaboration")
        click("[data-launch]")
        click("[data-mode=type]")
        draft = "我會先問組員有甚麼顧慮，再一起試行。"
        loc("#typed").fill(draft)
        click("[data-pause-practice]")
        expect(loc("[data-resume=practice]")).to_be_focused()
        expect(loc("#screen")).not_to_contain_text(draft)
        click("[data-audience=start]")
        expect(loc("[data-resume=practice],[data-resume=list],#catalog-search")).to_have_count(0)
        click("[data-audience=apply]")
        click("[data-resume=practice]")
        expect(loc("#typed")).to_have_value(draft)
        click("[data-action=submit]")
        if not loc("#typed").count():
            click("[data-mode=type]")
        loc("#typed").fill("我會請每一位提出優點，再商討下一步。")
        click("[data-action=submit]")
        expect(loc("#drill-progress")).to_contain_text("已練主題")
        click(".extra-review>summary")
        loc("[data-progress-rating='0']").select_option("2")
        click("[data-progress-report=save]")
        expect(loc(".pg-response")).to_contain_text("本分頁")
        expect(loc(".pg-response")).not_to_contain_text("生涯檔案")
        click("[data-pause-practice]")
        click("[data-resume=practice]")
        expect(loc(".extra-review[open]")).to_be_visible()
        click("[data-pause-practice]")
        click("[data-discard-practice]")
        click("[data-action=confirm-exit]")
        expect(loc("[data-resume=practice]")).to_have_count(0)
        click("[data-entry-action=catalogue]")
        click("[data-training-tab=history]")
        expect(loc(".pg-body")).to_contain_text("已記錄 1 次")
        expect(loc(".pg-body")).to_contain_text("JS3648")
        expect(loc(".pg-body")).not_to_contain_text(draft)
        close(page)
        check("按清單課程進入面試倒數、完整模擬及小組追問，暫停、重開回顧及保留自評")
        click("[data-planner=list]")
        expect(loc("[data-edit=date]")).to_have_value(days[1])
        confirm(page,"[data-hand-over]",False)
        expect(loc("[data-edit=stage]")).to_have_value("3")
        confirm(page,"[data-hand-over]")
        focused(page)
        expect(loc(".continue-card")).to_have_count(0)
        click("[data-entry-action=list]")
        expect(loc("[data-application]")).to_have_count(0)
        click("[data-apply-tab=dse]")
        expect(loc("#dse-zh")).to_have_value("")
        close(page)
        click("[data-entry-action=catalogue]")
        expect(loc("[data-apply-pick]")).to_have_count(0)
        click("[data-training-tab=history]")
        expect(loc(".pg-body")).to_contain_text("已記錄 0 次")
        close(page)
        click("[data-try-quick]")
        expect(loc("#lesson-summary")).to_contain_text("IT114105")
        expect(loc("#lesson-form [name=topic]")).to_have_value("evidence")
        close(page)
        check("交機可取消，確認後清除所有暫存並留在中六入口，沒有清單也可試練")


def private(browser, site):
    with student(browser, site, 390, shared=False) as (page, check):
        loc = page.locator
        def click(selector):
            loc(selector).click()
        def read(key):
            return page.evaluate("key=>localStorage.getItem(key)", key)
        page.add_init_script("""{
          window.listAccess = [];
          for (const op of ["getItem","setItem","removeItem"]) {
            const native = Storage.prototype[op];
            Storage.prototype[op] = function(key,...args) {
              if (/min-si-gin\\.(s5-study|study-plan)/.test(key)) window.listAccess.push([op,key]);
              return native.call(this,key,...args);
            };
          }
        }""")
        page.goto(site + "?grade=5")
        click("[data-entry-action=match]")
        for code in ["JS3648", "IT114105"]:
            loc("#study-query").fill(code)
            loc("[data-study-course] [data-study-save]").first.click()
        click("[data-study-tab=dse]")
        click("[data-study-mode=plan]")
        loc("[data-study-goal=first]").first.click()
        loc("[data-study-goal=backup]").last.click()
        loc("[data-study-field=reason]").fill("私人的中五筆記")
        confirm(page,"[data-study-copy=save]")
        original = read(S5)
        assert "私人的中五筆記" in original and "IT114105" in original and "JS3648" in original
        close(page)
        click("[data-audience=apply]")
        click("[data-entry-action=list]")
        expect(loc("[data-application]")).to_have_count(0)
        click("[data-from-study=tab]")
        expect(loc(".apply-option")).to_have_count(2)
        expect(loc("[data-study-import]")).not_to_contain_text("私人的中五筆記")
        expect(loc("[data-add-choices]")).to_be_disabled()
        loc(".apply-option input[value='0']").check()
        click("[data-cancel-choices]")
        expect(loc("[data-application]")).to_have_count(0)
        click("[data-from-study=tab]")
        loc(".apply-option input[value='0']").check()
        click("[data-add-choices]")
        expect(loc("[data-application]")).to_have_count(1)
        expect(loc("[data-application]")).to_contain_text("JS3648")
        loc("[data-edit=stage]").select_option("3")
        loc("[data-edit=date]").fill("2028-02-29")
        click(".plan-check summary")
        loc("[data-task='1']").check()
        assert read(LIST) is None
        click("[data-apply-settings] summary")
        loc("[data-remember]").check()
        saved = read(LIST)
        assert "JS3648" in saved and "IT114105" not in saved and "私人的中五筆記" not in saved
        assert read(S5) == original
        check("只帶入勾選的中五收藏，取消不改清單，私人儲存需主動開啟")

        page.goto(site + "?grade=6")
        click("[data-entry-action=list]")
        expect(loc("[data-edit=date]")).to_have_value("2028-02-29")
        expect(loc("[data-task='1']")).to_be_checked()
        assert not any(key == S5 for _, key in page.evaluate("listAccess"))
        click("[data-from-study=device]")
        expect(loc("[data-study-import]")).to_contain_text("首選")
        expect(loc("[data-study-import]")).to_contain_text("後備")
        expect(loc(".apply-option input[value='0']")).to_be_disabled()
        assert read(LIST) == saved
        loc(".apply-option input:enabled").check()
        click("[data-add-choices]")
        expect(loc("[data-application]")).to_have_count(2)
        original_card = loc('[data-application="0"]')
        expect(original_card.locator("[data-edit=stage]")).to_have_value("3")
        expect(original_card.locator("[data-edit=date]")).to_have_value("2028-02-29")
        expect(original_card.locator("[data-task='1']")).to_be_checked()
        both = read(LIST)
        assert "IT114105" in both and "私人的中五筆記" not in both
        assert read(S5) == original
        close(page)
        focused(page)
        expect(loc("#screen")).not_to_contain_text(re.compile("2028|JS3648|IT114105|私人的中五筆記"))
        check("重載沿用舊清單，按要求才讀中五副本，重複項目保留日期、進度和勾選")

        page.goto(site + "?grade=6&shared=1")
        click("[data-entry-action=list]")
        expect(loc("[data-from-study],[data-remember],[data-application]")).to_have_count(0)
        click("[data-add-course]")
        loc("#apply-query").fill("JS3648")
        click("[data-bookmark]")
        expect(loc("[data-edit=stage]")).to_have_value("0")
        expect(loc("[data-edit=date]")).to_have_value("")
        confirm(page, "[data-hand-over]")
        focused(page)
        assert page.evaluate("listAccess") == []
        assert read(S5) == original and read(LIST) == both
        check("學校連結及交機不讀寫兩份私人副本")

        page.goto(site + "?grade=6")
        page.evaluate("key=>localStorage.setItem(key,'{bad data')", S5)
        click("[data-entry-action=list]")
        click("[data-from-study=device]")
        expect(loc("[data-study-import] [role=alert]")).to_contain_text("已保留")
        expect(loc("[data-application]")).to_have_count(2)
        assert read(LIST) == both
        close(page)
        click("[data-action=clear-device]")
        click("[data-action=confirm-clear-device]")
        assert read(S5) is None and read(LIST) is None
        check("損壞的中五副本不會覆寫申請清單，確認清除裝置後兩份資料一併移除")


if __name__ == "__main__":
    run(verify, widths=(320, 390, 668, 1366), local=private)

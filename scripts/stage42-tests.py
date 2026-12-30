"""S3 direct entry, interest comparisons, worksheet, fair and class handover."""
import re
from playwright.sync_api import expect
from stage38_support import student, close, tool, run

UNRELATED = re.compile(r"升學|職業|大專|大學|聯招|入學|收生|院校|就業|生涯檔案|面試(?!見)|DSE|JUPAS|JS\d{4}|平面設計師|保育項目助理|程式員", re.I)


def focused(page):
    """Include collapsed cards and accessibility labels, not only visible text."""
    loc = page.locator
    expect(loc("[data-audience=choose]")).to_have_attribute("aria-pressed", "true")
    expect(loc("#screen [data-task-menu],.course-section,.other-tools,.tool-switch,[data-saved-alert],"
               "[data-j-jump],[data-j-analysis],[data-j-reference],[data-j-explore],[data-j-portfolio],"
               "[data-j-role],[data-pair-more],[data-cf=sample],[data-cf=career],[data-cf=read],"
               "#screen a[href*='Subject-Guide'],#dialog a[href*='Subject-Guide']")).to_have_count(0)
    text = page.title() + loc("body").inner_text()
    text += loc("#screen,dialog[open]").evaluate_all("""roots=>roots.map(root=>root.textContent+
        [...root.querySelectorAll("[aria-label], [title], [placeholder]")].map(n=>
        [n.getAttribute("aria-label"),n.title,n.placeholder].join(" ")).join(" ")).join(" ")""")
    found = UNRELATED.search(text)
    assert not found, (found.group(), text[max(0,found.start()-20):found.end()+30])
    assert page.evaluate("""()=>[...document.querySelectorAll('#screen button,dialog[open] button')].every(e=>{
      const r=e.getBoundingClientRect();
      return !r.width || (e.scrollWidth<=e.clientWidth+2 && (innerWidth>=900||r.height>=43.9));
    })"""), "Clipped or undersized button"


def verify(browser,site,width):
    with student(browser,site,width,320 if width==668 else None) as (page,check):
        loc=page.locator
        def click(selector):
            loc(selector).click()
        def cf(action,value=""):
            click(f'button[data-cf="{action}"][data-value="{value}"]')
        def step(key):
            click(f"[data-j-step={key}]")
        def resume(key):
            sel=f"[data-resume={key}]"
            if not loc(sel).is_visible():
                click(".continue-card summary")
            click(sel)
        def validate(label):
            focused(page)
            check(label)

        page.goto(site+"?grade=3&shared=1")
        expect(loc("#shared-device")).to_be_disabled()
        expect(loc(".choice-doors button")).to_have_count(2)
        expect(loc("[data-fair-open]")).to_have_count(0)
        if width in (320,668):
            click(".top [data-large-text]")
        validate("中三共用直達 · 兩個入口")
        click("[data-entry-action=activity]")
        expect(loc("[data-j-topic]")).to_have_count(6)
        click('[data-j-topic="我仲未知道"]')
        expect(loc(".jr-card")).to_have_count(3)
        expect(loc("[data-j-help] button")).to_have_count(1)
        page.get_by_role("button",name="查看全部 22 個選項").click()
        expect(loc(".jr-card")).to_have_count(22)
        validate("未有方向可先試三個活動，再看全部")
        click('[data-j-topic="畫畫及設計"]')
        expect(loc(".jr-card")).to_have_count(2)
        click("[data-pair-id=art]")
        click("[data-pair-id=design]")
        expect(loc("[data-j-pair]")).to_contain_text("兩款筆架")
        expect(loc("[data-j-pair]")).to_contain_text("小海報")
        click('[data-j-topic="做實驗"]')
        click("[data-pair-id=bio]")
        loc("[data-swap-activity=bio] button").filter(has_text="取消").click()
        expect(loc("[data-pair-id=bio]")).to_be_focused()
        click("[data-pair-id=bio]")
        loc("[data-swap-activity=bio] button").filter(has_text="視覺藝術").click()
        expect(loc("[data-j-pair]")).to_contain_text("生物")
        expect(loc("[data-j-pair]")).not_to_contain_text("視覺藝術")
        click('[data-j-topic="畫畫及設計"]')
        click("[data-pair-id=art]")
        loc("[data-swap-activity=art] button").filter(has_text="生物").click()
        expect(loc("[data-j-pair] h3")).to_be_focused()
        expect(loc("[data-j-add][aria-pressed=true]")).to_have_count(0)
        validate("跨主題換走一科或取消，兩科對照不代選")
        click("[data-pick-subject=art]")
        expect(loc("[data-j-subject=art] h4")).to_be_focused()
        click('[data-j-add=art][data-j-plan="0"]')
        step("activity")
        expect(loc("#jr-query")).to_have_value("畫畫及設計")
        click("[data-pick-subject=design]")
        click('[data-j-add=design][data-j-plan="1"]')
        step("pick")
        click("[data-j-all]")
        expect(loc("[data-j-subject]")).to_have_count(22)
        click(".jr-basics-toggle summary")
        expect(loc(".jr-basics-toggle")).to_contain_text("M2")
        loc("#jr-query").fill("唔鍾意畫畫")
        validate("高中選科、搜尋提示和科目詳情")
        click("[data-j-all]")
        step("compare")
        expect(loc('[data-j-combination="0"]')).to_contain_text("視覺藝術")
        expect(loc('[data-j-combination="1"]')).to_contain_text("設計與應用科技")
        loc('[data-j-ext="0"]').select_option("M1")
        loc('[data-j-block="art"]').select_option("1")
        loc('[data-j-block="M1"]').select_option("1")
        expect(loc(".jr-warning").first).to_contain_text("同在第 1 欄")
        loc('[data-j-block="M1"]').select_option("2")
        click('[data-j-check="0"]')
        page.evaluate("() => { window.print=()=>window.printed=document.querySelector('.jr-print').textContent }")
        click("[data-j-print]")
        sheet=page.evaluate("window.printed")
        assert all(word in sheet for word in ("視覺藝術","設計與應用科技","M1","已問","後備"))
        assert not UNRELATED.search(sheet)
        expect(loc(".jr-print")).to_have_count(0)
        validate("欄次衝突、延伸單元和列印內容")
        close(page)
        click("[data-entry-action=activity]")
        click(".jr-carnival summary")
        click("[data-fair-mission]")
        expect(loc("[data-cf=visit]")).to_have_count(6)
        validate("遊戲從興趣頁進入")
        cf("visit","art")
        for i in range(3):
            cf("add",i)
        cf("finish")
        expect(loc(".cf-result")).to_contain_text("排海報版面")
        validate("結局顯示活動")
        cf("book")
        expect(loc(".cf-last")).to_contain_text("排海報版面")
        cf("connect","art")
        validate("護照只連回科目")
        close(page)
        expect(loc(".continue-card .cta[data-resume=fair-3]")).to_be_visible()
        expect(loc("[data-resume=activity]")).to_have_count(1)
        resume("junior")
        expect(loc("[data-j-block=art]")).to_have_value("1")
        expect(loc("[data-j-block=M1]")).to_have_value("2")
        expect(loc("[data-j-check]").first).to_be_checked()
        close(page)
        expect(loc(".continue-card .cta[data-resume=junior]")).to_be_visible()
        resume("activity")
        expect(loc("[data-j-pair]")).to_contain_text("2/2")
        close(page)
        validate("遊戲、兩科對照及選科組合分別接續")
        page.once("dialog",lambda d:d.accept())
        click(".continue-card [data-finish-shared]")
        expect(loc(".continue-card")).to_have_count(0)
        click("[data-entry-action=junior]")
        expect(loc("[data-j-subject]")).to_have_count(22)
        expect(loc("[data-j-add][aria-pressed=true]")).to_have_count(0)
        step("activity")
        expect(loc("[data-j-pair]")).to_be_hidden()
        validate("共用交機清除選科和活動")


def private(browser,site):
    with student(browser,site,390) as (page,check):
        loc=page.locator
        loc("[data-audience=teacher]").click()
        loc("[data-entry-action=school]").click()
        loc("[data-grid-action=example]").click()
        loc(".jr-grid-editor [type=submit]").click()
        loc("[data-j-step=school]").click()
        loc("[data-grid-action=share]").click()
        link=loc("[data-grid-share] input").input_value()
        # Same document, only #school= changes. No manual reload.
        page.goto(link)
        expect(loc(".jr-school-status")).to_contain_text("從分享連結載入")
        expect(loc("[data-j-step=pick]")).to_have_attribute("aria-current","step")
        focused(page)
        page.goto(site+"?shared=1#school=bad")
        expect(loc(".jr-school-status")).to_contain_text("仍沿用原來的選科表")
        focused(page)
        check("共用入口同一分頁開啟校本表，錯誤連結不會覆蓋有效欄次")
    with student(browser,site,390,shared=False) as (page,check):
        loc=page.locator
        page.goto(site+"?grade=3")
        expect(loc("#shared-device")).not_to_be_checked()
        before=page.evaluate("[Object.entries(localStorage),Object.entries(sessionStorage)]")
        loc("[data-entry-action=junior]").click()
        loc('[data-j-add=chem][data-j-plan="0"]').click()
        close(page)
        loc("[data-audience=teacher]").click()
        tool(page,"junior")
        loc("[data-j-step=pick]").click()
        expect(loc('[data-j-add=chem][data-j-plan="0"]')).to_have_attribute("aria-pressed","false")
        loc('[data-j-add=phy][data-j-plan="1"]').click()
        close(page)
        loc("[data-audience=choose]").click()
        focused(page)
        loc("[data-resume=junior]").click()
        expect(loc('[data-j-add=chem][data-j-plan="0"]')).to_have_attribute("aria-pressed","true")
        expect(loc('[data-j-add=phy][data-j-plan="1"]')).to_have_attribute("aria-pressed","false")
        close(page)
        assert before==page.evaluate("[Object.entries(localStorage),Object.entries(sessionStorage)]")
        page.reload()
        expect(loc("[data-resume]")).to_have_count(0)
        loc("[data-entry-action=junior]").click()
        expect(loc("[data-j-add][aria-pressed=true]")).to_have_count(0)
        check("私人裝置不儲存中三組合，跨年級不混用，重載清除")
        loc('[data-j-add=chem][data-j-plan="1"]').press("Space")
        page.keyboard.press("Escape")
        expect(loc("[data-resume=junior]")).to_be_visible()
        page.once("dialog",lambda d:d.dismiss())
        loc("#shared-device").click()
        expect(loc("#shared-device")).not_to_be_checked()
        loc("[data-resume=junior]").press("Enter")
        expect(loc('[data-j-add=chem][data-j-plan="1"]')).to_have_attribute("aria-pressed","true")
        close(page)
        page.once("dialog",lambda d:d.accept())
        loc("#shared-device").click()
        expect(loc("#shared-device")).to_be_checked()
        expect(loc("[data-resume]")).to_have_count(0)
        loc("[data-entry-action=junior]").press("Space")
        expect(loc("[data-j-subject]")).to_have_count(22)
        expect(loc("[data-j-add][aria-pressed=true]")).to_have_count(0)
        focused(page)
        check("鍵盤選科、取消轉換保留組合，確認共用模式後清除")


if __name__=="__main__":
    run(verify,widths=(320,390,668,1366),local=private)

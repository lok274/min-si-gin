"""Mobile reading, keyboard focus, long labels and navigation without losing work."""
from playwright.sync_api import expect
from stage38_support import activity_mode, student, tool, close, run


def verify(browser, site, width):
    height = {320: 568, 668: 320, 768: 900}.get(width, 800)
    with student(browser, site, width, height) as (page, check):
        loc = page.locator
        def fits(name):
            problems = page.evaluate("""() => {
              const root=document.querySelector("dialog[data-student-guide][open],#dialog[open]:not(:has(~dialog[open]))") || document.documentElement;
              const failures=[];
              if(root.scrollWidth>root.clientWidth+1)failures.push(["page",root.scrollWidth,root.clientWidth]);
              for(const e of root.querySelectorAll('button,select,summary,textarea,input:not([type=checkbox],[type=radio]),.reading-choice')){
                const r=e.getBoundingClientRect();
                if(!r.width||r.height<1||e.disabled)continue;
                const tag=e.id||e.className||e.innerText.slice(0,16);
                if(innerWidth<900&&r.height<43.9&&!e.matches('.reading-choice'))failures.push(["tap",tag,r.height]);
                if(innerWidth<900&&e.matches('textarea,select,input')&&parseFloat(getComputedStyle(e).fontSize)<16)
                  failures.push(["input",tag]);
                if(!e.matches('select,textarea,input')&&e.scrollWidth>e.clientWidth+2)failures.push(["clipped",tag]);
              }
              return failures;
            }""")
            assert not problems, (width, name, problems[:8])
        def focused(selector):
            expect(loc(selector)).to_be_focused()
            assert loc(selector).evaluate("""e=>{
              const b=e.getBoundingClientRect();
              return b.top>=0 && b.bottom<=innerHeight+1 &&
                     e.contains(document.elementFromPoint(b.left+b.width/2, b.top+b.height/2));
            }"""), (width, selector, loc(selector).bounding_box())

        large = loc(".top [data-large-text]")
        expect(large).to_have_attribute("aria-pressed","false")
        fits("home")
        initial = loc("[data-audience=start]").evaluate("el=>parseFloat(getComputedStyle(el).fontSize)")
        large.press("Enter")
        expect(large).to_have_attribute("aria-pressed","true")
        assert loc("[data-audience=start]").evaluate("el=>parseFloat(getComputedStyle(el).fontSize)") >= initial * 1.2
        fits("large home")
        activity_mode(page, compare=True)
        if height==320:
            expect(loc("#dialog .dialog-head")).to_have_css("position","static")
            expect(loc(".jr-steps")).to_have_css("position","static")
        loc("#jr-query").fill("做實驗")
        loc("[data-pair-id=bio]").click()
        font = loc("#dialog [data-large-text]")
        expect(font).to_have_attribute("aria-pressed","true")
        font.click()
        expect(loc("#jr-query")).to_have_value("做實驗")
        expect(loc("[data-pair-id=bio]")).to_have_attribute("aria-pressed","true")
        loc("[data-help-guide=junior]").click()
        guide = loc("dialog[data-student-guide]")
        guide.locator("[data-guide-mode=demo]").click()
        guide.locator("[data-guide-next]").click()
        before=guide.locator("[data-guide-body]").inner_text()
        guide.locator("[data-large-text]").click()
        assert before==guide.locator("[data-guide-body]").inner_text()
        fits("nested guide")
        guide.locator("[data-guide-try]").click()
        expect(loc("#jr-query")).to_have_value("做實驗")
        expect(font).to_have_attribute("aria-pressed","true")
        loc(".tool-switch summary").click()
        fits("jump menu")
        loc(".tool-switch summary").click()
        back = loc("#dialog [data-reading-return]")
        back.click()
        focused("#jr-query")
        close(page)
        check("首頁、工具和指引同步大字，保留輸入、兩科對照和示範步驟，返回搜尋不遮擋焦點")

        for tab in ("match","role","dse","path","list","portfolio","updates","progress"):
            tool(page,tab)
            fits(tab)
            if tab=="dse":
                loc("#dse-zh").select_option("4")
                loc("[data-dse-check]").click()
                fits("dse matches")
                back.click()
                focused("#dse-query")
            if tab=="path":
                select=loc("#route-select")
                caption=loc("#route-select + .reading-choice")
                longest=select.evaluate("s=>[...s.options].sort((a,b)=>b.label.length-a.label.length)[0].value")
                select.select_option(longest)
                expected=select.evaluate("s=>s.selectedOptions[0].label")
                expect(caption).to_be_visible()
                expect(caption).to_have_text(expected)
                expect(caption).to_have_attribute("aria-hidden","true")
                loc("#route-search").fill("找不到這個測試課程")
                expect(caption).to_have_count(0)
                fits("route label")
            close(page)
        check("九項升學工具沒有橫向溢出，長選項可看全名，改選或清空時即時更新")

        loc("[data-audience=apply]").click()
        loc("[data-entry-action=catalogue]").click()
        loc("[data-browse-all]").click()
        fits("directory")
        loc("#screen [data-reading-return]").click()
        focused("#catalog-search")
        loc("#catalog-search").fill("IT114105")
        loc("#catalog-results [data-quick]").first.click()
        fits("quick practice")
        loc("[data-launch]").click()
        loc("[data-mode=type]").click()
        typed = loc("#typed")
        typed.fill("我希望改善溝通，用自己的話舉個例。")
        large.click()
        expect(typed).to_have_value("我希望改善溝通，用自己的話舉個例。")
        if width in (320,390):
            page.set_viewport_size({"width":width,"height":330})
            typed.focus()
            page.wait_for_function("""()=>{const r=document.querySelector('#typed').getBoundingClientRect();
              return r.top>=0 && r.bottom<=innerHeight+1}""")
            page.set_viewport_size({"width":width,"height":height})
        fits("typing")
        for answer in ("我會找同學試用。","我會先分工。"):
            if not typed.count():
                loc("[data-mode=type]").click()
            typed.fill(answer)
            if loc("[data-cite=none]").count():
                loc("[data-cite=none]").click()
            loc("[data-action=submit]").click()
        large.click()
        loc(".extra-review>summary").click()
        loc(".report-review>summary").click()
        fits("report")
        check("課程名錄可返回搜尋，短練切換字體不會丟失草稿，縮短視窗後可繼續打字及回顧")


if __name__ == "__main__":
    run(verify, widths=(320,390,412,668,768,1366))

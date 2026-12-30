"""Interest-only years, cross-year continuity and direct class links."""
import re
from playwright.sync_api import expect
from stage38_support import student, close, tool, run

ACADEMIC = re.compile(r"升學|選科|揀科|學科|科目|課程|院校|入學|大學|大專|報讀|聯招|學額|欄次|成績|高中|選修|面試|生涯檔案|DSE|JUPAS|JS\d{4}", re.I)
YEARS = ("start", "explore")


def check_contents(page):
    """Check visible labels, screen-reader copy and the absence of hidden study menus."""
    expect(page.locator("body[data-interests]")).to_have_count(1)
    expect(page.locator(
        ".course-section,[data-planner],[data-planning],[data-task-menu],[data-entry-action],"
        "[data-saved-alert],[data-resume]:not([data-resume^=fair-]),.school-entry,"
        ".fair a,.fair [data-cf=sample],.fair [data-cf=read],.fair [data-cf=subject],.fair [data-cf=catalogue]"
    )).to_have_count(0)
    for selector in ("#scene-backdrop", "#scene-mode", ".top [data-action=flow]", "footer"):
        expect(page.locator(selector)).to_be_hidden()
    text = page.title() + page.locator("body").inner_text()
    labels = page.locator("[aria-label]:visible, [title]:visible, img[alt]:visible").evaluate_all(
        """nodes=>nodes.map(n=>[n.getAttribute('aria-label'),n.title,n.alt].join(' ')).join(' ')""")
    assert not ACADEMIC.search((text + labels).replace("面試見", "")), (text, labels)


def verify(browser, site, width):
    with student(browser, site, width) as (page, check):
        loc = page.locator

        def click(action, value=""):
            loc(f'button[data-cf="{action}"][data-value="{value}"]').click()

        def choose(year):
            loc(f'[data-audience="{year}"]').click()
            expect(loc(f'[data-audience="{year}"]')).to_have_attribute("aria-pressed", "true")

        # Bring a genuine, unfinished study record into this tab before switching.
        choose("plan")
        tool(page, "dse")
        loc("#dse-zh").select_option("4")
        close(page)
        expect(loc("[data-resume=dse]")).to_be_visible()
        if width == 320:
            loc(".top [data-large-text]").click()
        for year in YEARS:
            choose(year)
            check_contents(page)
            loc(".brand").click()
            expect(loc(f'[data-audience="{year}"]')).to_be_focused()
            loc("[data-fair-open=interests]").click()
            expect(loc("[data-cf-title]")).to_be_focused()
            choices = loc("[data-cf=connect]")
            expect(choices).to_have_count(11)
            check_contents(page)
            ids = choices.evaluate_all("els=>els.map(e=>e.dataset.value)")
            assert len(set(ids)) == len(ids)
            for activity in (ids if width == 390 else ["art", "bio"]):
                click("connect", activity)
                check_contents(page)
                expect(loc(".cf-news")).to_be_visible()
                if activity == "bio":
                    expected = year == "explore"
                    expect(loc("[data-cf=interest]")).to_have_attribute("aria-pressed", str(expected).lower())
                    loc("[data-cf=interest]").press("Space")
                    expect(loc("[data-cf=interest]")).to_have_attribute("aria-pressed", str(not expected).lower())
                click("back")
                expect(loc(f"[data-cf=connect][data-value={activity}]")).to_be_focused()
            if year == "start":
                expect(choices.first).to_contain_text("觀察昆蟲")
                expect(loc(".cf-bridges").first.locator("h4")).to_have_text("我想再試")
            else:
                expect(loc(".cf-bridges")).to_have_count(1)
            click("book")
            expect(loc(".cf-bookhead")).to_contain_text("0 / 9")
            for shelf in (1, 2, 3):
                click("shelf", shelf)
                check_contents(page)
            click("interests")
            expect(choices).to_have_count(11)
            close(page)
            expect(loc(".continue-card")).to_have_count(0)
            check(("中一" if year == "start" else "中二") + "的興趣活動、護照與暫存標記，沒有升學入口或虛假進度")

        # A trip to the older stalls must never opt the pupil into study guidance.
        choose("start")
        loc("[data-fair-explore]").click()
        click("travel", "hall")
        click("play")
        for action, value in (("event", "art"), ("event", "ict"), ("stamp", ""), ("next", ""),
                              ("slot", "ict-2"), ("stamp", ""), ("next", ""), ("slot", "art-4"),
                              ("stamp", ""), ("next", ""), ("reflect", "0")):
            click(action, value)
            check_contents(page)
        expect(loc(".cf-diary")).to_contain_text("版畫工房")
        click("connect", "art")
        expect(loc("[data-cf=interest]")).to_be_visible()
        check_contents(page)
        close(page)
        expect(loc("[data-resume=fair-3]")).to_be_visible()
        check_contents(page)
        choose("explore")
        loc("[data-resume=fair-3]").click()
        expect(loc(".cf-bookhead")).to_contain_text("3 / 9")
        check_contents(page)
        click("map")
        click("travel", "street")
        click("mission")
        click("visit", "music")
        for i in range(3):
            click("add", i)
        click("finish")
        check_contents(page)
        click("connect", "music")
        expect(loc("[data-cf=interest]")).to_be_visible()
        check_contents(page)
        close(page)
        check_contents(page)
        check("中一及中二跨到中三主線、結局及其他年級進度也只見體驗")

        choose("choose")
        expect(loc(".planner-home [data-planner]")).to_have_count(1)
        loc("[data-entry-action=activity]").click()
        loc(".jr-carnival summary").click()
        loc("[data-fair-open=book]").click()
        expect(loc(".cf-diary")).to_be_visible()
        click("connect", "art")
        expect(loc("[data-cf=sample],.cf-examples a")).to_have_count(0)
        click("pickSubject", "art")
        expect(loc("[data-j-subject=art]")).to_be_visible()
        expect(loc("[data-j-add][aria-pressed=true]")).to_have_count(0)
        close(page)
        choose("plan")
        tool(page, "dse")
        expect(loc("#dse-zh")).to_have_value("4")
        close(page)
        check("另選中三可查看選科卡，切回中五保留之前輸入")

        for n, name in enumerate(YEARS, 1):
            page.goto(site + f"?grade={n}&shared=1")
            expect(loc(f"[data-audience={name}]")).to_have_attribute("aria-pressed", "true")
            expect(loc("#shared-device")).to_be_disabled()
            check_contents(page)
            loc("[data-fair-open=interests]").click()
            click("connect", "art")
            click("interest", "art")
            page.once("dialog", lambda d: d.accept())
            loc(".fair [data-finish-shared]").click()
            expect(loc("#dialog")).to_be_hidden()
            check_contents(page)
            loc("[data-fair-open=interests]").click()
            click("connect", "art")
            expect(loc("[data-cf=interest]")).to_have_attribute("aria-pressed", "false")
            check(f"年級 {n} 直達連結及共用交機清除興趣記號")


def private(browser, site):
    with student(browser, site, 390, shared=False) as (page, check):
        loc = page.locator
        page.goto(site + "?grade=1")
        expect(loc("[data-audience=start]")).to_have_attribute("aria-pressed", "true")
        check_contents(page)
        stored = page.evaluate("[Object.entries(localStorage),Object.entries(sessionStorage)]")
        loc("[data-fair-open=interests]").click()
        loc("[data-cf=connect][data-value=art]").click()
        loc("[data-cf=interest]").click()
        close(page)
        assert page.evaluate("[Object.entries(localStorage),Object.entries(sessionStorage)]") == stored
        page.once("dialog", lambda d: d.dismiss())
        loc("#shared-device").click()
        expect(loc("#shared-device")).not_to_be_checked()
        page.once("dialog", lambda d: d.accept())
        loc("#shared-device").check()
        check_contents(page)
        loc("#shared-device").uncheck()
        check_contents(page)
        loc("[data-fair-open=interests]").click()
        loc("[data-cf=connect][data-value=art]").click()
        expect(loc("[data-cf=interest]")).to_have_attribute("aria-pressed", "false")
        close(page)
        loc("[data-action=clear-device]").click()
        check_contents(page)
        loc("[data-action=confirm-clear-device]").click()
        expect(loc("#privacy-hint")).to_contain_text("已清除")
        check_contents(page)
        check("私人模式不儲存興趣，切換共用模式和清除裝置後仍在探索頁")


if __name__ == "__main__":
    run(verify, widths=(320, 390, 1366), local=private)

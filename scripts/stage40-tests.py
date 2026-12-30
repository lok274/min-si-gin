"""School fair 2.0. No production writes or external navigation."""
from playwright.sync_api import expect
from stage38_support import student, close, run, tool

WIDTHS = (320, 390, 412, 668, 768, 1366)
HEIGHTS = {320: 568, 668: 320, 768: 900}
YEARS = ("", "start", "explore", "choose")


def button(page, key, value=""):
    return page.locator(f'button[data-cf="{key}"][data-value="{value}"]')


def fits(page, stage):
    # A misplaced named CSS grid area can squeeze an entire scene to a few
    # pixels without overflowing the window. Check both columns explicitly.
    bad = page.evaluate("""() => {
      const scope = document.querySelector("dialog[open] .fair") || document.querySelector(".fair-entry,.choice-doors");
      const errors=[];
      for(const e of scope.querySelectorAll("button,a,.cf-tile,.cf-slots,.cf-maze,.cf-shopfront,.cf-project,.cf-stalls,.cf-arcade>div,.cf-directory,.cf-response,.cf-pocket")){
        const r=e.getBoundingClientRect(), id=e.dataset.cf||e.className||e.tagName;
        if(!r.width)continue;
        if(r.left < -1||r.right>innerWidth+1||e.scrollWidth>e.clientWidth+2)
          errors.push([id,"overflow",r.left,r.right,e.scrollWidth,e.clientWidth]);
        if(e.matches("button,a,.cf-tile") && r.height<43.9)errors.push([id,"short",r.height]);
        if(e.matches(".cf-arcade>div,.cf-maze,.cf-shopfront,.cf-project") && r.width<224)
          errors.push([id,"squeezed",r.width]);
      }
      return errors;
    }""")
    assert not bad, (stage, bad[:6])


def drag(page, part, dx, dy, touch=False):
    sticker = page.locator(f'[data-cf-drag={part}]')
    sticker.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
    start = sticker.get_attribute("transform")
    r = sticker.bounding_box()
    x, y = r["x"] + r["width"]/2, r["y"] + r["height"]/2
    if touch:
        # Real browser touch input, no application state injection.
        session = page.context.new_cdp_session(page)
        def send(kind, points):
            session.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": points})
        try:
            send("touchStart", [{"x": x, "y": y}])
            for n in range(1, 6):
                send("touchMove", [{"x": x + dx*n/5, "y": y + dy*n/5}])
            send("touchEnd", [])
        finally:
            session.detach()
    else:
        page.mouse.move(x, y)
        page.mouse.down()
        page.mouse.move(x+dx, y+dy, steps=6)
        page.mouse.up()
    expect(sticker).not_to_have_attribute("transform", start)
    expect(button(page, "restore")).to_be_enabled()
    return sticker.get_attribute("transform")


def verify(browser, site, width):
    with student(browser, site, width, HEIGHTS.get(width, 815)) as (page, check):
        loc = page.locator

        def btn(k, v=""):
            return button(page, k, v)

        def click(k, v=""):
            btn(k, v).click()

        def enter(y, mode="mission"):
            loc(f"[data-audience={YEARS[y]}]").click()
            fits(page, "home")
            if y==3:
                loc("[data-entry-action=activity]").click()
                loc(".jr-carnival summary").click()
            loc("[data-fair-mission]" if mode == "mission" else f"[data-fair-open={mode}]").click()
            expect(loc("[data-cf-title]")).to_be_focused()
            if mode == "mission":
                expect(loc("[data-cf-mission]")).to_have_attribute("data-cf-mission", str(y))
            fits(page, mode)

        def card():
            return int(loc("[data-cf-mission]").get_attribute("data-card"))

        def key_item(i):
            return loc(f'[data-resume=fair-{i}]')

        def play_next():
            for _ in range(24):
                if btn("finish").is_enabled():
                    break
                click("walk", "hint")
            expect(btn("finish")).to_be_enabled()
            if width == 390:
                for _ in range(40):
                    if not loc(".cf-tile.cf-hidden").count():
                        break
                    click("walk", "find")
                expect(loc(".cf-tile.cf-hidden")).to_have_count(0)
                for _ in range(20):
                    if btn("finish").is_enabled():
                        break
                    click("walk", "hint")
                expect(btn("finish")).to_be_enabled()
            fits(page, "return")
            click("finish")
            expect(loc(".cf-ending")).to_be_visible()
            if width == 390:
                expect(loc("[data-cf-title]")).to_have_text("失物大團圓")
            fits(page, "ending")

        def explore(id_, name):
            click("connect", id_)
            if loc("body[data-interests]").count():
                activity = {"ict": "帶機械人搵路", "bafs": "記低收入同支出", "bio": "觀察昆蟲"}[id_]
                if id_=="bio":
                    expect(btn("pickSubject", id_)).to_contain_text("生物")
                    expect(loc(".cf-directory")).not_to_contain_text(name)
                expect(loc("[data-cf-title]")).to_have_text(activity)
                expect(btn("interest", id_)).to_be_visible()
                expect(loc("[data-cf=sample],[data-cf=read]")).to_have_count(0)
                fits(page, activity)
                click("back")
                expect(btn("connect", id_)).to_be_focused()
                return
            expect(loc("[data-cf-title]")).to_have_text(name)
            fits(page, name)
            click("read", id_)
            expect(loc(".cf-directory a")).to_have_attribute("target", "_blank")
            click("career")
            click("sample", id_)
            expect(loc(".cf-examples section")).to_have_count(2)
            click("elective", "bio")
            expect(loc("[data-cf-feedback]")).to_contain_text("有指定科目，例子已包括")
            click("elective", "art")
            expect(loc("[data-cf-feedback]")).to_contain_text("未包括所需科目")
            expect(loc(".cf-directory")).to_contain_text("不能判斷入學資格")
            for link in loc(".cf-examples a").all():
                assert link.get_attribute("href").startswith("https://www.jupas.edu.hk/tc/programme/")
                assert link.get_attribute("rel") == "noopener noreferrer"
            fits(page, "examples")
            btn("back").first.click()
            expect(btn("connect", id_)).to_be_focused()

        if width in (320, 668, 768):
            loc(".top [data-large-text]").click()
        for audience in ("senior", "plan", "apply", "teacher"):
            loc(f"[data-audience={audience}]").click()
            expect(loc("[data-fair-mission]")).to_have_count(0)
        enter(1, "play")
        click("motif", "rocket")
        click("headline", 1)
        initial = loc("[data-cf-drag=art]").get_attribute("transform")
        drag(page, "art", 36, -6)
        drag(page, "text", -27, 0)
        click("restore")
        expect(loc("[data-cf-drag=art]")).to_have_attribute("transform", initial)
        click("piece", "art")
        btn("piece", "art").press("ArrowRight")
        expect(loc("[data-cf-drag=art]")).not_to_have_attribute("transform", initial)
        saved = loc("[data-cf-drag=art]").get_attribute("transform")
        fits(page, "poster")
        close(page)
        enter(1)
        first = card()
        expect(btn("finish")).to_be_disabled()
        expect(loc(".cf-tile")).to_have_count(20)
        expect(loc(".cf-tile.cf-hidden")).to_have_count(3)
        tile = loc(".cf-tile[data-cf-pin]").first
        direction = tile.get_attribute("data-value")
        (tile.tap if width <= 820 else tile.click)()
        expect(btn("walk", "undo")).to_be_enabled()
        click("walk", "undo")
        expect(btn("walk", "undo")).to_be_disabled()
        btn("walk", "hint").press("Arrow"+direction.capitalize())
        expect(btn("walk", "reset")).to_be_enabled()
        click("walk", "reset")
        click("walk", "hint")
        position = loc(".cf-here").evaluate("e=>[...e.parentElement.children].indexOf(e)")
        close(page)
        expect(key_item(1)).to_be_visible()
        expect(loc(".continue-card")).not_to_contain_text("校園尋寶")
        key_item(1).click()
        expect(loc(".cf-here")).to_be_visible()
        assert card() == first
        assert loc(".cf-here").evaluate("e=>[...e.parentElement.children].indexOf(e)") == position
        play_next()
        ending = loc("[data-cf-title]").inner_text()
        explore("ict", "程式員")
        click("repeat")
        assert card() == first
        expect(btn("walk", "undo")).to_be_disabled()
        click("redeal")
        click("mission")
        assert card() == first
        click("redeal")
        click("draw")
        second = card()
        assert second != first
        click("redeal")
        click("draw")
        assert len({first, second, card()}) == 3
        click("play")
        expect(loc("[data-cf-drag=art]")).to_have_attribute("transform", saved)
        click("stamp")
        expect(loc(".cf-result")).to_contain_text("自己排好")
        click("book")
        expect(loc(".cf-last")).to_contain_text(ending)
        expect(loc(".cf-bookhead")).to_contain_text("1 / 9")
        fits(page, "passport")
        close(page)
        check("海報拖動、鍵盤微調、三張不同迷宮、觸控與提示、接續位置、重玩及護照互不覆蓋")

        # Live sales, with a guaranteed affordable price and enough starting stock
        # for two customers even during a supply interruption.
        enter(2)
        event = card()
        expect(btn("openShop")).to_be_disabled()
        click("buy", 1)
        click("refund")
        expect(btn("openShop")).to_be_disabled()
        click("buy", 3)
        click("buy", 3)
        click("tag", 6)
        click("openShop")
        expect(btn("sell")).to_be_disabled()
        expect(loc(".cf-counter")).to_contain_text("$6")
        click("tag", 4)
        click("sell")
        expect(loc(".cf-counter")).to_contain_text("$10")
        expect(loc(".cf-stock svg")).to_have_count(5)
        close(page)
        expect(loc("[data-mission-label]")).to_have_text("繼續任務")
        expect(loc(".continue-card")).not_to_contain_text("$10")
        key_item(2).click()
        expect(loc(".cf-stock svg")).to_have_count(5)
        assert card() == event
        click("sell")
        expect(btn("sell")).to_be_disabled()
        click("customer")
        expect(loc(".cf-news")).to_contain_text(["落大雨", "供應商缺貨", "人流急增"][event])
        fits(page, "incident")
        if event == 1:
            expect(btn("buy", 1)).to_be_disabled()
        for _ in range((1, 2, 4)[event]):
            click("sell")
        click("customer")
        if event == 2:
            click("buy", 3)
        for _ in range((1, 2, 3)[event]):
            click("sell")
        expect(btn("sell")).to_be_disabled()
        click("finish")
        expect(loc("[data-cf-title]")).to_have_text("人人有份")
        expect(loc(".cf-result")).to_contain_text(["仲差 $2", "盈餘 $6", "盈餘 $9"][event])
        explore("bafs", "會計文員")
        click("draw")
        assert card() != event
        expect(btn("openShop")).to_be_disabled()
        click("book")
        expect(loc(".cf-last")).to_contain_text("人人有份")
        expect(loc(".cf-bookhead")).to_contain_text("1 / 9")
        close(page)
        check("小店入貨、退款、預算上限、改價、存貨、三輪交易、突發事件及收支結局")

        # Keep a real comparison, elective pair and school setup present while
        # exploring, to catch accidental mutations, not only empty-state bugs.
        loc("[data-audience=choose]").click()
        tool(page, "junior")
        loc(".jr-steps [data-j-step=compare]").click()
        loc("[data-j-example]").click()
        loc(".jr-steps [data-j-step=school]").click()
        loc("[data-grid-action=example]").click()
        loc(".jr-grid-editor [name=max]").select_option("2")
        loc(".jr-grid-editor [type=submit]").click()
        expect(loc("[data-j-block=bio]")).to_have_count(2)

        def plans():
            return loc("[data-j-combination]").evaluate_all("""ps=>ps.map(p=>
              [...p.querySelectorAll("[data-j-remove],[data-j-ext],[data-j-block]")].map(e=>
              [e.dataset.jRemove||e.dataset.jBlock||"ext",e.value]))""")

        before = plans()
        assert len(before) == 2 and ["bio", "3"] in before[0]
        close(page)
        enter(3)
        expect(loc("button[data-cf=visit]")).to_have_count(6)
        roles = ["art", "ict", "bio", "bafs", "music", "pe"]
        click("visit", "art")
        click("add", 0)
        expect(btn("finish")).to_be_disabled()
        expect(loc(".cf-news")).to_be_visible()
        click("leave")
        click("visit", "bio")
        expect(loc(".cf-empty")).to_have_count(3)
        click("add", 0)
        click("add", 2)
        click("rotate")
        expect(btn("remove", 0)).to_contain_text("看水池")
        click("remove", 0)
        expect(btn("remove", 0)).to_contain_text("看花圃")
        click("add", 1)
        click("add", 2)
        fits(page, "project")
        click("finish")
        expect(loc(".cf-result")).to_contain_text("看花圃 → 看樹冠 → 看水池")
        explore("bio", "保育項目助理")
        # Only the senior view can open programme examples from the same story.
        close(page)
        loc("[data-audience=senior]").click()
        loc("[data-resume=fair-3]").click()
        explore("bio", "保育項目助理")
        close(page)
        loc("[data-audience=choose]").click()
        loc("[data-resume=fair-3]").click()
        click("street")
        expect(btn("visit", "art")).to_contain_text("1/3")
        expect(btn("visit", "bio")).to_contain_text("3/3")
        if width == 390:
            for role in roles:
                click("visit", role)
                fits(page, role)
                click("leave")
        click("visit", "art")
        click("add", 1)
        click("add", 2)
        click("finish")
        click("repeat")
        expect(loc(".cf-empty")).to_have_count(3)
        for _ in range(3):
            click("add", card())
        click("finish")
        expect(loc("[data-cf-title]")).to_have_text("集中出擊")
        click("book")
        expect(loc(".cf-last")).to_contain_text("排海報版面")
        expect(loc(".cf-last")).not_to_contain_text("平面設計師")
        click("shelf", 1)
        expect(loc(".cf-last")).to_contain_text(ending)
        click("shelf", 2)
        expect(loc(".cf-last")).to_contain_text("人人有份")
        close(page)
        # Wait for the dialog close event to promote this grade's shortcut.
        expect(loc(".continue-card > .continue-row [data-resume=fair-3]")).to_be_visible()
        expect(loc(".continue-card")).not_to_contain_text("平面設計師")
        resume = loc('[data-resume=junior]')
        if not resume.is_visible():
            loc(".continue-card summary").click()
        resume.click()
        expect(loc("[data-j-block=bio]")).to_have_count(2)
        assert plans() == before
        loc(".jr-steps [data-j-step=school]").click()
        expect(loc(".jr-grid-editor [name=max]")).to_have_value("2")
        expect(loc('.jr-grid-editor [name=bio][value="3"]')).to_be_checked()
        close(page)
        check("中三六個活動攤位及結局，切到高中才有聯招例子，真實選科及校本表不變")

        enter(3)
        expect(loc("[data-cf-title]")).to_have_text("集中出擊")
        page.once("dialog", lambda d: d.dismiss())
        loc(".fair [data-finish-shared]").click()
        expect(loc(".cf-ending")).to_be_visible()
        page.once("dialog", lambda d: d.accept())
        loc(".fair [data-finish-shared]").click()
        expect(loc("#dialog")).to_be_hidden()
        expect(loc(".continue-card")).to_have_count(0)
        enter(1, "book")
        expect(loc(".cf-bookhead")).to_contain_text("0 / 9")
        for i in (1, 2, 3):
            click("shelf", i)
            expect(loc(".cf-last,.cf-bridges,.cf-diary")).to_have_count(0)
        close(page)
        for i in (1, 2, 3):
            loc(f"[data-audience={YEARS[i]}]").click()
            if i==3:
                loc("[data-entry-action=activity]").click()
                loc(".jr-carnival summary").click()
                expect(loc("[data-fair-mission]")).to_have_text("隨機任務")
            else:
                expect(loc("[data-mission-label]")).to_have_text("隨機任務")
        check("共用裝置取消交機可繼續，確認後各年級主線、任務、印章與結局清空")


def local(browser, site):
    with student(browser, site, 390, 844, shared=False) as (page, check):
        loc = page.locator
        before = page.evaluate("() => [Object.entries(localStorage),Object.entries(sessionStorage)]")
        loc("[data-audience=start]").tap()
        loc("[data-fair-open=play]").tap()
        button(page, "motif", "ice").tap()
        button(page, "headline", 2).tap()
        drag(page, "art", -44, 0, touch=True)
        expect(loc("[data-cf-feedback]")).to_contain_text("圖案放好")
        drag(page, "text", 35, 0, touch=True)
        expect(loc("[data-cf-feedback]")).to_contain_text("標題放好")
        button(page, "stamp").scroll_into_view_if_needed()
        expect(button(page, "stamp")).to_be_in_viewport(ratio=0.95)
        button(page, "stamp").tap()
        expect(loc(".cf-result")).to_contain_text("自己排好")
        close(page)
        loc("[data-fair-mission]").tap()
        button(page, "walk", "hint").tap()
        page.keyboard.press("Escape")
        expect(loc("[data-fair-mission]")).to_be_focused()
        expect(loc("[data-mission-label]")).to_have_text("繼續任務")
        assert page.evaluate("() => [Object.entries(localStorage),Object.entries(sessionStorage)]") == before
        page.reload()
        loc("[data-audience=start]").click()
        expect(loc("[data-mission-label]")).to_have_text("隨機任務")
        expect(loc(".continue-card")).to_have_count(0)
        check("觸控拖動圖案及標題，關閉還原焦點，個人模式不寫儲存空間，重新載入清除遊戲")
    keyboard(browser, site)


def keyboard(browser, site):
    with student(browser, site, 1366, 780, shared=False) as (page, check):
        def reach(selector, press="Enter"):
            for _ in range(65):
                if page.evaluate("s=>document.activeElement.matches(s)", selector):
                    page.keyboard.press(press)
                    return
                page.keyboard.press("Tab")
            raise AssertionError(selector)

        reach("[data-audience=choose]")
        reach("[data-entry-action=activity]")
        expect(page.locator(".jr-carnival summary")).to_be_visible()
        reach(".jr-carnival summary")
        reach("[data-fair-mission]")
        expect(page.locator("[data-cf-title]")).to_be_focused()
        reach("[data-cf=visit][data-value=music]", "Space")
        for i in range(3):
            reach(f'[data-cf=add][data-value="{i}"]')
        expect(button(page, "finish")).to_be_focused()
        page.keyboard.press("Enter")
        reach("[data-cf=connect][data-value=music]")
        expect(button(page,"pickSubject","music")).to_contain_text("音樂")
        expect(page.locator("[data-cf=sample],[data-cf=elective]")).to_have_count(0)
        reach("[data-cf=interest]")
        reach("[data-cf=back]")
        expect(button(page, "connect", "music")).to_be_focused()
        page.keyboard.press("Escape")
        # The fair also has a return-to-activities action until the close event runs.
        expect(page.locator("#dialog")).to_be_empty()
        expect(page.locator(".choice-doors [data-entry-action=activity]")).to_be_focused()
        check("純鍵盤遊玩活動攤位、了解學科及返回原來活動卡")


if __name__ == "__main__":
    run(verify, widths=WIDTHS, local=local)

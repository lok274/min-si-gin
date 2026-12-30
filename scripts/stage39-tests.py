"""School fair, grade isolation, retries, privacy and read-only exploration."""
from pathlib import Path
import subprocess
from urllib.request import urlopen
from playwright.sync_api import expect
from stage38_support import activity_mode, student, close, tool, run

WIDTHS = (320, 390, 412, 668, 768, 1366)
HEIGHTS = {320: 568, 668: 320, 768: 900}
YEARS = ("", "start", "explore", "choose")


def resume(page, key):
    trigger = page.locator(f'[data-resume="{key}"]')
    if not trigger.is_visible():
        page.locator(".continue-card summary").click()
    trigger.click()


def fits(page, label):
    problems = page.evaluate("""() => {
      const root=document.querySelector("dialog[open] .fair") || document.querySelector(".planner-home .fair-entry,.choice-doors");
      if(!root)return ["no fair"];
      const issues=[];
      for(const e of root.querySelectorAll("button,a,.cf-period,.cf-panel,.cf-response,.cf-picture,.cf-badge,.cf-news,.cf-journal")){
        const r=e.getBoundingClientRect();
        if(!r.width)continue;
        const tag=e.dataset.cf || e.className || e.innerText.slice(0,18);
        if(e.matches('button,a') && r.height<43.9)issues.push([tag,r.height]);
        if(e.scrollWidth>e.clientWidth+2)issues.push([tag,e.scrollWidth,e.clientWidth]);
        if(r.left<-1||r.right>innerWidth+1)issues.push([tag,r.left,r.right]);
      }
      return issues;
    }""")
    assert not problems, (label, problems[:8])


def verify(browser, site, width):
    with student(browser, site, width, HEIGHTS.get(width, 800)) as (page, check):
        loc = page.locator

        def button(key, choice=""):
            return loc(f'button[data-cf="{key}"][data-value="{choice}"]')

        def click(key, choice=""):
            button(key, choice).click()

        def level(s):
            expect(loc("[data-cf-level]")).to_have_attribute("data-cf-level", s)
            fits(page, s)

        def enter(year, mode="play"):
            loc(f"[data-audience={YEARS[year]}]").click()
            fits(page, "home")
            if year in (1, 2):
                expect(loc("[data-fair-open=interests]")).to_be_visible()
                expect(loc("[data-entry-action]")).to_have_count(0)
            else:
                expect(loc("[data-entry-action=junior]")).to_be_visible()
                loc("[data-entry-action=activity]").click()
                loc(".jr-carnival summary").click()
            loc(f"[data-fair-open={mode}]").click()
            expect(loc("[data-cf-title]")).to_be_focused()

        def stamp():
            click("stamp")
            expect(loc(".cf-reveal")).to_be_visible()
            expect(loc("[data-cf-title]")).to_be_focused()
            if loc("body[data-interests]").count():
                expect(loc("[data-cf=subject],[data-cf=sample],[data-cf=read]")).to_have_count(0)
                expect(loc(".cf-award")).not_to_contain_text("科目")
            elif loc(".cf-compare").count():
                expect(loc(".cf-result")).to_contain_text("核對欄次同學額")
            fits(page, "award")

        def finish(n, index):
            click("next")
            fits(page, "reflection")
            click("reflect", index)
            expect(loc(".cf-bookhead")).to_contain_text(f"{n} / 9")
            expect(loc(".cf-badge:not(.is-empty)")).to_have_count(n)
            fits(page, "passport")

        def pressed(key, value):
            expect(button(key, value)).to_have_attribute("aria-pressed", "true")

        def pin(key, value):
            loc(f'[data-cf-pin="{key}"][data-value="{value}"]').click()
            pressed(key, value)

        panel = loc(".continue-card")
        feedback = loc("[data-cf-feedback]")
        if width in (320, 668, 768):
            loc(".top [data-large-text]").click()
        for audience in ("senior", "plan", "apply", "teacher"):
            loc(f"[data-audience={audience}]").click()
            expect(loc(".fair-entry")).to_have_count(0)
        enter(1, "book")
        expect(loc(".cf-bookhead")).to_contain_text("0 / 9")
        click("play")
        level("1-1")
        expect(button("stamp")).to_be_disabled()
        click("map")
        expect(loc(".cf-journey li")).to_have_count(3)
        click("play")
        button("headline", 1).press("Enter")
        button("motif", "rocket").press("Space")
        click("layout", "text")
        expect(feedback).to_contain_text("火箭")
        expect(loc(".cf-picture")).to_contain_text("校園尋寶")
        page.keyboard.press("Escape")
        expect(loc("#dialog")).to_be_hidden()
        expect(panel).not_to_contain_text("校園尋寶")
        expect(loc("[data-fair-label]")).to_have_text("繼續冒險")
        loc("[data-audience=explore]").click()
        expect(loc("[data-fair-label]")).to_have_text("開始冒險")
        resume(page, "fair-1")
        level("1-1")
        pressed("motif", "rocket")
        pressed("headline", 1)
        pressed("layout", "text")
        stamp()
        click("retry")
        click("motif", "ice")
        stamp()
        expect(loc(".cf-result")).to_contain_text("雪糕")
        click("next")
        level("1-2")
        pin("place", "court")
        click("extra", "rail")
        expect(feedback).to_contain_text("太陽傘")
        expect(button("stamp")).to_be_disabled()
        pin("place", "trees")
        expect(loc("[data-cf=extra][aria-pressed=true]")).to_have_count(0)
        click("extra", "sign")
        stamp()
        click("next")
        level("1-3")
        click("move", "left")
        expect(feedback).to_contain_text("行唔到")
        click("move", "right")
        click("move", "up")
        expect(loc(".cf-sequence")).to_contain_text("1 / 12")
        click("move", "undo")
        click("move", "right")
        click("move", "reset")
        for _ in range(4):
            click("move", "hint")
        expect(button("stamp")).to_be_focused()
        expect(loc(".cf-sequence")).to_contain_text("4 / 12")
        stamp()
        finish(3, 3)
        expect(loc(".cf-favorite")).to_contain_text("我仲未知道")
        click("rethink", 1)
        click("reflect", 0)
        expect(loc(".cf-favorite")).to_contain_text("設計海報")
        close(page)
        expect(loc("[data-audience=explore]")).to_have_attribute("aria-pressed", "true")
        expect(loc("[data-resume=fair-1]")).to_be_focused()
        check("中一地圖、海報、改地點、碰壁、復原及提示，跨年級接續，改選感受不重複蓋章")

        activity_mode(page, compare=True)
        loc("#jr-query").fill("做實驗")
        for key in ("bio", "chem"):
            loc(f"[data-pair-id={key}]").click()
        close(page)
        enter(2)
        level("2-1")
        click("sales", 18)
        expect(button("stamp")).to_be_disabled()
        click("price", 6)
        expect(feedback).to_contain_text("仲差 $12")
        click("sales", 24)
        click("price", 5)
        expect(feedback).to_contain_text("剛好回本")
        stamp()
        click("next")
        level("2-2")
        click("queue", "single")
        expect(feedback).to_contain_text("剩低 3 位")
        click("queue", "split")
        expect(feedback).to_contain_text("持票區有 4 位")
        click("helpers", 2)
        expect(feedback).to_contain_text("12 位")
        stamp()
        click("next")
        level("2-3")
        click("branch", "cost")
        click("newPrice", 4)
        expect(feedback).to_contain_text("得 30 張")
        click("newPrice", 6)
        expect(button("stamp")).to_be_disabled()
        click("newPrice", 7)
        expect(feedback).to_contain_text("$18")
        stamp()
        click("retry")
        click("branch", "rush")
        click("newQueue", "single")
        expect(button("stamp")).to_be_disabled()
        click("newQueue", "split")
        click("newHelpers", 3)
        expect(button("stamp")).to_be_disabled()
        click("newHelpers", 2)
        fits(page, "rush")
        stamp()
        finish(6, 2)
        expect(loc(".cf-journal")).to_contain_text("兩樣都想試")
        expect(loc(".cf-journal")).to_contain_text("16 位")
        close(page)
        # The native dialog's close event moves the previous tool below the
        # disclosure. Wait for its new position before opening that disclosure.
        expect(loc(".continue-card > .continue-row [data-resume=fair-2]")).to_be_visible()
        expect(loc("[data-resume=junior]")).to_have_count(0)
        loc("[data-audience=teacher]").click()
        resume(page, "junior")
        expect(loc("#jr-query")).to_have_value("做實驗")
        expect(loc("[data-j-pair]")).to_contain_text("2/2")
        for key in ("bio", "chem"):
            expect(loc(f"[data-pair-id={key}]")).to_have_attribute("aria-pressed", "true")
        close(page)
        check("中二試賣、分流、加價及人流急增兩條分支，原有搜尋和兩科對照完全保留")
        loc("[data-audience=choose]").click()
        tool(page, "junior")
        loc(".jr-steps [data-j-step=compare]").click()
        loc("[data-j-example]").click()
        loc(".jr-steps [data-j-step=school]").click()
        loc("[data-grid-action=example]").click()
        loc(".jr-grid-editor [name=max]").select_option("2")
        loc(".jr-grid-editor [type=submit]").click()
        expect(loc("[data-j-block=bio]")).to_have_count(2)

        def real_plans():
            return loc("[data-j-combination]").evaluate_all("""plans => plans.map(p=>[
                ...p.querySelectorAll('[data-j-remove],[data-j-block],[data-j-ext]')
            ].map(e=>[e.dataset.jRemove||e.dataset.jBlock||"extension",e.value]))""")

        before = real_plans()
        assert len(before) == 2 and ["bio", "3"] in before[0] and ["econ", "1"] in before[1]
        close(page)
        enter(3)
        level("3-1")
        pin("event", "art")
        click("event", "ict")
        click("event", "music")
        click("event", "pe")
        expect(feedback).to_contain_text("已經揀咗三個")
        click("event", "music")
        click("event", "bio")
        stamp()
        click("next")
        level("3-2")
        expect(button("stamp")).to_be_disabled()
        expect(feedback).to_contain_text("10:00")
        expect(button("change", "bio")).to_have_accessible_name("換活動 · 生態觀察")
        click("change", "bio")
        click("swap", "bio-music")
        expect(button("change", "music")).to_be_focused()
        click("slot", "ict-2")
        expect(button("stamp")).to_be_disabled()
        click("slot", "music-3")
        stamp()
        click("next")
        level("3-3")
        expect(button("stamp")).to_be_disabled()
        expect(button("slot", "art-1")).to_have_count(0)
        expect(loc(".cf-news")).to_contain_text("10:00 滿額")
        click("slot", "art-2")
        expect(button("stamp")).to_be_disabled()
        click("slot", "art-4")
        stamp()
        compare = loc(".cf-compare p")
        expect(compare.first).to_contain_text("10:00 版畫工房")
        expect(compare.last).to_contain_text("14:00 版畫工房")
        click("retry")
        click("change", "art")
        click("swap", "art-pe")
        stamp()
        expect(compare.first).to_contain_text("版畫工房")
        expect(compare.last).to_contain_text("投籃挑戰")
        finish(9, 0)
        click("shelf", 1)
        expect(loc(".cf-journal")).to_contain_text("雪糕")
        click("shelf", 3)
        click("connect", "art")
        expect(button("pickSubject", "art")).to_contain_text("視覺藝術")
        expect(loc(".cf-directory a,[data-cf=sample]")).to_have_count(0)
        close(page)
        # A deliberate switch to the full tools retains the original library.
        loc("[data-audience=teacher]").click()
        resume(page, "fair-3")
        click("subject", "art")
        expect(loc(".cf-directory a")).to_have_attribute("target", "_blank")
        click("catalogue")
        expect(loc("[data-cf=subject]")).to_have_count(22)
        fits(page, "all options")
        # Check every option on a phone, including language and applied learning.
        ids = loc("[data-cf=subject]").evaluate_all("els=>els.map(e=>e.dataset.value)")
        assert len(set(ids)) == 22
        for code in ids if width == 390 else ["apl", "lang"]:
            name = button("subject", code).inner_text()
            click("subject", code)
            expect(loc("[data-cf-title]")).to_have_text(name)
            assert loc(".cf-directory a").get_attribute("href").startswith("https://")
            expect(loc(".cf-directory")).to_contain_text("要問學校")
            fits(page, "subject " + code)
            click("catalogue")
            expect(button("subject", code)).to_be_focused()
        click("book")
        close(page)
        expect(loc(".continue-card > .continue-row [data-resume=fair-3]")).to_be_visible()
        expect(panel).not_to_contain_text("版畫工房")
        loc("[data-audience=choose]").click()
        resume(page, "junior")
        expect(loc("[data-j-block=bio]")).to_have_count(2)
        assert real_plans() == before
        loc(".jr-steps [data-j-step=school]").click()
        expect(loc(".jr-grid-editor [name=max]")).to_have_value("2")
        expect(loc('.jr-grid-editor [name=bio][value="3"]')).to_be_checked()
        expect(loc('[data-grid-action=off]')).to_be_visible()
        close(page)
        check("中三換活動、撞時間、滿額改場和更換攤位，22 個選項，真實組合及校本欄次不變")

        expect(loc("[data-resume^=fair-]")).to_have_count(3)
        loc("[data-toggle-visits]").click()
        expect(panel).to_have_count(0)
        expect(loc("[data-fair-label]")).to_have_count(0)
        expect(loc("[data-entry-action=activity]")).to_be_visible()
        loc("[data-toggle-visits]").click()
        resume(page, "fair-2")
        click("restart")
        click("book")
        expect(loc(".cf-journal")).to_contain_text("16 位")
        click("restart")
        click("again")
        level("2-1")
        expect(loc("[data-cf=price][aria-pressed=true]")).to_have_count(0)
        click("book")
        expect(loc(".cf-bookhead")).to_contain_text("9 / 9")
        expect(loc(".cf-journal")).not_to_contain_text("16 位")
        click("shelf", 3)
        expect(loc(".cf-journal")).to_contain_text("投籃挑戰")
        page.once("dialog", lambda d: d.dismiss())
        loc(".fair [data-finish-shared]").click()
        expect(loc(".cf-bookhead")).to_contain_text("9 / 9")
        page.once("dialog", lambda d: d.accept())
        loc(".fair [data-finish-shared]").click()
        expect(loc("#dialog")).to_be_hidden()
        expect(panel).to_have_count(0)
        expect(loc("[data-audience][aria-pressed=true]")).to_have_count(0)
        enter(1, "book")
        expect(loc(".cf-bookhead")).to_contain_text("0 / 9")
        expect(loc(".cf-diary")).to_have_count(0)
        check("9 枚印章、隱藏接續、取消及確認單一年級重玩，交機確認後所有年級清空")


def private_and_keyboard(browser, site):
    with student(browser, site, 1366, 768, shared=False) as (page, check):
        loc = page.locator

        def storage():
            return page.evaluate("() => [Object.entries(localStorage), Object.entries(sessionStorage)]")

        def key(selector, action="Enter"):
            for _ in range(50):
                if page.evaluate("s=>document.activeElement.matches(s)", selector):
                    expect(loc(selector)).to_be_focused()
                    page.keyboard.press(action)
                    return
                page.keyboard.press("Tab")
            raise AssertionError(selector)

        before = storage()
        key("[data-audience=start]", "Space")
        key("[data-fair-open=play]")
        expect(loc("[data-cf-title]")).to_be_focused()
        key("[data-cf=motif][data-value=flower]")
        key('[data-cf=headline][data-value="0"]')
        key("[data-cf=stamp]")
        key("[data-cf=next]")
        key("[data-cf=place][data-value=gate]")
        key("[data-cf=extra][data-value=rail]")
        key("[data-cf=stamp]")
        key("[data-cf=next]")
        key("[data-cf=move][data-value=right]")
        key("[data-cf=move][data-value=right]")
        expect(loc("[data-cf=stamp]")).to_be_focused()
        page.emulate_media(reduced_motion="no-preference")
        page.keyboard.press("Enter")
        expect(loc(".cf-reveal")).to_be_visible()
        key("[data-cf=next]")
        key('[data-cf=reflect][data-value="2"]')
        expect(loc(".cf-bookhead")).to_contain_text("3 / 9")
        expect(loc(".cf-favorite")).to_contain_text("寫指令")
        expect(loc(".fair [data-finish-shared]")).to_have_count(0)
        page.keyboard.press("Escape")
        expect(loc("[data-fair-open=play]")).to_be_focused()
        expect(loc("[data-fair-label]")).to_have_text("重溫冒險")
        assert storage() == before
        page.reload()
        loc("[data-audience=start]").click()
        expect(loc(".continue-card")).to_have_count(0)
        loc("[data-fair-open=book]").click()
        expect(loc(".cf-bookhead")).to_contain_text("0 / 9")
        close(page)
        loc("[data-fair-open=play]").click()
        loc("[data-cf=motif][data-value=flower]").click()
        close(page)
        loc("[data-action=clear-device]").click()
        loc("[data-action=confirm-clear-device]").click()
        expect(loc("[data-resume=fair-1]")).to_have_count(0)
        loc("[data-audience=start]").click()
        loc("[data-fair-open=play]").click()
        expect(loc("[data-cf=motif][aria-pressed=true]")).to_have_count(0)
        check("純鍵盤過三關，開啟動態送海報，個人模式不寫入遊戲資料，重載或清除後歸零")


def local(browser, site):
    private_and_keyboard(browser, site)
    # The downloadable Windows preview uses an explicit media type list.
    # The general test server can serve SVG even if that preview cannot.
    root = Path(__file__).resolve().parents[1]
    server = subprocess.Popen(["node", "scripts/preview-local.mjs"], cwd=root,
                              stdout=subprocess.PIPE, text=True)
    try:
        preview = server.stdout.readline().split()[1]
        assert preview.startswith("http://127.0.0.1:")
        with student(browser, preview, 320) as (page, check):
            page.locator("[data-audience=start]").click()
            poster = page.locator(".fair-welcome img")
            src = poster.evaluate("async img=>{await img.decode(); return img.currentSrc}")
            assert src.startswith(preview) and src.endswith(".svg")
            with urlopen(src, timeout=10) as image:
                assert image.headers.get_content_type() == "image/svg+xml"
                assert image.read() == (root / "dist" / src.removeprefix(preview)).read_bytes()
            page.locator("[data-fair-open=play]").click()
            expect(page.locator("[data-cf-level]")).to_be_visible()
            check("內置預覽工具以 SVG 格式送出校園插畫，瀏覽器可顯示及開始遊戲")
    finally:
        server.terminate()
        server.wait()
    # Simulate a network outage during either lazy request. Do not interrupt
    # a real visitor or block any requests in the production smoke tests.
    assert site.startswith("http://127.0.0.1:")
    for ext in ("js", "css"):
        with student(browser, site, 390) as (page, check):
            loc = page.locator
            masked = "**/assets/fair-view-*." + ext
            page.route(masked, lambda route: route.abort())
            loc("[data-audience=start]").click()
            loc("[data-fair-open=play]").click()
            expect(loc(".fair [role=alert]")).to_contain_text("未能載入")
            page.unroute(masked)
            loc(".fair button").click()
            expect(loc("[data-cf-level]")).to_have_attribute("data-cf-level", "1-1")
            expect(loc(".cf-stage")).to_have_css("display", "grid")
            close(page)
            loc("[data-audience=choose]").click()
            tool(page, "junior")
            expect(loc("#jr-query")).to_be_visible()
            check("暫時未能下載 " + ext + "，重試後畫面和選科工具可用")


if __name__ == "__main__":
    run(verify, widths=WIDTHS, local=local)

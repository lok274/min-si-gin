"""Walk the actual campus as a pupil would. No requests to external sites."""
from playwright.sync_api import expect
from stage38_support import student, close, run

WIDTHS = (320, 390, 412, 668, 768, 1366)
HEIGHTS = {320: 568, 668: 320, 768: 900, 1366: 900}
STOPS = ("studio", "garden", "fair", "shop", "hall", "street")


def button(page, key, value=""):
    return page.locator(f'button[data-cf="{key}"][data-value="{value}"]')


def fits(page, label):
    problems = page.evaluate("""() => {
      const scope = document.querySelector('dialog[open] .fair') || document.querySelector('.fair-entry');
      const bad = [];
      for(const el of scope.querySelectorAll('button,.cf-grounds,.cf-case,.cf-mirror,.cf-destination,.cf-stop,.cf-gains,.cf-portrait,.cf-tabs,.cf-inspect,.cf-caption,summary')){
        const r = el.getBoundingClientRect();
        if (!r.width) continue;
        if (r.left < -1 || r.right > innerWidth+1 || el.scrollWidth > el.clientWidth+2 ||
            (el.matches('button') && (r.height < 43.9 || r.width < 43.9)) ||
            (el.matches('.cf-grounds,.cf-case,.cf-mirror') && r.width < 235))
          bad.push([el.dataset.cf || el.className, r.width, r.height, el.scrollWidth, el.clientWidth]);
      }
      for (const mark of scope.querySelectorAll('.cf-place,.cf-look,.cf-portrait')) {
        const img = mark.querySelector('.cf-avatar,.cf-building');
        if (!img || img.getBoundingClientRect().width < 32) bad.push(['missing picture',mark.className]);
      }
      return bad;
    }""")
    assert not problems, (label, problems[:5])


def verify(browser, site, width):
    with student(browser, site, width, HEIGHTS.get(width, 844)) as (page, check):
        loc = page.locator

        def btn(k, v=""):
            return button(page, k, v)

        def go(k, v=""):
            btn(k, v).click()

        if width in (320, 668, 768):
            loc(".top [data-large-text]").click()
        for key in ("senior", "plan", "apply", "teacher"):
            loc(f"[data-audience={key}]").click()
            expect(loc("[data-fair-explore]")).to_have_count(0)
        loc("[data-audience=start]").click()
        fits(page, "home")
        loc("[data-fair-explore]").click()
        expect(loc("[data-cf-title]")).to_be_focused()
        expect(loc("[data-cf=travel]")).to_have_count(6)
        expect(btn("travel", "studio")).to_have_attribute("aria-pressed", "true")
        fits(page, "map")
        btn("travel", "studio").press("ArrowRight")
        right = "garden" if width < 500 else "fair"
        expect(btn("travel", right)).to_be_focused()
        btn("travel", right).press("ArrowLeft")
        expect(btn("travel", "studio")).to_be_focused()
        expect(loc(".cf-map-title")).to_contain_text("0 / 6")

        go("wardrobe")
        expect(loc("[data-cf-title]")).to_be_focused()
        go("shuffle")
        expect(btn("dress", "face-short")).to_have_attribute("aria-pressed", "false")
        go("returnToFair")
        expect(btn("wardrobe")).to_be_focused()
        expect(btn("wardrobe")).to_have_attribute("aria-label", "換造型，而家係短髮、蜜糖膚色、湖水綠外套、無配飾")
        go("wardrobe")
        go("dress", "tone-deep")
        go("dress", "face-cat")
        expect(loc('[data-part=tone]')).to_have_count(0)
        fits(page, "cat")
        go("dress", "face-bob")
        expect(btn("dress", "tone-deep")).to_have_attribute("aria-pressed", "true")
        go("dress", "coat-berry")
        go("dress", "extra-phones")
        expect(btn("dress", "extra-phones")).to_be_focused()
        expect(loc(".cf-portrait .cf-avatar")).to_be_in_viewport(ratio=.9)
        fits(page, "mirror")
        go("applyLook")
        look = "齊蔭、深棕膚色、珊瑚紅外套、耳機"
        expect(btn("wardrobe")).to_be_focused()
        expect(loc("[data-cf-live]")).to_contain_text(look)
        saved = loc(".cf-you svg").first.evaluate("e=>e.outerHTML")
        close(page)
        expect(loc("[data-fair-explore]")).to_be_focused()
        expect(loc("[data-resume^=fair-]")).to_have_count(0)
        check("首頁年級分流、方向鍵、隨機試穿、取消與確認造型，不產生虛假進度")

        loc("[data-fair-explore]").click()
        expect(btn("wardrobe")).to_have_attribute("aria-label", "換造型，而家係"+look)
        assert saved == loc(".cf-you svg").first.evaluate("e=>e.outerHTML")
        for i, spot in enumerate(STOPS):
            go("travel", spot)
            expect(btn("travel", spot)).to_have_attribute("aria-pressed", "true")
            expect(loc(".cf-you")).to_have_count(1)
            expect(loc(".cf-door [data-cf="+("mission" if i % 2 else "play")+"]")).to_be_visible()
            expect(loc("[data-cf=observe]")).to_have_count(2)
            before = loc(".cf-stop svg").first.evaluate("e=>e.outerHTML")
            go("observe", 0)
            expect(loc(".cf-map-title")).to_contain_text(f"{i+1} / 6")
            expect(loc("[data-cf-live]")).to_contain_text("新收藏")
            assert before != loc(".cf-stop svg").first.evaluate("e=>e.outerHTML")
            expect(loc(".cf-gains")).to_be_in_viewport(ratio=.85)
            fits(page, spot)
            if i == 0:
                go("observe", 0)
                expect(loc(".cf-gains")).to_have_count(0)
                go("observe", 1)
                go("album", "both")
                expect(loc(".cf-inspect")).to_contain_text("換個角度")
                go("pin", "both")
                go("showAlbum")
                expect(btn("inspect", "both")).to_be_focused()
                expect(btn("inspect", "layout")).to_contain_text("神秘徽章")
                go("inspect", "layout")
                expect(loc(".cf-result")).to_contain_text("移動圖案")
                expect(loc("[data-cf=pin]")).to_have_count(0)
                go("showAlbum")
                go("returnToFair")
                expect(btn("album", "both")).to_be_focused()
            if i == 5:
                expect(loc(".cf-gains")).to_contain_text("校園通")
            go("returnMap")
            expect(btn("travel", spot)).to_be_focused()
            expect(btn("travel", spot)).to_be_in_viewport(ratio=.95)
        go("album")
        go("shelfType", "stickers")
        expect(loc(".cf-case .is-found")).to_have_count(6)
        expect(loc("[data-cf-feedback]")).to_contain_text("地圖貼紙搵齊喇")
        go("inspect", "garden")
        go("pin", "garden")
        go("pin", "garden")
        expect(btn("pin", "garden")).to_have_attribute("aria-pressed", "false")
        go("pin", "garden")
        go("showAlbum")
        go("shelfType", "badges")
        expect(loc(".cf-case .is-pinned")).to_have_count(0)
        expect(loc(".cf-case .is-found")).to_have_count(2)
        fits(page, "badges")
        go("shelfType", "cards")
        expect(loc("[data-cf=inspect]")).to_have_count(12)
        fits(page, "cards")
        go("inspect", "end4")
        go("locate", "shop")
        expect(btn("travel", "shop")).to_have_attribute("aria-pressed", "true")
        assert "佩戴池邊蜻蜓" in btn("wardrobe").get_attribute("aria-label")
        close(page)
        expect(loc("[data-resume^=fair-]")).to_have_count(0)
        check("六站小發現、重複不多計、隱藏提示、佩戴與放回、由收藏返回指定建築物")

        # The home year stays at S1 while another grade's game is in progress.
        loc("[data-fair-explore]").click()
        go("mission")
        expect(loc("[data-cf-mission]")).to_have_attribute("data-cf-mission", "2")
        card = loc("[data-cf-mission]").get_attribute("data-card")
        go("buy", 3)
        go("tag", 4)
        go("openShop")
        go("sell")
        expect(loc(".cf-stock svg")).to_have_count(2)
        close(page)
        expect(loc(".fair-entry")).to_contain_text("中一")
        expect(loc("[data-mission-label]")).to_have_text("隨機任務")
        expect(loc("[data-resume=fair-1]")).to_have_count(0)
        loc("[data-resume=fair-2]").click()
        expect(loc("[data-cf-mission]")).to_have_attribute("data-card", card)
        expect(loc(".cf-stock svg")).to_have_count(2)
        go("map")
        go("travel", "studio")
        go("play")
        go("motif", "flower")
        go("headline", 0)
        go("piece", "art")
        go("shift", "left")
        saved = loc("[data-cf-drag=art]").get_attribute("transform")
        go("wardrobe")
        go("dress", "face-cat")
        go("applyLook")
        expect(btn("wardrobe")).to_be_focused()
        assert saved == loc("[data-cf-drag=art]").get_attribute("transform")
        go("stamp")
        expect(loc("[data-cf-live]")).to_contain_text("我有我排")
        go("album", "layout")
        go("returnToFair")
        expect(btn("album", "layout")).to_be_focused()
        go("book")
        expect(loc(".cf-bookhead")).to_contain_text("1 / 9")
        go("shelf", 2)
        go("locateYear", 2)
        expect(btn("travel", "fair")).to_have_attribute("aria-pressed", "true")
        go("travel", "shop")
        go("mission")
        expect(loc(".cf-stock svg")).to_have_count(2)
        go("customer")
        go("customer")
        go("finish")
        expect(loc("[data-cf-live]")).to_contain_text("留貨再出發")
        go("album", "end6")
        expect(loc(".cf-inspect")).to_contain_text("仲差 $5")
        go("showAlbum")
        expect(btn("shelfType", "cards")).to_contain_text("1 / 12")
        go("returnToFair")
        expect(loc(".cf-ending")).to_be_visible()
        go("map")
        go("travel", "hall")
        go("play")
        expect(loc("[data-cf-level]")).to_have_attribute("data-cf-level", "3-1")
        go("event", "art")
        go("map")
        go("travel", "studio")
        go("play")
        expect(loc(".cf-award")).to_contain_text("自己排好")
        go("book")
        expect(loc(".cf-bookhead")).to_contain_text("1 / 9")
        go("restart")
        go("again")
        expect(loc("[data-cf=motif][aria-pressed=true]")).to_have_count(0)
        go("book")
        expect(loc(".cf-bookhead")).to_contain_text("1 / 9")
        go("album")
        expect(loc(".cf-identity")).to_contain_text("池邊蜻蜓")
        expect(btn("shelfType", "badges")).to_contain_text("3 / 6")
        expect(btn("shelfType", "cards")).to_contain_text("1 / 12")
        check("跨級接續、保留存貨和海報、蓋章和結局提示、重玩保留收藏和原有印章")

        page.once("dialog", lambda d: d.dismiss())
        loc(".fair [data-finish-shared]").click()
        expect(btn("shelfType", "stickers")).to_contain_text("6 / 6")
        page.once("dialog", lambda d: d.accept())
        loc(".fair [data-finish-shared]").click()
        expect(loc("#dialog")).to_be_hidden()
        expect(loc("[data-resume^=fair-]")).to_have_count(0)
        loc("[data-audience=choose]").click()
        loc("[data-entry-action=activity]").click()
        loc(".jr-carnival summary").click()
        loc("[data-fair-explore]").click()
        expect(btn("travel", "hall")).to_have_attribute("aria-pressed", "true")
        expect(btn("wardrobe")).to_have_attribute("aria-label", "換造型，而家係短髮、蜜糖膚色、湖水綠外套、無配飾")
        go("album")
        for shelf, total in (("stickers", 6), ("cards", 12), ("badges", 6)):
            expect(btn("shelfType", shelf)).to_contain_text(f"0 / {total}")
        go("returnToFair")
        go("book")
        expect(loc(".cf-bookhead")).to_contain_text("0 / 9")
        check("取消交機可繼續，確認清除所有年級進度、地圖、造型和收藏")


def local(browser, site):
    with student(browser, site, 390, 844, shared=False) as (page, check):
        loc = page.locator
        storage = "() => [Object.entries(localStorage),Object.entries(sessionStorage)]"
        before = page.evaluate(storage)
        loc("[data-audience=explore]").tap()
        loc("[data-fair-explore]").tap()
        expect(button(page, "travel", "fair")).to_have_attribute("aria-pressed", "true")
        button(page, "travel", "street").tap()
        button(page, "observe", 1).tap()
        button(page, "wardrobe").tap()
        # A button behind the sticky mirror can still pass a viewport check.
        # Check what a real pointer would hit after navigating backwards.
        button(page, "applyLook").focus()
        for _ in range(15):
            page.keyboard.press("Shift+Tab")
            assert page.evaluate("""() => {
              const el = document.activeElement, r = el.getBoundingClientRect();
              return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
            }""")
        expect(button(page, "dress", "face-short")).to_be_focused()
        button(page, "dress", "face-cat").tap()
        button(page, "applyLook").tap()
        close(page)
        loc("[data-fair-explore]").tap()
        expect(loc(".cf-map-title")).to_contain_text("1 / 6")
        assert "橘貓" in button(page, "wardrobe").get_attribute("aria-label")
        assert page.evaluate(storage) == before
        page.reload()
        loc("[data-audience=explore]").click()
        loc("[data-fair-explore]").click()
        expect(loc(".cf-map-title")).to_contain_text("0 / 6")
        assert "短髮" in button(page, "wardrobe").get_attribute("aria-label")
        check("個人模式觸控試玩及換造型，不寫入瀏覽器儲存空間，重新載入清除")

    with student(browser, site, 1366, 780) as (page, check):
        def reach(selector):
            for _ in range(65):
                if page.evaluate("s=>document.activeElement.matches(s)", selector):
                    page.keyboard.press("Enter")
                    return
                page.keyboard.press("Tab")
            raise AssertionError(selector)

        reach("[data-audience=start]")
        reach("[data-fair-explore]")
        expect(page.locator("[data-cf-title]")).to_be_focused()
        reach("[data-cf=travel][data-value=studio]")
        expect(page.locator(".cf-door [data-cf=play]")).to_be_focused()
        reach("[data-cf=observe]")
        reach(".cf-gains button")
        reach("[data-cf=pin]")
        reach("[data-cf=returnToFair]")
        expect(button(page, "album", "studio")).to_be_focused()
        reach("[data-cf=returnMap]")
        page.keyboard.press("ArrowDown")
        expect(button(page, "travel", "garden")).to_be_focused()
        page.keyboard.press("Enter")
        expect(page.locator(".cf-door [data-cf=mission]")).to_be_focused()
        page.keyboard.press("Escape")
        expect(page.locator("[data-fair-explore]")).to_be_focused()
        check("純鍵盤探索、查看收藏、佩戴及回到原本的入口")


if __name__ == "__main__":
    run(verify, widths=WIDTHS, local=local)

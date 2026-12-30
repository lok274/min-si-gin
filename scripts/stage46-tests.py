"""S6 practice and grounded feedback in an isolated student session."""
import re
from playwright.sync_api import expect
from stage38_support import run, student

MAIN = "我想學護理，因為我喜歡幫人。"
PERSONAL = "我負責用圖卡解釋活動步驟"
OUTCOME = "後來有兩位長者能夠自己完成"
STORY = f"探訪長者時，{PERSONAL}，{OUTCOME}。"
TEAM = "我哋小組一齊完成活動。"
CHECK = "我會問負責的社工，核對長者是否獨立完成。"


def course(page, site, *, full=False, topic="motive", language="yue"):
    loc = page.locator
    page.goto(site + "?grade=6&shared=1")
    loc("[data-entry-action=catalogue]").click()
    loc("#catalog-search").fill("JS3648")
    if full:
        loc("#catalog-results [data-start-course]").first.click()
        return
    loc("#catalog-results [data-quick]").first.click()
    expect(loc("#lesson-form [name=topic] option")).to_have_count(11)
    loc("#lesson-form [name=topic]").select_option(topic)
    loc("#lesson-form [name=lang]").select_option(language)
    box = loc("dialog [data-chain]")
    expect(box).not_to_be_checked()
    expect(loc("#lesson-summary")).to_contain_text("兩題")
    box.press("Space")
    expect(loc("#lesson-summary")).to_contain_text("最多三題")
    loc("[data-launch]").click()
    expect(loc(".scene-header")).to_contain_text("1 / 3")
    expect(loc("[data-mode=choice]")).to_have_count(0)


def submit(page, text):
    page.locator("#typed").fill(text)
    page.locator("[data-action=submit]").click()


def verify(browser, site, width):
    with student(browser, site, width, 335 if width == 668 else None) as (page, check):
        loc = page.locator
        course(page, site)
        submit(page, MAIN)
        expect(loc(".probe-badge")).to_have_text("第一次追問")
        submit(page, STORY)
        expect(loc(".probe-badge")).to_have_text("第二次追問")
        expect(loc(".prompt h1")).to_contain_text(OUTCOME)
        expect(loc(".prompt h1")).to_contain_text("核實")
        loc("#typed").fill(CHECK)
        loc("[data-pause-practice]").click()
        expect(loc("#screen")).not_to_contain_text(PERSONAL)
        loc("[data-resume=practice]").click()
        expect(loc("#typed")).to_have_value(CHECK)
        check("第二次追問引用上一輪的結果，暫停後保留題目及草稿")
        loc("[data-action=submit]").click()
        expect(loc(".report-intro")).to_contain_text("3 / 3")
        expect(loc(".coach-evidence blockquote")).to_have_text(PERSONAL)
        expect(loc(".coach-source")).to_contain_text("追問 · 個人行動")
        loc("[data-coach-focus=course]").press("Enter")
        expect(loc(".coach-evidence blockquote")).to_have_text("我想學護理")
        expect(loc("[data-coach-guide]")).to_contain_text("我想學")
        loc("[data-coach-focus=outcome]").click()
        expect(loc(".coach-evidence blockquote")).to_have_text(OUTCOME)
        loc(".coach-turns summary").click()
        expect(loc(".coach-turns blockquote")).to_have_text([MAIN, STORY, CHECK])
        expect(loc(".reference-answer summary")).to_contain_text("報讀動機")
        expect(loc(".reference-answer summary")).not_to_contain_text("追問")
        loc("[data-coach-focus=action]").click()
        check("切換練習重點同步更新摘錄及句式，可核對三輪原文")
        loc(".short-retry button").click()
        expect(loc(".retry-back")).to_contain_text("個人行動")
        expect(loc("#typed")).to_have_value("")
        submit(page, STORY + "我想學習護理溝通。")
        submit(page, TEAM)
        expect(loc(".prompt h1")).to_contain_text("組員")
        expect(loc(".prompt h1")).not_to_contain_text(OUTCOME)
        submit(page, PERSONAL)
        expect(loc("#compare-motive")).to_be_focused()
        expect(loc(".coach-change")).to_contain_text("今次在主答已經提到")
        expect(loc(".coach-change blockquote")).to_have_text(PERSONAL)
        expect(loc(".attempt")).to_have_count(2)
        expect(loc(".attempt-entry")).to_have_count(6)
        expect(loc(".attempt").first).to_contain_text(MAIN)
        expect(loc(".attempt").last).to_contain_text(TEAM)
        loc(".extra-review>summary").click()
        loc("[data-progress-report=save]").click()
        expect(loc(".pg-response")).to_contain_text("已加入")
        loc("[data-pause-practice]").click()
        loc("[data-discard-practice]").click()
        loc("[data-action=confirm-exit]").click()
        loc("[data-entry-action=catalogue]").click()
        loc("[data-training-tab=history]").click()
        expect(loc(".pg-body")).to_contain_text("連環追問")
        expect(loc(".pg-body")).to_contain_text("3 / 3")
        expect(loc(".pg-body")).not_to_contain_text(PERSONAL)
        loc("[data-pg-again]").click()
        expect(loc(".scene-header")).to_contain_text("1 / 3")
        expect(loc("#typed")).to_have_value("")
        check("重答即時更新追問，前後對照保留首答，歷史只還原設定")
        submit(page, "我未試過。")
        loc("[data-action=skip]").click()
        expect(loc(".report-intro")).to_contain_text("1 / 2")
        expect(loc("[data-coach-focus=try]")).to_be_visible()
        expect(loc("[data-coach-guide]")).to_contain_text("不用編造")
        check("略過第一次追問會縮短題數，未有經驗可由嘗試方法開始")


def full(browser, site):
    with student(browser, site, 390) as (page, check):
        loc = page.locator
        course(page, site, full=True)
        loc("#mock-language").select_option("cmn")
        expect(loc("[data-notice-lang]")).to_contain_text("Putonghua")
        loc("#mock-language").select_option("en")
        expect(loc("[data-notice-lang]")).to_contain_text("English")
        box = loc("#screen [data-chain]")
        expect(box).not_to_be_checked()
        box.check()
        loc("#screen [data-step='4']").click()
        loc("#screen [data-step='2']").click()
        expect(box).to_be_checked()
        expect(loc("#mock-language")).to_have_value("en")
        room, block = re.search(r"outside Room (\w+), Block (\w+)", loc(".interview-email").inner_text()).groups()
        loc("#screen [data-step='4']").click()
        loc(f'[data-venue="{block} 座 {room} 室"]').click()
        loc("[data-action=show-documents]").click()
        enter = loc("[data-action=enter]")
        expect(enter).to_be_enabled(timeout=20000)
        enter.click()
        probes = []
        for number in range(1, 20):
            expect(loc(".scene-header")).to_contain_text(f"{number} / 19")
            expect(loc(".prompt h1")).to_have_attribute("lang", "en")
            if loc(".probe-badge").count() and "第二次" in loc(".probe-badge").inner_text():
                probes.append(number)
            submit(page, "I checked the instructions." if number == 3 else "I would check the records first.")
        assert probes == [4, 7, 11, 16], probes
        loc("#screen [data-step='6']").click()
        expect(loc(".report-intro")).to_contain_text("19 / 19")
        expect(loc("#retry-select option")).to_have_count(11)
        expect(loc(".report-review>.review")).to_have_count(19)
        loc("#retry-select").select_option("scenario")
        expect(loc(".coach-turn")).to_have_count(3)
        loc("[data-coach-focus=reason]").click()
        expect(loc(".coach-frame")).to_contain_text("Because")
        loc("[data-pause-practice]").click()
        loc("[data-resume=practice]").click()
        expect(loc("#retry-select")).to_have_value("scenario")
        expect(loc("[data-coach-focus=reason]")).to_have_attribute("aria-pressed", "true")
        check("模擬通知語言、報到、19 題英文面試、11 個主題回顧及重開")
        loc("#retry-buttons [data-change-context]").click()
        expect(loc(".retry-back")).to_contain_text("判斷理由")
        for _ in range(3):
            submit(page, "Because time is limited, I would test the critical step.")
        expect(loc("#compare-scenario")).to_be_focused()
        expect(loc(".coach-change")).to_contain_text("情境已改變")
        expect(loc(".attempt-entry")).to_have_count(6)
        loc("#retry-buttons button").first.click()
        loc("#typed").fill("A draft to discard.")
        loc("[data-action=cancel-retry]").click()
        loc("[data-action=confirm-exit]").click()
        expect(loc(".coach-change")).to_contain_text("情境已改變")
        expect(loc(".comparisons")).not_to_contain_text("A draft to discard.")
        loc("[data-progress-report=save]").click()
        expect(loc(".pg-response")).to_contain_text("已加入")
        check("換情境重答、取消另一輪、保留原來對照及完整面試紀錄")

def edit_answers(browser, site):
    with student(browser, site, 320) as (page, check):
        loc = page.locator
        course(page, site, topic="experience", language="cmn")
        expect(loc(".prompt h1")).to_have_attribute("lang", "cmn-Hant")
        submit(page, PERSONAL)
        submit(page, TEAM)
        expect(loc(".prompt h1")).to_contain_text("你的組員")
        loc("#typed").fill("第三題暫存文字")
        loc("[data-action=previous]").click()
        expect(loc("#typed")).to_have_value(TEAM)
        submit(page, STORY)
        expect(loc("dialog[open]")).to_contain_text("相關追問")
        loc("dialog .actions [data-action=close]").click()
        submit(page, TEAM)
        expect(loc("#typed")).to_have_value("第三題暫存文字")
        loc("[data-action=previous]").click()
        submit(page, STORY)
        loc("dialog [data-action=confirm-exit]").click()
        expect(loc("#typed")).to_have_value("")
        expect(loc(".prompt h1")).to_contain_text(OUTCOME)
        loc("#typed").fill("另一份草稿")
        loc("[data-action=previous]").click()
        loc("[data-action=previous]").click()
        submit(page, "我未試過。")
        loc("dialog [data-action=confirm-exit]").click()
        expect(loc("#typed")).to_have_value("")
        submit(page, "不知道")
        expect(loc(".prompt h1")).to_contain_text("解釋題目")
        expect(loc("#typed")).to_have_value("")
        submit(page, "請問可以用課堂觀察做例子嗎？")
        expect(loc(".coach-turns")).not_to_contain_text(OUTCOME)
        expect(loc(".coach-turns")).not_to_contain_text("另一份草稿")
        check("普通話改答可取消，確認後只清除受影響的追問答案和草稿")


def recording(browser, site):
    with student(browser, site, 390, fake_mic=True) as (page, check):
        loc = page.locator
        course(page, site)
        loc("[data-mode=mic]").click()
        for turn in range(3):
            expect(loc("[data-action=stop-record]")).to_have_count(0)
            expect(loc("[data-action=record]")).to_be_visible()
            if turn == 2:
                expect(loc(".prompt h1")).not_to_contain_text("你提到")
            loc("[data-action=record]").click()
            expect(loc("[data-action=stop-record]")).to_be_visible()
            # Give the browser's synthetic microphone enough audio to encode.
            page.wait_for_timeout(720)
            loc("[data-action=stop-record]").click()
            expect(loc(".mic-panel audio")).to_be_visible()
            loc("[data-action=submit]").click()
        audio = loc(".coach-recording audio")
        expect(audio).to_have_count(3)
        expect(loc(".coach-evidence blockquote")).to_have_count(0)
        expect(loc(".coach-evidence")).to_contain_text("回聽")
        if loc(".coach-voice summary").count():
            loc(".coach-voice summary").click()
            expect(loc(".coach-voice")).to_contain_text("錄音時長")
            expect(loc(".coach-voice")).not_to_contain_text("較長停頓")
        assert audio.evaluate_all("""async clips => {
            const sizes = await Promise.all(clips.map(async a=>(await (await fetch(a.src)).blob()).size));
            return new Set(clips.map(a=>a.src)).size===3 && sizes.every(n=>n>0);
        }""")
        audio.first.evaluate("async a=>{a.loop=true;await a.play()}")
        loc("[data-coach-focus=outcome]").click()
        assert audio.first.evaluate("a=>!a.paused")
        audio.last.evaluate("async a=>{a.loop=true;await a.play()}")
        assert audio.first.evaluate("a=>a.paused")
        loc(".short-retry button").click()
        for text in [MAIN, STORY, CHECK]:
            submit(page, text)
        expect(loc(".coach-change")).to_contain_text("自行回聽")
        expect(loc(".coach-change blockquote")).to_have_count(0)
        loc("[data-pause-practice]").click()
        page.once("dialog", lambda d: d.accept())
        loc(".continue-card [data-finish-shared]").click()
        expect(loc("[data-resume=practice],audio")).to_have_count(0)
        course(page, site, topic="intro")
        expect(loc("#typed")).to_have_value("")
        check("三段本機錄音可獨立回聽，沒有推斷說話內容，交機後清除")


def bank(browser, site):
    with student(browser, site, 320) as (page, check):
        loc = page.locator
        page.goto(site + "?grade=6&shared=1")
        loc("[data-entry-action=catalogue]").click()
        loc("#catalog-search").fill("JS3648")
        loc("#catalog-results [data-quick]").first.click()
        loc("dialog [data-help-guide=practice]").click()
        for _ in range(2):
            loc("[data-guide-next]").click()
        expect(loc("[data-guide-body]")).to_contain_text("連環追問")
        loc("[data-guide-focus]").click()
        expect(loc("#dialog [data-chain]")).to_be_focused()
        expect(loc("#dialog [data-chain]")).not_to_be_checked()
        loc("#dialog .dialog-head [data-action=close]").click()
        loc("#catalog-results [data-library]").first.click()
        loc("#dialog [data-large-text]").click()
        loc(".library-bank [data-chain]").check()
        direct = loc(".library-bank [data-practise-this][data-topic=experience]").first
        direct.locator("xpath=ancestor::details[1]/summary").click()
        direct.click()
        expect(loc(".scene-header")).to_contain_text("1 / 3")
        check("指引定位連環追問，題庫直接試答保留指定題目及大字")
        submit(page, TEAM)
        submit(page, "我負責整理問卷。")
        submit(page, "我會再核對點名表。")
        expect(loc(".coach-evidence blockquote")).to_have_text("我負責整理問卷")
        loc(".coach-turns summary").click()
        loc("[data-coach-focus=reflection]").click()
        expect(loc(".coach-frame p")).to_have_attribute("lang", "zh-HK")
        assert loc("#report-feedback").evaluate("""el=>
            Array.from(el.querySelectorAll('button,blockquote,summary,p')).filter(x=>x.clientWidth)
              .every(x=>x.scrollWidth<=x.clientWidth+1)""")
        check("320 像素大字重看對答、切換反思目標、廣東話起句無裁切")


def local(browser, site):
    full(browser, site)
    bank(browser, site)
    edit_answers(browser, site)
    recording(browser, site)


if __name__ == "__main__":
    run(verify, widths=(320, 390, 668, 1366), local=local)

"""Run after npm run build. Requires Python Playwright with Chromium."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import re
import sys
from threading import Thread
from urllib.parse import urlparse
from playwright.sync_api import expect, sync_playwright

DIST = Path(__file__).resolve().parents[1] / 'dist'


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


def exercise(pw, address, width, code):
    live = width > 600 or width == 412
    reduced = width == 390
    skip_all = width == 320
    opts = ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream']
    opts += (['--enable-unsafe-swiftshader', '--use-angle=swiftshader']
             if live else ['--disable-webgl'])
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'), args=opts)
    page = browser.new_page(viewport={'width': width, 'height': 768 if live else 844},
                            is_mobile=width < 600, has_touch=width < 600, locale='zh-HK',
                            permissions=['microphone'], reduced_motion='reduce' if reduced else 'no-preference')
    page.set_default_timeout(30000 if live else 8000)
    errors, requests = [], []
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.on('request', lambda req: requests.append((req.method, req.url)))
    loc = page.locator

    def act(action):
        loc(f'[data-action="{action}"]').first.click()

    def settle():
        page.wait_for_selector('#screen:not([data-scene-motion])')
        assert page.evaluate('document.documentElement.scrollWidth') <= width, 'horizontal overflow'

    def tool(action):
        if not loc('.question-tools[open]').count():
            loc('.question-tools summary').click()
        act(action)

    def type_answer(answer):
        if not loc('#typed').count():
            loc('[data-mode=type]').click()
        loc('#typed').fill(answer)
        act('submit')
        settle()

    def arrive():
        loc('#catalog-results [data-start-course]').first.click()
        settle()
        room, block = re.search(r'outside Room (\w+), Block (\w+)', loc('.interview-email').inner_text()).groups()
        if live:
            page.evaluate('''() => {
              const button = document.querySelector('[data-skip-transition]');
              button.addEventListener('focus', () => {
                const box = button.getBoundingClientRect();
                window.skipWasVisible = box.top >= 0 && box.bottom <= innerHeight;
              }, {once:true});
            }''')
            page.evaluate('scrollTo(0, document.documentElement.scrollHeight)')
        loc('[data-step="4"]').click()
        if live:
            assert page.evaluate('window.skipWasVisible')
        settle()
        venue = f'{block} 座 {room} 室'
        loc(f'[data-venue]:not([data-venue="{venue}"])').first.click()
        expect(loc('.check-in-line')).to_contain_text('另一個面試')
        loc(f'[data-venue="{venue}"]').click()
        expect(loc('[data-action=show-documents]')).to_be_focused()
        act('show-documents')
        settle()
        enter = loc('[data-action=enter]')
        expect(enter).to_be_disabled()
        expect(enter).to_be_enabled(timeout=15000)
        expect(loc('[data-call-status]')).to_contain_text('輪到你')
        act('enter')
        settle()

    try:
        print('Start', browser.version, width, code, flush=True)
        page.goto(address)
        page.wait_for_selector('#scene-backdrop[data-scene-mode]', state='attached')
        expect(loc('#scene-mode')).to_have_value('static' if reduced else 'auto')
        assert not any('.glb' in u or '/scene-world-' in u for _,u in requests)
        if live:
            loc('#scene-mode').select_option('live')
            page.wait_for_selector('.campus-model[data-room-model=glb]', state='attached')
            expect(loc('#scene-mode')).to_have_value('live')
        settle()
        search = loc('[data-catalog-search]')
        count = loc('#catalog-count')
        funding = loc('#catalog-funding')
        if reduced:
            expect(count).to_contain_text('974')
            act('toggle-filters')
            for year, total in [('', 94), ('2026/27', 32), ('2027/28', 94)]:
                loc('#catalog-year').select_option(year)
                funding.select_option('sssdp')
                expect(count).to_contain_text(f'共 {total} 個')
            for field, value in [('institution','聖方濟各大學'), ('subject','subject:護理及助產'), ('level','學士')]:
                loc('#catalog-' + field).select_option(value)
            loc('#catalog-year').select_option('2026/27')
            expect(count).to_contain_text('共 2 個')
            expect(loc('#catalog-level')).to_have_value('')
            expect(loc('#catalog-institution')).to_have_value('聖方濟各大學')
            loc('#catalog-year').select_option('2027/28')
            act('reset-catalogue')
            act('toggle-filters')
            funding.select_option('sssdp')
            search.fill('JSSU12')
            expect(count).to_contain_text('共 1 個')
            funding.select_option('self')
            expect(loc('#catalog-results .course')).to_have_count(0)
            act('reset-catalogue')
            act('toggle-filters')
            for field, value in [('institution', '香港都會大學'), ('subject', 'subject:護理及助產'), ('level', '高級文憑')]:
                loc('#catalog-' + field).select_option(value)
            for category, total in [('sssdp', 2), ('self', 1)]:
                funding.select_option(category)
                expect(count).to_contain_text(f'共 {total} 個')
            act('reset-catalogue')
            for sample, forbidden in [('BA114064', '校園路線'), ('CE114308', '網頁'), ('JS1012', '')]:
                search.fill(sample)
                if not forbidden:
                    expect(loc('#catalog-results .course').first).to_contain_text('無面試')
                loc('#catalog-results .tile-more summary').first.click()
                loc('[data-library]').first.click()
                expect(loc('dialog .library-set')).to_have_count(15)
                if forbidden:
                    assert forbidden not in loc('dialog .library-set').nth(8).text_content()
                loc('dialog [data-admissions]').first.click()
                expect(loc('dialog .admission-card')).to_contain_text(sample)
                act('close')
        page.evaluate("localStorage.setItem('unrelated', 'keep')")
        if skip_all:
            loc('#shared-device').check()
            act('toggle-filters')
            funding.select_option('sssdp')
        search.fill(code)
        arrive()
        if skip_all:
            expect(loc('#scene-mode')).to_have_value('static')
        if reduced:
            page.evaluate('''() => { if (window.speechSynthesis) {
                Object.defineProperty(window.speechSynthesis, 'getVoices', {value:() => []});
            }}''')
            act('speak')
            expect(loc('#speech-status')).to_contain_text('本機語音')
            tool('reference')
            expect(loc('dialog h3')).to_contain_text('軟件工程')
            act('close')
            loc('[data-answer="0"]').click()
            act('submit')
            settle()
            draft = '第一份答案仍未提交'
            loc('#typed').fill(draft)
            page.set_viewport_size({"width":390,"height":360})
            page.wait_for_function('''() => {
                const box = document.querySelector('#typed').getBoundingClientRect();
                const submit = document.querySelector('[data-action="submit"]').getBoundingClientRect();
                return document.activeElement.id === 'typed' && box.top >= 0 &&
                    submit.bottom <= visualViewport.height + 1 && submit.height >= 44;
            }''')
            expect(loc('#typed')).to_have_value(draft)
            print('PASS answer and submit remain visible in a 390 x 360 viewport',flush=True)
            page.set_viewport_size({"width":390,"height":844})
            act('previous')
            loc('[data-answer="0"]').click()
            act('submit')
            settle()
            expect(loc('#typed')).to_have_value(draft)
            act('submit')
            settle()
            loc('#typed').fill('這個追問應在確認後才重設')
            act('previous')
            loc('#typed').fill('上一次我和同學做了一個測試。')
            act('submit')
            expect(loc('dialog')).to_contain_text('追問')
            act('close')
            loc('[data-mode=mic]').click()
            act('record')
            loc('[data-action=stop-record]').wait_for()
            page.wait_for_timeout(650)
            tool('clarify')
            expect(loc('dialog')).to_contain_text('咪高峰已停止')
            expect(loc('[data-action=stop-record]')).to_have_count(0)
            page.wait_for_timeout(1800)
            act('close')
            clip = loc('.mic-panel audio')
            duration = clip.evaluate("""async a => {
              const ac = new AudioContext();
              const data = await (await fetch(a.src)).arrayBuffer();
              const buffer = await ac.decodeAudioData(data);
              await ac.close(); return buffer.duration;
            }""")
            print('Recorded seconds before dialog', duration, flush=True)
            assert 0 < duration < 1.8, duration
            act('previous')
            loc('[data-answer="0"]').click()
            act('submit')
            settle()
            expect(clip).to_have_count(1)
            act('submit')
            act('confirm-exit')
            settle()
            loc('[data-mode=type]').click()
            expect(loc('#typed')).to_have_value('')
        steps = 2 if reduced else 0
        while loc('.scene-header').count():
            steps += 1
            assert steps <= 15
            if skip_all:
                act('skip')
            elif live and steps == 1:
                loc('[data-mode=mic]').click()
                act('record')
                loc('[data-action=stop-record]').wait_for()
                page.wait_for_timeout(650)
                act('stop-record')
                loc('.mic-panel audio').wait_for()
                act('submit')
            elif steps == 11:
                loc('[data-material-citation="B"]').click()
                type_answer('我不採用資料 A，改用資料 B。')
                assert re.search(r'\bB\b|資料 B|資料B', loc('.prompt h1').inner_text()), loc('.prompt h1').inner_text()
            elif steps == 13:
                if reduced:
                    act('group-toggle')
                expect(loc('.candidate-turns li')).to_have_count(2)
                type_answer('我同意考生 A 的建議，先用小組試行。')
            elif steps == 14 and loc('[data-answer]').count():
                loc('[data-answer]').first.click()
                act('submit')
            else:
                type_answer('上一次我記錄了三位同學的意見，再與組員討論。')
            settle()
        assert steps == (14 if skip_all else 15), steps
        loc('[data-step="6"]').click()
        settle()
        expect(loc('.report-intro')).to_contain_text('0 / 14' if skip_all else '15 / 15')
        expect(loc('.review')).to_have_count(steps)
        if skip_all:
            expect(loc('#skipped-topics')).to_contain_text('略過 14 題')
        else:
            expect(loc('.review').nth(10)).to_contain_text('資料 B')
            before = loc('#report-feedback').inner_text()
            for i in range(2):
                loc(f'[data-self="{i}"]').check()
            assert before == loc('#report-feedback').inner_text()
            loc('.report-review summary').first.click()
            review = loc('.review').nth(1 if reduced else 0)
            review.locator('summary').first.click()
            audio = review.locator('audio').first
            audio.evaluate('a => a.play()')
            page.wait_for_timeout(420)
            assert audio.evaluate('a => a.currentTime') > 0
        store = page.evaluate('({...localStorage})')
        if skip_all:
            assert store == {'unrelated': 'keep'}, store.keys()
        else:
            assert len(store) == 3 and 'interview.recentCourses.v1' in store
            assert all('同學' not in v and 'blob:' not in v for v in store.values())
        if live:
            loc('#scene-mode').select_option('static')
            expect(loc('#scene-backdrop')).to_have_attribute('data-scene-mode', 'static')
        act('switch-course')
        expect(search).to_have_value('')
        if skip_all:
            expect(funding).to_have_value('sssdp')
        loc('.brand').click()
        if loc('dialog[open]').count():
            act('confirm-exit')
        if not skip_all:
            act('clear-recent-courses')
            assert page.evaluate('({...localStorage})') == {'unrelated': 'keep'}
            act('undo-recent-change')
            expect(loc('#recent-practices .course')).to_have_count(1)
            page.evaluate("localStorage.setItem('interview.lastDraw.v1:extra', 'old')")
            act('clear-device')
            act('confirm-clear-device')
        if live:
            page.emulate_media(reduced_motion='reduce')
        page.reload()
        search.wait_for()
        assert page.evaluate('({...localStorage})') == {'unrelated': 'keep'}
        models = {u for m, u in requests if '.glb' in u}
        if live:
            assert len(models) == 6, models
        if reduced:
            assert not models and not any('scene-world-' in u for _, u in requests)
        assert not errors, errors
        assert all(m == 'GET' and (urlparse(u).hostname == '127.0.0.1' or urlparse(u).scheme in ('blob','data'))
                   for m, u in requests)
        print('PASS', width, code, steps, 'questions,', len(models), '3D assets', flush=True)
    finally:
        if sys.exc_info()[0]:
            print('Page diagnostics:', errors, loc('body').inner_text()[:340], flush=True)
        browser.close()


if __name__ == '__main__':
    assert (DIST / 'index.html').is_file(), 'Build the project first'
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(DIST))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as playwright:
            for w, programme in [(390,'IT114105'), (320,'JSSU12'), (1366,'JS3648'), (412,'JS3648')]:
                if len(sys.argv) == 1 or str(w) in sys.argv[1:]:
                    exercise(playwright, f'http://127.0.0.1:{server.server_port}/', w, programme)
        server.shutdown()

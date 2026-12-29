"""End-to-end tests for shared entry, conditional prompts, audio comparisons and all six non-default styles."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse
import os
import re
import sys
from playwright.sync_api import expect, sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def run(pw, url):
    flags = ['--disable-webgl', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream']
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'), args=flags)
    errors, requests = [], []
    page = browser.new_page(viewport={'width': 390, 'height': 844}, reduced_motion='reduce',
                            permissions=['microphone'], is_mobile=True, has_touch=True, locale='zh-HK')
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.on('request', lambda req: requests.append((req.method, req.url)))
    page.set_default_timeout(8000)
    loc = page.locator

    def act(name):
        loc(f'[data-action="{name}"]').first.click()

    def submit(text):
        if not loc('#typed').count():
            loc('[data-mode=type]').click()
        loc('#typed').fill(text)
        act('submit')

    def record():
        loc('[data-mode=mic]').click()
        act('record')
        loc('[data-action=stop-record]').wait_for()
        page.wait_for_timeout(780)

    def retry(key, change=False):
        loc('#retry-select').select_option(key)
        loc('#retry-buttons [data-retry-topic]' + ('[data-change-context]' if change else ':not([data-change-context])')).click()
        expect(loc('.retry-back')).to_be_visible()

    def arrival(style):
        loc('[data-catalog-search]').fill('IT114105')
        loc('#catalog-results [data-start-course]').first.click()
        expect(loc('#interviewer-style')).to_have_value('auto')
        expect(loc('#interviewer-style option')).to_have_count(8)
        loc('#interviewer-style').select_option(style)
        room, block = re.search(r'outside Room (\w+), Block (\w+)', loc('.interview-email').inner_text()).groups()
        loc('[data-step="4"]').click()
        if style == 'challenge':
            loc('[data-step="2"]').click()
            expect(loc('#interviewer-style')).to_have_value(style)
            expect(loc('#style-description')).to_contain_text('不同意見')
            loc('[data-step="4"]').click()
        loc(f'[data-venue="{block} 座 {room} 室"]').click()
        act('show-documents')
        expect(loc('[data-action=enter]')).to_be_enabled(timeout=16000)
        act('enter')
        expect(loc('.scene-header')).to_be_visible()

    try:
        page.goto(url)
        page.evaluate("localStorage.setItem('unrelated','keep')")
        arrival('timed')
        private = page.evaluate('({...localStorage})')
        assert len(private) == 3
        expect(loc('.timer')).to_contain_text('暫停')
        act('timer')
        expect(loc('.timer')).to_contain_text('繼續')
        act('timer')
        record()
        expect(loc('.timer')).to_have_text('時間到 · 重設', timeout=50000)
        expect(loc('#speech-status')).to_contain_text('不會自動交卷')
        expect(loc('.mic-panel audio')).to_have_count(1)
        expect(loc('.scene-header')).to_contain_text('1 / 15')
        act('submit')
        expect(loc('.scene-header')).to_contain_text('2 / 15')
        expect(loc('.timer')).to_contain_text('暫停')
        print('PASS real-time 45 s countdown, paused, stopped recording, no auto-submit, restarted', flush=True)

        page.goto(url + '?shared=1')
        page.reload()
        expect(loc('#shared-device')).to_be_checked()
        expect(loc('#shared-device')).to_be_disabled()
        expect(loc('#recent-practices .course')).to_have_count(0)
        expect(loc('[data-action=clear-device]')).to_have_count(0)
        arrival('challenge')
        expect(loc('.active-style')).to_contain_text('質疑型')
        record()
        act('stop-record')
        loc('.mic-panel audio').wait_for()
        act('submit')
        submit('我想學習軟件測試。')
        expect(loc('.challenge-badge')).to_be_visible()
        act('skip')
        submit('我沒有相關的親身經驗')
        expect(loc('.prompt h1')).to_contain_text('未試過都可以')
        act('skip')
        act('skip')
        submit('I would first compare the cases to identify differences.')
        expect(loc('.prompt h1')).to_contain_text('halved')
        for _ in range(3):
            act('skip')
        handout = loc('.reading-material').inner_text()
        loc('[data-material-citation=A]').click()
        submit('I would start with record A.')
        prompt_a = loc('.prompt h1').inner_text()
        assert ' A' in prompt_a
        act('skip')
        act('group-toggle')
        expect(loc('.candidate-turns li')).to_have_count(2)
        submit('I agree with candidate A. I would test the proposal.')
        act('skip')
        act('skip')
        loc('[data-step="6"]').click()
        tag = loc('.report-intro .tag')
        expect(tag).to_contain_text('6 / 15')
        retry('evidence')
        assert loc('.reading-material').inner_text() == handout
        loc('[data-material-citation=B]').click()
        submit('Only 9/20 submissions worked for B. I would test the phone form.')
        prompt_b = loc('.prompt h1').inner_text()
        assert prompt_a != prompt_b and ' B' in prompt_b
        submit('I would use the same test on a second phone.')
        pair = loc('.comparison[open] .attempt')
        expect(pair).to_have_count(2)
        expect(pair.first).to_contain_text(prompt_a)
        expect(pair.last).to_contain_text(prompt_b)
        expect(pair.locator('.reading-material')).to_have_count(2)
        loc('#note-evidence').fill('下次加一項限制')
        loc('input[data-compare-key=evidence]').first.check()
        retry('evidence', True)
        assert loc('.reading-material').inner_text() != handout
        loc('#typed').fill('保留舊對照')
        act('cancel-retry')
        act('confirm-exit')
        expect(loc('#note-evidence')).to_have_value('下次加一項限制')
        expect(loc('input[data-compare-key=evidence]').first).to_be_checked()
        retry('motive')
        act('skip')
        expect(tag).to_contain_text('6 / 15')
        expect(loc('#compare-motive')).to_have_count(0)
        retry('intro')
        record()
        act('stop-record')
        loc('.mic-panel audio').wait_for()
        act('submit')
        expect(pair.locator('audio')).to_have_count(2)
        expect(pair.locator('.voice-wave')).to_have_count(2)
        clips = pair.locator('audio').evaluate_all('els => els.map(a => a.src)')
        assert len(set(clips)) == 2
        for audio in pair.locator('audio').all():
            audio.evaluate('a => a.play()')
            page.wait_for_timeout(260)
            assert audio.evaluate('a => a.currentTime') > 0
        assert pair.locator('audio').first.evaluate('a => a.paused')
        print('PASS switching recordings pauses the previous audio',flush=True)
        act('switch-course')
        loc('[data-catalog-search]').fill('JS3648')
        loc('#catalog-results [data-start-course]').first.click()
        expect(loc('dialog')).to_contain_text('清除')
        act('close')
        loc('[data-step="6"]').click()
        expect(tag).to_contain_text('6 / 15')
        expect(loc('#note-evidence')).to_have_value('下次加一項限制')
        expect(loc('.comparisons audio')).to_have_count(2)
        assert page.evaluate('({...localStorage})') == private
        loc('.brand').click()
        act('confirm-exit')
        expect(loc('[data-catalog-search]')).to_be_visible()
        assert page.evaluate('({...localStorage})') == private
        print('PASS shared entry, prompts, A/B, discard, skipped motive, 2 audio clips, course cancellation', flush=True)
        for style, text in [('friendly','慢慢講'),('quiet',None),('rigorous','具體課程'),('probing','下一步')]:
            page.goto(url+'?shared=1')
            arrival(style)
            if style != 'friendly':
                act('skip')
            if style == 'probing':
                submit('我有興趣學習電腦。')
            if style == 'quiet':
                expect(loc('.motivation-time')).to_have_count(0)
                expect(loc('.question-tools')).to_have_count(1)
            else:
                expect(loc('.prompt h1')).to_contain_text(text)
            assert page.evaluate('document.documentElement.scrollWidth') <= 390
            assert page.evaluate('({...localStorage})') == private
        page.goto(url)
        expect(loc('#recent-practices .course')).to_have_count(1)
        assert not errors, errors
        assert all(m == 'GET' and (urlparse(u).hostname == '127.0.0.1' or urlparse(u).scheme in ('blob','data'))
                   for m,u in requests)
        print('PASS friendly, quiet, rigorous and probing, restored history, no external requests', flush=True)
    finally:
        if sys.exc_info()[0]:
            print('Browser errors:', errors)
            try:
                print(loc('body').inner_text(timeout=1500)[:540])
            except Exception as diagnostic_error:
                print('Page unavailable for diagnostics:', diagnostic_error)
        browser.close()


if __name__ == '__main__':
    dist = Path(__file__).resolve().parents[1] / 'dist'
    assert (dist / 'index.html').is_file()
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(dist))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as playwright:
            run(playwright, f'http://127.0.0.1:{server.server_port}/')
        server.shutdown()

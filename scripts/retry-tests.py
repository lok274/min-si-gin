"""Run after npm run build with Python Playwright. Pass 320 or 1366 to test one viewport."""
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
COMPETENCIES = ('intro', 'motive', 'evidence', 'scenario', 'practical', 'collaboration')
OTHER_TOPICS = ('experience', 'study-plan', 'course-case', 'closing', 'final-remarks')
PAIRED = {'experience', 'motive', 'scenario', 'evidence'}
CONTEXTS = {
    'evidence': '.reading-records dd',
    'collaboration': '.candidate-turns li p',
}


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


def exercise(pw, address, width, code):
    mobile = width == 320
    opts = ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--disable-webgl']
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'), args=opts)
    page = browser.new_page(viewport={'width': width, 'height': 844 if mobile else 768},
                            is_mobile=mobile, has_touch=mobile, locale='zh-HK',
                            permissions=['microphone'], reduced_motion='reduce')
    page.set_default_timeout(10000)
    errors, requests = [], []
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.on('request', lambda req: requests.append((req.method, req.url)))
    loc = page.locator
    initial = {}
    comparison = loc('.comparison[open]')

    def act(action):
        loc(f'[data-action="{action}"]').first.click()

    def settle():
        page.wait_for_selector('#screen:not([data-scene-motion])')
        assert page.evaluate('document.documentElement.scrollWidth') <= width, 'horizontal overflow'
        assert not errors, errors

    def type_answer(answer):
        if not loc('#typed').count():
            loc('[data-mode=type]').click()
        loc('#typed').fill(answer)
        act('submit')
        settle()

    def arrive():
        loc('[data-catalog-search]').fill(code)
        loc('#catalog-results [data-start-course]').first.click()
        settle()
        room, block = re.search(r'outside Room (\w+), Block (\w+)', loc('.interview-email').inner_text()).groups()
        loc('[data-step="4"]').click()
        settle()
        loc(f'[data-venue="{block} 座 {room} 室"]').click()
        act('show-documents')
        expect(loc('[data-action=enter]')).to_be_enabled(timeout=15000)
        act('enter')
        settle()

    def read_context(root, topic):
        values = root.locator(CONTEXTS[topic]).all_text_contents()
        assert len(values) == 2 and all(values) and values[0] != values[1], (topic, values)
        return values

    def check_report():
        settle()
        expect(loc('[data-competency]')).to_have_count(6)
        expect(loc('[data-competency-status="已展示"]')).to_have_count(6)
        expect(loc('[data-self]:checked')).to_have_count(2)
        assert loc('#report-feedback').inner_text() == original
        expect(loc('.report-intro')).to_contain_text('15 / 15')

    def check_columns(topic, context):
        columns = comparison.locator('.attempt')
        expect(columns).to_have_count(2)
        expect(comparison.locator(f'#compare-{topic}')).to_be_focused()
        for index, column in enumerate(columns.all()):
            expect(column.locator('.attempt-entry')).to_have_count(2 if topic in PAIRED else 1)
            if topic in CONTEXTS:
                # Inspect what was actually displayed, not just the titles above each panel.
                column.locator(':scope > details > summary').click()
                expect(column.locator(CONTEXTS[topic]).first).to_be_visible()
                expected = context if index else initial[topic]
                assert read_context(column, topic) == expected, (topic, index, expected)
            for other, selector in CONTEXTS.items():
                if other != topic:
                    expect(column.locator(selector)).to_have_count(0)
        settle()
        left, right = [column.bounding_box() for column in columns.all()]
        if mobile:
            assert right['y'] >= left['y'] + left['height'] - 1, (topic, left, right)
            assert columns.evaluate_all('items => items.every(e => e.scrollWidth <= e.clientWidth + 1)')
        else:
            assert min(left['width'], right['width']) > 300, (topic, left, right)
            assert right['x'] >= left['x'] + left['width'] - 1, (topic, left, right)

    def finish_retry(topic, changed=False):
        settle()
        expect(loc('.scene-header')).to_contain_text('換情境' if changed else '原題重答')
        context = None
        if topic in CONTEXTS:
            context = read_context(page, topic)
            assert (context != initial[topic]) == changed, (topic, context, initial[topic])
        answer = '換情境後先核對資料再試行。' if changed else '我會再訪問每個學生的需要，再將數據分類。'
        for _ in range(2 if topic in PAIRED else 1):
            type_answer(answer)
        check_report()
        check_columns(topic, context)
        expect(comparison.locator('.attempt').last).to_contain_text(answer)

    try:
        print('Start', width, code, flush=True)
        page.goto(address)
        arrive()
        for i in range(1, 16):
            if i == 1:
                loc('[data-mode=mic]').click()
                act('record')
                loc('[data-action=stop-record]').wait_for()
                page.wait_for_timeout(700)
                act('stop-record')
                loc('.mic-panel audio').wait_for()
                act('submit')
                settle()
            elif i == 11:
                initial['evidence'] = read_context(page, 'evidence')
                loc('[data-material-citation="B"]').click()
                type_answer('我會先比較資料 B 嘅觀察同資料 A 嘅記錄。')
            elif i == 13:
                if mobile:
                    act('group-toggle')
                else:
                    expect(loc('[data-action=group-toggle]')).to_have_count(0)
                initial['collaboration'] = read_context(page, 'collaboration')
                type_answer('我同意考生 A 的建議，先用小組試行。')
            else:
                type_answer('上一次我記錄了三位同學的意見，再與組員討論。')
        loc('[data-step="6"]').click()
        settle()
        original = loc('#report-feedback').inner_text()
        expect(loc('[data-competency-status="可以加強"]')).to_have_count(6)
        for i in range(2):
            loc(f'[data-self="{i}"]').check()
        for n, topic in enumerate(COMPETENCIES):
            box = loc(f'[data-competency="{n}"]')
            box.locator(':scope > summary').click()
            first = box.locator('.competency-answer').first
            checks = first.locator('input')
            expect(checks).to_have_count(3 if topic == 'intro' else 2)
            if topic == 'intro':
                audio = first.locator('audio')
                audio.evaluate('a => a.play()')
                page.wait_for_timeout(250)
                assert audio.evaluate('a => a.currentTime > 0')
            for check in reversed(checks.all()):
                expect(box.locator('[data-competency-status]')).to_have_text('可以加強')
                check.check()
            expect(box.locator('[data-competency-status]')).to_have_text('已展示')
            settle()
        check_report()
        for n, topic in enumerate(COMPETENCIES):
            box = loc(f'[data-competency="{n}"]')
            if box.get_attribute('open') is None:
                box.locator(':scope > summary').click()
            button = box.locator(f'[data-retry-topic="{topic}"]')
            button.click()
            if topic == 'intro':
                act('cancel-retry')
                check_report()
                expect(loc('#retry-select')).to_be_focused()
                if box.get_attribute('open') is None:
                    box.locator(':scope > summary').click()
                button.click()
            finish_retry(topic)
            if topic == 'intro':
                comparison.locator('input').first.check()
                comparison.locator('textarea').fill('下次先講重點')
            if topic in CONTEXTS:
                comparison.locator('[data-change-context]').click()
                finish_retry(topic, changed=True)
        for topic in OTHER_TOPICS:
            loc('#retry-select').select_option(topic)
            loc('#retry-buttons button').first.click()
            finish_retry(topic)
        # Skipping the motivation retry must not open its conditional follow-up
        # or overwrite the previous completed comparison.
        loc('#retry-select').select_option('motive')
        loc('#retry-buttons button').first.click()
        act('skip')
        check_report()
        expect(loc('#compare-motive')).to_have_count(1)
        expect(loc('.comparison')).to_have_count(11)
        expect(loc('#note-intro')).to_have_value('下次先講重點')
        expect(loc('input[data-compare-key="intro"]').first).to_be_checked()
        assert not errors, errors
        assert all(method == 'GET' and (url.startswith(address) or urlparse(url).scheme in ('blob', 'data'))
                   for method, url in requests), requests
        print('PASS', width, code, '6 competencies, 11 topics, handout and group context changes', flush=True)
    finally:
        if sys.exc_info()[0]:
            print('Page diagnostics:', errors, loc('body').inner_text()[:340], flush=True)
        browser.close()


if __name__ == '__main__':
    assert (DIST / 'index.html').is_file(), 'Build the project first'
    if set(sys.argv[1:]) - {'320', '1366'}:
        sys.exit('Usage: python3 scripts/retry-tests.py [320] [1366]')
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(DIST))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as playwright:
            for w, programme in [(320, 'IT114105'), (1366, 'JS3648')]:
                if len(sys.argv) == 1 or str(w) in sys.argv[1:]:
                    exercise(playwright, f'http://127.0.0.1:{server.server_port}/', w, programme)
        server.shutdown()

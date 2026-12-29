"""Run after npm run build. Requires Python Playwright, with CHROMIUM_PATH optional."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import sys
from threading import Thread

from playwright.sync_api import expect, sync_playwright

DIST = Path(__file__).resolve().parents[1] / 'dist'
CASES = {390: 844, 320: 568, 1366: 768}


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


def exercise(browser, address, width):
    height = CASES[width]
    mobile = width <= 390
    context = browser.new_context(viewport={'width': width, 'height': height}, is_mobile=mobile,
                                  has_touch=mobile, locale='zh-HK', reduced_motion='reduce',
                                  service_workers='block')
    page = context.new_page()
    page.set_default_timeout(7000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)

    def local_only(route):
        request = route.request
        if request.method == 'GET' and request.url.startswith(address):
            return route.continue_()
        errors.append((request.method, request.url))
        route.abort()

    context.route('**/*', local_only)
    loc = page.locator
    search = loc('#catalog-search')
    count = loc('#catalog-count')
    card = loc('#catalog-results .course-tile').first
    toggle = loc('[data-action=toggle-filters]')
    key = page.keyboard.press

    def query(text, expected):
        search.fill(text)
        expect(count).to_contain_text(f'共 {expected} 個' if expected else '搵唔到')
        expect(search).to_be_focused()
        assert page.evaluate('document.documentElement.scrollWidth') == width
        if width == 390 and expected:
            for item in (search, count, card):
                box = item.bounding_box()
                assert 0 <= box['y'] <= height-box['height'], (text, box)
        assert not errors, errors

    def visible_focus():
        # Bounding boxes alone miss controls obscured by a sticky dialog header.
        target = page.evaluate("""() => {
          const e=document.activeElement, b=e.getBoundingClientRect();
          const hit=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2);
          return e.contains(hit) ? null : [e.outerHTML.slice(0,120), b.y, hit?.className];
        }""")
        assert target is None, (width, target)

    def tab_to(selector):
        for _ in range(60):
            if loc(selector + ':focus').count():
                visible_focus()
                return
            key('Tab')
        raise AssertionError('Unreachable by keyboard: ' + selector)

    try:
        page.goto(address)
        for term, total in [('JS3648', 1), ('PolyU護理', 2), ('港大 社工', 1),
                            ('中大醫科', 2), ('小組討論', 42)]:
            query(term, total)
            expect(toggle).to_have_attribute('aria-expanded', 'false')
            expect(loc('#catalog-funding')).to_be_hidden()
        expect(card).to_contain_text('設小組面試')
        loc('[data-catalog-query=group-practice]').click()
        expect(count).to_contain_text('共 974 個')
        expect(loc('#catalog-query-note')).to_contain_text('非院校安排')
        loc('[data-catalog-query=group-official]').click()
        expect(count).to_contain_text('共 42 個')

        query('JS3648', 1)
        toggle.click()
        loc('#catalog-funding').select_option('sssdp')
        toggle.click()
        expect(loc('#catalog-funding')).to_be_visible()
        expect(loc('#catalog-funding')).to_have_value('sssdp')
        expect(count).to_contain_text('搵唔到')
        loc('[data-catalog-query=clear-filters]').click()
        expect(search).to_be_focused()
        visible_focus()
        expect(count).to_contain_text('共 1 個')

        # Exercise every focus stop in both directions, including links and all 15 summaries.
        tab_to('#catalog-results .tile-more summary')
        key('Enter')
        tab_to('#catalog-results [data-library]')
        key('Enter')
        close = loc('dialog [data-action=close]')
        expect(close).to_be_focused()
        for direction in ('Tab', 'Shift+Tab'):
            summaries = 0
            for _ in range(80):
                key(direction)
                visible_focus()
                summaries += loc('dialog .library-set > summary:focus').count()
                if loc('dialog [data-action=close]:focus').count():
                    break
            expect(close).to_be_focused()
            assert summaries == 15, (direction, summaries)
        tab_to('dialog [data-admissions]')
        key('Enter')
        expect(loc('dialog [data-course-switcher]')).to_be_focused()
        visible_focus()
        tab_to('dialog [data-library]')
        key('Enter')
        expect(loc('dialog [data-course-switcher]')).to_be_focused()
        visible_focus()
        key('Escape')
        expect(card.locator('[data-library]')).to_be_focused()
        visible_focus()

        for action in ('quick', 'teacher', 'start-course'):
            card.locator('[data-library]').click()
            switcher = loc('dialog [data-course-switcher]')
            option = switcher.locator('option').filter(has_text='JS8507').first
            switcher.select_option(option.get_attribute('value'))
            expect(loc('dialog .admission-card')).to_contain_text('JS8507')
            expect(loc('dialog .library-actions button')).to_have_count(3)
            loc(f'dialog [data-{action}]').click()
            if action != 'start-course':
                expect(loc('#lesson-course')).to_contain_text('JS8507')
                key('Escape')
                expect(card.locator('[data-library]')).to_be_focused()
        expect(loc('.interview-email')).to_contain_text('JS8507')
        loc('#screen [data-step="0"]').click()
        expect(search).to_have_value('JS3648')
        expect(card.locator('[data-library]')).to_be_focused()

        search.fill('HDNMF1')
        expect(card).to_contain_text('無面試')
        if not card.locator('.tile-more[open]').count():
            card.locator('.tile-more summary').click()
        card.locator('[data-library]').click()
        expect(loc('dialog .admission-card')).to_contain_text('毋須面試')
        loc('dialog [data-admissions]').click()
        expect(loc('dialog .admission-card')).to_contain_text('最低科目要求待核實')
        key('Escape')
        search.fill('網絡安全高級文憑 2027/28')
        # VTC offers a similarly named qualification. Do not infer its requirements from HKCT.
        related = loc('#catalog-results .course-tile')
        expect(related.filter(has_text='IT114122')).to_have_count(2)
        for other in related.filter(has_text='IT114122').all():
            expect(other).to_contain_text('面試安排待核實')
        verified = related.filter(has_text='港專學院')
        expect(verified).to_contain_text('須面試')
        verified.locator('.tile-more summary').click()
        verified.locator('[data-library]').click()
        expect(loc('dialog .admission-review')).to_contain_text('2026-12-26')
        loc('dialog [data-admissions]').click()
        expect(loc('dialog .admission-levels')).to_contain_text('第 2 級')
        expect(loc('dialog .admission-sources')).to_contain_text('港專入學資格')
        key('Escape')
        search.fill('網絡安全高級文憑 2026/27')
        if not card.locator('.tile-more[open]').count():
            card.locator('.tile-more summary').click()
        card.locator('[data-library]').click()
        expect(loc('dialog .course-cohort')).to_contain_text('2026/27')
        expect(loc('dialog .admission-review')).to_have_count(0)
        loc('dialog [data-start-course]').click()
        expect(loc('.simulation-info')).to_contain_text('2026/27')
        loc('#screen [data-step="0"]').click()

        # A return must keep the exact page and card, without another tour of the list.
        loc('[data-action=reset-catalogue]').click()
        toggle.click()
        loc('#catalog-funding').select_option('sssdp')
        loc('[data-catalog-page="2"]').click()
        last = loc('#catalog-results [data-start-course]').last
        last.focus()
        before = page.evaluate('scrollY')
        key('Enter')
        loc('#screen [data-step="0"]').click()
        expect(count).to_contain_text('16–30')
        expect(last).to_be_focused()
        visible_focus()
        assert abs(page.evaluate('scrollY') - before) <= 1

        # Text-only stress test. Scale each original computed size once, without changing the viewport.
        page.reload()
        search.fill('JS3648')
        if not card.locator('.tile-more[open]').count():
            card.locator('.tile-more summary').click()
        card.locator('[data-library]').click()
        loc('dialog .library-set').nth(10).locator('summary').first.click()
        expect(loc('dialog .reading-material').first).to_be_visible()
        sizes = page.evaluate("""() => {
          const dialog=document.querySelector('dialog');
          const nodes=[dialog,...dialog.querySelectorAll('*')];
          const sizes=nodes.map(e=>parseFloat(getComputedStyle(e).fontSize));
          nodes.forEach((e,i)=>e.style.setProperty('font-size',sizes[i]*2+'px','important'));
          return [dialog.scrollWidth,dialog.clientWidth];
        }""")
        assert sizes[0] <= sizes[1], (width, sizes)
        assert not errors, errors
        print('PASS', width, 'catalogue, focus, library, selected year and 200% text', flush=True)
    finally:
        context.close()


if __name__ == '__main__':
    assert (DIST / 'index.html').is_file(), 'Run npm run build first'
    if set(sys.argv[1:]) - set(map(str, CASES)):
        sys.exit('Usage: python3 scripts/catalogue-mobile-tests.py [320] [390] [1366]')
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(DIST))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'), args=['--disable-webgl'])
            try:
                for width in CASES:
                    if len(sys.argv) == 1 or str(width) in sys.argv:
                        exercise(browser, f'http://127.0.0.1:{server.server_port}/', width)
            finally:
                browser.close()
                server.shutdown()

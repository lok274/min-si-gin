"""Run against dist. Check the end-to-end route from occupation to a private interview."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import sys
from threading import Thread
from playwright.sync_api import expect, sync_playwright

DIST = Path(__file__).resolve().parents[1] / 'dist'
WIDTHS = (390, 320, 1366)


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def exercise(browser, site, width):
    shared = width != 390
    lang = {320: "cmn", 390: "en", 1366: "yue"}[width]
    page = browser.new_page(viewport={'width': width, 'height': 844 if width == 390 else 768},
                            is_mobile=width < 600, locale="zh-HK", reduced_motion="reduce",
                            service_workers="block")
    page.set_default_timeout(6500)
    errors, requests = [], []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)

    def local(route):
        req = route.request
        if req.method == "GET" and req.url.startswith(site):
            requests.append(req.url)
            return route.continue_()
        errors.append(req.url)
        route.abort()

    page.route("**/*", local)
    loc = page.locator
    search, job, count = loc('#catalog-search'), loc('#occupation'), loc('#catalog-count')
    first = loc('#catalog-results [data-careers]').first
    close = loc('dialog .dialog-head [data-action=close]')

    def fit(dialog=False, enlarged=False):
        size = page.evaluate("""([dlg,zoom]) => {
          const el = dlg ? document.querySelector('dialog') : document.documentElement;
          if (zoom) {
            const nodes=[el,...el.querySelectorAll('*')];
            const sizes=nodes.map(e=>parseFloat(getComputedStyle(e).fontSize));
            nodes.forEach((e,i)=>e.style.setProperty('font-size',sizes[i]*2+'px','important'));
          }
          return [el.scrollWidth,el.clientWidth];
        }""", [dialog, enlarged])
        assert size[0] <= size[1] + 1, (width, size, enlarged)

    def submit(text):
        loc('#typed').fill(text)
        loc('[data-action=submit]').click()

    try:
        page.goto(site + ('?shared=1' if shared else ''))
        loc('[data-browse-all]').click()
        expect(loc('#catalog-results .course-tile')).to_have_count(15)
        assert not any('/career-view-' in path for path in requests)
        loc('[data-action=reset-catalogue]').click()
        search.fill('註冊精神科護士')
        loc('[data-career-mode=use-query]').click()
        expect(job).to_have_value('註冊精神科護士')
        expect(count).to_contain_text('共 2 個')
        expect(search).to_have_value('')
        job.fill('Nursing')
        expect(count).to_contain_text('共 16 個')
        expect(job).to_be_focused()
        fit()
        loc('[data-action=toggle-filters]').click()
        loc('#catalog-level').select_option('學士')
        expect(count).to_contain_text('共 10 個')
        loc('#catalog-year').select_option('2027/28')
        expect(count).to_contain_text('共 9 個')
        search.fill('JS3648')
        expect(count).to_contain_text('共 1 個')
        expect(loc('.career-match')).to_contain_text('註冊護士（普通科）')
        loc('#catalog-results .tile-more summary').first.click()
        first.focus()
        page.keyboard.press('Enter')
        expect(close).to_be_focused()
        expect(loc('dialog .role-detail')).to_have_count(3)
        expect(loc('dialog .role-detail').first).to_contain_text('另需核對資格')
        expect(loc('.path-sources a[href*="nchk.org.hk"]')).to_have_count(1)
        loc('#career-lang').select_option(lang)
        loc('[data-career-toggle]').click()
        expect(loc('#career-lang')).to_have_value(lang)
        expect(loc('[data-career-toggle]')).to_have_attribute('aria-pressed','true')
        loc('dialog [data-library]').click()
        loc('dialog [data-admissions]').click()
        loc('dialog [data-careers]').click()
        expect(loc('.role-en').first).to_contain_text('Registered Nurse')
        fit(True, True)
        page.keyboard.press('Escape')
        expect(first).to_be_focused()
        job.fill('Programmer')
        expect(count).to_contain_text('搵唔到')
        loc('[data-career-widen]').click()
        expect(search).to_have_value('')
        expect(job).to_have_value('Programmer')
        search.fill('IT114105')
        loc('#catalog-results .tile-more summary').first.click()
        first.click()
        expect(loc('.path-steps')).to_contain_text('高級文憑')
        loc('[data-career-toggle]').click()
        loc('dialog [data-career-compare]').click()
        expect(loc('.path-grid article')).to_have_count(2)
        expect(loc('.path-grid')).to_contain_text('JS3648')
        expect(loc('.path-grid')).to_contain_text('IT114105')
        fit(True, True)
        close.click()
        loc('#career-tray [data-career-compare]').click()
        loc('[data-career-remove]').last.click()
        expect(loc('.path-grid article')).to_have_count(1)
        close.click()
        expect(loc('#career-tray [data-career-compare]')).to_be_focused()
        loc('[data-action=reset-catalogue]').click()
        loc('[data-career-mode=open]').click()
        loc('#job-search [data-career-list]').click()
        doctor = loc('dialog [data-job="醫生"]').first
        doctor.locator('xpath=ancestor::details/summary').click()
        doctor.click()
        expect(count).to_contain_text('共 4 個')
        loc('#catalog-results .tile-more summary').first.click()
        first.click()
        loc('[data-career-related="醫生"]').click()
        expect(job).to_have_value('醫生')
        job.fill('nurse')
        search.fill('JS3648')
        loc('#catalog-results .tile-more summary').first.click()
        first.click()
        loc('#career-lang').select_option(lang)
        loc('.role-detail [data-career-start]').first.click()
        prompt = loc('.prompt h1')
        question = prompt.inner_text()
        assert {'en':'Registered Nurse','cmn':'哪一項','yue':'邊一項'}[lang] in question, question
        expect(loc('.path-practice')).to_contain_text('註冊護士')
        submit('PRIVATE 我上次在校園開放日負責帶領家長。')
        assert prompt.inner_text() != question
        submit('我會在學校的生涯規劃日請教護士。')
        expect(loc('.path-practice')).to_contain_text('職業方向')
        loc('.short-retry button').click()
        assert prompt.inner_text() == question
        submit('再答一次，講清想練習的溝通技巧。')
        expect(loc('.comparison[open]')).to_contain_text('再答一次')
        loc('#screen [data-step="0"]').click()
        loc('[data-action=confirm-exit]').click()
        expect(search).to_be_visible()
        if not shared:
            expect(job).to_have_value('nurse')
            expect(loc('#career-tray button').first).to_contain_text('1/2')
            loc('#shared-device').check()
        expect(search).to_have_value('')
        expect(job).to_have_count(0)
        expect(loc('#career-tray button')).to_have_count(0)
        assert page.evaluate('''() => !/護士|PRIVATE|nurse/i.test(JSON.stringify(
            [localStorage,sessionStorage,location.href]))''')
        if shared:
            assert page.evaluate('localStorage.length+sessionStorage.length') == 0
        assert sum('/career-view-' in req for req in requests) == 1
        assert not errors, errors
        print('PASS career',width,lang,'search, compare, 200% text, retry, privacy',flush=True)
    finally:
        page.close()


if __name__ == '__main__':
    widths = list(map(int,sys.argv[1:])) or WIDTHS
    assert all(w in WIDTHS for w in widths)
    with ThreadingHTTPServer(('127.0.0.1',0), partial(Handler,directory=str(DIST))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            for w in widths:
                browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'), args=['--disable-webgl'])
                try:
                    exercise(browser, 'http://127.0.0.1:%d/' % server.server_port, w)
                finally:
                    browser.close()
        server.shutdown()

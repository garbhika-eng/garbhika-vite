# Opens every page at several screen widths and reports layout, loading and (optionally) accessibility problems.
#
#   pip install playwright && python -m playwright install chromium firefox
#   npm run build && npx vite preview            (or point BASE at a test copy)
#   BASE=http://localhost:4173 python audit/browser/check-pages.py chromium 375 1440
#   AXE=node_modules/axe-core/axe.min.js ...     also runs the axe accessibility rules (npm i --no-save axe-core)
#
# Public pages are checked without any account. To include the signed-in screens, give TEST accounts:
#   MOTHER_EMAIL, EXPERT_EMAIL, PENDING_EXPERT_EMAIL, TEST_PASSWORD, ADMIN_USERNAME, ADMIN_PASSWORD
# Use a test copy for signed-in screens. The script only reads pages; it submits nothing but the sign-in forms.
import json, os, re, sys
from playwright.sync_api import sync_playwright

BASE = os.environ.get('BASE', 'http://localhost:4173').rstrip('/')
PUBLIC = ['/', '/about-us', '/services', '/services/garbh-sanskar', '/services/pregnancy-yoga', '/services/pregnancy-nutrition',
  '/services/psychological-support', '/services/mental-wellness', '/services/pregnancy-guidance', '/experts', '/pregnancy-journey',
  '/community', '/resources', '/blog', '/blog/{blog}', '/glossary', '/glossary/{glossary}', '/knowledge-base', '/knowledge-base/{kb}',
  '/success-stories', '/faqs', '/contact-us', '/book-consultation', '/join-as-expert', '/privacy-policy', '/terms-of-service',
  '/refund-policy', '/login', '/signup', '/forgot-password', '/reset-password?token=abc', '/verify-email', '/newsletter/unsubscribe',
  '/admin-login', '/no-such-page']
ROLES = {
  'mother': ('MOTHER_EMAIL', ['/dashboard/' + t for t in ['home', 'sessions', 'plan', 'messages', 'journal', 'library', 'billing', 'profile', 'account']]),
  'expert': ('EXPERT_EMAIL', ['/expert/' + t for t in ['today', 'requests', 'bookings', 'calendar', 'clients', 'messages', 'groups', 'earnings', 'reviews', 'profile']]),
  'pending': ('PENDING_EXPERT_EMAIL', ['/expert/' + t for t in ['verification', 'profile', 'account']]),
  'admin': ('ADMIN_USERNAME', ['/admin/' + t for t in ['overview', 'experts', 'bookings', 'users', 'payments', 'payouts', 'inquiries', 'moderation', 'groups', 'content', 'settings', 'audit', 'account', 'team']]),
}

MEASURE = r"""() => {
  const vw = document.documentElement.clientWidth, out = { wide: [], clipped: [], images: [], squashed: [], small: [], ids: [] }
  const name = el => el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : '')
  const seen = el => { const s = getComputedStyle(el); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05 }
  const contained = el => { for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) { if (['hidden', 'auto', 'scroll', 'clip'].includes(getComputedStyle(p).overflowX)) return true } return false }
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect()
    if (!r.width || !r.height || !seen(el) || el.closest('[aria-hidden="true"]')) continue
    if ((r.right > vw + 2 || r.left < -2) && !contained(el) && getComputedStyle(el).position !== 'fixed' && r.right > 0 && r.left < vw)
      out.wide.push(`${name(el)} ${Math.round(r.left)}..${Math.round(r.right)}`)
    const s = getComputedStyle(el)
    const ownText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1)
    if (ownText && s.textOverflow !== 'ellipsis' && ['hidden', 'clip'].includes(s.overflowX) && el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 1)
      out.clipped.push(`${name(el)} "${el.textContent.trim().slice(0, 40)}"`)
  }
  for (const i of document.images) {
    if (i.complete && !i.naturalWidth && i.getAttribute('src')) out.images.push(i.getAttribute('src'))
    const r = i.getBoundingClientRect()
    if (i.naturalWidth && r.width > 40 && getComputedStyle(i).objectFit === 'fill') {
      const ratio = (r.width / r.height) / (i.naturalWidth / i.naturalHeight)
      if (ratio < 0.95 || ratio > 1.05) out.squashed.push(`${i.getAttribute('src')} ${ratio.toFixed(2)}`)
    }
  }
  if (vw <= 430) for (const el of document.querySelectorAll('button, a[href], input, select, textarea, [role="button"]')) {
    const r = el.getBoundingClientRect()
    if (!r.width || !seen(el) || el.closest('[aria-hidden="true"]')) continue
    if (el.tagName === 'A' && getComputedStyle(el).display === 'inline') continue
    const box = (el.type === 'checkbox' || el.type === 'radio') && el.closest('label') ? el.closest('label').getBoundingClientRect() : r
    if (box.width < 24 || box.height < 24) out.small.push(`${name(el)} ${Math.round(box.width)}x${Math.round(box.height)} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}"`)
  }
  const ids = [...document.querySelectorAll('[id]')].map(e => e.id); out.ids = [...new Set(ids.filter((v, i) => ids.indexOf(v) !== i))]
  out.scroll = document.documentElement.scrollWidth - vw
  out.h1 = document.querySelectorAll('main h1, h1').length
  out.text = document.body.innerText.length
  for (const k of ['wide', 'clipped', 'small']) out[k] = [...new Set(out[k])].slice(0, 6)
  return out
}"""

def slugs(page):
    found = {}
    for key, kind in [('blog', 'blog'), ('glossary', 'glossary'), ('kb', 'knowledge-base')]:
        try:
            found[key] = page.request.get(f'{BASE}/api/content/{kind}').json()['items'][0]['slug']
        except Exception:
            found[key] = None
    return found

engine = sys.argv[1] if len(sys.argv) > 1 else 'chromium'
widths = [int(w) for w in sys.argv[2:]] or [375, 1440]
AXE = open(os.environ['AXE']).read() if os.environ.get('AXE') else None
results = []

with sync_playwright() as p:
    browser = getattr(p, engine).launch()
    for width in widths:
        def open_page():
            context = browser.new_context(viewport={'width': width, 'height': 740 if width < 768 else 900}, reduced_motion='reduce', bypass_csp=bool(AXE))
            page = context.new_page()
            page.problems = []
            page.on('pageerror', lambda e, pg=page: pg.problems.append('error: ' + str(e)[:160]))
            page.on('console', lambda m, pg=page: pg.problems.append('console: ' + m.text[:160]) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
            page.on('response', lambda r, pg=page: pg.problems.append(f'{r.status} {r.url.replace(BASE, "")[:120]}') if r.status >= 400 and '/api/auth/refresh' not in r.url and '/api/auth/me' not in r.url else None)
            return page

        def visit(page, who, route):
            page.problems.clear()
            try:
                page.goto(BASE + route, wait_until='load')
                page.wait_for_timeout(600)
                page.evaluate("async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight) { scrollTo(0, y); await new Promise(r => setTimeout(r, 50)) } scrollTo(0, 0) }")
                page.wait_for_timeout(600)
                data = page.evaluate(MEASURE)
                data['problems'] = sorted(set(page.problems))[:8]
                if AXE:
                    page.evaluate(AXE)
                    data['accessibility'] = page.evaluate("async () => (await axe.run(document, { runOnly: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'] })).violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, targets: v.nodes.slice(0, 4).map(n => n.target.join(' ')) }))")
            except Exception as error:
                data = {'failed': str(error)[:200]}
            results.append({'width': width, 'who': who, 'route': route, **data})

        page = open_page()
        found = slugs(page)
        for route in PUBLIC:
            if any('{' + k + '}' in route and not found[k] for k in found):
                continue
            visit(page, 'visitor', route.format(**found))
        page.context.close()

        for who, (setting, routes) in ROLES.items():
            account = os.environ.get(setting)
            password = os.environ.get('ADMIN_PASSWORD' if who == 'admin' else 'TEST_PASSWORD')
            if not account or not password:
                continue
            page = open_page()
            if who == 'admin':
                page.goto(BASE + '/admin-login'); page.wait_for_selector('input[name=username]')
                page.fill('input[name=username]', account); page.fill('input[name=password]', password); page.get_by_role('button', name='Log in').click()
                page.wait_for_url(lambda u: 'admin-login' not in u, timeout=20000)
            else:
                page.goto(BASE + '/login'); page.wait_for_selector('.login-form input')
                page.fill('.login-form input[name=email]', account); page.fill('.login-form input[name=password]', password); page.click('.login-submit')
                page.wait_for_url(lambda u: '/login' not in u, timeout=20000)
            for route in routes:
                visit(page, who, route)
            page.context.close()
        print('done', engine, width, flush=True)
    browser.close()

json.dump(results, open('browser-check.json', 'w'), indent=1)
findings = [r for r in results if r.get('failed') or r.get('wide') or r.get('clipped') or r.get('images') or r.get('squashed') or r.get('ids') or r.get('problems') or r.get('accessibility') or r.get('scroll', 0) > 1]
print(f'{len(results)} page checks, {len(findings)} with findings (details in browser-check.json)')
for r in findings[:20]:
    print(' ', r['width'], r['who'], r['route'], {k: v for k, v in r.items() if k in ('failed', 'wide', 'clipped', 'images', 'problems', 'accessibility') and v})
sys.exit(1 if findings else 0)

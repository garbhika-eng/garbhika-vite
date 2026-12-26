// Site-wide motion. It reads the rendered page and tags headings, cards, photos
// and buttons, so individual pages need no animation code of their own.
// Photos are revealed as whole frames; once shown, none are cropped.
import { MOTION } from './config.js'

// Areas that manage their own motion, or must never be hidden.
const SKIP = [
  'header', 'nav', 'svg', 'script', 'style', 'template', 'iframe', 'canvas', 'input', 'select', 'textarea', 'br',
  '[role="dialog"]', '[aria-modal="true"]', '.Toastify', '.language-control', '.gm-ui',
  '[data-v="hero"]', '[data-v="journey"]', '[data-v="marquee"]', '[data-gm-skip]',
].join(',')

const TAGS = ['data-gm', 'data-gm-state', 'data-gm-card', 'data-gm-media', 'data-gm-btn', 'data-gm-shine', 'data-gm-aura']

function visibleAlpha(color) {
  if (color === 'transparent') return false
  const parts = color.startsWith('rgba') ? color.slice(5, -1).split(',') : null
  return !parts || parseFloat(parts[3]) > 0.04
}

function hasSurface(cs) {
  return visibleAlpha(cs.backgroundColor) || cs.backgroundImage.includes('gradient') || cs.boxShadow !== 'none' ||
    (parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none' && visibleAlpha(cs.borderTopColor))
}

function kindOf(el, cs, rect) {
  const tag = el.tagName
  if (tag === 'IMG' || tag === 'PICTURE' || tag === 'VIDEO') return rect.width && rect.width < 90 ? 'pop' : 'media'
  if (tag === 'FIGURE') return 'media'
  const only = el.children.length === 1 ? el.firstElementChild.tagName : ''
  const hasText = el.textContent.trim().length > 0
  if (!hasText && (only === 'IMG' || only === 'PICTURE' || cs.backgroundImage.includes('url('))) return 'media'
  if (tag === 'H1' || tag === 'H2' || tag === 'H3') return 'title'
  if ((tag === 'A' || tag === 'BUTTON') && hasSurface(cs) && rect.height < 90) return 'pop'
  if (tag === 'FORM') return rect.height <= window.innerHeight * 1.6 ? 'text' : null
  if (hasSurface(cs) && parseFloat(cs.borderTopLeftRadius) >= 8 && rect.height <= window.innerHeight * 1.15) {
    // A large panel arrives first and its contents follow; a small card moves as one piece.
    const desktop = window.innerWidth >= 900
    return rect.width > window.innerWidth * (desktop ? 0.62 : 0.9) && rect.height > window.innerHeight * (desktop ? 0.42 : 0.7) ? 'band' : 'card'
  }
  if (tag === 'DETAILS' || tag === 'TABLE') return 'text'
  if (!el.children.length) return hasText || hasSurface(cs) ? 'text' : null
  if (/^(P|LI|SPAN|A|SMALL|BLOCKQUOTE|H4|H5|H6|FIGCAPTION|BUTTON)$/.test(tag) &&
    [...el.children].every(child => getComputedStyle(child).display.startsWith('inline'))) return 'text'
  return 'container'
}

export function createEngine(root) {
  const html = document.documentElement
  const seen = new WeakSet()
  const bands = new WeakSet()
  const waiting = new Set()
  const timers = new Map()
  const frames = new Set()
  let io, mo, live = true, sweepTimer = 0
  // Changes are queued while the page is being read and applied afterwards, so the
  // browser does not recalculate layout after every single element.
  const writes = []
  const flush = () => { writes.splice(0).forEach(write => write()) }

  // Large numbers such as "12,000+" count up from zero the first time they appear.
  function count(el, delay) {
    if (!MOTION.counters || el.closest('.reference-home, .care-root, .zip-AdminDashboard, .zip-ExpertDashboard, .zip-MotherDashboard')) return
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const match = node.nodeValue.match(/^(\s*)([1-9]\d{0,2}(?:,\d{3})+|[1-9]\d+)(\s*(?:\+|%|[kK]\+?)?\s*)$/)
      if (!match || parseFloat(getComputedStyle(node.parentElement).fontSize) < 24) continue
      const [raw, before, digits, after] = match
      const target = Number(digits.replace(/,/g, ''))
      if (!after.trim() && !digits.includes(',') && target >= 1900 && target <= 2100) continue
      const text = node
      let last = raw, start = 0
      const show = value => {
        if (text.nodeValue !== last) return false // the page changed it; leave it alone
        last = value
        text.nodeValue = value
        return true
      }
      const step = now => {
        start ||= now + delay
        const k = Math.min(1, Math.max(0, (now - start) / 1600))
        const n = Math.round(target * (1 - Math.pow(1 - k, 3)))
        const value = k === 1 ? raw : before + (digits.includes(',') ? n.toLocaleString('en-US') : n) + after
        if (show(value) && k < 1) { const id = requestAnimationFrame(step); frames.add(id) }
      }
      show(before + '0' + after)
      frames.add(requestAnimationFrame(step))
    }
  }

  function settle(el) {
    clearTimeout(timers.get(el))
    timers.delete(el)
    el.removeAttribute('data-gm')
    el.removeAttribute('data-gm-state')
    el.style.removeProperty('--gm-delay')
  }

  // While the arch screen still covers the page, arrivals wait for it to open.
  function covered() {
    const screen = document.querySelector('.gm-curtain.is-going')
    if (!screen) return 0
    const opening = screen.getAnimations?.().find(a => a.animationName === 'gm-open')
    if (!opening) return 0
    return Math.max(0, opening.effect.getTiming().delay + 150 - (opening.currentTime || 0))
  }

  function reveal(list) {
    const boxes = new Map(list.map(el => [el, el.getBoundingClientRect()]))
    list.sort((a, b) => {
      const A = boxes.get(a), B = boxes.get(b)
      return Math.abs(A.top - B.top) > 24 ? A.top - B.top : A.left - B.left
    })
    const wait = covered()
    list.forEach((el, i) => {
      if (!waiting.delete(el)) return
      io.unobserve(el)
      if (!el.hasAttribute('data-gm-state')) { settle(el); return } // already shown for keyboard focus
      const delay = wait + Math.min(i, 6) * MOTION.stagger
      el.style.setProperty('--gm-delay', delay + 'ms')
      el.setAttribute('data-gm-state', 'in')
      // A photo's arch takes a little longer than the rest.
      timers.set(el, setTimeout(() => settle(el), delay + MOTION.duration * 1.6 + 300))
      count(el, delay)
    })
  }

  // Safety net so nothing on screen can stay hidden (short pages, page ends, jumps).
  function sweep() {
    if (!waiting.size) return
    const height = window.innerHeight
    const atEnd = window.scrollY + height >= html.scrollHeight - 4
    const due = []
    for (const el of waiting) {
      if (!el.isConnected) { waiting.delete(el); io.unobserve(el); continue }
      const r = el.getBoundingClientRect()
      if (r.width && r.bottom > 0 && r.top < height * (atEnd ? 1 : 0.94) && r.right > 0 && r.left < window.innerWidth) due.push(el)
    }
    if (due.length) reveal(due)
  }
  function sweepSoon(ms = 160) {
    clearTimeout(sweepTimer)
    sweepTimer = setTimeout(sweep, ms)
  }

  function mark(el, kind, hint) {
    const effect = kind === 'title' || kind === 'pop' ? kind
      : kind === 'media' ? (MOTION.archPhotos ? 'media' : 'up')
        : kind === 'band' ? 'up' : hint || 'up'
    seen.add(el)
    if (kind === 'band') bands.add(el)
    writes.push(() => {
      el.setAttribute('data-gm', effect)
      el.setAttribute('data-gm-state', 'wait')
      if (kind === 'card') el.setAttribute('data-gm-card', '')
      if (kind === 'media') el.setAttribute('data-gm-media', '')
      waiting.add(el)
      io.observe(el)
    })
  }

  // A large panel gets soft moving light behind its contents.
  function glow(el, cs) {
    if (!MOTION.aura || el.hasAttribute('data-gm-aura')) return
    if (cs.position !== 'static' && cs.position !== 'relative') return
    if (getComputedStyle(el, '::before').content !== 'none') return
    // Light text means a dark panel, which needs a fainter light.
    const rgb = cs.color.match(/[\d.]+/g)?.map(Number)
    const dark = rgb && rgb[0] + rgb[1] + rgb[2] > 600
    writes.push(() => el.setAttribute('data-gm-aura', dark ? 'dark' : ''))
  }

  function children(el, hint) {
    const kids = [...el.children].filter(child => !child.matches(SKIP))
    const hints = kids.map(() => hint)
    const boxes = kids.map((child, i) => ({ i, box: child.getBoundingClientRect() })).filter(x => x.box.width > 0 && x.box.height > 0)
    if (boxes.length === 2) {
      // Two columns arrive from opposite sides.
      const [a, b] = boxes[0].box.left <= boxes[1].box.left ? boxes : [boxes[1], boxes[0]]
      if (a.box.right <= b.box.left + 8 && a.box.width > 240 && b.box.width > 240 &&
        Math.abs(a.box.top - b.box.top) < Math.max(a.box.height, b.box.height) * 0.5) {
        hints[a.i] = 'left'
        hints[b.i] = 'right'
      }
    }
    kids.forEach((child, i) => walk(child, hints[i]))
  }

  function walk(el, hint) {
    if (el.matches(SKIP) || seen.has(el)) return
    const cs = getComputedStyle(el)
    if (cs.display === 'none' || cs.visibility === 'hidden') return
    if (cs.position === 'fixed' || cs.position === 'sticky' || cs.position === 'absolute') return
    if (cs.display === 'contents') { children(el, hint); return }
    if (cs.animationName !== 'none' || el.style.opacity !== '') return
    const rect = el.getBoundingClientRect()
    if (!rect.width && !rect.height) return
    const kind = kindOf(el, cs, rect)
    if (kind === 'container') { children(el, hint); return }
    if (!kind) return
    mark(el, kind, hint)
    if (kind === 'band') { glow(el, cs); children(el, hint) }
  }

  // Buttons everywhere, including the header, get hover, shine and press effects.
  function decorate(scope) {
    const list = [...scope.querySelectorAll('a, button')]
    if (scope.matches('a, button')) list.push(scope)
    const found = []
    for (const el of list) {
      if (el.hasAttribute('data-gm-btn') || el.closest('.gm-ui, .language-control')) continue
      const cs = getComputedStyle(el)
      const height = el.offsetHeight
      if (height < 30 || height > 90 || !hasSurface(cs) || parseFloat(cs.borderTopLeftRadius) < 8) continue
      // The shine clips its button, so buttons with a badge hanging outside (the bell) are left out.
      const shine = (cs.position === 'static' || cs.position === 'relative') && getComputedStyle(el, '::after').content === 'none' && !el.matches('.care-bell')
      found.push([el, shine])
    }
    for (const [el, shine] of found) {
      el.setAttribute('data-gm-btn', '')
      if (shine) el.setAttribute('data-gm-shine', '')
    }
  }

  function added(node) {
    // The home page's scrolling journey redraws constantly, so it is left alone entirely.
    if (!(node instanceof Element) || !node.isConnected || node.closest('.gm-ui, [data-v="journey"]')) return
    decorate(node)
    if (node.closest(SKIP)) return
    for (let p = node.parentElement; p && p !== root; p = p.parentElement) {
      if (seen.has(p) && !bands.has(p)) return // moves with its parent
    }
    walk(node)
    flush()
  }

  return {
    start() {
      html.classList.add('gm-on')
      html.style.setProperty('--gm-dur', MOTION.duration + 'ms')
      html.style.setProperty('--gm-dist', MOTION.distance + 'px')
      io = new IntersectionObserver(entries => reveal(entries.filter(e => e.isIntersecting && waiting.has(e.target)).map(e => e.target)), { rootMargin: '0px 0px -3% 0px', threshold: 0.01 })
      mo = new MutationObserver(records => {
        for (const record of records) record.addedNodes.forEach(added)
        sweepSoon(900)
      })
      decorate(root)
      walk(root)
      flush()
      mo.observe(root, { childList: true, subtree: true })
      sweepSoon(900)
    },
    /** A new page. Workspace pages stop watching once loaded. */
    page(watchAlways) {
      if (!live) { mo.observe(root, { childList: true, subtree: true }); live = true }
      clearTimeout(this.liteTimer)
      if (!watchAlways) this.liteTimer = setTimeout(() => { mo.disconnect(); live = false }, 2500)
      sweepSoon(1200)
    },
    settle(el) { if (el.getAttribute('data-gm-state') === 'in') settle(el) },
    scrolled: () => sweepSoon(),
    stop() {
      mo?.disconnect()
      io?.disconnect()
      clearTimeout(sweepTimer)
      clearTimeout(this.liteTimer)
      timers.forEach(clearTimeout)
      frames.forEach(cancelAnimationFrame)
      waiting.clear()
      document.querySelectorAll(TAGS.map(tag => '[' + tag + ']').join(',')).forEach(el => {
        TAGS.forEach(tag => el.removeAttribute(tag))
        el.style.removeProperty('--gm-delay')
      })
      html.classList.remove('gm-on')
    },
  }
}

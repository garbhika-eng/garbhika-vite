import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { MOTION } from './config.js'
import { createEngine } from './engine.js'
import './motion.css'

const WORKSPACE = /^\/(admin|dashboard|expert)(\/|$)/
const REDUCE = '(prefers-reduced-motion: reduce)'

export function PageLoader() {
  return <div className="gm-loader" role="status">
    <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
    <p>Loading…</p>
  </div>
}

// The screen between pages: arches like the site's photo frames, the logo, then an arch opens onto the page.
function ArchScreen({ curtain }) {
  return <div className={`gm-curtain gm-${MOTION.curtain === 'plum' ? 'plum' : 'light'}`} ref={curtain} aria-hidden="true"
    onAnimationEnd={event => { if (event.animationName === 'gm-open') event.currentTarget.classList.remove('is-going', 'is-intro') }}>
    <div className="gm-stage">
      <svg className="gm-arches" viewBox="0 0 240 290">
        <path pathLength="1" d="M4 290V120a116 116 0 0 1 232 0V290" />
        <path pathLength="1" d="M22 290V120a98 98 0 0 1 196 0V290" />
        <path pathLength="1" d="M40 290V120a80 80 0 0 1 160 0V290" />
      </svg>
      <span className="gm-mark"><span className="material-symbols-outlined">spa</span></span>
      <span className="gm-name">{[...'Garbhika'].map((letter, i) => <b key={i} style={{ animationDelay: `${90 + i * 28}ms` }}>{letter}</b>)}</span>
      <small>Pregnancy wellness</small>
    </div>
  </div>
}

/** Page transitions and scroll reveals for the whole site. */
export default function MotionLayer() {
  const { pathname } = useLocation()
  const page = pathname.replace(/\/+$/, '') || '/'
  const workspace = WORKSPACE.test(page) && page !== '/admin-login'
  const [reduced, setReduced] = useState(() => window.matchMedia(REDUCE).matches)
  const on = MOTION.enabled && !reduced
  const engine = useRef(null)
  const curtain = useRef(null)
  const bar = useRef(null)
  const previous = useRef(page)

  useEffect(() => {
    const query = window.matchMedia(REDUCE)
    const change = () => setReduced(query.matches)
    query.addEventListener('change', change)
    return () => query.removeEventListener('change', change)
  }, [])

  // First visit: open the site through the arch.
  useLayoutEffect(() => {
    if (MOTION.intro && !workspace) curtain.current?.classList.add('is-going', 'is-intro')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useLayoutEffect(() => {
    if (!on) return undefined
    const html = document.documentElement
    const current = createEngine(document.getElementById('root'))
    engine.current = current
    current.start()
    current.page(!WORKSPACE.test(window.location.pathname))
    html.classList.add('gm-boot')
    const booted = setTimeout(() => html.classList.remove('gm-boot'), 2200)

    let frame = 0
    const progress = () => {
      frame = 0
      const span = html.scrollHeight - window.innerHeight
      // Written straight to the bar: a variable on <html> would restyle the whole page each frame.
      if (bar.current) bar.current.style.transform = `scaleX(${span > 0 ? Math.min(1, window.scrollY / span) : 0})`
      html.classList.toggle('gm-scrolled', window.scrollY > 8)
    }
    const scroll = () => {
      current.scrolled()
      frame ||= requestAnimationFrame(progress)
    }
    const ended = event => {
      if (event.animationName.startsWith('gm-in') && event.target.hasAttribute('data-gm')) current.settle(event.target)
    }
    // A keyboard user must never land on something still hidden.
    const focused = event => {
      for (let el = event.target; el instanceof Element; el = el.parentElement) {
        if (el.getAttribute('data-gm-state') === 'wait') el.removeAttribute('data-gm-state')
      }
    }

    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', scroll)
    document.addEventListener('animationend', ended)
    document.addEventListener('focusin', focused)
    progress()
    return () => {
      clearTimeout(booted)
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', scroll)
      document.removeEventListener('animationend', ended)
      document.removeEventListener('focusin', focused)
      current.stop()
      engine.current = null
      html.classList.remove('gm-boot', 'gm-scrolled')
    }
  }, [on])

  // A new page: show the arch screen before the browser paints it.
  useLayoutEffect(() => {
    if (previous.current === page) return
    previous.current = page
    if (!engine.current) return
    const screen = curtain.current
    if (screen && !workspace) {
      screen.classList.remove('is-going', 'is-intro')
      void screen.offsetWidth // restart the animation
      screen.classList.add('is-going')
    }
    engine.current.page(!workspace)
  }, [page, workspace])

  if (!on) return null
  return <div className="gm-ui">
    {MOTION.pageTransition && <ArchScreen curtain={curtain} />}
    {MOTION.progressBar && <div className="gm-progress" ref={bar} aria-hidden="true" />}
  </div>
}

import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { scrollAction } from './scrollPolicy.js'

const jump = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
const saved = key => { try { return Number(sessionStorage.getItem('garbhika_scroll:' + key) ?? NaN) } catch { return NaN } }
const save = (key, y) => { try { sessionStorage.setItem('garbhika_scroll:' + key, String(Math.round(y))) } catch { /* storage unavailable */ } }

// Calls `attempt` until it returns true: again on DOM or size changes, never after the visitor acts, 4s at most.
function until(attempt) {
  if (attempt()) return undefined
  const events = ['wheel', 'touchstart', 'keydown', 'pointerdown']
  const mutations = new MutationObserver(() => { if (attempt()) stop() })
  const sizes = new ResizeObserver(() => { if (attempt()) stop() })
  const stop = () => { mutations.disconnect(); sizes.disconnect(); clearTimeout(timer); events.forEach(e => window.removeEventListener(e, stop)) }
  events.forEach(e => window.addEventListener(e, stop, { passive: true }))
  const timer = setTimeout(stop, 4000)
  mutations.observe(document.body, { childList: true, subtree: true })
  sizes.observe(document.body)
  return stop
}

const anchor = hash => document.getElementById(decodeURIComponent(hash.slice(1)))

/** The one place that decides where a public page starts after a navigation. */
export default function ScrollManager() {
  const { pathname, search, hash, key } = useLocation()
  const type = useNavigationType()
  const moved = useRef(false)
  const entry = useRef({ id: '', url: '' })
  const id = `${key}:${pathname}${search}${hash}` // native #links share a router key, so include the URL
  const firstId = useRef(id)
  const anchorClick = useRef(false)

  // Back and Forward are restored here, after the page has rendered, not by the browser before it has.
  useEffect(() => {
    const remember = () => {
      const { pathname: path, search: query, hash: target } = window.location
      // Once the address has moved on, scrolling belongs to the next entry, not this one.
      if (path + query + target === entry.current.url) save(entry.current.id, window.scrollY)
    }
    // A click on an in-page #link is a new jump, not a history step: let the browser handle it.
    const onClick = e => { anchorClick.current = Boolean(e.target.closest?.('a[href^="#"]')) }
    const onPop = e => { if (e.state?.idx !== undefined) anchorClick.current = false }
    document.addEventListener('click', onClick, true)
    window.addEventListener('popstate', onPop)
    window.addEventListener('scroll', remember, { passive: true })
    window.addEventListener('pagehide', remember)
    return () => { document.removeEventListener('click', onClick, true); window.removeEventListener('popstate', onPop); window.removeEventListener('scroll', remember); window.removeEventListener('pagehide', remember) }
  }, [])

  // Runs in the same commit as the new page: lazy routes keep the old page until they are ready.
  useLayoutEffect(() => {
    entry.current = { id, url: window.location.pathname + window.location.search + window.location.hash }
    window.history.scrollRestoration = scrollAction({ type: 'PUSH', pathname, hash: '' }) === 'keep' ? 'auto' : 'manual'
    if (id !== firstId.current) moved.current = true
    if (moved.current && scrollAction({ type, pathname, hash }) === 'top') jump()
  }, [id])

  useEffect(() => {
    const action = scrollAction({ type, pathname, hash })
    const clicked = anchorClick.current
    anchorClick.current = false
    const y = clicked ? NaN : saved(id)
    // Back, Forward or reload: return to where the visitor was, once the page is tall enough.
    if (type === 'POP' && window.history.scrollRestoration === 'manual' && Number.isFinite(y)) {
      return until(() => {
        window.scrollTo({ top: y, behavior: 'instant' })
        return Math.abs(window.scrollY - y) < 2
      })
    }
    // A link with a #target, or a deep link typed into the address bar (public pages only).
    if (action === 'anchor' || (!moved.current && hash && window.history.scrollRestoration === 'manual')) {
      return until(() => {
        const target = anchor(hash)
        target?.scrollIntoView({ behavior: 'instant', block: 'start' })
        return Boolean(target)
      })
    }
    if (moved.current && action === 'top') {
      // Move keyboard and screen-reader focus to the new page's heading without scrolling.
      return until(() => {
        const heading = document.querySelector('h1') || document.querySelector('main h2')
        if (!heading) return false
        if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1')
        heading.setAttribute('data-route-focus', '')
        heading.focus({ preventScroll: true })
        return true
      })
    }
  }, [id])

  return null
}

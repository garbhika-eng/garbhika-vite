import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import UiNav from '../ui/Navigation.jsx'
import UiFooter from '../ui/Footer.jsx'
import { get, mediaUrl } from '../api/client.js'
import { applyMeta } from '../components/common/Seo.jsx'
import { sizeOf, responsive } from '../redesign/media.js'
import './content.css'

/** Loads one public content address. `data` stays empty until the first answer arrives. */
export function useContent(path) {
  const [state, setState] = useState({ path, data: null, error: null })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let live = true
    setState(current => ({ path, data: current.path === path ? current.data : null, error: null }))
    get(path).then(data => live && setState({ path, data, error: null }))
      .catch(error => live && setState({ path, data: null, error }))
    return () => { live = false }
  }, [path, attempt])
  const current = state.path === path ? state : { data: null, error: null }
  return { data: current.data, error: current.error, reload: useCallback(() => setAttempt(n => n + 1), []) }
}

/** Sets the browser title and search details of one article. */
export function useArticleMeta(item, path, error) {
  useEffect(() => {
    if (item) applyMeta({ title: `${item.title} | Garbhika`, description: item.summary, path, image: item.cover ? mediaUrl(item.cover) : undefined, index: true })
    else if (error) applyMeta({ title: 'Page not available | Garbhika', description: 'This page is not available.', path, index: false })
  }, [item, path, error])
}

/** `after` holds the shared sections and questions, which keep their own styling. */
export function Page({ children, after }) {
  return <><UiNav active="resources" /><main className="cx"><div className="cx-body">{children}</div>{after}</main><UiFooter /></>
}

export function Icon({ children }) {
  return <span className="material-symbols-outlined" aria-hidden="true">{children}</span>
}

export function Cover({ item, eager = false, className = 'cx-cover' }) {
  if (!item.cover) return <span className={`${className} cx-cover-empty`} aria-hidden="true"><Icon>article</Icon></span>
  const uploaded = item.cover.startsWith('/api/')
  return <img className={className} src={mediaUrl(item.cover)} alt={item.coverAlt || ''} {...(uploaded ? {} : { ...sizeOf(item.cover), ...responsive(item.cover, className === 'cx-cover' ? '420px' : '720px') })}
    loading={eager ? 'eager' : 'lazy'} decoding="async" />
}

export function Crumbs({ trail }) {
  return <nav className="cx-crumbs" aria-label="Breadcrumb"><ol>
    <li><Link to="/">Home</Link></li>
    {trail.map(([label, to]) => <li key={label}>{to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}</li>)}
  </ol></nav>
}

export function Hero({ eyebrow, title, text, image, alt, children }) {
  return <header className="cx-hero">
    <div className="cx-hero-text">
      <span className="cx-eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{text}</p>
      {children}
    </div>
    <img src={image} alt={alt} {...sizeOf(image)} {...responsive(image, '600px')} fetchPriority="high" decoding="async" />
  </header>
}

export function Search({ value, onChange, label }) {
  return <label className="cx-search"><Icon>search</Icon>
    <input type="search" value={value} onChange={e => onChange(e.target.value)} placeholder={label} aria-label={label} maxLength={80} />
  </label>
}

/** Loading, failure and empty states for a list or an article. */
export function Waiting({ request, empty, children }) {
  if (request.error) return <div className="cx-note" role="alert">
    <p>{request.error.status === 404 ? 'This page is not available. It may have been moved or unpublished.' : 'We could not load this just now.'}</p>
    {request.error.status !== 404 && <button type="button" onClick={request.reload}>Try again</button>}
  </div>
  if (!request.data) return <p className="cx-note cx-loading" role="status">Loading…</p>
  if (empty) return <p className="cx-note">{empty}</p>
  return children
}

export const longDate = value => value ? new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : ''

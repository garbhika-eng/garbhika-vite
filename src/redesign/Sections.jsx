import { routeHref } from '../ui/runtime.jsx'
import { Link } from 'react-router-dom'
import { useRef } from 'react'
import { CTA_PORTRAIT, TALL_PORTRAIT, responsive } from './media.js'
import { ICONS, TINTS } from './icons.js'
import './redesign.css'

export function Icon({ name, size = 26, color = '#4B2452' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[name]} /></svg>
}

/** One photo in a rounded frame. The frame takes the photo's own ratio unless CSS sets another. */
export function Tile({ item, className = '', style }) {
  return <div className={`gr-ph ${className}`} style={{ '--ratio': `${item.w}/${item.h}`, ...style }}>
    <img src={item.file} alt={item.alt} width={item.w} height={item.h} loading="lazy" decoding="async" {...responsive(item.file)} />
  </div>
}

function Link2({ href, className, children }) {
  const to = routeHref(href)
  return <Link to={to} className={className}>{children}</Link>
}

export function Head({ eyebrow, title, text }) {
  return <div className="gr-head">
    {eyebrow && <span className="gr-eyebrow">{eyebrow}</span>}
    <h2 className="gr-h2">{title}</h2>
    {text && <p className="gr-lead">{text}</p>}
  </div>
}

/** A scroll-snapping photo rail: whole tiles at rest, with arrows, touch and keyboard scrolling. */
export function Rail({ items, eyebrow, title, caption }) {
  const track = useRef(null)
  const move = dir => {
    const el = track.current
    const tile = el.firstElementChild
    const step = tile.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * step, behavior: reduce ? 'auto' : 'smooth' })
  }
  return <section className="gr-rv gr-wrap gr-rail-sec" aria-label={title}>
    <div className="gr-rail-head">
      <Head eyebrow={eyebrow} title={title} />
      <div className="gr-rail-nav">
        <button type="button" aria-label="Previous photos" onClick={() => move(-1)}>‹</button>
        <button type="button" aria-label="Next photos" onClick={() => move(1)}>›</button>
      </div>
    </div>
    <div className="gr-rail" ref={track} tabIndex={0} role="group" aria-label={title}>
      {items.map(item => <Tile key={item.file} item={item} />)}
    </div>
    {caption && <p className="gr-caption">{caption}</p>}
  </section>
}

export function Mosaic({ items, eyebrow, title, text, points = [], link, caption }) {
  return <section className="gr-rv gr-wrap"><div className="gr-mos">
    <div className="big"><Tile item={items[0]} /></div>
    <div><Tile item={items[1]} /></div><div><Tile item={items[2]} /></div>
    <div className="txt"><Head eyebrow={eyebrow} title={title} text={text} /></div>
    <div><Tile item={items[3]} /></div><div><Tile item={items[4]} /></div>
    {points.length > 0 && <div className="note">
      <ul className="gr-list">{points.map(b => <li key={b}><Icon name="heart" size={18} />{b}</li>)}</ul>
      {link && <Link2 href={link[1]} className="gr-btn">{link[0]}</Link2>}
    </div>}
  </div>
  {caption && <p className="gr-caption">{caption}</p>}
  </section>
}

export function Split({ item, eyebrow, title, text, bullets = [], flip, tint = '#F8E3DA', badge, link }) {
  return <section className="gr-rv gr-wrap"><div className={`gr-split${item ? '' : ' solo'}`} style={{ background: tint }}>
    {item && <div className={`media${flip ? ' flip' : ''}`}>
      <Tile item={item} />
      {badge && <div className="gr-badge gr-flt"><Icon name="star" size={16} color="#9C3A63" />{badge}</div>}
    </div>}
    <div className={`copy${flip ? ' flip' : ''}`}>
      <span className="gr-eyebrow">{eyebrow}</span>
      <h2 className="gr-h2">{title}</h2>
      <p className="gr-lead">{text}</p>
      {bullets.length > 0 && <ul className="gr-list">{bullets.map(b => <li key={b}><Icon name="heart" size={18} />{b}</li>)}</ul>}
      {link && <Link2 href={link[1]} className="gr-btn">{link[0]}</Link2>}
    </div>
  </div></section>
}

export function Steps({ eyebrow, title, items, text, icons = ['lotus', 'chat', 'leaf', 'heart'] }) {
  return <section className="gr-rv gr-wrap">
    <Head eyebrow={eyebrow} title={title} text={text} />
    <div className="gr-steps">{items.map(([t, d], i) => <div key={t} className="gr-step gr-lift" style={{ background: TINTS[i % 6] }}>
      <div className="top"><span className="ic gr-flt" style={{ animationDelay: `-${i * 2}s` }}><Icon name={icons[i % icons.length]} size={26} /></span><span className="n">0{i + 1}</span></div>
      <h3>{t}</h3><p>{d}</p>
    </div>)}</div>
  </section>
}

// Quotes are text only: a generated photo beside a named quote would suggest it shows that person.
export function Quote({ text, author }) {
  return <section className="gr-rv gr-wrap"><div className="gr-quote solo">
    <figure><span className="mark gr-pulse" aria-hidden="true">“</span><blockquote>{text}</blockquote><figcaption>{author}</figcaption></figure>
  </div></section>
}

export function Stats({ items, title }) {
  return <section className="gr-rv gr-stats">
    <span className="gr-drift" style={{ right: -80, top: -80, width: 320, height: 320, background: 'radial-gradient(circle,#7A2F6B,transparent 68%)' }} />
    <span className="gr-pulse" style={{ left: -60, bottom: -100, width: 280, height: 280, background: 'radial-gradient(circle,#4B2452,transparent 68%)' }} />
    <div className="in">
      {title && <h2 className="gr-h2">{title}</h2>}
      <div className="grid">{items.map(([v, l]) => <div key={l}><div className="v">{v}</div><div className="l">{l}</div></div>)}</div>
    </div>
  </section>
}

export function Cards3({ eyebrow, title, items, text }) {
  return <section className="gr-rv gr-wrap">
    <Head eyebrow={eyebrow} title={title} text={text} />
    <div className="gr-cards">{items.map(([t, d, href, item]) => <Link2 key={t} href={href} className="gr-card gr-lift">
      <Tile item={item} />
      <div className="body"><h3>{t}</h3><p>{d}</p><span className="go">Explore →</span></div>
    </Link2>)}</div>
  </section>
}

export function Spot({ name, role, text, chips, tint = '#EDE0F1' }) {
  const first = name.replace('Dr. ', '').split(' ')[0]
  const initials = name.replace('Dr. ', '').split(' ').map(w => w[0]).join('')
  return <section className="gr-rv gr-wrap"><div className="gr-split gr-spot" style={{ background: tint }}>
    <div className="media"><div className="slot" role="img" aria-label={`${name}`}><span>{initials}</span></div></div>
    <div className="copy">
      <span className="gr-eyebrow">Your guide</span>
      <h2 className="gr-h2">{name}</h2>
      <div style={{ fontSize: 15, fontWeight: 800, color: '#9C3A63' }}>{role}</div>
      <p className="gr-lead">{text}</p>
      <div className="gr-chips">{chips.map(c => <span key={c}>{c}</span>)}</div>
      <Link2 href="Book.dc.html" className="gr-btn">Book {first}</Link2>
    </div>
  </div></section>
}

export function Cta({ title, text, btn = 'Book a consultation', href = 'Book.dc.html', pics = [CTA_PORTRAIT, TALL_PORTRAIT] }) {
  return <section className="gr-rv gr-cta-wrap"><div className="gr-cta">
    <span className="gr-drift" style={{ position: 'absolute', left: '30%', top: -90, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle,rgba(244,201,216,.35),transparent 70%)' }} />
    <div className="txt"><h2 className="gr-h2">{title}</h2><p>{text}</p><Link2 href={href} className="gr-btn pink">{btn}</Link2></div>
    <div className="pics"><Tile item={pics[0]} className="a" /><Tile item={pics[1]} className="b" /></div>
  </div></section>
}

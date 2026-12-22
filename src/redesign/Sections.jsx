import { routeHref } from '../ui/runtime.jsx'
import { Link } from 'react-router-dom'
import { CROPS } from './content.js'
import { ICONS, TINTS } from './icons.js'
import './redesign.css'

function hash(str) { let h = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19) } return h >>> 0 }
function rng(seed) { let a = seed; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }

/** Picks a different zoomed crop each time, so no two tiles on a page repeat. */
export function makePool(seedText) {
  const r = rng(hash(seedText))
  const idx = CROPS.map((_, i) => i)
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]] }
  const used = new Set()
  const pick = (prefer) => {
    if (prefer?.length) { const i = idx.find(n => prefer.includes(CROPS[n].k) && !used.has(n)); if (i !== undefined) { used.add(i); return CROPS[i] } }
    const i = idx.find(n => !used.has(n))
    if (i === undefined) { used.clear(); return pick(prefer) }
    used.add(i); return CROPS[i]
  }
  return { pick }
}

export function Icon({ name, size = 26, color = '#4B2452' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[name]} /></svg>
}

export function Tile({ pool, prefer, item, delay = 0, className = '', style }) {
  // `item` pins a specific photo; otherwise the next unused one from the pool is used.
  const c = item || pool.pick(prefer)
  return <div className={`gr-ph ${className}`} role="img" aria-label={c.alt} style={{ '--img': `url(${c.file})`, ...style }}>
    <i />
  </div>
}

const HD = '/garbhika-home/'
// Portrait photos for the tall call-to-action tiles.
const TALL = [
  { file: HD + 'fourth-trimester-tall.webp', alt: 'A new mother resting with a cup of tea under a soft blanket' },
  { file: HD + 'auth-mother.webp', alt: 'A mother-to-be standing by a window in soft evening light' },
]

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

export function Marquee({ pool, eyebrow, title, n = 8 }) {
  const tiles = Array.from({ length: n }, (_, i) => <Tile key={i} pool={pool} delay={i * 2} />)
  const again = Array.from({ length: n }, (_, i) => <Tile key={'b' + i} pool={pool} delay={i * 2} />)
  return <section className="gr-rv gr-marq-sec" aria-label={title}>
    <div className="gr-head-pad"><Head eyebrow={eyebrow} title={title} /></div>
    <div className="gr-marq" aria-hidden="true">{tiles}{again}</div>
  </section>
}

export function Mosaic({ pool, eyebrow, title, text, prefer, fixed, points = [], link }) {
  const f = fixed || []
  return <section className="gr-rv gr-wrap"><div className="gr-mos">
    <div className="big"><Tile pool={pool} prefer={prefer} item={f[0]} /></div>
    <div><Tile pool={pool} item={f[1]} /></div><div><Tile pool={pool} item={f[2]} /></div>
    <div className="txt"><Head eyebrow={eyebrow} title={title} text={text} /></div>
    <div><Tile pool={pool} item={f[3]} /></div><div><Tile pool={pool} item={f[4]} /></div>
    {points.length > 0 && <div className="note">
      <ul className="gr-list">{points.map(b => <li key={b}><Icon name="heart" size={18} />{b}</li>)}</ul>
      {link && <Link2 href={link[1]} className="gr-btn">{link[0]}</Link2>}
    </div>}
  </div></section>
}

export function Split({ pool, eyebrow, title, text, bullets = [], flip, tint = '#F8E3DA', badge, prefer, link }) {
  return <section className="gr-rv gr-wrap"><div className="gr-split" style={{ background: tint }}>
    <div className={`media${flip ? ' flip' : ''}`}>
      <Tile pool={pool} prefer={prefer} />
      {badge && <div className="gr-badge gr-flt"><Icon name="star" size={16} color="#9C3A63" />{badge}</div>}
    </div>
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

export function Quote({ pool, text, author, prefer }) {
  return <section className="gr-rv gr-wrap"><div className="gr-quote">
    <Tile pool={pool} prefer={prefer} />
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

export function Faq({ eyebrow = 'Good to know', title, qas }) {
  return <section className="gr-rv gr-wrap" aria-label={title}><div className="gr-faq">
    <div><Head eyebrow={eyebrow} title={title} /></div>
    <div className="list">{qas.map(([q, a], i) => <details key={q} className="gr-fq" open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </div></section>
}

export function Cards3({ pool, eyebrow, title, items, text, prefer }) {
  return <section className="gr-rv gr-wrap">
    <Head eyebrow={eyebrow} title={title} text={text} />
    <div className="gr-cards">{items.map(([t, d, href, pf], i) => <Link2 key={t} href={href} className="gr-card gr-lift">
      <Tile pool={pool} prefer={pf || prefer} delay={i * 4} />
      <div className="body"><h3>{t}</h3><p>{d}</p><span className="go">Explore →</span></div>
    </Link2>)}</div>
  </section>
}

export function Spot({ name, role, text, chips, tint = '#EDE0F1' }) {
  const first = name.replace('Dr. ', '').split(' ')[0]
  const initials = name.replace('Dr. ', '').split(' ').map(w => w[0]).join('')
  return <section className="gr-rv gr-wrap"><div className="gr-split gr-spot" style={{ background: tint }}>
    <div className="media"><div className="slot" role="img" aria-label={`${name}`}>{initials}</div></div>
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

export function Cta({ pool, title, text, btn = 'Book a consultation', href = 'Book.dc.html' }) {
  return <section className="gr-rv gr-cta-wrap"><div className="gr-cta">
    <span className="gr-drift" style={{ position: 'absolute', left: '30%', top: -90, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle,rgba(244,201,216,.35),transparent 70%)' }} />
    <div className="txt"><h2 className="gr-h2">{title}</h2><p>{text}</p><Link2 href={href} className="gr-btn pink">{btn}</Link2></div>
    <div className="pics"><Tile pool={pool} item={TALL[0]} className="a" /><Tile pool={pool} item={TALL[1]} className="b" /></div>
  </div></section>
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { topicGuides } from './topic-guides/index.js'
import './topic-guides.css'
import { CTA_PORTRAIT, NUTRITION_TABLE, TALL_PORTRAIT, WINDOW_PORTRAIT, YOGA_GUIDE, photo, sizeOf, responsive } from '../redesign/media.js'

const H = '/garbhika-home/'

// Photography per route. Each hero and closing photo differs from the other photos on that page.
const view = name => [photo(name).file, photo(name).alt]
const heroImages = {
  '/': view('welcome'),
  '/about-us/': view('guidance'),
  '/services/': view('welcome'),
  '/services/garbh-sanskar/': view('welcome'),
  '/services/pregnancy-yoga/': [YOGA_GUIDE.file, YOGA_GUIDE.alt],
  '/services/pregnancy-nutrition/': [NUTRITION_TABLE.file, NUTRITION_TABLE.alt],
  '/services/psychological-support/': view('mindful'),
  '/services/mental-wellness/': view('family'),
  '/services/pregnancy-guidance/': view('postpartum'),
  // Not a consultation scene, so nobody pictured can be read as one of the experts.
  '/experts/': view('planning'),
  '/pregnancy-journey/': view('garbh'),
  '/community/': view('psych'),
  '/resources/': view('welcome'),
  '/success-stories/': view('mindful'),
  '/contact-us/': view('mindful'),
  '/book-consultation/': view('guidance'),
}

const endImages = {
  default: CTA_PORTRAIT.file,
  '/pregnancy-journey/': TALL_PORTRAIT.file,
  '/contact-us/': WINDOW_PORTRAIT.file,
}

const ctaCopy = {
  default: ['Ready to talk it through?', 'Pick a time with an expert who fits your stage and your questions.'],
  '/pregnancy-journey/': ['Wherever you are, you are not alone', 'Share your stage and your questions, and we will help you find the right support.'],
  '/book-consultation/': ['Take the next small step', 'Choose a service, pick an expert and book a time that works for you.'],
  '/contact-us/': ['Prefer to speak to someone?', 'Book a consultation and talk it through with an expert.'],
}

// What a visitor can expect when booking, shown beside the closing photo.
const ctaFacts = [
  ['videocam', 'Online sessions', 'Meet your expert by video, from wherever you are comfortable.'],
  ['event_available', 'A time that suits you', 'Pick an open slot, or send a morning, afternoon or evening request.'],
  ['payments', 'Fee shown first', 'See the price and session length before you confirm.'],
  ['verified_user', 'Reviewed applications', 'Our team reviews each expert application before verification.'],
]

// Pick an icon from the section id / heading so every card gets a visual cue.
const iconRules = [
  [/safety|warning|avoid|stop|caution|scope|urgent|private/i, 'health_and_safety'],
  [/question|ask|faq/i, 'forum'],
  [/partner|family|people|friends|support people/i, 'groups'],
  [/trimester|stage|journey/i, 'timeline'],
  [/routine|rhythm|week|sample|before|during|after/i, 'schedule'],
  [/nutri|food|eat|plate|diet|nutrient|tradition/i, 'restaurant'],
  [/breath|relax|sleep|mindful|stress|toolkit|rest|calm/i, 'spa'],
  [/benefit|value|offer|why|help/i, 'favorite'],
  [/practice|yoga|movement|class|exercise/i, 'self_improvement'],
  [/mean|what|origin|basics|idea|normal|understand/i, 'lightbulb'],
  [/glossary|term|read|source|myth|check/i, 'menu_book'],
  [/signs|feelings|emotion|concern|mixed|counsel/i, 'psychology'],
  [/expert|professional|role|profile|choos/i, 'verified'],
  [/connect|community|peer|etiquette/i, 'handshake'],
  [/tip|good|detail|include/i, 'tips_and_updates'],
]
const fallbackIcons = ['auto_awesome', 'favorite', 'spa', 'explore']
const iconFor = (s, i) => (iconRules.find(([re]) => re.test(s.id + ' ' + s.h))?.[1]) || fallbackIcons[i % 4]
const stageIcons = ['local_florist', 'spa', 'self_improvement', 'family_restroom', 'child_care', 'favorite']

const wordCount = text => text.split(/\s+/).filter(Boolean).length
function guideWords(guide) {
  let words = wordCount(guide.intro || '')
  for (const s of guide.sections || []) {
    words += wordCount([s.h, ...(s.p || []), ...(s.p2 || []), ...(s.list?.items || []), s.note?.text || ''].join(' '))
    words += (s.glossary || []).reduce((n, [a, b]) => n + wordCount(a + ' ' + b), 0)
  }
  return words
}

function Icon({ name, className = '' }) {
  return <span className={'material-symbols-outlined ' + className} aria-hidden="true">{name}</span>
}

function Note({ note }) {
  if (!note) return null
  const alert = /seek|emergency|crisis|urgent|prompt/i.test(note.t)
  const tip = /tip|good to know/i.test(note.t)
  return <aside className={'tg-note' + (alert ? ' is-alert' : tip ? ' is-tip' : '')} role="note">
    <span className="tg-note-icon"><Icon name={alert ? 'emergency' : tip ? 'lightbulb' : 'info'} /></span>
    <div><strong>{note.t}</strong><p>{note.text}</p></div>
  </aside>
}

// "Label: details" items get a bold lead-in.
function splitItem(text) {
  const i = text.indexOf(': ')
  if (i > 0 && i <= 42 && !/^[“"‘']/.test(text)) return [text.slice(0, i), text.slice(i + 2)]
  return [null, text]
}

function ItemList({ list }) {
  const compact = list.items.length >= 4 && list.items.every(item => item.length < 120)
  return <div className="tg-list">
    {list.t && <h4>{list.t}</h4>}
    <ul className={compact ? 'is-grid' : undefined}>
      {list.items.map((item, i) => {
        const [lead, rest] = splitItem(item)
        return <li key={i}>
          <Icon name="check_circle" className="tg-tick" />
          <span>{lead ? <><strong>{lead}:</strong> {rest}</> : rest}</span>
        </li>
      })}
    </ul>
  </div>
}

function Glossary({ items }) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const shown = q ? items.filter(([term, meaning]) => (term + ' ' + meaning).toLowerCase().includes(q)) : items
  return <div className="tg-glossary">
    <label className="tg-search">
      <Icon name="search" />
      <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search terms, e.g. scan or colostrum" aria-label="Search the glossary" />
    </label>
    <dl>
      {shown.map(([term, meaning]) => <div key={term}>
        <span className="tg-glossary-letter" aria-hidden="true">{term[0]}</span>
        <dt>{term}</dt><dd>{meaning}</dd>
      </div>)}
    </dl>
    {!shown.length && <p className="tg-empty">No matching terms. Try a different word.</p>}
  </div>
}

function Section({ s, i, timeline }) {
  const n = String(i + 1).padStart(2, '0')
  const icon = timeline ? stageIcons[i % stageIcons.length] : iconFor(s, i)
  const intro = <>
      <header className="tg-card-head">
        <span className="tg-badge"><Icon name={icon} /></span>
        <div>
          <span className="tg-step">{timeline ? 'Stage ' + n : 'Topic ' + n}</span>
          <h3>{s.h}</h3>
        </div>
      </header>
      {(s.p || []).map((text, k) => <p key={k}>{text}</p>)}
  </>
  return <article className={'tg-card tg-reveal' + (timeline ? ' is-stage' : '')} id={'guide-' + s.id} data-tone={i % 4}>
    <div className="tg-card-body">
      {timeline ? <div className="tg-stage-top">
        <div className="tg-stage-photo">
          <img src={H + 'stage-' + (i % 6) + '.webp'} alt="" width="1024" height="1024" loading="lazy" decoding="async" />
          {s.chip && <span className="tg-chip"><Icon name="schedule" />{s.chip}</span>}
        </div>
        <div className="tg-stage-intro">{intro}</div>
      </div> : intro}
      {s.list && <ItemList list={s.list} />}
      {(s.p2 || []).map((text, k) => <p key={'b' + k}>{text}</p>)}
      {s.glossary && <Glossary items={s.glossary} />}
      <Note note={s.note} />
    </div>
  </article>
}

// Long-form educational content for the route being viewed (no-op where none is defined).
export default function TopicGuide() {
  const { pathname } = useLocation()
  const route = pathname.replace(/\/+$/, '') + '/'
  const guide = topicGuides[route]
  const rootRef = useRef(null)
  const [active, setActive] = useState('')
  const [progress, setProgress] = useState(0)
  const timeline = guide?.layout === 'timeline'
  const ids = useMemo(() => (guide?.sections || []).map(s => s.id), [guide])

  // Reveal-on-scroll, active contents link and reading progress.
  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const reveals = [...root.querySelectorAll('.tg-reveal')]
    let revealIO, activeIO
    if (!reduce && 'IntersectionObserver' in window) {
      root.classList.add('tg-anim')
      revealIO = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target) }
      }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
      reveals.forEach(el => revealIO.observe(el))
    }
    if ('IntersectionObserver' in window) {
      activeIO = new IntersectionObserver(entries => {
        const hit = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id.replace('guide-', ''))
      }, { rootMargin: '-15% 0px -65% 0px' })
      ids.forEach(id => { const el = document.getElementById('guide-' + id); if (el) activeIO.observe(el) })
    }
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const r = root.getBoundingClientRect()
        const span = r.height - window.innerHeight * 0.6
        setProgress(Math.min(1, Math.max(0, (window.innerHeight * 0.3 - r.top) / Math.max(1, span))))
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      revealIO?.disconnect(); activeIO?.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [ids, route])

  if (!guide) return null
  const { eyebrow, title, intro, sections = [], faqs = [], note } = guide
  const [heroSrc, heroAlt] = heroImages[route] || heroImages['/']
  const minutes = Math.max(1, Math.round(guideWords(guide) / 210))
  const [ctaTitle, ctaText] = ctaCopy[route] || ctaCopy.default
  const endImage = endImages[route] || endImages.default
  const showToc = sections.length + (faqs.length ? 1 : 0) > 1

  return <section className="tg" ref={rootRef} aria-labelledby="topic-guide-title">
    <header className="tg-hero tg-reveal">
      <span className="tg-blob tg-blob-a" aria-hidden="true" />
      <span className="tg-blob tg-blob-b" aria-hidden="true" />
      <div className="tg-hero-copy">
        {eyebrow && <span className="tg-eyebrow"><Icon name="auto_awesome" />{eyebrow}</span>}
        <h2 id="topic-guide-title">{title}</h2>
        {intro && <p className="tg-intro">{intro}</p>}
        <ul className="tg-meta">
          <li><Icon name="schedule" />{minutes} min read</li>
          {sections.length > 0 && <li><Icon name="menu_book" />{sections.length} topics</li>}
        </ul>
        <div className="tg-actions">
          <Link to="/book-consultation/" className="tg-btn tg-btn-primary">Book a consultation<Icon name="arrow_forward" /></Link>
          {route !== '/services/' && <Link to="/services/" className="tg-btn tg-btn-ghost">Explore services</Link>}
        </div>
      </div>
      <figure className="tg-hero-art">
        <img src={heroSrc} alt={heroAlt} decoding="async" {...sizeOf(heroSrc)} {...responsive(heroSrc)} />
        <figcaption className="tg-float"><Icon name="favorite" />Gentle, expert-led support</figcaption>
      </figure>
    </header>

    <div className={'tg-layout' + (showToc ? ' has-toc' : '')}>
      {showToc && <aside className="tg-toc" aria-label="In this guide">
        <div className="tg-toc-card">
          <span className="tg-toc-title">On this page</span>
          <div className="tg-bar" role="progressbar" aria-label="Reading progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(progress * 100)}>
            <span style={{ transform: `scaleX(${progress})` }} />
          </div>
          <ol>
            {sections.map((s, i) => <li key={s.id}>
              <a href={'#guide-' + s.id} className={active === s.id ? 'is-active' : undefined} aria-current={active === s.id ? 'true' : undefined}>
                <span>{String(i + 1).padStart(2, '0')}</span>{s.h}
              </a>
            </li>)}
            {faqs.length > 0 && <li><a href="#page-faq"><span><Icon name="forum" /></span>Common questions</a></li>}
          </ol>
        </div>
      </aside>}

      <div className={'tg-main' + (timeline ? ' is-timeline' : '')}>
        {sections.map((s, i) => <Section key={s.id} s={s} i={i} timeline={timeline} />)}

        <Note note={note} />
      </div>
    </div>

    <div className="tg-cta tg-reveal">
      <div className="tg-cta-media" style={{ '--ratio': `${sizeOf(endImage).width}/${sizeOf(endImage).height}` }}>
        <img src={endImage} alt="" loading="lazy" decoding="async" {...sizeOf(endImage)} {...responsive(endImage)} />
      </div>
      <div className="tg-cta-copy">
        <h3>{ctaTitle}</h3>
        <p>{ctaText}</p>
        <div className="tg-actions">
          <Link to="/book-consultation/" className="tg-btn tg-btn-light">Book a consultation<Icon name="arrow_forward" /></Link>
          <Link to="/experts/" className="tg-btn tg-btn-outline">Meet the experts</Link>
        </div>
        <ul className="tg-cta-facts">
          {ctaFacts.map(([icon, title, text]) => <li key={title}><Icon name={icon} /><strong>{title}</strong><span>{text}</span></li>)}
        </ul>
        <small>Complementary to, and not a replacement for, medical care.</small>
      </div>
    </div>
  </section>
}

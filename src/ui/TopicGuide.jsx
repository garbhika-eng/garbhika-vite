import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { topicGuides } from './topic-guides/index.js'
import './topic-guides.css'

const H = '/garbhika-home/'

// Photography from the HD set in /public/garbhika-home, chosen per page.
const heroImages = {
  '/': [H + 'expecting-mother.webp', 'A mother-to-be smiling down at her belly on a sofa'],
  '/about-us/': [H + 'about-hero-square.webp', 'Two women sharing a warm moment on a sofa'],
  '/services/': [H + 'services-hero.webp', 'A guide and a mother-to-be looking through a notebook'],
  '/services/garbh-sanskar/': [H + 'service-garbh-sanskar.webp', 'A mother-to-be resting with a lit lamp and an open book beside her'],
  '/services/pregnancy-yoga/': [H + 'service-pregnancy-yoga.webp', 'A mother-to-be seated cross-legged on a yoga mat'],
  '/services/pregnancy-nutrition/': [H + 'service-pregnancy-nutrition-hero.webp', 'A mother-to-be at a kitchen table with fresh, healthy food'],
  '/services/psychological-support/': [H + 'service-psychological-support-hero.webp', 'A counsellor listening to a mother-to-be'],
  '/services/mental-wellness/': [H + 'service-mental-wellness.webp', 'A mother-to-be enjoying a quiet moment with a warm cup of tea'],
  '/services/pregnancy-guidance/': [H + 'service-pregnancy-guidance-hero.webp', 'A doctor and a mother-to-be reading a notebook together'],
  '/experts/': [H + 'service-psychological-support.webp', 'A mother-to-be speaking openly with a counsellor'],
  '/pregnancy-journey/': [H + 'journey-hero.webp', 'A mother-to-be folding tiny baby clothes'],
  '/community/': [H + 'community-hero.webp', 'Three friends laughing together over tea'],
  '/resources/': [H + 'first-trimester-nutrition.webp', 'A table set with poha, fruit, nuts, toast and curd'],
  '/success-stories/': [H + 'fourth-trimester.webp', 'A couple sharing a cup of tea at home'],
  '/faqs/': [H + 'service-pregnancy-guidance.webp', 'A guide with a notebook talking with an expecting mother'],
  '/contact-us/': [H + 'expecting-mother.webp', 'A mother-to-be smiling on a sofa'],
  '/book-consultation/': [H + 'service-pregnancy-yoga.webp', 'A mother-to-be seated on a yoga mat'],
}

const endImages = {
  default: H + 'fourth-trimester-tall.webp',
  '/about-us/': H + 'auth-mother.webp',
  '/pregnancy-journey/': H + 'fourth-trimester-tall.webp',
  '/services/pregnancy-yoga/': H + 'prenatal-yoga.webp',
  '/services/pregnancy-nutrition/': H + 'first-trimester-nutrition.webp',
  '/resources/': H + 'resource-postpartum-nutrition.webp',
}

const ctaCopy = {
  default: ['Ready to talk it through?', 'Pick a time with an expert who fits your stage and your questions.'],
  '/pregnancy-journey/': ['Wherever you are, you are not alone', 'Share your stage and your questions, and we will help you find the right support.'],
  '/book-consultation/': ['Take the next small step', 'Choose a service, pick an expert and book a time that works for you.'],
  '/contact-us/': ['Prefer to speak to someone?', 'Book a consultation and talk it through with an expert.'],
}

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
    words += (s.faqs || []).reduce((n, [q, a]) => n + wordCount(q + ' ' + a), 0)
    words += (s.glossary || []).reduce((n, [a, b]) => n + wordCount(a + ' ' + b), 0)
  }
  for (const [q, a] of guide.faqs || []) words += wordCount(q + ' ' + a)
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

function FaqList({ items }) {
  return <div className="tg-faq-list">
    {items.map(([q, a], i) => <details key={q}>
      <summary><span className="tg-q-num">{String(i + 1).padStart(2, '0')}</span><span>{q}</span><Icon name="add" className="tg-plus" /></summary>
      <p>{a}</p>
    </details>)}
  </div>
}

function Section({ s, i, timeline }) {
  const n = String(i + 1).padStart(2, '0')
  const icon = timeline ? stageIcons[i % stageIcons.length] : iconFor(s, i)
  return <article className={'tg-card tg-reveal' + (timeline ? ' is-stage' : '')} id={'guide-' + s.id} data-tone={i % 4}>
    {timeline && <div className="tg-stage-photo">
      <img src={H + 'stage-' + (i % 6) + '.webp'} alt="" loading="lazy" decoding="async" />
      {s.chip && <span className="tg-chip"><Icon name="schedule" />{s.chip}</span>}
    </div>}
    <div className="tg-card-body">
      <header className="tg-card-head">
        <span className="tg-badge"><Icon name={icon} /></span>
        <div>
          <span className="tg-step">{timeline ? 'Stage ' + n : 'Topic ' + n}</span>
          <h3>{s.h}</h3>
        </div>
      </header>
      {(s.p || []).map((text, k) => <p key={k}>{text}</p>)}
      {s.list && <ItemList list={s.list} />}
      {(s.p2 || []).map((text, k) => <p key={'b' + k}>{text}</p>)}
      {s.glossary && <Glossary items={s.glossary} />}
      {s.faqs && <FaqList items={s.faqs} />}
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
          {faqs.length > 0 && <li><Icon name="forum" />{faqs.length} common questions</li>}
        </ul>
        <div className="tg-actions">
          <Link to="/book-consultation/" className="tg-btn tg-btn-primary">Book a consultation<Icon name="arrow_forward" /></Link>
          {route !== '/services/' && <Link to="/services/" className="tg-btn tg-btn-ghost">Explore services</Link>}
        </div>
      </div>
      <figure className="tg-hero-art">
        <img src={heroSrc} alt={heroAlt} decoding="async" />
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
            {faqs.length > 0 && <li><a href="#guide-faqs" className={active === 'faqs' ? 'is-active' : undefined}><span><Icon name="forum" /></span>Common questions</a></li>}
          </ol>
        </div>
      </aside>}

      <div className={'tg-main' + (timeline ? ' is-timeline' : '')}>
        {sections.map((s, i) => <Section key={s.id} s={s} i={i} timeline={timeline} />)}

        {faqs.length > 0 && <div className="tg-faqs tg-reveal" id="guide-faqs">
          <header className="tg-faqs-head">
            <span className="tg-badge"><Icon name="forum" /></span>
            <h3>Common questions</h3>
          </header>
          <FaqList items={faqs} />
        </div>}

        <Note note={note} />
      </div>
    </div>

    <div className="tg-cta tg-reveal">
      <img src={endImage} alt="" loading="lazy" decoding="async" />
      <div className="tg-cta-copy">
        <h3>{ctaTitle}</h3>
        <p>{ctaText}</p>
        <div className="tg-actions">
          <Link to="/book-consultation/" className="tg-btn tg-btn-light">Book a consultation<Icon name="arrow_forward" /></Link>
          <Link to="/experts/" className="tg-btn tg-btn-outline">Meet the experts</Link>
        </div>
        <small>Complementary to, and not a replacement for, medical care.</small>
      </div>
    </div>
  </section>
}

import { Fragment } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FAQ_GROUPS } from '../../data/faqPage.js'
import { normalizeQuestion, pageFaq, routeKey } from '../../data/pageFaqs.js'
import { photo, responsive } from '../../redesign/media.js'
import '../../redesign/redesign.css'
import './page-faq.css'

function Answer({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g)
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    return link ? <Link key={i} to={link[2]}>{link[1]}</Link> : <Fragment key={i}>{part}</Fragment>
  })
}

function Questions({ items, openFirst }) {
  return items.map(([q, a], i) => <details key={q} className="gr-fq" id={'faq-' + normalizeQuestion(q).replace(/ /g, '-')} open={openFirst && i === 0}>
    <summary>{q}</summary>
    <p><Answer text={a} /></p>
  </details>)
}

// A photo for the column beside the questions. Each one is not used elsewhere on its page.
const SIDE_PHOTO = {
  '/': 'video-call', '/about-us/': 'service-pregnancy-guidance', '/services/': 'service-psychological-support',
  '/services/garbh-sanskar/': 'expecting-mother', '/services/pregnancy-yoga/': 'expecting-mother',
  '/services/pregnancy-nutrition/': 'resource-family-boundaries', '/services/psychological-support/': 'resource-family-boundaries',
  '/services/mental-wellness/': 'expecting-mother', '/services/pregnancy-guidance/': 'welcome', '/experts/': 'video-call',
  '/pregnancy-journey/': 'journey-hero', '/community/': 'resource-postpartum-nutrition', '/resources/': 'guidance',
  '/success-stories/': 'garden-walk', '/contact-us/': 'service-pregnancy-guidance',
  '/book-consultation/': 'service-pregnancy-guidance', '/join-as-expert': 'video-call',
  '/blog/': 'welcome', '/glossary/': 'expecting-mother', '/knowledge-base/': 'resource-family-boundaries',
}

function Help({ route }) {
  const first = route === '/contact-us/' ? ['/faqs/', 'All questions'] : ['/contact-us/', 'Contact us']
  const second = route === '/book-consultation/' || route === '/join-as-expert' ? ['/faqs/', 'All questions'] : ['/book-consultation/', 'Book a consultation']
  return <div className="faq-help">
    <h3>Still have a question?</h3>
    <p>Tell us what you need and we will point you in the right direction.</p>
    <div className="faq-help-links">
      <Link to={first[0]}>{first[1]}</Link>
      {second[0] !== first[0] && <Link to={second[0]}>{second[1]}</Link>}
    </div>
    <p className="faq-urgent"><strong>Urgent symptoms?</strong> Do not wait for a reply. Call 112 or go to the nearest hospital.</p>
  </div>
}

/** The one FAQ section of a public page. */
export default function PageFaq() {
  const { pathname } = useLocation()
  const faq = pageFaq(pathname)
  if (!faq) return null
  const route = routeKey(pathname)
  const image = photo(SIDE_PHOTO[route] || 'welcome')
  return <div className="gr" key={route}>
    <section className="gr-wrap page-faq" id="page-faq" data-page-faq aria-labelledby="page-faq-title">
      <div className="gr-faq">
        <div className="faq-side">
          <div className="gr-head"><span className="gr-eyebrow">Good to know</span><h2 className="gr-h2" id="page-faq-title">{faq.title}</h2></div>
          <img className="faq-photo" src={image.file} alt={image.alt} width={image.w} height={image.h} loading="lazy" decoding="async" {...responsive(image.file)} />
          <Help route={route} />
        </div>
        <div className="list"><Questions items={faq.items} openFirst /></div>
      </div>
    </section>
  </div>
}

/** /faqs/ has one accordion for everything, grouped by topic. */
export function GroupedFaq() {
  return <div className="gr faq-groups" data-page-faq>
    {FAQ_GROUPS.map((group, g) => <section key={group.id} id={'faqs-' + group.id} aria-labelledby={`faqs-${group.id}-title`}>
      <h2 id={`faqs-${group.id}-title`}>{group.title}</h2>
      {group.intro && <p className="faq-intro">{group.intro}</p>}
      <div className="list"><Questions items={group.items} openFirst={g === 0} /></div>
      {group.note && <p className="faq-note" role="note"><strong>Emergency:</strong> {group.note}</p>}
    </section>)}
  </div>
}

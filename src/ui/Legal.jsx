import Footer from './Footer.jsx'
import Navigation from './Navigation.jsx'
import { UiTag, UiHead } from './runtime.jsx'
import { LEGAL_DOCS, LEGAL_EMAIL, policyAnchor } from '../data/legal.js'
import { pages } from '../data/seo.js'
import './legal.css'

/** One policy per route. The tabs are ordinary links, so every policy has its own address. */
export default function Legal({ doc: key = 'privacy' }) {
  const doc = LEGAL_DOCS[key] || LEGAL_DOCS.privacy
  const tabs = Object.values(LEGAL_DOCS).filter(item => item.published || item === doc)
  const related = Object.values(LEGAL_DOCS).filter(item => item.published && item !== doc)
  const title = pages[doc.path + '/']?.[0] || `${doc.title} | Garbhika`
  return <div className="zip-ui zip-Legal">
    <UiHead title={title} css="*{box-sizing:border-box}body{margin:0;background:#fff7fd;color:#1e1a20;font-family:var(--garbhika-body-font);-webkit-font-smoothing:antialiased}a{color:#330d3b}a:hover{color:#7a4f80}::selection{background:#330d3b;color:#fff}" />
    <Navigation active="" />
    <main className="legal-page">
      <nav className="legal-tabs" aria-label="Policies">
        {tabs.map(item => <UiTag tag="a" key={item.path} href={item.path} aria-current={item === doc ? 'page' : undefined}>{item.label}</UiTag>)}
      </nav>
      <UiTag tag="h1">{doc.title}</UiTag>
      {doc.updated && <p className="legal-date"><UiTag tag="span">Last updated:</UiTag> <UiTag tag="span">{doc.updated}</UiTag></p>}
      {doc.intro && <UiTag tag="p" className={doc.published ? 'legal-intro' : 'legal-notice'}>{doc.intro}</UiTag>}
      {doc.sections.length > 1 && <nav className="legal-toc" aria-labelledby="legal-toc-title">
        <UiTag tag="h2" id="legal-toc-title">On this page</UiTag>
        <ul>{doc.sections.map((section, i) => <li key={section.h}><UiTag tag="a" href={'#' + policyAnchor(i)}>{section.h}</UiTag></li>)}</ul>
      </nav>}
      {doc.sections.map((section, i) => <section key={section.h} id={policyAnchor(i)} className="site-policy-clause">
        <UiTag tag="h2">{section.h}</UiTag>
        <p><UiTag tag="span">{section.p}</UiTag>{section.mail && <> <a href={'mailto:' + LEGAL_EMAIL}>{LEGAL_EMAIL}</a>.</>}</p>
      </section>)}
      <nav className="legal-related" aria-label="Related pages">
        {related.map(item => <UiTag tag="a" key={item.path} href={item.path}>{item.label}</UiTag>)}
        <UiTag tag="a" href="/contact-us/">Contact us</UiTag>
      </nav>
    </main>
    <Footer />
  </div>
}

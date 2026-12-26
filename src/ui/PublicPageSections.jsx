import PageContent from '../components/common/PageContent.jsx'
import { useLocation } from 'react-router-dom'
import { pageSections } from './public-page-sections.js'
import { UiTag } from './runtime.jsx'
import TopicGuide from './TopicGuide.jsx'

export default function PublicPageSections({ onlyFirst = false, omitFirst = false }) {
  const { pathname } = useLocation()
  const route = pathname.replace(/\/+$/, '') + '/'
  const sections = pageSections[route]
  if (!sections) return null
  const visible = onlyFirst ? sections.slice(0, 1) : omitFirst ? sections.slice(1) : sections

  return <><div className="site-content-sections">
    {visible.map(({ heading, body, links }) => <section className="site-content-card" key={heading}>
      <UiTag tag="h2">{heading}</UiTag>
      <UiTag tag="p">{body}</UiTag>
      {links?.length ? <ul className="site-content-links">
        {links.map(([label, href]) => <li key={href}>
          {href.startsWith('#') ? <a href={href}>{label}</a> :
          <UiTag tag="a" href={href} className={href === '/book-consultation/' ? 'site-book-action' : undefined}>
            {label}
          </UiTag>}
        </li>)}
      </ul> : null}
    </section>)}
  </div>
  <TopicGuide />
  <PageContent />
  </>
}

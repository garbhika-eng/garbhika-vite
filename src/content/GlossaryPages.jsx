import { useDeferredValue } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import PageContent from '../components/common/PageContent.jsx'
import PageFaq from '../components/common/PageFaq.jsx'
import { photo } from '../redesign/media.js'
import RichText from './RichText.jsx'
import { Crumbs, Hero, Icon, Page, Search, Waiting, useArticleMeta, useContent } from './shared.jsx'

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
// Terms that do not start with A to Z (numbers or other scripts) are listed under #.
const letterOf = title => LETTERS.includes(title[0]?.toUpperCase()) ? title[0].toUpperCase() : '#'

export function GlossaryList() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || '', category = params.get('category') || ''
  const search = useDeferredValue(q.trim())
  const request = useContent(`/content/glossary${search ? `?q=${encodeURIComponent(search)}` : ''}`)
  const set = (key, value) => setParams(current => {
    const next = new URLSearchParams(current)
    if (value) next.set(key, value); else next.delete(key)
    return next
  }, { replace: true })

  const groups = new Map()
  for (const item of request.data?.items || []) {
    if (category && item.category !== category) continue
    const letter = letterOf(item.title)
    groups.set(letter, [...(groups.get(letter) || []), item])
  }
  const letters = [...LETTERS, ...(groups.has('#') ? ['#'] : [])]
  const id = letter => `letter-${letter === '#' ? 'other' : letter}`
  const hero = photo('guidance')

  return <Page after={<><PageContent /><PageFaq /></>}>
    <Hero eyebrow="Glossary" title="Pregnancy words, explained simply" image={hero.file} alt={hero.alt}
      text="Short meanings for the words you may hear at check-ups, scans, during labour and after birth.">
      <Search value={q} onChange={value => set('q', value)} label="Search a word" />
    </Hero>

    <section className="cx-section" aria-label="All words">
      <nav className="cx-letters" aria-label="Jump to a letter">
        {letters.map(letter => groups.has(letter)
          ? <button type="button" key={letter} onClick={() => document.getElementById(id(letter))?.scrollIntoView({ behavior: 'smooth' })}>{letter}</button>
          : <span key={letter} aria-hidden="true">{letter}</span>)}
      </nav>
      {request.data?.categories.length > 0 && <div className="cx-chips" role="group" aria-label="Filter by category">
        <button type="button" aria-pressed={!category} onClick={() => set('category', '')}>All</button>
        {request.data.categories.map(({ name }) => <button type="button" key={name} aria-pressed={category === name} onClick={() => set('category', name)}>{name}</button>)}
      </div>}
      <Waiting request={request} empty={request.data && !groups.size ? (search || category ? 'No words match your search.' : 'The glossary is being prepared. Please check back soon.') : ''}>
        {letters.filter(letter => groups.has(letter)).map(letter => <section className="cx-letter" key={letter} id={id(letter)} aria-labelledby={`${id(letter)}-title`}>
          <h2 id={`${id(letter)}-title`}>{letter}</h2>
          <ul>{groups.get(letter).map(item => <li key={item.slug}>
            <Link to={`/glossary/${item.slug}/`}><strong>{item.title}</strong><span>{item.summary}</span><Icon>chevron_right</Icon></Link>
          </li>)}</ul>
        </section>)}
      </Waiting>
    </section>
  </Page>
}

export function GlossaryTerm() {
  const { slug } = useParams()
  const request = useContent(`/content/glossary/${encodeURIComponent(slug)}`)
  const item = request.data?.item
  useArticleMeta(item, `/glossary/${slug}/`, request.error)

  return <Page>
    <Waiting request={request}>{item && <>
      <Crumbs trail={[['Glossary', '/glossary/'], [item.title]]} />
      <div className="cx-columns cx-term">
        <article className="cx-article">
          {item.category && <Link className="cx-tag" to={`/glossary/?category=${encodeURIComponent(item.category)}`}>{item.category}</Link>}
          <h1>{item.title}</h1>
          <p className="cx-definition">{item.summary}</p>
          <RichText source={item.body} />
          <p className="cx-disclaimer">This explanation is general information and does not replace advice from your doctor or midwife.</p>
          <p><Link className="cx-back" to="/glossary/"><Icon>arrow_back</Icon>All words</Link></p>
        </article>
        <aside className="cx-aside">
          {request.data.related.length > 0 && <nav aria-label="Related words"><h2>Related words</h2><ul>
            {request.data.related.map(other => <li key={other.slug}><Link to={`/glossary/${other.slug}/`}>{other.title}</Link></li>)}
          </ul></nav>}
          <div className="cx-help">
            <Icon>support_agent</Icon>
            <h2>Still unsure?</h2>
            <p>An expert can explain what a result or a word means for you.</p>
            <Link to="/book-consultation/">Book a consultation</Link>
          </div>
        </aside>
      </div>
    </>}</Waiting>
  </Page>
}

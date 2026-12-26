import { useDeferredValue } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import PageContent from '../components/common/PageContent.jsx'
import PageFaq from '../components/common/PageFaq.jsx'
import { photo } from '../redesign/media.js'
import RichText from './RichText.jsx'
import { headingsOf } from './markup.js'
import { Cover, Crumbs, Hero, Icon, Page, Search, Waiting, longDate, useArticleMeta, useContent } from './shared.jsx'

const Meta = ({ item }) => <p className="cx-meta">
  {item.author && <span>{item.author}</span>}
  {item.publishedAt && <time dateTime={item.publishedAt}>{longDate(item.publishedAt)}</time>}
  <span>{item.readMinutes} min read</span>
</p>

export function PostCard({ item }) {
  return <article className="cx-card cx-post">
    <Cover item={item} />
    <div>
      {item.category && <span className="cx-tag">{item.category}</span>}
      <h3><Link to={`/blog/${item.slug}/`} className="cx-stretch">{item.title}</Link></h3>
      <p>{item.summary}</p>
      <Meta item={item} />
    </div>
  </article>
}

/** A closing tile that always completes the last row, so no space is left empty. */
export function FillTile({ count, title, text, links }) {
  const span = columns => columns - (count % columns)
  return <div className="cx-card cx-fill" style={{ '--span3': span(3), '--span2': span(2) }}>
    <h3>{title}</h3><p>{text}</p>
    <div className="cx-actions">{links.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</div>
  </div>
}

export function BlogList() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || '', category = params.get('category') || ''
  const search = useDeferredValue(q.trim())
  const request = useContent(`/content/blog${search ? `?q=${encodeURIComponent(search)}` : ''}`)
  const set = (key, value) => setParams(current => {
    const next = new URLSearchParams(current)
    if (value) next.set(key, value); else next.delete(key)
    return next
  }, { replace: true })
  const items = (request.data?.items || []).filter(item => !category || item.category === category)
  const hero = photo('mindful')

  return <Page after={<><PageContent /><PageFaq /></>}>
    <Hero eyebrow="Garbhika blog" title="Reading for pregnancy and early parenthood" image={hero.file} alt={hero.alt}
      text="Calm, practical articles on food, movement, feelings, family and the weeks after birth.">
      <Search value={q} onChange={value => set('q', value)} label="Search articles" />
    </Hero>

    <section className="cx-section" aria-labelledby="cx-latest">
      <div className="cx-section-head">
        <h2 id="cx-latest">{search || category ? 'Matching articles' : 'Latest articles'}</h2>
        {request.data?.categories.length > 0 && <div className="cx-chips" role="group" aria-label="Filter by category">
          <button type="button" aria-pressed={!category} onClick={() => set('category', '')}>All</button>
          {request.data.categories.map(({ name }) => <button type="button" key={name} aria-pressed={category === name} onClick={() => set('category', name)}>{name}</button>)}
        </div>}
      </div>
      <Waiting request={request}>
        <div className="cx-grid">
          {items.map(item => <PostCard key={item.slug} item={item} />)}
          <FillTile count={items.length}
            title={items.length ? 'Looking for something else?' : search || category ? 'No articles match yet' : 'New articles are on the way'}
            text="Tell us what you would like to read about, or look up a word in the glossary."
            links={[['Suggest a topic', '/contact-us/'], ['Open the glossary', '/glossary/']]} />
        </div>
      </Waiting>
    </section>
  </Page>
}

export function BlogPost() {
  const { slug } = useParams()
  const request = useContent(`/content/blog/${encodeURIComponent(slug)}`)
  const item = request.data?.item
  useArticleMeta(item, `/blog/${slug}/`, request.error)
  const headings = item ? headingsOf(item.body) : []

  return <Page>
    <Waiting request={request}>{item && <>
      <Crumbs trail={[['Blogs', '/blog/'], [item.title]]} />
      <header className="cx-article-head">
        {item.category && <Link className="cx-tag" to={`/blog/?category=${encodeURIComponent(item.category)}`}>{item.category}</Link>}
        <h1>{item.title}</h1>
        <p className="cx-lead">{item.summary}</p>
        <Meta item={item} />
      </header>
      {item.cover && <Cover item={item} eager className="cx-banner" />}
      <div className="cx-columns">
        <article className="cx-article">
          <RichText source={item.body} />
          {item.tags.length > 0 && <ul className="cx-tags" aria-label="Topics">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
        </article>
        <aside className="cx-aside">
          {headings.length > 1 && <nav aria-label="On this page"><h2>On this page</h2><ul>
            {headings.map(h => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}
          </ul></nav>}
          <div className="cx-help">
            <Icon>support_agent</Icon>
            <h2>Want personal guidance?</h2>
            <p>Talk it through with an expert who can look at your situation.</p>
            <Link to="/book-consultation/">Book a consultation</Link>
          </div>
        </aside>
      </div>
      {request.data.related.length > 0 && <section className="cx-section" aria-labelledby="cx-related">
        <div className="cx-section-head"><h2 id="cx-related">Keep reading</h2><Link to="/blog/">All articles</Link></div>
        <div className="cx-grid">
          {request.data.related.map(other => <PostCard key={other.slug} item={other} />)}
          {request.data.related.length % 3 !== 0 && <FillTile count={request.data.related.length} title="More to explore"
            text="Browse every article, or look up a word in the glossary." links={[['All articles', '/blog/'], ['Glossary', '/glossary/']]} />}
        </div>
      </section>}
    </>}</Waiting>
  </Page>
}

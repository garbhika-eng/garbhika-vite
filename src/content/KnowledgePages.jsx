import { useDeferredValue, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import PageContent from '../components/common/PageContent.jsx'
import PageFaq from '../components/common/PageFaq.jsx'
import { post } from '../api/client.js'
import { photo } from '../redesign/media.js'
import { FillTile } from './BlogPages.jsx'
import RichText from './RichText.jsx'
import { headingsOf } from './markup.js'
import { Crumbs, Hero, Icon, Page, Search, Waiting, longDate, useArticleMeta, useContent } from './shared.jsx'

const TOPIC_ICONS = {
  'Getting started': 'rocket_launch', 'Booking sessions': 'event_available', 'Your dashboard': 'dashboard',
  'For experts': 'workspace_premium', 'Account and privacy': 'shield_person',
}
const topicId = name => 'topic-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

const ArticleLinks = ({ items, withTopic = false }) => <ul className="cx-links">
  {items.map(item => <li key={item.slug}><Link to={`/knowledge-base/${item.slug}/`}>
    <Icon>description</Icon><span><strong>{item.title}</strong><small>{withTopic ? `${item.category} · ${item.summary}` : item.summary}</small></span><Icon>chevron_right</Icon>
  </Link></li>)}
</ul>

export function KnowledgeHome() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const search = useDeferredValue(q.trim())
  const all = useContent('/content/knowledge-base')
  const found = useContent(`/content/knowledge-base${search ? `?q=${encodeURIComponent(search)}` : ''}`)
  const items = all.data?.items || [], topics = all.data?.categories || []
  const recent = [...items].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 4)
  const hero = photo('video-call')

  return <Page after={<><PageContent /><PageFaq /></>}>
    <Hero eyebrow="Knowledge base" title="How can we help?" image={hero.file} alt={hero.alt}
      text="Step-by-step answers about your account, booking sessions, your dashboard and privacy.">
      <Search value={q} onChange={value => setParams(value ? { q: value } : {}, { replace: true })} label="Search help articles" />
    </Hero>

    {search ? <section className="cx-section" aria-labelledby="cx-results">
      <div className="cx-section-head"><h2 id="cx-results">Search results</h2></div>
      <Waiting request={found} empty={found.data && !found.data.items.length ? 'No articles match. Try a shorter word, or contact us.' : ''}>
        <ArticleLinks items={found.data?.items || []} withTopic />
      </Waiting>
    </section> : <>
      <section className="cx-section" aria-labelledby="cx-topics">
        <div className="cx-section-head"><h2 id="cx-topics">Browse by topic</h2></div>
        <Waiting request={all}>
          <div className="cx-grid">
            {topics.map(topic => <div className="cx-card cx-topic" key={topic.name}>
              <Icon>{TOPIC_ICONS[topic.name] || 'menu_book'}</Icon>
              <h3>{topic.name}</h3>
              <ul>{items.filter(item => item.category === topic.name).slice(0, 4).map(item => <li key={item.slug}><Link to={`/knowledge-base/${item.slug}/`}>{item.title}</Link></li>)}</ul>
              <button type="button" onClick={() => document.getElementById(topicId(topic.name))?.scrollIntoView({ behavior: 'smooth' })}>
                {topic.count === 1 ? '1 article' : `All ${topic.count} articles`}<Icon>arrow_forward</Icon>
              </button>
            </div>)}
            <FillTile count={topics.length} title={topics.length ? 'Still need help?' : 'Help articles are being prepared'}
              text="Tell us which page or step you are stuck on." links={[['Contact us', '/contact-us/'], ['Read the FAQs', '/faqs/']]} />
          </div>
        </Waiting>
      </section>

      {items.length > 0 && <section className="cx-section" aria-labelledby="cx-every">
        <div className="cx-section-head"><h2 id="cx-every">All articles</h2></div>
        <div className="cx-topic-lists">
          {topics.map(topic => <section key={topic.name} id={topicId(topic.name)}>
            <h3>{topic.name}</h3>
            <ArticleLinks items={items.filter(item => item.category === topic.name)} />
          </section>)}
          <section>
            <h3>Recently updated</h3>
            <ArticleLinks items={recent} />
          </section>
        </div>
      </section>}
    </>}
  </Page>
}

function Feedback({ slug }) {
  const [state, setState] = useState('')
  const send = async helpful => {
    setState('sending')
    try { await post(`/content/knowledge-base/${encodeURIComponent(slug)}/feedback`, { helpful }); setState(helpful ? 'yes' : 'no') }
    catch { setState('failed') }
  }
  if (state === 'yes') return <p className="cx-feedback" role="status">Thank you for telling us.</p>
  if (state === 'no') return <p className="cx-feedback" role="status">Sorry about that. <Link to="/contact-us/">Tell us what was missing</Link>.</p>
  return <div className="cx-feedback">
    <span>{state === 'failed' ? 'That did not send. Try again?' : 'Was this article helpful?'}</span>
    <button type="button" disabled={state === 'sending'} onClick={() => send(true)}><Icon>thumb_up</Icon>Yes</button>
    <button type="button" disabled={state === 'sending'} onClick={() => send(false)}><Icon>thumb_down</Icon>No</button>
  </div>
}

export function KnowledgeArticle() {
  const { slug } = useParams()
  const request = useContent(`/content/knowledge-base/${encodeURIComponent(slug)}`)
  const all = useContent('/content/knowledge-base')
  const item = request.data?.item
  useArticleMeta(item, `/knowledge-base/${slug}/`, request.error)
  const headings = item ? headingsOf(item.body) : []
  const topics = all.data?.categories || []

  return <Page>
    <Waiting request={request}>{item && <>
      <Crumbs trail={[['Knowledge base', '/knowledge-base/'], [item.category], [item.title]].filter(([label]) => label)} />
      <div className="cx-columns cx-kb">
        <aside className="cx-topics-nav">
          <nav aria-label="Help topics">
            {topics.map(topic => <details key={topic.name} open={topic.name === item.category}>
              <summary>{topic.name}</summary>
              <ul>{(all.data?.items || []).filter(other => other.category === topic.name).map(other => <li key={other.slug}>
                <Link to={`/knowledge-base/${other.slug}/`} aria-current={other.slug === item.slug ? 'page' : undefined}>{other.title}</Link>
              </li>)}</ul>
            </details>)}
          </nav>
        </aside>
        <article className="cx-article">
          <h1>{item.title}</h1>
          <p className="cx-lead">{item.summary}</p>
          <p className="cx-meta"><span>Updated {longDate(item.updatedAt)}</span><span>{item.readMinutes} min read</span></p>
          {headings.length > 1 && <nav className="cx-toc" aria-label="On this page"><h2>On this page</h2><ul>
            {headings.map(h => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}
          </ul></nav>}
          <RichText source={item.body} />
          <Feedback key={slug} slug={slug} />
          {request.data.related.length > 0 && <section className="cx-related" aria-labelledby="cx-related">
            <h2 id="cx-related">Related articles</h2>
            <ArticleLinks items={request.data.related} />
          </section>}
        </article>
      </div>
    </>}</Waiting>
  </Page>
}

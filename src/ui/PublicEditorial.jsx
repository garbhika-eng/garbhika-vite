import { UiTag, routeHref } from './runtime.jsx'
import './public-editorial.css'
import { serviceFile, sizeOf, responsive } from '../redesign/media.js'

const stageArtwork = ['0% 0%', '50% 0%', '100% 0%', '0% 100%', '50% 100%', '100% 100%']
const stageLabels = ['Preparation', 'First trimester', 'Second trimester', 'Third trimester', 'Birth preparation', 'Postpartum']
const sectionIcons = ['favorite', 'spa', 'explore', 'volunteer_activism']

export function serviceImage(href) {
  return serviceFile(href.split('s=')[1])
}

function Icon({ name }) {
  return <span className="material-symbols-outlined" aria-hidden="true">{name}</span>
}

export function EditorialLink({ href, children, primary = false }) {
  return <UiTag tag="a" href={routeHref(href)} className={`editorial-link${primary ? ' is-primary' : ''}`}>
    {children}<Icon name="arrow_forward" />
  </UiTag>
}

export function EditorialLinks({ links }) {
  if (!links?.length) return null
  return <div className="editorial-links">
    {links.map(link => <EditorialLink key={link.href} href={link.href} primary={routeHref(link.href) === '/book-consultation/'}>{link.label}</EditorialLink>)}
  </div>
}

// `sources` lets a page swap in a different (e.g. square or portrait) photo at some widths: [{ media, src }].
export function EditorialHero({ heading, image, sources = [], children, actions, visualClass = '' }) {
  return <section className="editorial-wrap editorial-hero">
    <div className="editorial-hero-copy">
      <UiTag tag="h1">{heading}</UiTag>
      <div className="editorial-hero-description">{children}</div>
      {actions && <div className="editorial-links">{actions}</div>}
    </div>
    <div className={`editorial-hero-media ${visualClass}`}>
      <picture>
        {sources.map(source => <source key={source.media} media={source.media} srcSet={source.src} {...sizeOf(source.src)} {...responsive(source.src)} />)}
        <img src={image} alt="" decoding="async" fetchPriority="high" {...sizeOf(image)} {...responsive(image)} />
      </picture>
    </div>
  </section>
}

export function EditorialSections({ sections }) {
  return <div className="editorial-wrap editorial-topic-grid">
    {sections.map((section, index) => <section key={section.heading} id={section.id || undefined} className={`editorial-topic tone-${index % 4}${section.hasBullets ? ' has-bullets' : ''}`}>
      <div className="editorial-topic-head">
        <span className="editorial-topic-icon"><Icon name={sectionIcons[index % sectionIcons.length]} /></span>
        <UiTag tag="h2">{section.heading}</UiTag>
      </div>
      <div className="editorial-topic-body">
      {section.paras.map((paragraph, i) => <UiTag tag="p" key={i}>{paragraph.map((part, j) => part.plain ? part.t :
        <UiTag tag="a" href={routeHref(part.href)} key={j}>{part.t}</UiTag>)}</UiTag>)}
      {section.hasBullets && <ul className="editorial-list">
        {section.bullets.map(bullet => <UiTag tag="li" key={bullet}><Icon name="check" />{bullet}</UiTag>)}
      </ul>}
      <EditorialLinks links={section.links} />
      </div>
    </section>)}
  </div>
}

export function ServiceNavigation({ tabs }) {
  return <nav className="editorial-wrap editorial-service-nav" aria-label="Pregnancy wellness services">
    {tabs.map(tab => <UiTag tag="a" key={tab.href} href={routeHref(tab.href)} aria-current={tab.sel ? 'page' : undefined}>
      <Icon name={tab.icon} />{tab.title}
    </UiTag>)}
  </nav>
}

export function EditorialServiceGrid({ cards }) {
  return <section className="editorial-wrap editorial-catalog" aria-label="Our services">
    {cards.map(card => <UiTag tag="a" key={card.href} href={routeHref(card.href)} className="editorial-card">
      <img src={serviceImage(card.href)} alt="" {...sizeOf(serviceImage(card.href))} {...responsive(serviceImage(card.href), '420px')} loading="lazy" decoding="async" />
      <div className="editorial-card-copy">
        <UiTag tag="h2">{card.heading}</UiTag>
        <UiTag tag="p">{card.body}</UiTag>
        <UiTag tag="span" className="editorial-card-action">Explore service <Icon name="arrow_outward" /></UiTag>
      </div>
    </UiTag>)}
  </section>
}

export function EditorialCta({ heading, children }) {
  return <section className="editorial-wrap editorial-cta">
    <div>
      <UiTag tag="h2">{heading}</UiTag>
      <UiTag tag="p">{children}</UiTag>
      <EditorialLink href="Book.dc.html" primary>Book a Consultation</EditorialLink>
    </div>
    <div className="editorial-newborn" aria-hidden="true" />
  </section>
}

export function JourneyStageCards({ stages }) {
  return <div className="editorial-wrap editorial-journey-stages">
    {stages.map((stage, index) => <section className="editorial-stage" id={stage.id} key={stage.id}>
      <div className="editorial-stage-art" style={{ backgroundPosition: stageArtwork[index] }} aria-hidden="true" />
      <div className="editorial-stage-copy">
        <UiTag tag="span" className="editorial-stage-label">{stageLabels[index]}</UiTag>
        <UiTag tag="h2">{stage.title}</UiTag>
        <UiTag tag="p">{stage.body}</UiTag>
        <ul className="editorial-stage-topics">
          {stage.items.map(item => <UiTag tag="li" key={item}>{item}</UiTag>)}
        </ul>
        <EditorialLinks links={stage.links} />
      </div>
    </section>)}
  </div>
}

export function JourneyKit({ items }) {
  return <section className="editorial-wrap editorial-kit">
    <div>
      <UiTag tag="h2">Your Complete Journey Companion Kit</UiTag>
      <UiTag tag="p">Every member gets instant access to our most-loved planning tools — no extra cost.</UiTag>
      <EditorialLink href="Book.dc.html" primary>Get the Companion Kit</EditorialLink>
    </div>
    <ul className="editorial-list">
      {items.map(item => <UiTag tag="li" key={item}><Icon name="description" />{item}</UiTag>)}
    </ul>
  </section>
}

export function JourneyQuote() {
  return <figure className="editorial-wrap editorial-quote">
    <div className="editorial-newborn" aria-hidden="true" />
    <UiTag tag="blockquote">“Motherhood is a profound transformation. We are here not just to guide, but to hold the space for your emergence.”</UiTag>
  </figure>
}

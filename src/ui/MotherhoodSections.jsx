import { UiTag, routeHref } from './runtime.jsx'
import './motherhood-sections.css'
import { serviceFile, responsive } from '../redesign/media.js'

const stageArtwork = [
  '0% 0%', '50% 0%', '100% 0%', '0% 100%', '50% 100%', '100% 100%',
]

const serviceArtwork = [
  'spa', 'self_improvement', 'nutrition', 'forum', 'favorite', 'volunteer_activism',
]

function Icon({ name }) {
  return <span className="material-symbols-outlined" aria-hidden="true">{name}</span>
}

export function MotherhoodJourney({ journey }) {
  return <section className="motherhood-journey" data-v="journey" aria-label="Pregnancy journey">
    <div className="motherhood-sticky">
      <div className="motherhood-journey-grid">
        <div className="motherhood-journey-copy">
          <p className="motherhood-kicker">{journey.label}</p>
          <h2>{journey.title}</h2>
          <p>{journey.body}</p>
          <ul>{journey.items.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <figure className="motherhood-figure">
          <div className="motherhood-womb" aria-hidden="true">
            {stageArtwork.map((position, index) => <div
              key={position}
              className={index === journey.stageIndex ? 'is-current' : undefined}
              style={{ backgroundPosition: position }}
            />)}
          </div>
          <figcaption>
            <span>{journey.caption}</span>
            <span>Artistic illustration</span>
          </figcaption>
        </figure>
      </div>
      <div className="motherhood-stages" role="group" aria-label="Jump to a pregnancy stage">
        {journey.stages.map(stage => <button
          type="button"
          key={stage.label}
          aria-current={stage.current ? 'step' : undefined}
          onClick={stage.go}
        >
          <span aria-hidden="true" className="motherhood-stage-track">
            <span style={{ width: `${stage.fill * 100}%` }} />
          </span>
          {stage.label}
        </button>)}
      </div>
    </div>
  </section>
}

export function MotherhoodServices({ services }) {
  return <section className="motherhood-services" aria-labelledby="home-services-title">
    <div className="motherhood-wrap">
      <div className="motherhood-services-heading">
        <h2 id="home-services-title">Pregnancy wellness services</h2>
        <UiTag tag="a" href={routeHref('Services.dc.html')} className="motherhood-pill">
          All services <Icon name="arrow_forward" />
        </UiTag>
      </div>
      <div className="motherhood-service-grid">
        {services.map((service, index) => {
          const icon = serviceArtwork[index]
          const slug = service.href.split('s=')[1]
          return <UiTag tag="a" key={service.href} href={routeHref(service.href)} className="motherhood-service-card">
            <div className="motherhood-card-art" aria-hidden="true">
              <img src={serviceFile(slug)} {...responsive(serviceFile(slug))} alt="" width="1536" height="1024" loading="lazy" decoding="async" />
              <span><Icon name={icon} /></span>
            </div>
            <div className="motherhood-card-copy">
              <h3>{service.heading}</h3>
              <p>{service.body}</p>
              <div className="motherhood-card-link">Explore service <Icon name="arrow_outward" /></div>
            </div>
          </UiTag>
        })}
      </div>
    </div>
  </section>
}

export function MotherhoodStory({ benefits }) {
  return <section className="motherhood-story" aria-labelledby="motherhood-story-title">
    <div className="motherhood-wrap">
      <div className="motherhood-story-feature">
        <div className="motherhood-story-copy">
          <h2 id="motherhood-story-title" className="motherhood-kicker">Why Garbhika?</h2>
          <figure>
            <blockquote>“Garbhika gave me a village I didn’t know I was missing during my first pregnancy.”</blockquote>
            <figcaption>Kavya R., first-time mother</figcaption>
          </figure>
          <UiTag tag="a" href={routeHref('Community.dc.html')} className="motherhood-pill">
            Explore the community <Icon name="arrow_forward" />
          </UiTag>
        </div>
      </div>
      <ul className="motherhood-benefits">
        {benefits.map(benefit => <li key={benefit.icon}>
          <Icon name={benefit.icon} /><span>{benefit.t}</span>
        </li>)}
      </ul>
    </div>
  </section>
}

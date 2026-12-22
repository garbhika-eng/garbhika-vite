import PageExtras from '../redesign/PageExtras.jsx'
import PublicPageSections from './PublicPageSections.jsx'
import React from 'react'
import { UiTag,UiHead,connectPage } from './runtime.jsx'
import { adapt,mountBridge,updateBridge,unmountBridge } from './bridge.js'
import Footer from './Footer.jsx'
import Navigation from './Navigation.jsx'
import { EditorialCta, EditorialHero, EditorialLink, EditorialServiceGrid } from './PublicEditorial.jsx'
class Component extends React.Component {
  renderVals() {
    const S = 'Service.dc.html?s=';
    return {
      cards: [
        { icon: 'auto_awesome', heading: 'Garbh Sanskar & Coaching', body: 'Explore traditional Garbh Sanskar practices and structured guidance as part of your pregnancy wellness journey.', href: S + 'garbh-sanskar' },
        { icon: 'self_improvement', heading: 'Pregnancy Yoga', body: 'Discover pregnancy-appropriate yoga and movement practices with guidance suited to the needs of expecting mothers.', href: S + 'pregnancy-yoga' },
        { icon: 'restaurant', heading: 'Pregnancy Nutrition', body: 'Understand nutritional needs, healthy eating and dietary considerations during pregnancy.', href: S + 'pregnancy-nutrition' },
        { icon: 'psychiatry', heading: 'Psychological Support', body: 'Pregnancy can involve emotional and psychological changes. Professional support can provide a safe space to discuss concerns.', href: S + 'psychological-support' },
        { icon: 'spa', heading: 'Mental Wellness', body: 'Explore mindfulness, relaxation and stress-management approaches that can support emotional wellbeing during pregnancy.', href: S + 'mental-wellness' },
        { icon: 'explore', heading: 'Pregnancy Guidance', body: 'Receive structured support as you navigate questions, changes and decisions throughout pregnancy.', href: S + 'pregnancy-guidance' },
      ].map((c, i) => ({ ...c, n: '0' + (i + 1) })),
    };
  }
}
class Connected extends Component {
 constructor(props){super(props);this.state=this.state||{}}
 componentDidMount(){super.componentDidMount?.();mountBridge(this,"Services")}
 componentDidUpdate(prevProps,prevState){updateBridge(this,"Services",prevProps,prevState)}
 componentWillUnmount(){unmountBridge(this);super.componentWillUnmount?.()}
 render() {
  const { cards } = adapt(this, this.renderVals(), 'Services')
  return <div className="zip-ui zip-Services">
    <UiHead title="Pregnancy Care & Wellness Services — Garbhika" />
    <Navigation active="services" />
    <main className="public-editorial">
      <EditorialHero heading="Pregnancy Care & Wellness Services" image="/garbhika-home/services-hero.webp"
        actions={<EditorialLink href="Book.dc.html" primary>Book a Consultation</EditorialLink>}>
        <UiTag tag="p">Garbhika brings together pregnancy care and wellness services designed to support different aspects of your pregnancy journey.</UiTag>
      </EditorialHero>
      <EditorialServiceGrid cards={cards} />
      <PublicPageSections /><EditorialCta heading="Find the Right Support for Your Journey">
        Your needs can change throughout pregnancy. Explore your <UiTag tag="a" href="/pregnancy-journey/">pregnancy journey</UiTag> or speak with our team about available options.
      </EditorialCta>
    </main>
    <PageExtras page="services" /><Footer />
    <BridgeStatus logic={this} />
  </div>
 }
}
import { BridgeStatus } from './extras.jsx'
export default connectPage(Connected,"Services")

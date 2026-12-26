import PageExtras from '../redesign/PageExtras.jsx'
import PublicPageSections from './PublicPageSections.jsx'
import React from 'react'
import { UiTag,UiHead,connectPage } from './runtime.jsx'
import { adapt,mountBridge,updateBridge,unmountBridge } from './bridge.js'
import Footer from './Footer.jsx'
import Navigation from './Navigation.jsx'
import { EditorialCta, EditorialHero, EditorialLink, EditorialSections } from './PublicEditorial.jsx'
class Component extends React.Component {
  renderVals() {
    const md = s => { const o = [], re = /\[([^\]]+)\]\(([^)]+)\)/g; let i = 0, m; while ((m = re.exec(s))) { if (m.index > i) o.push({ t: s.slice(i, m.index), plain: true }); o.push({ t: m[1], href: m[2] }); i = re.lastIndex; } if (i < s.length) o.push({ t: s.slice(i), plain: true }); return o; };
    const build = a => a.map((x, i) => ({ id: x.id || '', n: String(i + 1).padStart(2, '0'), heading: x.h, paras: (x.p || []).map(md), bullets: x.b || [], hasBullets: !!x.b, links: x.l || [], hasLinks: !!(x.l && x.l.length), bg: i % 2 === 0 ? '#faf1fa' : 'transparent' }));
    const S = 'Service.dc.html?s=';
    return {
      sections: build([
        { h: 'Our Approach to Pregnancy Wellness', p: ['Garbhika brings together six wellness services to support expecting mothers through pregnancy and beyond.', 'Our services are intended to complement, not replace, appropriate medical care.'], l: [
          {label: 'Garbh Sanskar', href: S + 'garbh-sanskar'},
          {label: 'Prenatal yoga', href: S + 'pregnancy-yoga'},
          {label: 'Pregnancy nutrition', href: S + 'pregnancy-nutrition'},
          {label: 'Psychological support', href: S + 'psychological-support'},
          {label: 'Mental wellness', href: S + 'mental-wellness'},
          {label: 'Pregnancy guidance', href: S + 'pregnancy-guidance'},
        ] },
        { h: 'Our Mission', p: ['Our mission is to make pregnancy support more accessible, understandable and connected. We want expecting mothers to have a place where they can discover educational resources, explore wellness services and connect with professionals and a supportive community.'], b: ['Accessible: online sessions and public guides', 'Understandable: resources in plain language', 'Connected: experts and community in one place'], l: [{ label: 'Read resources', href: 'Resources.dc.html' }, { label: 'Contact us', href: 'Contact.dc.html' }] },
        { h: 'Supporting Different Stages of Pregnancy', p: ['From preconception care and pregnancy preparation to the first, second and third trimesters, each stage can bring different questions and needs.'], l: [{ label: 'Pregnancy Journey', href: 'Journey.dc.html' }, { label: 'Our Experts', href: 'Experts.dc.html' }, { label: 'Community', href: 'Community.dc.html' }, { label: 'Services', href: 'Services.dc.html' }, { label: 'Book a Consultation', href: 'Book.dc.html' }] },
      ]),
    };
  }
}
class Connected extends Component {
 constructor(props){super(props);this.state=this.state||{}}
 componentDidMount(){super.componentDidMount?.();mountBridge(this,"About")}
 componentDidUpdate(prevProps,prevState){updateBridge(this,"About",prevProps,prevState)}
 componentWillUnmount(){unmountBridge(this);super.componentWillUnmount?.()}
 render() {
  const { sections } = adapt(this, this.renderVals(), 'About')
  return <div className="zip-ui zip-AboutUs">
    <UiHead title="About Garbhika" />
    <Navigation active="about" />
    <main className="public-editorial">
      <EditorialHero heading="About Garbhika" image="/garbhika-home/about-hero.webp" sources={[{ media: '(min-width: 621px)', src: '/garbhika-home/about-hero-square.webp' }]}
        actions={<><EditorialLink href="Journey.dc.html" primary>Explore the pregnancy journey</EditorialLink><EditorialLink href="Experts.dc.html">Meet our experts</EditorialLink></>}>
        <UiTag tag="p">Garbhika is a pregnancy wellness and support platform created to help expecting mothers navigate pregnancy with greater awareness, guidance and confidence.</UiTag>
        <UiTag tag="p">Pregnancy can bring changes in nutrition, movement, emotions, routines and relationships. Garbhika brings these areas together through expert-led services, educational resources and community support.</UiTag>
      </EditorialHero>
      <EditorialSections sections={sections} />
      <PublicPageSections /><EditorialCta heading="Begin Your Garbhika Journey">
        Whether you're preparing for pregnancy or already navigating a trimester, our team can help you find the right support.
      </EditorialCta>
    </main>
    <PageExtras page="about" /><Footer />
    <BridgeStatus logic={this} />
  </div>
 }
}
import { BridgeStatus } from './extras.jsx'
export default connectPage(Connected,"About")

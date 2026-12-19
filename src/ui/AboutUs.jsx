import React from 'react'
import { UiTag,UiHead,connectPage } from './runtime.jsx'
import { adapt,mountBridge,updateBridge,unmountBridge } from './bridge.js'
import Footer from './Footer.jsx'
import Navigation from './Navigation.jsx'
import { EditorialCta, EditorialHero, EditorialLink, EditorialSections } from './PublicEditorial.jsx'
class Component extends React.Component {
  renderVals() {
    const md = s => { const o = [], re = /\[([^\]]+)\]\(([^)]+)\)/g; let i = 0, m; while ((m = re.exec(s))) { if (m.index > i) o.push({ t: s.slice(i, m.index), plain: true }); o.push({ t: m[1], href: m[2] }); i = re.lastIndex; } if (i < s.length) o.push({ t: s.slice(i), plain: true }); return o; };
    const build = a => a.map((x, i) => ({ id: x.id || '', n: String(i + 1).padStart(2, '0'), heading: x.h, paras: (x.p || []).map(md), links: x.l || [], hasLinks: !!(x.l && x.l.length), bg: i % 2 === 0 ? '#faf1fa' : 'transparent' }));
    const S = 'Service.dc.html?s=';
    return {
      sections: build([
        { h: 'Our Approach to Pregnancy Wellness', p: [`Our approach looks at pregnancy as a complete journey. Through [Garbh Sanskar](${S}garbh-sanskar), [prenatal yoga](${S}pregnancy-yoga), [pregnancy nutrition](${S}pregnancy-nutrition), [psychological support](${S}psychological-support), [mental wellness](${S}mental-wellness) and [pregnancy guidance](${S}pregnancy-guidance), Garbhika aims to provide a supportive ecosystem around expecting mothers.`, 'Our services are intended to complement, not replace, appropriate medical care.'] },
        { h: 'Our Mission', p: ['Our mission is to make pregnancy support more accessible, understandable and connected. We want expecting mothers to have a place where they can discover educational resources, explore wellness services and connect with professionals and a supportive community.'] },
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
      <EditorialHero heading="About Garbhika" image="/garbhika-home/service-garbh-sanskar.webp"
        actions={<><EditorialLink href="Journey.dc.html" primary>Explore the pregnancy journey</EditorialLink><EditorialLink href="Experts.dc.html">Meet our experts</EditorialLink></>}>
        <UiTag tag="p">Garbhika is a pregnancy wellness and support platform created to help expecting mothers navigate pregnancy with greater awareness, guidance and confidence.</UiTag>
        <UiTag tag="p">Pregnancy can bring changes in nutrition, movement, emotions, routines and relationships. Garbhika brings these areas together through expert-led services, educational resources and community support.</UiTag>
      </EditorialHero>
      <EditorialSections sections={sections} />
      <EditorialCta heading="Begin Your Garbhika Journey">
        Whether you're preparing for pregnancy or already navigating a trimester, our team can help you find the right support.
      </EditorialCta>
    </main>
    <Footer />
    <BridgeStatus logic={this} />
  </div>
 }
}
import { BridgeStatus } from './extras.jsx'
export default connectPage(Connected,"About")

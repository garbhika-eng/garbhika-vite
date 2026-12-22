import PageExtras from '../redesign/PageExtras.jsx'
import PublicPageSections from './PublicPageSections.jsx'
import React from 'react'
import { UiTag,UiHead,connectPage } from './runtime.jsx'
import { adapt,mountBridge,updateBridge,unmountBridge } from './bridge.js'
import Footer from './Footer.jsx'
import Navigation from './Navigation.jsx'
import { EditorialHero, EditorialLink, EditorialSections, ServiceNavigation, serviceImage } from './PublicEditorial.jsx'

// Square / portrait heroes used from 621px wide; narrower screens use the wide service photo.
const desktopHeroes = {
  'pregnancy-nutrition': '/garbhika-home/service-pregnancy-nutrition-hero.webp',
  'psychological-support': '/garbhika-home/service-psychological-support-hero.webp',
  'pregnancy-guidance': '/garbhika-home/service-pregnancy-guidance-hero.webp',
}
class Component extends React.Component {
  state = { slug: (() => { try { return this.props.serviceSlug || new URLSearchParams(window.location.search).get('s') || 'garbh-sanskar'; } catch (e) { return 'garbh-sanskar'; } })() };
  renderVals() {
    const S = 'Service.dc.html?s=';
    const L = (label, href) => ({ label, href });
    const J = L('Pregnancy Journey', 'Journey.dc.html'), B = L('Book a Consultation', 'Book.dc.html');
    const D = {
      'garbh-sanskar': { icon: 'auto_awesome', title: 'Garbh Sanskar & Coaching', eyebrow: 'Garbh Sanskar & Coaching', h1: 'Garbh Sanskar for a Mindful Pregnancy Journey', lead: 'Garbh Sanskar is traditionally associated with practices intended to create a positive and mindful environment during pregnancy. At Garbhika, we provide structured guidance to help expecting mothers explore these practices as part of their overall pregnancy wellness journey.', s: [
        { h: 'What Is Garbh Sanskar?', p: ['Garbh Sanskar refers to traditional prenatal practices associated with the physical, emotional and mental wellbeing of the mother and her developing baby. Depending on the approach, practices may include mindfulness, music, positive engagement, meditation and other activities intended to encourage a calm and positive pregnancy environment.'] },
        { h: 'Garbh Sanskar During Pregnancy', b: ['Garbh Sanskar activities', 'Mindful practices', 'Garbh Sanskar music', 'Meditation and relaxation', 'Positive engagement', 'Pregnancy lifestyle guidance'] },
        { h: 'Garbh Sanskar Classes', p: ['Garbhika offers structured guidance for expecting mothers interested in exploring Garbh Sanskar. It is positioned as one component of a broader pregnancy wellness journey and not as a replacement for medical care.'] },
        { h: 'Garbh Sanskar for Different Trimesters', p: ["The [pregnancy journey](Journey.dc.html) changes from one trimester to another. Garbh Sanskar activities can therefore be approached with consideration for the mother's stage and individual needs."], l: [J, L('Resources', 'Resources.dc.html'), B] },
      ] },
      'pregnancy-yoga': { icon: 'self_improvement', title: 'Pregnancy Yoga', eyebrow: 'Pregnancy Yoga', h1: 'Pregnancy Yoga & Prenatal Yoga', lead: 'Pregnancy brings continuous physical changes. Appropriate movement, breathing and relaxation practices can help expecting mothers stay connected with their changing bodies.', s: [
        { h: 'What Is Prenatal Yoga?', p: ['Prenatal yoga is a form of yoga adapted for pregnancy. Depending on the stage of pregnancy, certain poses, movements and levels of intensity may need to be modified.', 'If you are considering starting a new exercise routine during pregnancy, consult your healthcare provider where appropriate.'] },
        { h: 'Pregnancy Yoga for Different Trimesters', b: ['First trimester yoga', 'Second trimester yoga', 'Third trimester yoga', 'Pregnancy yoga for beginners', 'Pregnancy yoga exercises', 'Safe pregnancy movement', 'Breathing and relaxation practices'] },
        { h: 'Pregnancy Yoga Classes', p: ["Whether you're looking for prenatal yoga classes, pregnancy yoga classes near you or online pregnancy yoga classes, Garbhika can help you explore suitable support options."] },
        { h: 'Potential Benefits of Prenatal Yoga', p: ['Pregnancy-appropriate yoga may support flexibility, body awareness, relaxation and mindful breathing. Individual suitability varies, and exercises should be adapted according to personal circumstances.'], l: [J, L('Pregnancy Nutrition', S + 'pregnancy-nutrition'), L('Mental Wellness', S + 'mental-wellness'), B] },
      ] },
      'pregnancy-nutrition': { icon: 'restaurant', title: 'Pregnancy Nutrition', eyebrow: 'Pregnancy Nutrition', h1: 'Pregnancy Nutrition & Diet Guidance', lead: 'Nutrition plays an important role throughout pregnancy. As nutritional needs can change during pregnancy, expecting mothers may benefit from appropriate guidance based on their individual circumstances.', s: [
        { h: 'What a Balanced Pregnancy Diet Looks Like', p: ['A balanced pregnancy diet can include a variety of nutrient-rich foods, appropriate hydration and nutrients recommended by qualified healthcare professionals.'] },
        { h: 'Pregnancy Diet Guidance', b: ['Foods to eat during pregnancy', 'Foods to avoid during pregnancy', 'Pregnancy meal planning', 'First trimester diet', 'Second trimester diet', 'Third trimester diet', 'Pregnancy nutrition requirements', 'Healthy diet during pregnancy', 'Prenatal nutrition'] },
        { h: 'Pregnancy Diet Chart & Meal Planning', p: ['A pregnancy diet chart should not be treated as a universal plan. Nutritional requirements differ between individuals. A qualified professional can help you understand suitable food choices and nutritional priorities based on your circumstances.'] },
        { h: 'Nutrition Throughout Pregnancy', p: ['Nutritional considerations can change across the first, second and third trimesters.'], l: [J, L('Pregnancy Yoga', S + 'pregnancy-yoga'), L('Mental Wellness', S + 'mental-wellness'), L('Pregnancy Guidance', S + 'pregnancy-guidance'), B] },
      ] },
      'psychological-support': { icon: 'psychiatry', title: 'Psychological Support', eyebrow: 'Psychological Support', h1: 'Psychological Support During Pregnancy', lead: 'Pregnancy can bring significant emotional and psychological changes. Feelings of uncertainty, stress, anxiety or adjustment can sometimes accompany the physical changes of pregnancy.', s: [
        { h: 'Emotional and Psychological Changes During Pregnancy', p: ['Hormonal changes, lifestyle adjustments, concerns about childbirth and changes in relationships or responsibilities can affect emotional wellbeing. Everyone experiences pregnancy differently.'] },
        { h: 'Pregnancy Counselling', p: ['Pregnancy counselling can provide a supportive environment where you can discuss emotional concerns, adjustment challenges and other issues related to your pregnancy. Where professional mental-health care is required, support should be provided by appropriately qualified professionals.'] },
        { h: 'Emotional Support During Pregnancy', p: ['Having someone to talk to can be valuable during periods of uncertainty or emotional stress.'] },
        { h: 'Explore Mental Wellness', p: [`Psychological support can be complemented by appropriate wellness practices such as [mindfulness, relaxation and stress-management techniques](${S}mental-wellness).`], l: [L('Mental Wellness', S + 'mental-wellness'), B] },
      ] },
      'mental-wellness': { icon: 'spa', title: 'Mental Wellness', eyebrow: 'Mental Wellness', h1: 'Mental Wellness During Pregnancy', lead: 'Pregnancy can affect how you feel physically and emotionally. Looking after your mental wellbeing can be an important part of maintaining overall wellness during this changing period.', s: [
        { h: 'Supporting Mental Wellbeing During Pregnancy', p: ['Mental wellbeing can involve how you manage everyday changes, emotions, stress and uncertainty. Garbhika encourages expecting mothers to explore appropriate wellness practices while seeking professional support when needed.'] },
        { h: 'Pregnancy Stress Management', b: ['Mindfulness', 'Relaxation', 'Breathing practices', 'Appropriate physical activity', 'Rest and sleep routines', 'Social and community support'], p2: [`[Professional counselling when needed](${S}psychological-support)`] },
        { h: 'Pregnancy Mindfulness', p: ['Mindfulness practices can help some people focus their attention on the present moment and develop greater awareness of their thoughts and feelings.'] },
        { h: 'Pregnancy Self-Care', p: ['Self-care during pregnancy can include making time for rest, movement, nutrition, social connection and emotional support.'], l: [L('Pregnancy Nutrition', S + 'pregnancy-nutrition'), L('Pregnancy Yoga', S + 'pregnancy-yoga'), L('Psychological Support', S + 'psychological-support'), B] },
      ] },
      'pregnancy-guidance': { icon: 'explore', title: 'Pregnancy Guidance', eyebrow: 'Pregnancy Guidance', h1: 'Pregnancy Guidance & Support', lead: 'Pregnancy can bring many questions, especially if you are experiencing it for the first time. Garbhika provides structured pregnancy guidance to help expecting mothers navigate different stages of their journey with greater awareness.', s: [
        { h: 'Guidance for Your Pregnancy Journey', b: ['Pregnancy preparation', 'First trimester', 'Second trimester', 'Third trimester', 'Pregnancy nutrition', 'Pregnancy wellness', 'Birth preparation', 'Postpartum recovery'] },
        { h: 'Support for First-Time Mothers', p: ['A first pregnancy can involve many unfamiliar experiences. Access to appropriate information and support can help first-time mothers better understand what to expect.'] },
        { h: 'Personalised Pregnancy Guidance', p: ['Every pregnancy is different. Guidance should take into account individual circumstances rather than assuming that one approach works for everyone. Explore your [pregnancy journey](Journey.dc.html) for a stage-by-stage look at what support may help.'], l: [J, L('Garbh Sanskar', S + 'garbh-sanskar'), L('Pregnancy Yoga', S + 'pregnancy-yoga'), L('Pregnancy Nutrition', S + 'pregnancy-nutrition'), L('Psychological Support', S + 'psychological-support'), L('Mental Wellness', S + 'mental-wellness'), B] },
      ] },
    };
    const md = s => { const o = [], re = /\[([^\]]+)\]\(([^)]+)\)/g; let i = 0, m; while ((m = re.exec(s))) { if (m.index > i) o.push({ t: s.slice(i, m.index), plain: true }); o.push({ t: m[1], href: m[2] }); i = re.lastIndex; } if (i < s.length) o.push({ t: s.slice(i), plain: true }); return o; };
    const slug = D[this.state.slug] ? this.state.slug : 'garbh-sanskar';
    const svc = D[slug];
    return {
      svc,
      slug,
      tabs: Object.keys(D).map(key => ({
        icon: D[key].icon, title: D[key].title, sel: key === slug, href: S + key,
      })),
      sections: svc.s.map((x, i) => ({ n: '0' + (i + 1), heading: x.h, paras: [...(x.p || []), ...(x.p2 || [])].map(md), bullets: x.b || [], hasBullets: !!x.b, links: x.l || [], hasLinks: !!x.l, bg: i % 2 === 0 ? '#faf1fa' : 'transparent' })),
    };
  }
}
class Connected extends Component {
 constructor(props){super(props);this.state=this.state||{}}
 componentDidMount(){super.componentDidMount?.();mountBridge(this,"Service")}
 componentDidUpdate(prevProps,prevState){updateBridge(this,"Service",prevProps,prevState)}
 componentWillUnmount(){unmountBridge(this);super.componentWillUnmount?.()}
 render() {
  const { svc, slug, tabs, sections } = adapt(this, this.renderVals(), 'Service')
  return <div className="zip-ui zip-ServiceDetail">
    <UiHead title={svc.h1 + ' — Garbhika'} />
    <Navigation active="services" />
    <main className="public-editorial">
      <ServiceNavigation tabs={tabs} />
      <EditorialHero heading={svc.h1} image={serviceImage('s=' + slug)}
        sources={desktopHeroes[slug] ? [{ media: '(min-width: 621px)', src: desktopHeroes[slug] }] : []}
        actions={<EditorialLink href="Book.dc.html" primary>Book a Consultation</EditorialLink>}>
        <UiTag tag="p">{svc.lead}</UiTag>
      </EditorialHero>
      <EditorialSections sections={sections} />
      <UiTag tag="p" className="editorial-wrap editorial-care-note">
        <span className="material-symbols-outlined" aria-hidden="true">info</span>
        Our support is complementary to clinical care and does not replace medical advice.
      </UiTag>
    <PublicPageSections /></main>
    <PageExtras service={this.state.slug} /><Footer />
    <BridgeStatus logic={this} />
  </div>
 }
}
import { BridgeStatus } from './extras.jsx'
export default connectPage(Connected,"Service")

import { useMemo } from 'react'
import { Cards3, Cta, Faq, Marquee, Mosaic, Quote, Spot, Split, Stats, Steps, makePool } from './Sections.jsx'
import { FAQ, HOW, QUOTES as Q, SERVICE_EXTRAS, SERVICES, STATS as ST } from './content.js'

// "Care that follows your pregnancy" collage, in layout order:
// large left tile, right-side top-left, right-side top-right, lower-left, lower-right.
const JOURNEY_COLLAGE = [
  { file: '/garbhika-home/journey-hero.webp', alt: 'A mother-to-be folding tiny baby clothes' },
  { file: '/garbhika-home/first-trimester-nutrition.webp', alt: 'A table set with poha, fruit, nuts, toast and curd' },
  { file: '/garbhika-home/prenatal-yoga.webp', alt: 'A mother-to-be stretching on a mat with her yoga guide' },
  { file: '/garbhika-home/service-pregnancy-guidance.webp', alt: 'A guide with a notebook talking with an expecting mother' },
  { file: '/garbhika-home/fourth-trimester.webp', alt: 'A couple sharing a cup of tea at home' },
]
const S = 'Service.dc.html?s='
const SLUG = ['garbh-sanskar', 'pregnancy-yoga', 'pregnancy-nutrition', 'psychological-support', 'mental-wellness', 'pregnancy-guidance']
const PREF = [['garb'], ['yogaP', 'yoga'], ['nutr'], ['psych'], ['mental'], ['guid']]
const SERV = SERVICES.map(([t, d], i) => [t, d, S + SLUG[i], PREF[i]])
const COMMUNITY_FAQ = [
  ['Is the community free to join?', 'Yes. The Sanctuary plan includes free access to all public community groups. Premium plans unlock expert-led sessions too.'],
  ['Can I stay anonymous?', 'Absolutely. Many members post anonymously, especially in the Voices of the Sanctuary wall. You choose your visibility.'],
  ['What if I need help outside group hours?', 'Village and Premium Circle members have access to a 24/7 care concierge in addition to community groups.'],
]
const SERVICE_KEY = {
  'garbh-sanskar': 'ServiceGarbhSanskar', 'pregnancy-yoga': 'ServicePregnancyYoga', 'pregnancy-nutrition': 'ServicePregnancyNutrition',
  'psychological-support': 'ServicePsychologicalSupport', 'mental-wellness': 'ServiceMentalWellness', 'pregnancy-guidance': 'ServicePregnancyGuidance',
}

// Each page lists the sections added below its existing content. Every page ends with a page-specific FAQ.
const PAGES = {
  services: p => <>
    <Marquee pool={p} eyebrow="A closer look" title="Six ways we support you" />
    <Steps eyebrow="How it works" title="From first question to ongoing care" items={HOW} />
    <Stats items={ST.home} title="Trusted by mothers across India" />
    <Quote pool={p} text={Q[0][0]} author={Q[0][1]} />
    <Mosaic pool={p} eyebrow="Real moments" title="Care that feels personal" text="Every service is built around the person, not the plan. Sessions are warm, unhurried and shaped around your day." points={['One-to-one sessions with a certified expert', 'Plans shaped around your week, not a template', 'Gentle follow-ups between sessions']} link={['Book a consultation', 'Book.dc.html']} />
    <Faq title="Before you book" qas={[FAQ[1], FAQ[8], FAQ[9]]} />
  </>,
  experts: p => <>
    <Marquee pool={p} eyebrow="Inside a session" title="Warm, human, expert-led" />
    <Split pool={p} eyebrow="Why specialists" title="Six specialties, one caring team" text="From pre-conception to postpartum, each expert focuses on a single area of care and works alongside the others, so you never have to explain yourself twice." bullets={['Verified credentials across the team', 'Sessions that feel like a conversation', 'Support that follows you through each stage']} badge="Verified experts" />
    <Steps eyebrow="How booking works" title="Meet your expert in four steps" items={[['Pick a specialty', 'Coaching, yoga, psychology, medical, nutrition or lactation.'], ['Choose your expert', 'Read their focus and what they care about.'], ['Book a time', 'Request a slot that suits your day.'], ['Show up as you are', 'Bring your questions and your story.']]} />
    <Stats items={ST.exp} title="The people behind the care" />
    <Quote pool={p} text={Q[7][0]} author={Q[7][1]} />
    <Faq title="About our experts" qas={[['Can I request a specific expert?', 'Yes. Mention their name in your message and we will do our best to match you, subject to availability.'], ['How quickly will I hear back?', 'Our team responds to every inquiry within one business day, and often much sooner during business hours.'], FAQ[6]]} />
    <Cta pool={p} title="Not sure who to start with?" text="Tell us a little about where you are and we will suggest the right specialist." />
  </>,
  book: p => <>
    <Marquee pool={p} eyebrow="What to expect" title="A warm welcome from the first call" />
    <Steps eyebrow="What happens next" title="From request to first session" items={[['Send your request', 'Tell us where you are and what you would like help with.'], ['We reach out', 'A team member replies within one business day.'], ['Meet your expert', 'We match you with the right specialist.'], ['Begin your journey', 'Your first session, at your pace.']]} />
    <Split pool={p} flip eyebrow="Your first call" title="Come as you are" text="There is nothing to prepare. Bring your questions, your worries and your hopes, and we will take it from there." bullets={['No pressure and no jargon', 'Your story stays private', 'Complementary to your clinical care']} tint="#EDE0F1" badge="Confidential" />
    <Stats items={ST.sup} title="Support you can count on" />
    <Quote pool={p} text={Q[6][0]} author={Q[6][1]} />
    <Mosaic pool={p} eyebrow="Every stage" title="Support that grows with you" text="From preconception to the fourth trimester, there is a place for you here." points={['Guidance for every stage, from planning to postpartum', 'Experts you can message when questions come up', 'Free to explore, no pressure to commit']} link={['Meet our experts', 'Experts.dc.html']} />
    <Faq title="Before you book" qas={[FAQ[0], FAQ[7], FAQ[8]]} />
    <Cta pool={p} title="Prefer to explore first?" text="Browse our services and resources at your own pace." btn="See our services" href="Services.dc.html" />
  </>,
  resources: p => <>
    <Marquee pool={p} eyebrow="Read, rest, repeat" title="Learning that feels like a hug" />
    <Split pool={p} flip eyebrow="Gentle reading" title="Guides written for real life" text="Short, warm and practical articles from our experts, covering nutrition, movement, emotional wellbeing and life after birth." bullets={['Written with our expert team', 'Easy to read in a few minutes', 'Complementary to medical advice']} tint="#F4E8EC" badge="New guides monthly" />
    <Steps eyebrow="Where to begin" title="Find the right guide" items={[['Pick your stage', 'From preparing to postpartum.'], ['Choose a topic', 'Nutrition, movement, emotions and more.'], ['Save for later', 'Keep what helps close at hand.'], ['Ask an expert', 'Book a session when you want to go deeper.']]} />
    <Stats items={ST.jour} title="A guide for every phase" />
    <Quote pool={p} text={Q[2][0]} author={Q[2][1]} />
    <Mosaic pool={p} eyebrow="Inspiration" title="A little calm for your day" text="Gentle images and gentle ideas to keep you company." points={['Short reads you can finish with a cup of tea', 'Practical ideas for food, movement and rest', 'Reviewed by our experts, written in plain words']} link={['Explore the journey', 'Journey.dc.html']} />
    <Faq title="About our resources" qas={[FAQ[4], FAQ[5], FAQ[3]]} />
  </>,
  login: p => <>
    <Marquee pool={p} eyebrow="Welcome back" title="Your sanctuary is waiting" />
    <Split pool={p} eyebrow="Inside your account" title="Everything in one calm place" text="Keep your bookings, saved guides and community groups together, and pick up right where you left off." bullets={['Your sessions and experts', 'Saved guides and resources', 'Community groups and events']} tint="#EDE0F1" badge="Always private" />
    <Steps eyebrow="Getting started" title="Four small steps" items={[['Log in', 'Use your email or Google.'], ['Pick up where you left off', 'Your plan is saved.'], ['Book or message', 'Connect with your expert.'], ['Join the circle', 'Find a group that feels right.']]} />
    <Stats items={ST.comm} title="Join a growing community" />
    <Quote pool={p} text={Q[1][0]} author={Q[1][1]} />
    <Cards3 pool={p} eyebrow="Explore" title="While you are here" text="A few places to begin." items={SERV.slice(0, 3)} />
    <Faq title="Account help" qas={[['Is my information private?', 'Every conversation with a coach or expert is private. You choose what, if anything, gets shared.'], FAQ[7], FAQ[9]]} />
  </>,
  journey: p => <>
    <Marquee pool={p} eyebrow="Every phase" title="Gentle companions along the way" />
    <Mosaic pool={p} fixed={JOURNEY_COLLAGE} eyebrow="Phase by phase" title="Care that follows your pregnancy" text="From the first thought of motherhood to the final stretch, support meets you where you are." points={['Start where you are: preparing, trimesters or postpartum', 'Nutrition, yoga and emotional support in one place', 'A guide beside you at every phase']} link={['See our services', 'Services.dc.html']} />
    <Stats items={ST.jour} title="The journey in numbers" />
    <Quote pool={p} text={Q[5][0]} author={Q[5][1]} />
    <Faq title="About the journey" qas={[FAQ[7], FAQ[1], FAQ[8]]} />
  </>,
  community: p => <>
    <Marquee pool={p} eyebrow="Together" title="You are among friends" />
    <Steps eyebrow="Getting started" title="Joining takes four steps" items={[['Create your account', 'It takes a minute.'], ['Choose a group', 'Pick a circle that fits your stage.'], ['Introduce yourself', 'Or stay anonymous if you prefer.'], ['Share and listen', 'Moderators keep every space safe.']]} icons={['users', 'heart', 'chat', 'shield']} />
    <Mosaic pool={p} eyebrow="Moments" title="A village in your pocket" text="Weekly circles, live sessions and honest conversation with people who understand." points={['Weekly circles and live sessions', 'Moderated, kind and private conversations', 'Join in for free and take it at your pace']} link={['Create your account', '/signup']} />
    <Faq title="Still wondering?" qas={[...COMMUNITY_FAQ, FAQ[8]]} />
    <Cta pool={p} title="Come and sit with us" text="The community is free to join, with a real person moderating every group." btn="Join the community" href="Login.dc.html?mode=signup" />
  </>,
  about: p => <>
    <Stats items={ST.home} title="Garbhika in numbers" />
    <Marquee pool={p} eyebrow="Our world" title="Care, in every frame" />
    <Steps eyebrow="How we work" title="Built around mothers" items={HOW} icons={['heart', 'users', 'leaf', 'shield']} />
    <Quote pool={p} text={Q[8][0]} author={Q[8][1]} />
    <Faq title="About Garbhika" qas={[FAQ[0], FAQ[1], FAQ[8]]} />
    <Mosaic pool={p} eyebrow="Moments" title="The Garbhika spirit" text="Warm, unhurried and grounded in real life." points={['Calm, practical and never preachy', 'Experts and mothers learning side by side', 'Complementary to, never a replacement for, medical care']} link={['Meet our experts', 'Experts.dc.html']} />
  </>,
  contact: p => <>
    <Marquee pool={p} eyebrow="Say hello" title="A real person on the other side" />
    <Steps eyebrow="What happens next" title="After you write to us" items={[['We read your message', 'Every inquiry is read by a person.'], ['We reply within a day', 'Often much sooner during business hours.'], ['We match you', 'To the right expert or team member.'], ['We stay in touch', 'Until you have what you need.']]} icons={['chat', 'clock', 'users', 'heart']} />
    <Mosaic pool={p} eyebrow="Visit us" title="Our Bengaluru sanctuary" text="Garbhika Sanctuary HQ, HSR Layout, Bengaluru. Open Monday to Saturday, 9:00 AM to 7:00 PM IST." points={['HSR Layout, Bengaluru', 'Monday to Saturday, 9:00 AM to 7:00 PM IST', 'Prefer online? Sessions work from home too']} link={['Book a consultation', 'Book.dc.html']} />
    <Quote pool={p} text={Q[3][0]} author={Q[3][1]} />
    <Faq title="Before you write" qas={[FAQ[0], FAQ[9], FAQ[8]]} />
    <Cta pool={p} title="Ready to talk?" text="Book a consultation and we will take it from there." />
  </>,
  stories: p => <>
    <Marquee pool={p} eyebrow="Moments that mattered" title="Stories from our community" />
    <Split pool={p} eyebrow="In her words" title="Every journey is different" text="Some come looking for answers, others for company. Here is what a few of our mothers had to say." tint="#EDE0F1" badge="Shared with permission" />
    <Stats items={ST.home} title="The Garbhika community" />
    <Mosaic pool={p} eyebrow="Moments" title="Small things that mean a lot" text="A cup of tea, a quiet breath, a friendly voice." points={['Real stories shared with permission', 'Different journeys, the same warmth', 'Yours could be next']} link={['Book a consultation', 'Book.dc.html']} />
    <Faq title="About our stories" qas={[FAQ[7], FAQ[0], FAQ[1]]} />
    <Cta pool={p} title="Start your own story" text="Book a consultation and tell us where you are." />
  </>,
  faqs: p => <>
    <Marquee pool={p} eyebrow="Curious?" title="Answers, with warmth" />
    <Cards3 pool={p} eyebrow="Explore" title="Where would you like to start?" items={SERV.slice(0, 3)} />
    <Steps eyebrow="How it works" title="From question to care" items={HOW} icons={['chat', 'users', 'leaf', 'heart']} />
    <Stats items={ST.home} title="Trusted by mothers across India" />
    <Quote pool={p} text={Q[4][0]} author={Q[4][1]} />
    <Mosaic pool={p} eyebrow="Moments" title="Support you can feel" text="Real people, real conversations and real care." points={['Answers written by real experts', 'A person reads every question you send', 'Help is one message away']} link={['Contact us', 'Contact.dc.html']} />
    <Split pool={p} flip eyebrow="Still wondering?" title="We would love to help" text="If your question is not here, write to us. A real person will reply within one business day." tint="#F8E3DA" link={['Contact us', 'Contact.dc.html']} />
    <Cta pool={p} title="Begin your Garbhika journey" text="Whether you are preparing or already expecting, we are here." />
  </>,
  signup: p => <>
    <Marquee pool={p} eyebrow="Welcome" title="A circle of mothers is waiting" />
    <Split pool={p} eyebrow="What you get" title="Support from day one" text="Join for free and explore guides, community groups and experts at your own pace." bullets={['Free access to public community groups', 'Guides for every stage', 'Experts available to book']} tint="#EDE0F1" badge="Free to join" />
    <Steps eyebrow="Getting started" title="Three steps in" items={[['Create your account', 'Name, email and a password.'], ['Tell us your stage', 'So we can suggest the right support.'], ['Say hello', 'Join a group or book a call.']]} icons={['book', 'lotus', 'heart']} />
    <Stats items={ST.comm} title="Join a growing community" />
    <Quote pool={p} text={Q[1][0]} author={Q[1][1]} />
    <Cards3 pool={p} eyebrow="Explore" title="Our services" items={SERV.slice(3, 6)} />
    <Faq title="Before you join" qas={[COMMUNITY_FAQ[0], ['Can I stay anonymous?', 'Absolutely. Many members post anonymously, you choose your visibility.'], FAQ[8]]} />
    <Cta pool={p} title="Come and sit with us" text="Create your free account and meet the community." btn="Log in instead" href="Login.dc.html" />
  </>,
}

function serviceSections(slug, p) {
  const c = SERVICE_EXTRAS[SERVICE_KEY[slug]]
  if (!c) return null
  return <>
    <Marquee pool={p} eyebrow={c.marq[0]} title={c.marq[1]} />
    <Split pool={p} eyebrow={c.day[0]} title={c.day[1]} text={c.day[2]} bullets={c.day[3]} badge={c.day[4]} tint="#F8E3DA" prefer={c.pref} />
    <Steps eyebrow="How it works" title="Four easy steps" items={c.steps} />
    <Quote pool={p} text={Q[c.q][0]} author={Q[c.q][1]} prefer={c.pref} />
    <Spot name={c.spot[0]} role={c.spot[1]} text={c.spot[2]} chips={c.spot[3]} />
    <Faq title="Common questions" qas={c.qas} />
  </>
}

/** Page-specific add-on sections (images, steps, stats, quote and an FAQ). */
export default function PageExtras({ page, service }) {
  const key = service || page
  const pool = useMemo(() => makePool(key), [key])
  const body = service ? serviceSections(service, pool) : PAGES[page]?.(pool)
  if (!body) return null
  return <div className="gr">{body}</div>
}

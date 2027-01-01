import PageFaq from '../components/common/PageFaq.jsx'
import { Cards3, Cta, Mosaic, Quote, Rail, Spot, Split, Stats, Steps } from './Sections.jsx'
import { HOW, QUOTES as Q, SERVICE_EXTRAS, SERVICES, STATS as ST } from './content.js'
import { CTA_PORTRAIT, MOSAICS, RAILS, TALL_PORTRAIT, WINDOW_PORTRAIT, photo, photos } from './media.js'

// "Care that follows your pregnancy" collage, in layout order:
// large left tile, right-side top-left, right-side top-right, lower-left, lower-right.
const JOURNEY_COLLAGE = photos(['birth-prep', 'nutrition', 'yoga', 'guidance', 'about-hero'])
// Portrait pairs for the closing call to action.
const TALL_FIRST = [TALL_PORTRAIT, WINDOW_PORTRAIT]
const WINDOW_FIRST = [WINDOW_PORTRAIT, TALL_PORTRAIT]
const ILLUSTRATIVE = 'Illustrative photos.'
const S = 'Service.dc.html?s='
const SLUG = ['garbh-sanskar', 'pregnancy-yoga', 'pregnancy-nutrition', 'psychological-support', 'mental-wellness', 'pregnancy-guidance']
const SERVICE_PHOTOS = photos(['garbh', 'yoga', 'nutrition', 'psych', 'mental', 'guidance'])
const SERV = SERVICES.map(([t, d], i) => [t, d, S + SLUG[i], SERVICE_PHOTOS[i]])
const SERVICE_KEY = {
  'garbh-sanskar': 'ServiceGarbhSanskar', 'pregnancy-yoga': 'ServicePregnancyYoga', 'pregnancy-nutrition': 'ServicePregnancyNutrition',
  'psychological-support': 'ServicePsychologicalSupport', 'mental-wellness': 'ServiceMentalWellness', 'pregnancy-guidance': 'ServicePregnancyGuidance',
}

// Each page lists the sections added below its existing content. PageFaq is the only FAQ on a page.
const PAGES = {
  services: () => <>
    <Rail items={photos(RAILS.services)} eyebrow="A closer look" title="Six ways we support you" />
    <Steps eyebrow="How it works" title="From first question to ongoing care" items={HOW} />
    <Stats items={ST.home} title="Trusted by mothers across India" />
    <Quote text={Q[0][0]} author={Q[0][1]} />
    <Mosaic items={photos(MOSAICS.services)} eyebrow="Real moments" title="Care that feels personal" text="Every service is built around the person, not the plan. Sessions are warm, unhurried and shaped around your day." points={['One-to-one sessions with a certified expert', 'Plans shaped around your week, not a template', 'Gentle follow-ups between sessions']} link={['Book a consultation', 'Book.dc.html']} />
    <PageFaq />
  </>,
  experts: () => <>
    <Rail items={photos(RAILS.experts)} eyebrow="Inside a session" title="Warm, human, expert-led" caption="Illustrative photos. The people shown are not Garbhika experts." />
    <Split item={photo('garden-walk')} eyebrow="Why specialists" title="Six specialties, one caring team" text="From pre-conception to postpartum, each expert focuses on a single area of care and works alongside the others, so you never have to explain yourself twice." bullets={['Verified credentials across the team', 'Sessions that feel like a conversation', 'Support that follows you through each stage']} />
    <Steps eyebrow="How booking works" title="Meet your expert in four steps" items={[['Pick a specialty', 'Coaching, yoga, psychology, medical, nutrition or lactation.'], ['Choose your expert', 'Read their focus and what they care about.'], ['Book a time', 'Request a slot that suits your day.'], ['Show up as you are', 'Bring your questions and your story.']]} />
    <Stats items={ST.exp} title="The people behind the care" />
    <Quote text={Q[7][0]} author={Q[7][1]} />
    <PageFaq />
    <Cta pics={TALL_FIRST} title="Not sure who to start with?" text="Tell us a little about where you are and we will suggest the right specialist." />
  </>,
  book: () => <>
    <Rail items={photos(RAILS.book)} eyebrow="What to expect" title="A warm welcome from the first call" />
    <Steps eyebrow="What happens next" title="From request to first session" items={[['Send your request', 'Tell us where you are and what you would like help with.'], ['We reach out', 'A team member replies within one business day.'], ['Meet your expert', 'We match you with the right specialist.'], ['Begin your journey', 'Your first session, at your pace.']]} />
    <Split item={photo('video-call')} flip eyebrow="Your first call" title="Come as you are" text="There is nothing to prepare. Bring your questions, your worries and your hopes, and we will take it from there." bullets={['No pressure and no jargon', 'Your story stays private', 'Complementary to your clinical care']} tint="#EDE0F1" badge="Confidential" />
    <Stats items={ST.sup} title="Support you can count on" />
    <Quote text={Q[6][0]} author={Q[6][1]} />
    <Mosaic items={photos(MOSAICS.book)} eyebrow="Every stage" title="Support that grows with you" text="From preconception to the fourth trimester, there is a place for you here." points={['Guidance for every stage, from planning to postpartum', 'Experts you can message when questions come up', 'Free to explore, no pressure to commit']} link={['Meet our experts', 'Experts.dc.html']} />
    <PageFaq />
    <Cta pics={TALL_FIRST} title="Prefer to explore first?" text="Browse our services and resources at your own pace." btn="See our services" href="Services.dc.html" />
  </>,
  resources: () => <>
    <Rail items={photos(RAILS.resources)} eyebrow="Read, rest, repeat" title="Learning that feels like a hug" />
    <Split item={photo('birth-prep')} flip eyebrow="Gentle reading" title="Guides written for real life" text="Short, warm and practical articles from our experts, covering nutrition, movement, emotional wellbeing and life after birth." bullets={['Written with our expert team', 'Easy to read in a few minutes', 'Complementary to medical advice']} tint="#F4E8EC" badge="New guides monthly" />
    <Steps eyebrow="Where to begin" title="Find the right guide" items={[['Pick your stage', 'From preparing to postpartum.'], ['Choose a topic', 'Nutrition, movement, emotions and more.'], ['Save for later', 'Keep what helps close at hand.'], ['Ask an expert', 'Book a session when you want to go deeper.']]} />
    <Stats items={ST.jour} title="A guide for every phase" />
    <Quote text={Q[2][0]} author={Q[2][1]} />
    <Mosaic items={photos(MOSAICS.resources)} eyebrow="Inspiration" title="A little calm for your day" text="Gentle images and gentle ideas to keep you company." points={['Short reads you can finish with a cup of tea', 'Practical ideas for food, movement and rest', 'Reviewed by our experts, written in plain words']} link={['Explore the journey', 'Journey.dc.html']} />
    <PageFaq />
  </>,
  login: () => <>
    <Rail items={photos(RAILS.login)} eyebrow="Welcome back" title="Your sanctuary is waiting" />
    <Split item={photo('family')} eyebrow="Inside your account" title="Everything in one calm place" text="Keep your bookings, saved guides and community groups together, and pick up right where you left off." bullets={['Your sessions and experts', 'Saved guides and resources', 'Community groups and events']} tint="#EDE0F1" badge="Always private" />
    <Steps eyebrow="Getting started" title="Four small steps" items={[['Log in', 'Use your email and password.'], ['Pick up where you left off', 'Your plan is saved.'], ['Book or message', 'Connect with your expert.'], ['Join the circle', 'Find a group that feels right.']]} />
    <Stats items={ST.comm} title="Join a growing community" />
    <Quote text={Q[1][0]} author={Q[1][1]} />
    <Cards3 eyebrow="Explore" title="While you are here" text="A few places to begin." items={SERV.slice(0, 3)} />
    <PageFaq />
  </>,
  journey: () => <>
    <Rail items={photos(RAILS.journey)} eyebrow="Every phase" title="Gentle companions along the way" />
    <Mosaic items={JOURNEY_COLLAGE} eyebrow="Phase by phase" title="Care that follows your pregnancy" text="From the first thought of motherhood to the final stretch, support meets you where you are." points={['Start where you are: preparing, trimesters or postpartum', 'Nutrition, yoga and emotional support in one place', 'A guide beside you at every phase']} link={['See our services', 'Services.dc.html']} />
    <Stats items={ST.jour} title="The journey in numbers" />
    <Quote text={Q[5][0]} author={Q[5][1]} />
    <PageFaq />
  </>,
  community: () => <>
    <Rail items={photos(RAILS.community)} eyebrow="Together" title="You are among friends" />
    <Steps eyebrow="Getting started" title="Joining takes four steps" items={[['Create your account', 'It takes a minute.'], ['Choose a group', 'Pick a circle that fits your stage.'], ['Introduce yourself', 'Or stay anonymous if you prefer.'], ['Share and listen', 'Moderators keep every space safe.']]} icons={['users', 'heart', 'chat', 'shield']} />
    <Mosaic items={photos(MOSAICS.community)} eyebrow="Moments" title="A village in your pocket" text="Weekly circles, live sessions and honest conversation with people who understand." points={['Weekly circles and live sessions', 'Moderated, kind and private conversations', 'Join in for free and take it at your pace']} link={['Create your account', '/signup']} />
    <PageFaq />
    <Cta pics={WINDOW_FIRST} title="Come and sit with us" text="The community is free to join, with a real person moderating every group." btn="Join the community" href="Login.dc.html?mode=signup" />
  </>,
  about: () => <>
    <Stats items={ST.home} title="Garbhika in numbers" />
    <Rail items={photos(RAILS.about)} eyebrow="Our world" title="Care, in every frame" />
    <Steps eyebrow="How we work" title="Built around mothers" items={HOW} icons={['heart', 'users', 'leaf', 'shield']} />
    <Quote text={Q[8][0]} author={Q[8][1]} />
    <Mosaic items={photos(MOSAICS.about)} eyebrow="Moments" title="The Garbhika spirit" text="Warm, unhurried and grounded in real life." points={['Calm, practical and never preachy', 'Experts and mothers learning side by side', 'Complementary to, never a replacement for, medical care']} link={['Meet our experts', 'Experts.dc.html']} />
    <PageFaq />
  </>,
  contact: () => <>
    <Rail items={photos(RAILS.contact)} eyebrow="Say hello" title="A real person on the other side" caption="Illustrative photos. The people shown are not Garbhika staff." />
    <Steps eyebrow="What happens next" title="After you write to us" items={[['We read your message', 'Every inquiry is read by a person.'], ['We reply within a day', 'Often much sooner during business hours.'], ['We match you', 'To the right expert or team member.'], ['We stay in touch', 'Until you have what you need.']]} icons={['chat', 'clock', 'users', 'heart']} />
    <Mosaic items={photos(MOSAICS.contact)} eyebrow="Visit us" title="Our Bengaluru sanctuary" text="Garbhika Sanctuary HQ, HSR Layout, Bengaluru. Open Monday to Saturday, 9:00 AM to 7:00 PM IST." points={['HSR Layout, Bengaluru', 'Monday to Saturday, 9:00 AM to 7:00 PM IST', 'Prefer online? Sessions work from home too']} link={['Book a consultation', 'Book.dc.html']} caption="Illustrative photos, not pictures of our premises." />
    <Quote text={Q[3][0]} author={Q[3][1]} />
    <PageFaq />
    <Cta title="Ready to talk?" text="Book a consultation and we will take it from there." />
  </>,
  stories: () => <>
    <Rail items={photos(RAILS.stories)} eyebrow="Moments that mattered" title="Stories from our community" caption={ILLUSTRATIVE} />
    <Split eyebrow="In her words" title="Every journey is different" text="Some come looking for answers, others for company. Here is what a few of our mothers had to say." tint="#EDE0F1" />
    <Stats items={ST.home} title="The Garbhika community" />
    <Mosaic items={photos(MOSAICS.stories)} eyebrow="Moments" title="Small things that mean a lot" text="A cup of tea, a quiet breath, a friendly voice." points={['Stories are shared only with permission', 'Different journeys, the same warmth', 'Yours could be next']} link={['Book a consultation', 'Book.dc.html']} caption={ILLUSTRATIVE} />
    <PageFaq />
    <Cta pics={TALL_FIRST} title="Start your own story" text="Book a consultation and tell us where you are." />
  </>,
  faqs: () => <>
    <Rail items={photos(RAILS.faqs)} eyebrow="Curious?" title="Answers, with warmth" />
    <Cards3 eyebrow="Explore" title="Where would you like to start?" items={SERV.slice(0, 3)} />
    <Steps eyebrow="How it works" title="From question to care" items={HOW} icons={['chat', 'users', 'leaf', 'heart']} />
    <Stats items={ST.home} title="Trusted by mothers across India" />
    <Quote text={Q[4][0]} author={Q[4][1]} />
    <Mosaic items={photos(MOSAICS.faqs)} eyebrow="Moments" title="Support you can feel" text="Real people, real conversations and real care." points={['Answers written by real experts', 'A person reads every question you send', 'Help is one message away']} link={['Contact us', 'Contact.dc.html']} />
    <Split item={photo('birth-prep')} flip eyebrow="Still wondering?" title="We would love to help" text="If your question is not here, write to us. A real person will reply within one business day." tint="#F8E3DA" link={['Contact us', 'Contact.dc.html']} />
    <Cta title="Begin your Garbhika journey" text="Whether you are preparing or already expecting, we are here." />
  </>,
  signup: () => <>
    <Rail items={photos(RAILS.signup)} eyebrow="Welcome" title="A circle of mothers is waiting" />
    <Split item={photo('circle')} eyebrow="What you get" title="Support from day one" text="Join for free and explore guides, community groups and experts at your own pace." bullets={['Free access to public community groups', 'Guides for every stage', 'Experts available to book']} tint="#EDE0F1" badge="Free to join" />
    <Steps eyebrow="Getting started" title="Three steps in" items={[['Create your account', 'Name, email and a password.'], ['Tell us your stage', 'So we can suggest the right support.'], ['Say hello', 'Join a group or book a call.']]} icons={['book', 'lotus', 'heart']} />
    <Stats items={ST.comm} title="Join a growing community" />
    <Quote text={Q[1][0]} author={Q[1][1]} />
    <Cards3 eyebrow="Explore" title="Our services" items={SERV.slice(3, 6)} />
    <PageFaq />
    <Cta pics={WINDOW_FIRST} title="Come and sit with us" text="Create your free account and meet the community." btn="Log in instead" href="Login.dc.html" />
  </>,
}

const SERVICE_SPLIT = {
  'garbh-sanskar': 'circle', 'pregnancy-yoga': 'circle', 'pregnancy-nutrition': 'mindful',
  'psychological-support': 'video-call', 'mental-wellness': 'garden-walk', 'pregnancy-guidance': 'video-call',
}

function serviceSections(slug) {
  const c = SERVICE_EXTRAS[SERVICE_KEY[slug]]
  if (!c) return null
  return <>
    <Rail items={photos(RAILS[slug])} eyebrow={c.marq[0]} title={c.marq[1]} />
    <Split item={photo(SERVICE_SPLIT[slug])} eyebrow={c.day[0]} title={c.day[1]} text={c.day[2]} bullets={c.day[3]} badge={c.day[4]} tint="#F8E3DA" />
    <Steps eyebrow="How it works" title="Four easy steps" items={c.steps} />
    <Quote text={Q[c.q][0]} author={Q[c.q][1]} />
    <Spot name={c.spot[0]} role={c.spot[1]} text={c.spot[2]} chips={c.spot[3]} />
    <PageFaq />
  </>
}

/** Page-specific add-on sections (images, steps, stats, quote and the FAQ). */
export default function PageExtras({ page, service }) {
  const body = service ? serviceSections(service) : PAGES[page]?.()
  if (!body) return null
  return <div className="gr" role="region" aria-label="More about this page">{body}</div>
}

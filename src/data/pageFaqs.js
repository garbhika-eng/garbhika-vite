// One FAQ set per public route, built from every question that used to appear in separate blocks.
import { FAQ, SERVICE_EXTRAS } from '../redesign/content.js'
import { topicGuides } from '../ui/topic-guides/index.js'
import { GENERAL_FAQ } from './faqPage.js'

export const normalizeQuestion = q => q.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

const linked = new Map(GENERAL_FAQ.map(([q, a]) => [normalizeQuestion(q), a]))
const general = (...indexes) => indexes.map(i => FAQ[i])
const guide = route => topicGuides[route]?.faqs || []

const community = [
  ['Is the community free to join?', 'Yes. The Sanctuary plan includes free access to all public community groups. Premium plans unlock expert-led sessions too.'],
  ['Can I stay anonymous?', 'Absolutely. Many members post anonymously, especially in the Voices of the Sanctuary wall. You choose your visibility.'],
  ['What if I need help outside group hours?', 'Village and Premium Circle members have access to a 24/7 care concierge in addition to community groups.'],
]
const reply = [
  ['How quickly will I hear back?', 'Our team responds to every inquiry within one business day, and often much sooner during business hours.'],
  ['Can I request a specific expert?', 'Yes. Mention their name in your message and we will do our best to match you, subject to availability.'],
]

// Every public page shows this many questions.
export const FAQ_PER_PAGE = 8

// Questions about how the website works, shared between pages.
const Q = {
  online: ['Are consultations online?', 'Yes. Sessions are video calls that you join from your account at the booked time, using a phone or computer with a camera, microphone and internet connection.'],
  join: ['How do I join my session?', 'Sign in, open your dashboard and choose Join session on your booking.'],
  audio: ['Can I keep my camera off?', 'Yes. The session room has an audio-only option if you would rather not use video or your connection is weak.'],
  book: ['How do I book a consultation?', 'Choose a service and an expert, then pick an open slot or send a time request. Start on the [Book a consultation](/book-consultation/) page.'],
  noslot: ['What if no open slot suits me?', 'Send a time request for a morning (9 to 12), afternoon (12 to 4) or evening (4 to 8) window, Indian time. The expert can accept it or suggest other times.'],
  price: ['How much does a session cost?', 'Fees and session lengths vary by expert. Both are shown beside each service before you confirm a booking.'],
  account: ['Do I need an account?', 'You can read the public pages without one. You need a free account to book a session and to join it.'],
  choose: ['How do I choose an expert?', 'Read each profile for their focus, background and languages. The [experts page](/experts/) is a good place to start.'],
  cost: ['Is it free to create an account?', 'Yes. Creating a Garbhika account is free and does not need a credit card.'],
  emergency: ['Can I use Garbhika in an emergency?', 'No. For bleeding, severe pain, reduced baby movements or any other urgent concern, call 112 or go to the nearest hospital straight away.'],
  prepare: ['How should I prepare for a session?', 'Note your questions, your week of pregnancy, any medicines and your doctor’s advice, and pick a quiet place with a stable connection.'],
  privacy: ['Where can I read about my privacy?', 'Our [Privacy Policy](/privacy-policy) explains how your information is handled.'],
}

// Added after each page's own questions until the page has FAQ_PER_PAGE of them.
const EXTRA = {
  '/blog/': [
    ['Is the blog free to read?', 'Yes. You can read every article without an account.'],
    ['Who writes the articles?', 'Each article shows its author. They are written for general education.'],
    ['Can an article replace advice from my doctor?', 'No. Use it to understand a topic and to prepare questions, then follow the advice of your own care team.'],
    ['How do I find articles on one topic?', 'Use the search box or choose a category above the list.'],
    ['Can I suggest a topic?', 'Yes. Send your idea through the [contact page](/contact-us/).'],
    ['What if I find a mistake?', 'Please tell us through the [contact page](/contact-us/) and name the article.'],
    Q.book, Q.emergency,
  ],
  '/glossary/': [
    ['What is the glossary for?', 'It gives short, plain meanings for words you may meet during pregnancy and after birth.'],
    ['How are the words arranged?', 'From A to Z, with a letter bar, a search box and group filters.'],
    ['A word is missing. What can I do?', 'Tell us through the [contact page](/contact-us/).'],
    ['Do the meanings apply to my own case?', 'They are general. Your doctor or midwife can tell you what a word or result means for you.'],
    ['Is the glossary free?', 'Yes. You can read it without an account.'],
    ['Where can I read more about a topic?', 'The [blog](/blog/) has longer articles and the [pregnancy journey](/pregnancy-journey/) follows each stage.'],
    Q.book, Q.emergency,
  ],
  '/knowledge-base/': [
    ['What is in the knowledge base?', 'Instructions for using Garbhika: your account, bookings, dashboard, expert application and privacy.'],
    ['How do I search it?', 'Type a word such as session or password into the search box.'],
    ['I cannot find my answer. What now?', 'Send your question through the [contact page](/contact-us/).'],
    ['Do I need to sign in to read it?', 'No. The help articles are open to everyone.'],
    Q.book, Q.join, Q.privacy, Q.emergency,
  ],
  '/': [Q.online, Q.book, Q.price, Q.cost, Q.emergency],
  '/about-us/': [Q.online, Q.account, Q.choose, Q.cost, Q.privacy],
  '/services/': [Q.online, Q.book, Q.price, Q.choose, Q.prepare],
  '/services/garbh-sanskar/': [Q.online],
  '/services/pregnancy-yoga/': [['Can I join a yoga session from home?', 'Yes. Sessions are video calls. Clear a flat, non-slip space, keep water nearby and place your camera so the instructor can see you.']],
  '/services/pregnancy-nutrition/': [Q.prepare, Q.online],
  '/services/psychological-support/': [['What if I am in crisis right now?', 'Do not wait for a booking. Call 112, or Tele-MANAS on 14416 for free mental health support in India.']],
  '/services/mental-wellness/': [['When should I speak to a counsellor?', 'If low mood or worry lasts more than two weeks, or affects sleep, eating or daily life, speak to a counsellor or your doctor.'], Q.online, Q.book],
  '/services/pregnancy-guidance/': [Q.prepare, Q.online, Q.book, Q.price, Q.noslot],
  '/experts/': [Q.price, Q.online, Q.noslot, Q.audio, Q.book],
  '/pregnancy-journey/': [['When should I see a doctor first?', 'Book an antenatal check-up as soon as you know you are pregnant, and ask your doctor how often to return.'], ['Does support continue after birth?', 'Yes. The journey covers postpartum recovery, and you can book sessions after your baby arrives.'], Q.book, Q.online, Q.emergency],
  '/community/': [['What should I not share in a group?', 'Leave out phone numbers, addresses, medical reports and anything that identifies another person.'], ['Is community advice medical advice?', 'No. Members share their own experiences. Check anything about your health with your doctor.'], Q.cost, Q.emergency],
  '/resources/': [['Do I need an account to read the resources?', 'No. The public guides on this website can be read without signing in.'], Q.book, Q.emergency],
  '/success-stories/': [['Will my pregnancy be like these stories?', 'Not necessarily. Every pregnancy is different, so treat a story as one person’s experience and not as a prediction.'], ['Can I share my own story?', 'Yes. Write to us through the [contact page](/contact-us/). Stories are shared only with permission.'], ['Should I follow advice from a story?', 'No. Speak to your doctor before changing anything about your care.'], Q.book, Q.cost],
  '/contact-us/': [['Should I send medical reports in a message?', 'Please do not. Share health details with your expert during a session or with your own doctor.'], Q.emergency, Q.book],
  '/book-consultation/': [Q.noslot, Q.price, Q.online, Q.join, Q.audio],
  '/join-as-expert': [
    ['Who can apply?', 'Professionals in coaching, yoga, psychology, medicine, nutrition and lactation. You need your professional details and documents that support them.'],
    ['What do I need to apply?', 'Your name, email, professional role, registration body and number, years of experience, city, languages, a profile photo and your documents.'],
    ['What happens after I apply?', 'You verify your email, upload your photo and documents and submit. Our team reviews the application and may ask for more information.'],
    ['How do I check my application status?', 'Sign in with the email you applied with. The status shows whether it is incomplete, under review, needs changes or is verified.'],
    ['Who sets the session fee and length?', 'You do. Once verified, you choose a fee between ₹500 and ₹3,000 and a length between 15 and 120 minutes.'],
    ['Can I choose my working hours?', 'Yes. You set your working days and times, and whether you accept bookings and instant bookings.'],
    ['Where do sessions take place?', 'Online. You run the video session from your expert workspace.'],
    ['Are my documents shown publicly?', 'No. Credential documents are used for the review and are not part of your public profile.'],
  ],
}

const service = (slug, key, drop = []) => ({
  title: 'Common questions',
  qas: [...guide(`/services/${slug}/`), ...(SERVICE_EXTRAS[key]?.qas || [])],
  // Questions that ask the same thing as one already listed.
  drop,
})

const SOURCES = {
  '/': { title: 'Common questions', qas: guide('/') },
  '/about-us/': { title: 'About Garbhika', qas: general(0, 1, 8) },
  '/services/': { title: 'Before you book', qas: general(1, 8, 9) },
  '/services/garbh-sanskar/': service('garbh-sanskar', 'ServiceGarbhSanskar'),
  '/services/pregnancy-yoga/': service('pregnancy-yoga', 'ServicePregnancyYoga'),
  '/services/pregnancy-nutrition/': service('pregnancy-nutrition', 'ServicePregnancyNutrition', ['Will I get a strict diet chart?']),
  '/services/psychological-support/': service('psychological-support', 'ServicePsychologicalSupport'),
  '/services/mental-wellness/': service('mental-wellness', 'ServiceMentalWellness', ['How long are the practices?']),
  '/services/pregnancy-guidance/': service('pregnancy-guidance', 'ServicePregnancyGuidance',
    ['How can I get started?', 'Can first-time mothers use Garbhika?', 'Does Garbhika replace medical care?']),
  '/experts/': { title: 'About our experts', qas: [...reply.slice().reverse(), ...general(6)] },
  '/pregnancy-journey/': { title: 'About the journey', qas: general(7, 1, 8) },
  '/community/': { title: 'Community questions', qas: [...community, ...general(8)] },
  '/resources/': { title: 'About our resources', qas: [...guide('/resources/'), ...general(4, 5, 3)] },
  '/success-stories/': { title: 'About our stories', qas: general(7, 0, 1) },
  '/contact-us/': { title: 'Before you write', qas: [...reply, ...general(0, 9, 8)] },
  '/book-consultation/': { title: 'Before you book', qas: general(0, 7, 8) },
}

SOURCES['/join-as-expert'] = { title: 'Questions from applicants', qas: [] }
SOURCES['/blog/'] = { title: 'About the blog', qas: [] }
SOURCES['/glossary/'] = { title: 'About the glossary', qas: [] }
SOURCES['/knowledge-base/'] = { title: 'About the help articles', qas: [] }

export const FAQ_ROUTES = Object.keys(SOURCES)

export const routeKey = pathname => {
  const key = (pathname.replace(/\/+$/, '') + '/').replace(/^\/\/$/, '/')
  return key === '/join-as-expert/' ? '/join-as-expert' : key
}

/** The de-duplicated FAQ for a route, or null when the page has no questions. */
export function pageFaq(pathname) {
  const key = routeKey(pathname)
  const source = SOURCES[key]
  if (!source) return null
  const seen = new Set((source.drop || []).map(normalizeQuestion))
  const items = []
  for (const [q, a] of [...source.qas, ...(EXTRA[key] || [])]) {
    const asked = normalizeQuestion(q)
    if (seen.has(asked)) continue
    seen.add(asked)
    items.push([q, linked.get(asked) || a])
    if (items.length === FAQ_PER_PAGE) break
  }
  return items.length ? { title: source.title, items } : null
}

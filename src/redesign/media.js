// Approved photography and intrinsic sizes. Pure data and helpers (no React), so it can be unit tested.
const HD = '/garbhika-home/'
const G = HD + 'gallery-3x2/'

const ALT = {
  'about-hero': 'Two women sharing a warm moment on a sofa',
  'expecting-mother': 'A mother-to-be smiling down at her belly on a sofa',
  'fourth-trimester': 'A couple sharing a cup of tea at home',
  'journey-hero': 'A mother-to-be folding tiny baby clothes',
  'resource-early-motherhood-anxiety': 'A mother-to-be pausing calmly in a sunlit living room',
  'resource-family-boundaries': 'A mother-to-be talking with an older relative over tea',
  'resource-postpartum-nutrition': 'A grandmother serving a warm meal to a new mother and her baby',
  'service-mental-wellness': 'A mother-to-be enjoying a quiet moment with a warm cup of tea',
  'service-pregnancy-guidance': 'A guide with a notebook talking with an expecting mother',
  'service-pregnancy-nutrition': 'A mother-to-be preparing a colourful, nourishing meal',
  'service-pregnancy-yoga': 'A mother-to-be seated cross-legged on a yoga mat',
  'service-psychological-support': 'A mother-to-be speaking openly with a counsellor',
  'services-hero': 'A guide and a mother-to-be looking through a notebook',
}

// Round-2 photography. All people shown are fictional adults: never use one of these as the
// portrait of a named expert, reviewer, quote author or user.
const N = HD + 'new-photos/'
const NEW_LANDSCAPE = [
  ['welcome', '01-home-welcome', 'A mother-to-be resting in a sunlit home'],
  ['garbh', '02-garbh-sanskar', 'A mother-to-be reading in a quiet room beside a lit lamp'],
  ['yoga', '03-pregnancy-yoga', 'A mother-to-be seated on a yoga mat with a guide'],
  ['nutrition', '04-pregnancy-nutrition', 'A mother-to-be chopping vegetables in a kitchen'],
  ['psych', '05-psychological-support', 'Two women having a supportive conversation'],
  ['mental', '06-mental-wellness', 'A mother-to-be taking a quiet moment in a courtyard'],
  ['guidance', '07-pregnancy-guidance', 'A mother-to-be going through notes with a guide'],
  ['postpartum', '08-postpartum-recovery', 'A mother holding her newborn in a quiet bedroom'],
  ['birth-prep', '09-birth-preparation', 'A mother-to-be folding baby clothes'],
  ['circle', '10-community-support', 'Women sharing a conversation on a shaded terrace'],
  ['planning', '11-preconception-planning', 'A couple making plans at a kitchen counter'],
  ['mindful', '12-mindful-moments', 'A mother-to-be reading in a quiet library'],
  ['family', '13-family-support', 'A mother-to-be talking with an older family member'],
  ['video-call', '14-book-consultation', 'A mother-to-be on a video call at her desk'],
  ['studio', '15-expert-recruitment', 'A group of people in a bright work studio'],
  ['garden-walk', '16-pregnancy-journey', 'Expectant parents walking along a garden path'],
].map(([name, file, alt]) => ({ name, file: `${N}landscape-3x2/${file}.webp`, alt, w: 1536, h: 1024 }))

const portrait = (name, file, alt) => ({ name, file: `${N}portrait-2x3/${file}.webp`, alt, w: 1024, h: 1536 })
export const LOGIN_PORTRAIT = portrait('login', '17-login-portrait', 'A mother-to-be standing in a sunlit home')
export const CTA_PORTRAIT = portrait('consult', '18-consultation-cta-portrait', 'A mother-to-be relaxing beside a window')
export const PHASE_PHOTOS = [
  portrait('preconception', '19-phase-preconception', 'A woman planning ahead in a journal before pregnancy'),
  portrait('first-trimester', '20-phase-first-trimester', 'A woman taking a quiet moment in early pregnancy'),
  portrait('second-trimester', '21-phase-second-trimester', 'A mother-to-be in mid-pregnancy in a bright conservatory'),
  portrait('third-trimester', '22-phase-third-trimester', 'A mother-to-be in late pregnancy packing her hospital bag'),
]

/** Native 3:2 landscape photos: the only sources for galleries and generic mosaics. */
export const GALLERY = [...NEW_LANDSCAPE, ...Object.keys(ALT).map(name => ({ name, file: `${G}${name}.webp`, alt: ALT[name], w: 1536, h: 1024 }))]

/** The one photo used for each service on cards and service page heroes. */
export const SERVICE_IMAGE = {
  'garbh-sanskar': 'garbh', 'pregnancy-yoga': 'yoga', 'pregnancy-nutrition': 'nutrition',
  'psychological-support': 'psych', 'mental-wellness': 'mental', 'pregnancy-guidance': 'guidance',
}
export const serviceFile = slug => photo(SERVICE_IMAGE[slug]).file
export const photo = name => {
  const found = GALLERY.find(p => p.name === name)
  if (!found) throw new Error('Unknown gallery photo: ' + name)
  return found
}
export const photos = names => names.map(photo)

const wide = (name, w, h, alt) => ({ name, file: `${HD}${name}.webp`, alt, w, h })
export const NUTRITION_TABLE = wide('first-trimester-nutrition', 1609, 978, 'A table set with poha, fruit, nuts, toast and curd')
export const YOGA_GUIDE = wide('prenatal-yoga', 1610, 977, 'A mother-to-be stretching on a mat with her yoga guide')
export const TALL_PORTRAIT = wide('fourth-trimester-tall', 1024, 1536, 'A new mother resting with a cup of tea under a soft blanket')
export const WINDOW_PORTRAIT = wide('auth-mother', 1024, 1536, 'A mother-to-be standing by a window in soft evening light')
export const PORTRAITS = [CTA_PORTRAIT, TALL_PORTRAIT, WINDOW_PORTRAIT, LOGIN_PORTRAIT, ...PHASE_PHOTOS]

const SIZES = {
  'about-hero-square': [1254, 1254], 'auth-mother': [1024, 1536], 'fourth-trimester-tall': [1024, 1536],
  'community-fourth-trimester': [1648, 954],
  'first-trimester-nutrition': [1609, 978], 'prenatal-yoga': [1610, 977],
}
/** Intrinsic size of any photo in /garbhika-home/ (everything not listed is 1536 x 1024). */
export function sizeOf(src) {
  if (String(src).includes('/portrait-2x3/')) return { width: 1024, height: 1536 }
  const [width, height] = SIZES[String(src).split('/').pop().replace(/\.\w+$/, '')] || [1536, 1024]
  return { width, height }
}

// Phones download a 768px copy of each large photograph (name-768.webp sits next to name.webp;
// scripts/make-photo-copies.py writes them). `desktop` is the width the picture takes on wide screens.
const HAS_SMALL_COPY = /^\/garbhika-home\/(?:(?:gallery-3x2|new-photos\/(?:landscape-3x2|portrait-2x3))\/)?(?!motherhood-stages|stage-)[a-z0-9-]+\.webp$/
export function responsive(src, desktop = '1200px') {
  const file = String(src)
  return HAS_SMALL_COPY.test(file) ? { srcSet: `${file.replace(/\.webp$/, '-768.webp')} 768w, ${file} ${sizeOf(file).width}w`, sizes: `(max-width: 800px) 100vw, ${desktop}` } : {}
}

/** Deterministic, side-effect free: the first `count` distinct photos, preferred names first, rotated by `seed`. */
export function pickPhotos(seed, count, prefer = [], exclude = []) {
  const start = [...String(seed)].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7) % GALLERY.length
  const rotated = [...GALLERY.slice(start), ...GALLERY.slice(0, start)]
  const ordered = [...prefer.map(photo), ...rotated.filter(p => !prefer.includes(p.name))]
  return ordered.filter(p => !exclude.includes(p.name)).slice(0, count)
}

// Page-specific gallery sequences. Each list holds distinct photos that the page does not
// already show in its hero, service cards or mosaic.
const mw = 'service-mental-wellness', em = 'expecting-mother', yo = 'service-pregnancy-yoga', jh = 'journey-hero',
  an = 'resource-early-motherhood-anxiety', ab = 'about-hero', gu = 'service-pregnancy-guidance', ft = 'fourth-trimester',
  nu = 'service-pregnancy-nutrition', ps = 'service-psychological-support', sv = 'services-hero',
  fb = 'resource-family-boundaries', pn = 'resource-postpartum-nutrition'

export const RAILS = {
  'garbh-sanskar': ['mindful', 'mental', 'planning', 'family', 'garden-walk', mw],
  'pregnancy-yoga': ['mental', 'mindful', 'welcome', 'garden-walk', 'family', yo],
  'pregnancy-nutrition': [pn, 'family', 'welcome', 'planning', 'garden-walk', nu],
  'psychological-support': ['family', 'circle', 'mental', 'guidance', 'welcome', ps],
  'mental-wellness': ['mindful', 'garbh', 'welcome', 'circle', mw, an],
  'pregnancy-guidance': ['birth-prep', 'planning', 'family', 'garden-walk', gu, sv],
  services: ['family', 'mindful', 'circle', 'planning', 'video-call', 'garden-walk'],
  // The experts rail avoids anyone who could be read as a member of the expert team.
  experts: ['welcome', 'birth-prep', 'circle', 'mindful', 'family', 'mental', 'nutrition', 'garbh'],
  book: ['welcome', 'garden-walk', 'family', 'mindful', 'circle', 'garbh', 'yoga', 'nutrition'],
  resources: ['mindful', 'family', 'postpartum', 'circle', 'planning', 'video-call', 'garden-walk', 'garbh'],
  login: [em, mw, jh, ab, an, ft, yo, gu],
  journey: ['planning', 'mental', 'mindful', 'family', 'circle', 'psych', 'welcome', 'video-call'],
  community: ['mindful', 'family', 'video-call', 'welcome', ab, fb],
  about: ['family', 'circle', 'mindful', 'video-call', 'planning', 'postpartum'],
  contact: ['circle', 'family', 'garden-walk', 'birth-prep', 'welcome', 'planning', mw, ab],
  stories: [ft, pn, em, fb, ab, jh, mw, an],
  faqs: ['welcome', 'mindful', 'family', 'circle', 'planning', 'garden-walk', 'video-call', 'postpartum'],
  signup: [ab, em, fb, yo, ft, jh, mw, pn],
}

// Slot order: large left, upper right x2, lower left x2.
export const MOSAICS = {
  book: ['planning', 'mental', 'birth-prep', 'psych', 'postpartum'],
  services: ['postpartum', 'birth-prep', gu, pn, nu],
  resources: ['yoga', 'nutrition', mw, em, 'mental'],
  community: [ft, em, sv, 'garden-walk', 'mental'],
  about: ['welcome', 'psych', 'garden-walk', 'birth-prep', 'yoga'],
  contact: ['mental', 'garbh', 'nutrition', 'postpartum', fb],
  stories: ['postpartum', 'circle', 'family', 'garbh', 'mental'],
  faqs: [gu, ps, sv, ab, em],
}

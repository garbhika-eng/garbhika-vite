import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { loadEnv } from 'vite'
import { FAQ_GROUPS, faqPageSchema, plainAnswer } from '../src/data/faqPage.js'
import { pages, shareImage, siteUrl } from '../src/data/seo.js'

const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const dist = resolve('dist')
const rawTemplate = await readFile(resolve(dist, 'index.html'), 'utf8')
// The build knows where the API is, so a second content policy can name the only places the pages may load
// pictures from and send requests to. Browsers apply it together with the header policy in vercel.json.
const apiUrl = loadEnv('production', process.cwd(), 'VITE_').VITE_API_URL || ''
const apiOrigin = /^https?:\/\//.test(apiUrl) ? new URL(apiUrl).origin : ''
const pagePolicy = [
  `img-src 'self' data: blob: https://lh3.googleusercontent.com ${apiOrigin}`,
  `connect-src 'self' ${apiOrigin} ${apiOrigin.replace(/^http/, 'ws')} https://accounts.google.com https://*.razorpay.com`,
].map(rule => rule.replace(/\s+/g, ' ').trim()).join('; ')
const template = rawTemplate
  .replace(/<meta\s+charset=["']UTF-8["']\s*\/?>/i, match => `${match}<meta http-equiv="Content-Security-Policy" content="${escape(pagePolicy)}">`)
  .replace(/\s*<meta\s+name=["']description["'][^>]*>/gi, '')
  .replace(/\s*<link\s+rel=["']canonical["'][^>]*>/gi, '')
  .replace(/\s*<meta\s+property=["']og:[^"']+["'][^>]*>/gi, '')

if (!template.includes('<div id="root"></div>') || !template.includes('</head>') || !template.includes('Content-Security-Policy')) {
  throw new Error('Vite output is missing the root or head required for SEO pages.')
}

// This shell serves account routes and unknown paths without inheriting homepage metadata.
await writeFile(resolve(dist, 'spa.html'), template.replace('</head>', '<meta name="robots" content="noindex,nofollow"></head>'))
// Blog posts, glossary terms and help articles are public: their first HTML must not say "noindex",
// or search engines may not read the page any further. The app adds each article's own tags.
await writeFile(resolve(dist, 'article.html'), template)

const homepageSections = [
  ['Pregnancy wellness services', 'Explore Garbh Sanskar coaching, prenatal yoga, pregnancy nutrition, psychological support, mental wellness and pregnancy guidance. Compare the services and choose the support you need.'],
  ['Support through your pregnancy journey', 'The Garbhika journey follows preparation, the first, second and third trimesters, birth preparation and postpartum. Find resources for each stage. Bring your questions to an expert.'],
  ['Meet the experts', 'Browse Garbhika’s expert directory to see areas of expertise, languages and offered services. Choose a service and book a consultation when you are ready.'],
  ['Resources and community', 'Explore pregnancy guides, find answers to common questions and read stories from the Garbhika community. Contact our team if you need help choosing a service.'],
]

function pageContent(route, title, description) {
  const heading = route === '/' ? 'Pregnancy wellness and support for expecting mothers' : title.split(' | ')[0]
  const sections = route === '/' ? homepageSections
    : route === '/faqs/' ? FAQ_GROUPS.flatMap(group => group.items).map(([q, a]) => [q, plainAnswer(a)])
      : []
  const links = Object.entries(pages)
    .filter(([path]) => path !== route && (route === '/' || !/^\/services\/.+/.test(path) || route.startsWith('/services/')))
    .map(([path, [name]]) => `<li><a href="${path}">${escape(path === '/' ? 'Home' : name.split(' | ')[0])}</a></li>`)
    .join('\n')
  return `<div style="display:none" aria-hidden="true"><main><h1>${escape(heading)}</h1><p>${escape(description)}</p>
    ${sections.map(([name, body]) => `<section><h2>${escape(name)}</h2><p>${escape(body)}</p></section>`).join('\n')}
    <nav aria-label="Explore Garbhika"><h2>${escape(heading)}: related pages</h2><ul>${links}</ul></nav>
  </main></div>`
}

for (const [route, [title, description]] of Object.entries(pages)) {
  const canonical = `${siteUrl}${route}`
  const schema = route === '/faqs/' ? `<script id="faq-page-schema" type="application/ld+json">${JSON.stringify(faqPageSchema())}</script>` : ''
  const tags = [
    `<meta name="description" content="${escape(description)}">`,
    `<link rel="canonical" href="${canonical}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:image" content="${shareImage}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    schema,
  ].filter(Boolean).join('\n    ')
  const html = template.replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`).replace('</head>', `    ${tags}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${pageContent(route, title, description)}</div>`)
  const output = route === '/' ? resolve(dist, 'index.html') : resolve(dist, route.slice(1), 'index.html')
  await mkdir(dirname(output), { recursive: true })
  await writeFile(output, html)
}

console.log(`Generated SEO entry files for ${Object.keys(pages).length} routes.`)

await writeFile(
  resolve(dist, 'sitemap-pages.json'),
  JSON.stringify({ paths: Object.keys(pages) }) + '\n',
  'utf8',
)

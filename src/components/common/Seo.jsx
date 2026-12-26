import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { faqPageSchema } from '../../data/faqPage.js'
import { pages, shareImage, siteUrl } from '../../data/seo.js'

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector)
  if (!element) { element = document.createElement('meta'); document.head.appendChild(element) }
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value))
}

// Reachable pages that are deliberately kept out of search and the sitemap.
const unlistedTitles = { '/refund-policy/': 'Refund Policy | Garbhika' }

/** Writes the title, description and search tags of the page being shown. */
export function applyMeta({ title, description, path, image = shareImage, index = true }) {
  const canonicalUrl = `${siteUrl}${path}`
  const imageUrl = new URL(image, siteUrl).href
  document.title = title
  upsertMeta('meta[name="robots"]', { name: 'robots', content: index ? 'index,follow' : 'noindex,nofollow' })
  upsertMeta('meta[name="description"]', { name: 'description', content: description })
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title })
  upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description })
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl })
  upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: imageUrl })
  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!index) canonical?.remove()
  else {
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl
  }
}

// Single blog posts, terms and help articles set their own details once they have loaded.
const ARTICLE = /^\/(blog|glossary|knowledge-base)\/[^/]+\/$/

export default function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const normalized = pathname === '/' ? '/' : `${pathname.replace(/\/+$/, '')}/`
    if (!ARTICLE.test(normalized)) {
      const isPublic = Object.hasOwn(pages, normalized)
      const [title, description] = pages[normalized] || [unlistedTitles[normalized] || 'Garbhika', 'Pregnancy wellness, education and support from Garbhika.']
      applyMeta({ title, description, path: normalized, index: isPublic })
    }
    const existing = document.getElementById('faq-page-schema')
    if (normalized === '/faqs/') {
      const script = existing || document.createElement('script')
      script.id = 'faq-page-schema'; script.type = 'application/ld+json'
      script.textContent = JSON.stringify(faqPageSchema())
      if (!existing) document.head.appendChild(script)
    } else existing?.remove()
  }, [pathname])
  return null
}

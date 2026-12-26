// The light formatting used by blogs, glossary and knowledge base articles.
// Pure functions (no React), so they can be tested on their own. Nothing is ever treated as HTML.
//
//   ## Heading          ### Smaller heading
//   - bullet            1. numbered
//   > highlighted note  (a blank line starts a new paragraph)
//   **bold**            *italic*            [text](/page or https://…)

const INLINE = /\*\*([^*\n]+)\*\*|\*([^*\n]+)\*|\[([^\]\n]+)\]\(([^()\s]+)\)/g

/** Only web, email and same-site links are turned into links. */
export const safeHref = url => /^(https?:\/\/|mailto:)/i.test(url) || /^\/(?![/\\])/.test(url)

export function parseInline(text) {
  const parts = []
  let last = 0
  for (const match of String(text).matchAll(INLINE)) {
    const [whole, bold, italic, label, href] = match
    if (label !== undefined && !safeHref(href)) continue
    if (match.index > last) parts.push({ type: 'text', text: text.slice(last, match.index) })
    if (bold !== undefined) parts.push({ type: 'strong', children: parseInline(bold) })
    else if (italic !== undefined) parts.push({ type: 'em', children: parseInline(italic) })
    else parts.push({ type: 'link', href, children: parseInline(label) })
    last = match.index + whole.length
  }
  if (last < text.length) parts.push({ type: 'text', text: text.slice(last) })
  return parts
}

export const anchor = text => String(text).toLowerCase().replace(/[^\p{L}\p{N}\p{M}]+/gu, '-').replace(/^-+|-+$/g, '') || 'section'

const LINE = [
  ['h3', /^###\s+(.*)$/],
  ['h2', /^##?\s+(.*)$/],
  ['ul', /^[-•]\s+(.*)$/],
  ['ol', /^\d{1,2}[.)]\s+(.*)$/],
  ['quote', /^>\s?(.*)$/],
]

export function parseBlocks(source) {
  const blocks = [], used = new Map()
  let open = null
  for (const raw of String(source || '').replace(/\r\n?/g, '\n').split('\n')) {
    const line = raw.trim()
    if (!line) { open = null; continue }
    const [type, match] = LINE.map(([name, pattern]) => [name, line.match(pattern)]).find(([, found]) => found) || ['p', [line, line]]
    const text = match[1].trim()
    if (type === 'h2' || type === 'h3') {
      const base = anchor(text), n = (used.get(base) || 0) + 1
      used.set(base, n)
      blocks.push({ type, text, id: n > 1 ? `${base}-${n}` : base })
      open = null
    } else if (type === 'ul' || type === 'ol') {
      if (open?.type !== type) blocks.push(open = { type, items: [] })
      open.items.push(text)
    } else if (open?.type === type) open.text += ' ' + text
    else if (text) blocks.push(open = { type, text })
  }
  return blocks
}

/** Headings for the "On this page" list. */
export const headingsOf = source => parseBlocks(source).filter(block => block.type === 'h2')
  .map(({ id, text }) => ({ id, text: text.replace(/\*+|\[|\]\([^)]*\)/g, '') }))

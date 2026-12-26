import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { LEGAL_DOCS } from '../src/data/legal.js'
import { pages } from '../src/data/seo.js'
import { FAQ_PER_PAGE, FAQ_ROUTES, normalizeQuestion, pageFaq } from '../src/data/pageFaqs.js'

const source = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')

test('each policy has its own route and no draft placeholders', () => {
  const app = source('src/App.jsx')
  assert.deepEqual(Object.values(LEGAL_DOCS).map(d => d.path), ['/privacy-policy', '/terms-of-service', '/refund-policy'])
  for (const doc of Object.values(LEGAL_DOCS)) {
    assert.ok(app.includes(`path="${doc.path}"`), doc.path)
    const text = [doc.title, doc.intro, ...doc.sections.flatMap(s => [s.h, s.p])].join(" ")
    assert.doesNotMatch(text, /\[|\]|OWNER|TODO|DRAFT/, doc.path)
  }
})

test('an unpublished policy is not linked or listed for search', () => {
  for (const doc of Object.values(LEGAL_DOCS).filter(d => !d.published)) {
    assert.equal(pages[doc.path + '/'], undefined, doc.path)
    assert.doesNotMatch(source('src/ui/Footer.jsx'), /doc=refund|refund-policy/)
    assert.doesNotMatch(source('vercel.json'), new RegExp(doc.path))
  }
})

test('a page never asks the same question twice', () => {
  assert.ok(FAQ_ROUTES.length > 0)
  for (const route of FAQ_ROUTES) {
    const faq = pageFaq(route)
    assert.ok(faq && faq.title, route)
    assert.equal(faq.items.length, FAQ_PER_PAGE, route)
    const questions = faq.items.map(([q]) => normalizeQuestion(q))
    assert.equal(new Set(questions).size, questions.length, route)
    assert.ok(faq.items.every(([q, a]) => q && a), route)
  }
})

test('route matching ignores trailing slashes, and account pages have no FAQ', () => {
  assert.deepEqual(pageFaq('/services'), pageFaq('/services/'))
  assert.deepEqual(pageFaq('/join-as-expert'), pageFaq('/join-as-expert/'))
  for (const route of ['/login', '/signup', '/privacy-policy', '/terms-of-service', '/refund-policy']) {
    assert.equal(pageFaq(route), null, route)
  }
})

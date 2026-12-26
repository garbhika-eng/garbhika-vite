import test from 'node:test'
import assert from 'node:assert/strict'
import { headingsOf, parseBlocks, parseInline, safeHref } from '../src/content/markup.js'
import { pages } from '../src/data/seo.js'
import { readFileSync } from 'node:fs'

test('article formatting gives headings, lists, notes and paragraphs', () => {
  const blocks = parseBlocks('## Start\r\nfirst line\nsecond line\n\n- one\n- two\n\n1. a\n2. b\n> take care\n### Start')
  assert.deepEqual(blocks.map(b => b.type), ['h2', 'p', 'ul', 'ol', 'quote', 'h3'])
  assert.equal(blocks[1].text, 'first line second line')
  assert.deepEqual(blocks[2].items, ['one', 'two'])
  assert.notEqual(blocks[0].id, blocks[5].id)
  assert.deepEqual(headingsOf('## **Bold** [link](/x)\n\ntext'), [{ id: 'bold-link-x', text: 'Bold link' }])
})

test('only safe addresses become links, and markup is never treated as HTML', () => {
  for (const url of ['/contact-us/', 'https://example.org', 'mailto:a@b.co']) assert.ok(safeHref(url), url)
  for (const url of ['javascript:alert(1)', 'data:text/html,x', '//evil.example', '/\\evil.example', 'vbscript:x', ' javascript:x']) assert.equal(safeHref(url), false, url)
  assert.equal(parseInline('[x](javascript:alert)').some(p => p.type === 'link'), false)
  assert.deepEqual(parseInline('<img src=x onerror=1>'), [{ type: 'text', text: '<img src=x onerror=1>' }])
})

test('the three new sections are listed for search engines and served by the host', () => {
  const rewrites = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url))).rewrites
  for (const path of ['/blog/', '/glossary/', '/knowledge-base/']) {
    assert.ok(pages[path], path)
    assert.ok(rewrites.some(r => r.destination === path + 'index.html'), path)
  }
})

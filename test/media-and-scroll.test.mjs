import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { GALLERY, RAILS, MOSAICS, PORTRAITS, PHASE_PHOTOS, SERVICE_IMAGE, NUTRITION_TABLE, YOGA_GUIDE, pickPhotos, sizeOf, responsive } from '../src/redesign/media.js'
import { scrollAction } from '../src/components/routing/scrollPolicy.js'

// Reads the pixel size from a WebP header (VP8, VP8L or VP8X).
function webpSize(file) {
  const b = readFileSync(new URL('../public' + file, import.meta.url))
  const kind = b.toString('ascii', 12, 16)
  if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]
  if (kind === 'VP8L') { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)] }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]
}

test('every declared photo exists and has the declared size', () => {
  for (const p of [...GALLERY, ...PORTRAITS, NUTRITION_TABLE, YOGA_GUIDE]) {
    assert.ok(existsSync(new URL('../public' + p.file, import.meta.url)), p.file)
    assert.deepEqual(webpSize(p.file), [p.w, p.h], p.file)
    assert.deepEqual(sizeOf(p.file), { width: p.w, height: p.h }, p.file)
  }
})
test('gallery sources are native 3:2 landscape', () => {
  assert.equal(GALLERY.length, 29)
  assert.equal(new Set(GALLERY.map(p => p.file)).size, GALLERY.length)
  assert.equal(GALLERY.filter(p => p.file.includes('/new-photos/landscape-3x2/')).length, 16)
  for (const p of GALLERY) assert.equal(p.w / p.h, 1.5)
})
test('journey phases use four different native 2:3 portraits', () => {
  assert.equal(new Set(PHASE_PHOTOS.map(p => p.file)).size, 4)
  for (const p of PHASE_PHOTOS) assert.equal(p.w / p.h, 2 / 3, p.file)
  assert.match(PHASE_PHOTOS[0].file, /19-phase-preconception/)
})
test('rails hold 6 to 8 and mosaics 5 distinct approved photos, never the same one twice on a page', () => {
  const approved = new Set(GALLERY.map(p => p.name))
  for (const [sets, min, max] of [[RAILS, 6, 8], [MOSAICS, 5, 5]]) for (const [page, names] of Object.entries(sets)) {
    assert.ok(names.length >= min && names.length <= max, page)
    assert.equal(new Set(names).size, names.length, page)
    assert.ok(names.every(n => approved.has(n)), page)
  }
  for (const [page, names] of Object.entries(MOSAICS)) assert.ok(names.every(n => !RAILS[page]?.includes(n)), page)
  // A service page shows its own photo in the hero, so its gallery must not repeat it.
  for (const [slug, name] of Object.entries(SERVICE_IMAGE)) assert.ok(!RAILS[slug].includes(name), slug)
})
test('photo selection is deterministic and distinct', () => {
  const a = pickPhotos('book', 4, [], RAILS.book)
  assert.deepEqual(a, pickPhotos('book', 4, [], RAILS.book))
  assert.equal(new Set(a.map(p => p.file)).size, 4)
  assert.ok(a.every(p => !RAILS.book.includes(p.name)))
})
test('scroll policy: new public pages start at the top; history, anchors and workspaces are respected', () => {
  const at = (type, pathname, hash = '') => scrollAction({ type, pathname, hash })
  assert.equal(at('PUSH', '/experts/'), 'top')
  assert.equal(at('REPLACE', '/experts/'), 'top')
  assert.equal(at('PUSH', '/pregnancy-journey/', '#birth'), 'anchor')
  assert.equal(at('POP', '/experts/'), 'keep')
  assert.equal(at('PUSH', '/dashboard/messages'), 'keep')
})
test('every large photo has a 768px copy for phones', () => {
  for (const p of GALLERY) {
    const set = responsive(p.file)
    assert.equal(set.srcSet, `${p.file.replace('.webp', '-768.webp')} 768w, ${p.file} 1536w`, p.file)
    assert.deepEqual(webpSize(p.file.replace('.webp', '-768.webp')), [768, 512], p.file)
  }
  assert.deepEqual(responsive('/garbhika-home/motherhood-stages.webp'), {})
  assert.deepEqual(responsive('/api/experts/photos/1'), {})
})
test('every photo the code offers a phone copy of has both files (run scripts/make-photo-copies.py)', () => {
  const inCode = readdirSync(new URL('../src', import.meta.url), { recursive: true })
    .filter(file => /\.(jsx?|css)$/.test(file)).flatMap(file => readFileSync(new URL('../src/' + file, import.meta.url), 'utf8').match(/\/garbhika-home\/[a-z0-9/_-]+\.webp/g) || [])
  const photos = [...new Set([...inCode, ...[...GALLERY, ...PORTRAITS, NUTRITION_TABLE, YOGA_GUIDE].map(p => p.file)])]
  let checked = 0
  for (const file of photos) {
    const set = responsive(file)
    if (!set.srcSet) continue
    checked++
    for (const part of set.srcSet.split(', ')) {
      const [path, width] = part.split(' ')
      assert.ok(existsSync(new URL('../public' + path, import.meta.url)), path)
      assert.equal(webpSize(path)[0], parseInt(width), path)
    }
  }
  assert.ok(checked >= 29, `only ${checked} photos checked`)
})

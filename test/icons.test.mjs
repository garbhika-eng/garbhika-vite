import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join, extname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const included = new Set(readFileSync(join(root, 'public/fonts/material-symbols-ui.txt'), 'utf8').split('\n').filter(Boolean))

const sources = dir => readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
  ? sources(join(dir, entry.name))
  : ['.js', '.jsx'].includes(extname(entry.name)) ? [readFileSync(join(dir, entry.name), 'utf8')] : [])

test('every icon used in the code is in the trimmed icon font (run scripts/subset-icons.py after adding one)', () => {
  const patterns = [
    /material-symbols-outlined[^<>]*>\s*\{\s*["']([a-z][a-z0-9_]+)["']\s*\}\s*</g, // {"check"}
    /material-symbols-outlined[^<>]*>\s*([a-z][a-z0-9_]+)\s*</g, // plain text
    /\bicon(?:Name)?\s*[:=]\s*\{?\s*["']([a-z][a-z0-9_]+)["']/g,
  ]
  const used = new Set()
  for (const code of sources(join(root, 'src'))) for (const pattern of patterns) for (const match of code.matchAll(pattern)) used.add(match[1])
  assert.ok(used.size > 50, `found only ${used.size} icons: the patterns no longer match the code`)
  assert.deepEqual([...used].filter(name => !included.has(name)).sort(), [])
})

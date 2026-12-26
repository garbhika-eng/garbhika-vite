// Admin > Content: write and publish blog posts, glossary terms and knowledge base articles.
import { useEffect, useRef, useState } from 'react'
import { get, mediaUrl, post } from '../api/client.js'
import { call } from './api.js'
import RichText from '../content/RichText.jsx'
import { GALLERY } from '../redesign/media.js'
import { Badge, Card, CareIcon, CellText, ConfirmButton, DateCell, Field, Modal, Pager, Status, Table, useData } from './ui.jsx'
import '../content/content.css'
import './admin-content.css'

const KINDS = {
  blog: { tab: 'Blogs', one: 'blog post', address: 'blog', title: 'Title', summary: 'Short summary', make: 'New blog post' },
  glossary: { tab: 'Glossary', one: 'word', address: 'glossary', title: 'Word or term', summary: 'Definition', make: 'New word' },
  kb: { tab: 'Knowledge base', one: 'help article', address: 'knowledge-base', title: 'Title', summary: 'Short summary', make: 'New help article' },
}
const EMPTY = { title: '', slug: '', summary: '', body: '', category: '', tags: '', author: '', cover: '', coverAlt: '', order: 0, status: 'draft' }
const MAX_IMAGE = 5 * 1024 * 1024
const viewPath = (type, slug) => `/${KINDS[type].address}/${slug}/`

const readFile = file => new Promise((resolve, reject) => {
  const reader = new FileReader()
  reader.onload = () => resolve(String(reader.result).split(',')[1] || '')
  reader.onerror = () => reject(new Error('That file could not be read.'))
  reader.readAsDataURL(file)
})

// Each button wraps the selected words, or starts the chosen lines, with the matching mark.
const TOOLS = [
  ['format_h2', 'Heading', { line: '## ' }],
  ['title', 'Smaller heading', { line: '### ' }],
  ['format_bold', 'Bold', { wrap: ['**', '**'], sample: 'bold words' }],
  ['format_italic', 'Italic', { wrap: ['*', '*'], sample: 'italic words' }],
  ['format_list_bulleted', 'Bulleted list', { line: '- ' }],
  ['format_list_numbered', 'Numbered list', { line: '1. ' }],
  ['link', 'Link', { wrap: ['[', '](/contact-us/)'], sample: 'words to link' }],
  ['format_quote', 'Highlighted note', { line: '> ' }],
]

export function applyMark(value, start, end, { line, wrap, sample }) {
  if (line) {
    const from = value.lastIndexOf('\n', start - 1) + 1
    const chosen = value.slice(from, end) || 'Text'
    const marked = chosen.split('\n').map(text => text.trim() ? line + text.replace(/^(#{1,3}\s|[-•]\s|\d{1,2}[.)]\s|>\s?)/, '') : text).join('\n')
    return { value: value.slice(0, from) + marked + value.slice(Math.max(end, from)), start: from + marked.length, end: from + marked.length }
  }
  const chosen = value.slice(start, end) || sample
  return { value: value.slice(0, start) + wrap[0] + chosen + wrap[1] + value.slice(end), start: start + wrap[0].length, end: start + wrap[0].length + chosen.length }
}

function BodyEditor({ value, onChange, disabled }) {
  const [preview, setPreview] = useState(false)
  const box = useRef(null)
  const use = tool => {
    const el = box.current
    const next = applyMark(value, el.selectionStart, el.selectionEnd, tool)
    onChange(next.value)
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(next.start, next.end) })
  }
  return <div className="ac-editor">
    <div className="ac-editor-bar">
      <div className="care-filter-group" role="group" aria-label="Write or preview">
        <button type="button" aria-pressed={!preview} onClick={() => setPreview(false)}>Write</button>
        <button type="button" aria-pressed={preview} onClick={() => setPreview(true)}>Preview</button>
      </div>
      {!preview && !disabled && <div className="ac-tools" role="group" aria-label="Formatting">
        {TOOLS.map(([icon, label, tool]) => <button type="button" key={label} title={label} aria-label={label} onClick={() => use(tool)}><CareIcon>{icon}</CareIcon></button>)}
      </div>}
    </div>
    {preview
      ? <div className="ac-preview cx-body">{value.trim() ? <RichText source={value} /> : <p className="care-subtle">Nothing to preview yet.</p>}</div>
      : <textarea ref={box} value={value} onChange={e => onChange(e.target.value)} disabled={disabled} rows={18} maxLength={40000} aria-label="Article text"
          placeholder={'## A heading\n\nWrite your paragraphs here. Leave an empty line between them.\n\n- A bullet point'} />}
  </div>
}

function CoverPicker({ value, onChange, disabled }) {
  const [library, setLibrary] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState('')
  const upload = async event => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setError('')
    if (file.size > MAX_IMAGE) return setError('The photo must be 5 MB or smaller.')
    setBusy(true)
    try {
      const { url } = await post('/admin/care/content/images', { name: file.name, mime: file.type, base64: await readFile(file) })
      onChange(url)
    } catch (e) { setError(e.message) } finally { setBusy(false) }
  }
  return <div className="ac-cover">
    <span className="ac-label">Cover photo</span>
    {value ? <img src={mediaUrl(value)} alt="Chosen cover" /> : <div className="ac-cover-empty"><CareIcon>image</CareIcon><span>No photo chosen</span></div>}
    {!disabled && <div className="care-actions">
      <button type="button" onClick={() => setLibrary(true)}>Choose from library</button>
      <label className="ac-upload">{busy ? 'Uploading…' : 'Upload a photo'}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} disabled={busy} /></label>
      {value && <button type="button" onClick={() => onChange('')}>Remove</button>}
    </div>}
    {error && <p role="alert" className="care-error">{error}</p>}
    {library && <Modal title="Photo library" wide close={() => setLibrary(false)}>
      <div className="ac-library">
        {GALLERY.map(picture => <button type="button" key={picture.file} aria-pressed={value === picture.file} onClick={() => { onChange(picture.file, picture.alt); setLibrary(false) }}>
          <img src={picture.file} alt={picture.alt} loading="lazy" width="320" height="213" />
        </button>)}
      </div>
    </Modal>}
  </div>
}

function Editor({ type, item, categories, canManage, onClose, onSaved }) {
  const kind = KINDS[type]
  const start = () => ({ ...EMPTY, author: type === 'blog' ? 'Garbhika Editorial Team' : '', ...item, tags: (item?.tags || []).join(', ') })
  const [form, setForm] = useState(start)
  const [saved, setSaved] = useState(() => JSON.stringify(start()))
  const [busy, setBusy] = useState(''), [error, setError] = useState(''), [done, setDone] = useState(''), [leaving, setLeaving] = useState(false)
  const dirty = JSON.stringify(form) !== saved
  const published = form.status === 'published'
  const change = (key, value) => { setDone(''); setForm(current => ({ ...current, [key]: value })) }

  // Closing the tab with unsaved writing asks first.
  useEffect(() => {
    if (!dirty) return undefined
    const warn = event => { event.preventDefault(); event.returnValue = '' }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const save = async (status, message) => {
    setBusy(status); setError(''); setDone('')
    const { _id, ...fields } = form
    const body = { type, title: fields.title, slug: fields.slug, summary: fields.summary, body: fields.body, category: fields.category, tags: fields.tags, author: fields.author, cover: fields.cover, coverAlt: fields.coverAlt, order: Number(fields.order) || 0, status }
    try {
      const result = _id ? await call(`/admin/care/content/${_id}`, body, 'PATCH') : await post('/admin/care/content', body)
      const next = { ...EMPTY, ...result.item, tags: result.item.tags.join(', ') }
      setForm(next); setSaved(JSON.stringify(next)); setDone(message); onSaved()
    } catch (e) { setError(e.message) } finally { setBusy('') }
  }
  const submit = event => {
    event.preventDefault()
    if (!busy) save(published ? 'published' : 'draft', published ? 'Changes are live.' : 'Draft saved. It is not on the website yet.')
  }

  return <Card title={form._id ? `Edit ${kind.one}` : kind.make} className="ac-editor-card"
    action={<button type="button" className="care-text-action" onClick={() => dirty ? setLeaving(true) : onClose()}><CareIcon>arrow_back</CareIcon>Back to list</button>}>
    {leaving && <div className="care-confirm" role="alertdialog" aria-label="Unsaved changes">
      <span>You have changes that are not saved.</span>
      <button type="button" className="primary" onClick={() => setLeaving(false)}>Keep editing</button>
      <button type="button" onClick={onClose}>Discard changes</button>
    </div>}
    <form className="care-form ac-form" onSubmit={submit}>
      <div className="ac-main">
        <Field label={kind.title} value={form.title} onChange={e => change('title', e.target.value)} required minLength={2} maxLength={140} disabled={!canManage} />
        <Field label={`${kind.summary} (${form.summary.length}/300)`}>
          <textarea value={form.summary} onChange={e => change('summary', e.target.value)} rows={3} maxLength={300} disabled={!canManage} />
        </Field>
        <div>
          <span className="ac-label">{type === 'glossary' ? 'More detail (optional)' : 'Article'}</span>
          <BodyEditor value={form.body} onChange={value => change('body', value)} disabled={!canManage} />
        </div>
      </div>
      <div className="ac-side">
        <p className="ac-status"><Badge>{published ? 'Published' : 'Draft'}</Badge>
          {published && form._id && <a href={viewPath(type, form.slug)} target="_blank" rel="noopener noreferrer">View on website</a>}</p>
        <Field label={type === 'glossary' ? 'Group' : type === 'kb' ? 'Topic' : 'Category'} value={form.category} list="ac-categories" maxLength={60} disabled={!canManage} onChange={e => change('category', e.target.value)} />
        <datalist id="ac-categories">{categories.map(c => <option key={c.name} value={c.name} />)}</datalist>
        {type === 'blog' && <>
          <Field label="Author" value={form.author} maxLength={80} disabled={!canManage} onChange={e => change('author', e.target.value)} />
          <Field label="Tags (comma separated)" value={form.tags} disabled={!canManage} onChange={e => change('tags', e.target.value)} />
          <CoverPicker value={form.cover} disabled={!canManage} onChange={(url, alt) => { change('cover', url); change('coverAlt', alt || '') }} />
          {form.cover && <Field label="Photo description (for screen readers)" value={form.coverAlt} maxLength={160} disabled={!canManage} onChange={e => change('coverAlt', e.target.value)} />}
        </>}
        {type === 'kb' && <Field label="Position in the list (0 comes first)" type="number" min="0" max="9999" value={form.order} disabled={!canManage} onChange={e => change('order', e.target.value)} />}
        <Field label="Web address" value={form.slug} maxLength={80} placeholder="Made from the title" disabled={!canManage} onChange={e => change('slug', e.target.value)} />
        <p className="care-subtle ac-address">{viewPath(type, form.slug || '…')}</p>
      </div>
      <div className="ac-actions">
        {error && <p role="alert" className="care-error">{error}</p>}
        {done && <p role="status" className="ac-done">{done}</p>}
        {canManage && <div className="care-actions">
          {!published && <button type="button" className="primary" disabled={!!busy} onClick={() => save('published', 'Published. It is now on the website.')}>{busy === 'published' ? 'Please wait…' : 'Publish'}</button>}
          <button type="submit" className={published ? 'primary' : undefined} disabled={!!busy}>{published ? 'Save changes' : 'Save draft'}</button>
          {published && <button type="button" disabled={!!busy} onClick={() => save('draft', 'Unpublished. It is no longer on the website.')}>Unpublish</button>}
          {form._id && <ConfirmButton label="Delete" question="Delete this for good?" confirmLabel="Delete" onConfirm={async () => { await call(`/admin/care/content/${form._id}`, {}, 'DELETE'); onSaved(); onClose() }} />}
        </div>}
      </div>
    </form>
  </Card>
}

export default function AdminContent({ canManage }) {
  const [type, setType] = useState('blog'), [status, setStatus] = useState(''), [page, setPage] = useState(1)
  const [search, setSearch] = useState(''), [term, setTerm] = useState('')
  const [editing, setEditing] = useState(null), [openError, setOpenError] = useState(''), [starter, setStarter] = useState({ busy: false, message: '' })
  useEffect(() => { const timer = setTimeout(() => { if (search.trim() !== term) { setTerm(search.trim()); setPage(1) } }, 300); return () => clearTimeout(timer) }, [search, term])
  const query = new URLSearchParams({ type, page, ...(status ? { status } : {}), ...(term ? { q: term } : {}) })
  const r = useData(`/admin/care/content?${query}`, 0, { keep: true })
  const kind = KINDS[type]

  const open = async row => {
    setOpenError('')
    try { const { item } = await get(`/admin/care/content/${row._id}`); setEditing({ item }) }
    catch (e) { setOpenError(e.message) }
  }
  const addStarter = async () => {
    setStarter({ busy: true, message: '' })
    try {
      const { added } = await post('/admin/care/content/starter', {})
      setStarter({ busy: false, message: added ? `${added} articles added and published. Please read them and edit what you like.` : 'All starter articles are already there.' })
      r.reload()
    } catch (e) { setStarter({ busy: false, message: e.message }) }
  }

  if (editing) return <Editor key={editing.item?._id || 'new'} type={type} item={editing.item} categories={r.data?.categories || []} canManage={canManage}
    onClose={() => setEditing(null)} onSaved={r.reload} />

  const totals = r.data?.totals || {}
  const everything = Object.values(totals).reduce((sum, n) => sum + n, 0)
  return <div className="care-stack">
    <div className="care-filter-group ac-tabs" role="group" aria-label="Kind of content">
      {Object.entries(KINDS).map(([key, value]) => <button type="button" key={key} aria-pressed={type === key}
        onClick={() => { setType(key); setPage(1); setSearch(''); setTerm(''); setStatus('') }}>
        {value.tab}<span className="care-filter-count">{totals[key] || 0}</span>
      </button>)}
    </div>
    {r.data && canManage && everything === 0 && <Card title="Start with ready-made articles" description={`Adds ${r.data.starter} blog posts, glossary words and help articles and publishes them. You can edit or remove any of them afterwards. Ask a clinician to read the health text.`}>
      <div className="care-actions"><button type="button" className="primary" disabled={starter.busy} onClick={addStarter}>{starter.busy ? 'Adding…' : 'Add starter articles'}</button></div>
    </Card>}
    {starter.message && <p role="status" className="ac-done">{starter.message}</p>}
    <Card title={kind.tab} className="care-record-card ac-list" action={canManage && <button type="button" className="primary" onClick={() => setEditing({})}><CareIcon>add</CareIcon>{kind.make}</button>}>
      <div className="ac-filters">
        <Field label="Search" type="search" placeholder={`Find a ${kind.one}`} value={search} onChange={e => setSearch(e.target.value)} />
        <Field label="Show">
          <select value={status} onChange={e => { setStatus(e.target.value); setPage(1) }}>
            <option value="">Everything</option><option value="published">Published</option><option value="draft">Drafts</option>
          </select>
        </Field>
      </div>
      {openError && <p role="alert" className="care-error">{openError}</p>}
      <Status resource={r}>{data => <>
        <Table label={kind.tab} items={data.items} onOpen={open} empty={term || status ? 'Nothing matches.' : `No ${kind.one} yet.`}
          columns={[
            ['title', kind.title, row => <button type="button" className="care-name-link" onClick={() => open(row)}><CellText detail={row.summary}>{row.title}</CellText></button>],
            ['category', type === 'kb' ? 'Topic' : type === 'glossary' ? 'Group' : 'Category'],
            ['status', 'Status', row => <Badge>{row.status === 'published' ? 'Published' : 'Draft'}</Badge>],
            ['updatedAt', 'Last changed', row => <DateCell value={row.updatedAt} />],
            ...(type === 'kb' ? [['helpful', 'Found helpful', row => row.helpfulYes + row.helpfulNo ? `${row.helpfulYes} of ${row.helpfulYes + row.helpfulNo}` : '—']] : []),
          ]}
          actions={row => <>
            <button type="button" onClick={() => open(row)}>{canManage ? 'Edit' : 'Open'}</button>
            {row.status === 'published' && <a className="ac-view" href={viewPath(type, row.slug)} target="_blank" rel="noopener noreferrer">View</a>}
          </>} />
        <Pager page={page} limit={data.limit} total={data.total} onPage={setPage} />
      </>}</Status>
    </Card>
  </div>
}

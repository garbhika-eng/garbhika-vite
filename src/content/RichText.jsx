import { Link } from 'react-router-dom'
import { parseBlocks, parseInline } from './markup.js'

const inline = parts => parts.map((part, i) => {
  if (part.type === 'strong') return <strong key={i}>{inline(part.children)}</strong>
  if (part.type === 'em') return <em key={i}>{inline(part.children)}</em>
  if (part.type === 'link') return part.href.startsWith('/')
    ? <Link key={i} to={part.href}>{inline(part.children)}</Link>
    : <a key={i} href={part.href} target="_blank" rel="noopener noreferrer">{inline(part.children)}</a>
  return part.text
})
const Inline = ({ text }) => inline(parseInline(text))

/** Renders article text written with the light formatting in markup.js. */
export default function RichText({ source }) {
  return <div className="cx-rich">{parseBlocks(source).map((block, i) => {
    if (block.type === 'h2') return <h2 key={i} id={block.id}><Inline text={block.text} /></h2>
    if (block.type === 'h3') return <h3 key={i} id={block.id}><Inline text={block.text} /></h3>
    if (block.type === 'ul' || block.type === 'ol') {
      const List = block.type
      return <List key={i}>{block.items.map((item, n) => <li key={n}><Inline text={item} /></li>)}</List>
    }
    if (block.type === 'quote') return <blockquote key={i}><Inline text={block.text} /></blockquote>
    return <p key={i}><Inline text={block.text} /></p>
  })}</div>
}

import { Link, useLocation } from 'react-router-dom'
import { pageContent } from '../../data/pageContent.js'
import './page-content.css'

const Item = ({ item }) => <>
  <span className="material-symbols-outlined pc-icon" aria-hidden="true">{item.icon}</span>
  <h3>{item.title}</h3>
  <p>{item.text}</p>
</>

function Body({ section }) {
  const { type, p, items, groups, columns, rows, note } = section
  if (type === 'cards') return <ul className="pc-cards">{items.map(item => <li key={item.title}>
    {item.href ? <Link className="pc-card pc-linked" to={item.href}><Item item={item} /></Link> : <div className="pc-card"><Item item={item} /></div>}
  </li>)}</ul>
  if (type === 'steps') return <ol className="pc-steps">{items.map((item, i) => <li key={item.title}>
    <b aria-hidden="true">{i + 1}</b><h3>{item.title}</h3><p>{item.text}</p>
  </li>)}</ol>
  if (type === 'list') return <div className="pc-groups">{groups.map(group => <div className="pc-group" key={group.title}>
    <h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
  </div>)}</div>
  if (type === 'table') return <div className="pc-table" role="region" aria-label={section.heading} tabIndex={0}><table>
    <thead><tr>{columns.map((column, i) => column ? <th scope="col" key={column}>{column}</th> : <td key={i} />)}</tr></thead>
    <tbody>{rows.map(row => <tr key={row[0]}>{row.map((cell, i) => i ? <td key={i} data-label={columns[i]}>{cell}</td> : <th scope="row" key={i}>{cell}</th>)}</tr>)}</tbody>
  </table></div>
  if (type === 'alert') return <>
    <ul className="pc-warnings">{items.map(item => <li key={item}>{item}</li>)}</ul>
    {note && <p className="pc-note"><strong>{note}</strong></p>}
  </>
  return <div className="pc-text">{p.map(text => <p key={text}>{text}</p>)}</div>
}

/** The extra sections for the current page, written in src/data/pageContent.js. */
export default function PageContent() {
  const { pathname } = useLocation()
  const route = pathname.replace(/\/+$/, '')
  const sections = pageContent[route] || pageContent[route + '/']
  if (!sections) return null
  return <div className="pc" role="region" aria-label="Guides for this page">{sections.map(section => <section className={`pc-section pc-type-${section.type}`} key={section.heading}>
    <h2>{section.heading}</h2>
    {section.intro && <p className="pc-intro">{section.intro}</p>}
    <Body section={section} />
    {section.links && <p className="pc-links">{section.links.map(([label, href]) => <Link key={href} to={href}>{label} <span aria-hidden="true">→</span></Link>)}</p>}
  </section>)}</div>
}

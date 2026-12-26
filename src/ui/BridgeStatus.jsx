import { L } from '../i18n/Locale.jsx'
import { loadBridge } from './bridge.js'

export function BridgeStatus({logic:c}){const s=c.state;return <>{s._error&&<div className="zip-status zip-error" role="alert">{s._error}<L as="button" onClick={()=>{c.setState({_error:''});loadBridge(c,c.props.uiName)}}>Retry</L><L as="button" aria-label="Dismiss error" onClick={()=>c.setState({_error:''})}>✕</L></div>}{s._busy&&<div className="zip-status" role="status">Saving…</div>}{!s._busy&&!s._error&&s._notice&&<div className="zip-status" role="status">{s._notice}<L as="button" onClick={()=>c.setState({_notice:''})}>Close</L></div>}</>}

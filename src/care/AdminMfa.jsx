import { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import { post } from '../api/client.js'
import { signedIn } from '../features/auth/authSlice.js'
import './mfa.css'

export function SetupKey({ secret, url }) {
  const [copied, setCopied] = useState(false)
  return <div className="mfa-key">
    <p>In your authenticator app (Google Authenticator, Microsoft Authenticator, 1Password or similar), choose <strong>Enter a setup key</strong> and use:</p>
    <code translate="no">{secret.match(/.{1,4}/g).join(' ')}</code>
    <div className="mfa-row">
      <button type="button" className="mfa-link" onClick={async () => { try { await navigator.clipboard.writeText(secret); setCopied(true) } catch { setCopied(false) } }}>{copied ? 'Copied' : 'Copy key'}</button>
      <a className="mfa-link" href={url}>Open in authenticator app</a>
    </div>
    <p className="mfa-note">Account name: your Garbhika email or username · Type: time-based</p>
  </div>
}

export function RecoveryCodes({ codes, onDone, label = 'I have saved these codes' }) {
  const text = codes.join('\n')
  const save = () => {
    const url = URL.createObjectURL(new Blob([`Garbhika recovery codes (each works once)\n\n${text}\n`], { type: 'text/plain' }))
    const link = document.createElement('a')
    link.href = url; link.download = 'garbhika-recovery-codes.txt'; link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return <div className="mfa-key">
    <p><strong>Save these recovery codes now.</strong> Each one signs you in once if you lose your phone. They are not shown again.</p>
    <ul className="mfa-codes" translate="no">{codes.map(code => <li key={code}><code>{code}</code></li>)}</ul>
    <button type="button" className="mfa-link" onClick={save}>Download as a text file</button>
    <button type="button" className="mfa-primary" onClick={onDone}>{label}</button>
  </div>
}

// The second sign-in step. Administrators set up the app here the first time; anyone who has it on enters a code.
export default function AdminMfa({ challenge, mode, onDone, onCancel }) {
  const dispatch = useDispatch()
  const [setup, setSetup] = useState(null), [value, setValue] = useState(''), [recovery, setRecovery] = useState(false)
  const [busy, setBusy] = useState(false), [error, setError] = useState(''), [session, setSession] = useState(null)
  const started = useRef(false)
  const enrol = mode === 'enroll'

  useEffect(() => {
    if (!enrol || started.current) return
    started.current = true
    post('/auth/mfa/enroll/start', { challenge }).then(setSetup).catch(e => setError(e.message))
  }, [enrol, challenge])

  function finish(data) {
    dispatch(signedIn(data))
    onDone(data.user)
  }
  async function submit(event) {
    event.preventDefault()
    if (busy) return
    setBusy(true); setError('')
    try {
      const data = await post(enrol ? '/auth/mfa/enroll/confirm' : '/auth/mfa/verify', { challenge, ...(recovery ? { recoveryCode: value } : { code: value.replace(/\s/g, '') }) })
      if (data.recoveryCodes) setSession(data)
      else finish(data)
    } catch (e) {
      setError(e.message)
      setValue('')
    } finally { setBusy(false) }
  }

  return <main className="mfa-page">
    <section className="mfa-card" aria-labelledby="mfa-title">
      <h1 id="mfa-title">{session ? 'Recovery codes' : enrol ? 'Set up two-step sign-in' : 'Enter your code'}</h1>
      {session ? <RecoveryCodes codes={session.recoveryCodes} onDone={() => finish(session)} label="I have saved them, continue"/> : <>
        {enrol && (setup ? <SetupKey secret={setup.secret} url={setup.otpauthUrl}/> : !error && <p role="status">Preparing your key…</p>)}
        <form onSubmit={submit}>
          <label>{recovery ? 'Recovery code' : '6-digit code from your authenticator app'}
            <input key={recovery ? 'recovery' : 'code'} value={value} onChange={e => setValue(e.target.value)} autoFocus={!enrol} required
              inputMode={recovery ? 'text' : 'numeric'} autoComplete="one-time-code" maxLength={recovery ? 14 : 7} placeholder={recovery ? 'XXXXX-XXXXX' : '123456'}/>
          </label>
          {error && <p role="alert" className="mfa-error">{error}</p>}
          <button type="submit" className="mfa-primary" disabled={busy || (enrol && !setup)}>{busy ? 'Checking…' : enrol ? 'Turn on and continue' : 'Continue'}</button>
        </form>
        {!enrol && <button type="button" className="mfa-link" onClick={() => { setRecovery(!recovery); setValue(''); setError('') }}>{recovery ? 'Use my authenticator app' : 'I lost my phone: use a recovery code'}</button>}
        <button type="button" className="mfa-link" onClick={onCancel}>Back to sign in</button>
      </>}
    </section>
  </main>
}

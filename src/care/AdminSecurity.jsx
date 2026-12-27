import { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import { get, post, setReauthHandler, setSessionToken } from '../api/client.js'
import { signedIn, logout } from '../features/auth/authSlice.js'
import { L } from '../i18n/Locale.jsx'
import { Card, Field, ActionForm, Modal, Empty, Table, fmt } from './ui.jsx'
import { SetupKey, RecoveryCodes } from './AdminMfa.jsx'
import './mfa.css'

// Appears when the server asks an administrator to confirm it's them before a sensitive action.
export function ReauthDialog() {
  const [method, setMethod] = useState(null)
  const pending = useRef(null)
  useEffect(() => {
    setReauthHandler(wanted => {
      if (!pending.current) {
        let resolve
        const promise = new Promise(done => { resolve = done })
        pending.current = { promise, resolve }
        setMethod(wanted)
      }
      return pending.current.promise
    })
    return () => { setReauthHandler(null); pending.current?.resolve(false); pending.current = null }
  }, [])
  if (!method) return null
  const answer = confirmed => { pending.current?.resolve(confirmed); pending.current = null; setMethod(null) }
  return <Modal title="Confirm it’s you" close={() => answer(false)}>
    <L as="p">This action changes money or access, so please confirm your sign-in.</L>
    <ActionForm label="Confirm" onSubmit={async form => {
      const data = await post('/auth/reauth', method === 'code' ? { code: String(form.get('code')).replace(/\s/g, '') } : { password: form.get('password') })
      setSessionToken(data.token)
      answer(true)
    }}>
      {method === 'code'
        ? <Field label="6-digit code from your authenticator app" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={7} required/>
        : <Field label="Your password" name="password" type="password" autoComplete="current-password" required/>}
    </ActionForm>
  </Modal>
}

export function TwoStepCard() {
  const dispatch = useDispatch()
  const [turningOff, setTurningOff] = useState(false)
  const [status, setStatus] = useState(null), [setup, setSetup] = useState(null), [codes, setCodes] = useState(null), [error, setError] = useState('')
  const load = () => get('/auth/mfa/status').then(setStatus).catch(e => setError(e.message))
  useEffect(() => { load() }, [])
  if (error) return <Card title="Two-step sign-in"><p role="alert" className="care-error">{error}</p></Card>
  if (!status) return <Card title="Two-step sign-in"><L as="p" role="status">Loading…</L></Card>
  return <Card title="Two-step sign-in">
    {codes ? <RecoveryCodes codes={codes} onDone={() => { setCodes(null); load() }}/> : setup ? <>
      <SetupKey secret={setup.secret} url={setup.otpauthUrl}/>
      <ActionForm label="Turn on" onSubmit={async form => {
        const data = await post('/auth/mfa/setup/confirm', { code: String(form.get('code')).replace(/\s/g, '') })
        dispatch(signedIn(data))
        setSetup(null)
        setCodes(data.recoveryCodes)
      }}>
        <Field label="Code shown by the app for this new key" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={7} required/>
      </ActionForm>
    </> : status.enabled ? <>
      <L as="p">On. Recovery codes left: {status.recoveryCodesLeft}</L>
      <h3 className="mfa-subhead"><L>Move to a new phone</L></h3>
      <ActionForm label="Get a new key" onSubmit={async form => setSetup(await post('/auth/mfa/setup', { code: String(form.get('code')).replace(/\s/g, '') }))}>
        <Field label="Current authenticator code" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={7} required/>
      </ActionForm>
      <h3 className="mfa-subhead"><L>Replace recovery codes</L></h3>
      <ActionForm label="Create new codes" onSubmit={async form => setCodes((await post('/auth/mfa/recovery-codes', { code: String(form.get('code')).replace(/\s/g, '') })).recoveryCodes)}>
        <Field label="Current authenticator code" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={7} required/>
      </ActionForm>
      {!status.required && <>
        <h3 className="mfa-subhead"><L>Turn off</L></h3>
        {turningOff ? <ActionForm label="Turn off and sign out" onSubmit={async form => {
          const value = String(form.get('code')).trim()
          await post('/auth/mfa/disable', /^\d{3}\s?\d{3}$/.test(value) ? { code: value.replace(/\s/g, '') } : { recoveryCode: value })
          dispatch(logout())
        }}>
          <Field label="Authenticator code or recovery code" name="code" autoComplete="one-time-code" maxLength={14} required/>
        </ActionForm> : <button type="button" onClick={() => setTurningOff(true)}><L>Turn off two-step sign-in</L></button>}
      </>}
    </> : <>
      <L as="p">Off. Add an authenticator app so a stolen password is not enough to sign in to your account.</L>
      <L as="p" className="care-subtle">If you sign in with Google, set a password first with “Forgot password” on the sign-in page.</L>
      <ActionForm label="Set up" onSubmit={async form => setSetup(await post('/auth/mfa/setup', { password: form.get('password') }))}>
        <Field label="Your password" name="password" type="password" autoComplete="current-password" required/>
      </ActionForm>
    </>}
  </Card>
}

const eventLabels = {
  'auth.login': 'Customer or expert sign-in', 'auth.admin_password': 'Admin password step', 'auth.admin_login': 'Admin sign-in',
  'auth.logout': 'Signed out', 'auth.register': 'Account created', 'auth.password_changed': 'Password changed',
  'auth.password_reset': 'Password reset', 'auth.password_reset_requested': 'Password reset requested',
  'mfa.enrolled': 'Authenticator added', 'mfa.failed': 'Wrong authenticator code', 'mfa.recovery_used': 'Recovery code used',
  'mfa.reset': 'Authenticator reset', 'session.refresh_reuse': 'Old session token replayed', 'session.reauth': 'Confirmed identity',
  'access.denied': 'Access refused', 'rate_limit.exceeded': 'Too many requests', 'token.rejected': 'Altered or forged token',
  'webhook.rejected': 'Unsigned webhook refused', 'data.export': 'Personal data exported', 'file.download': 'Private file opened',
  'upload.malware_detected': 'Infected upload blocked', 'admin.permissions_changed': 'Staff access changed', 'admin.account_status': 'Account status changed',
}

function SecurityEvents() {
  const [data, setData] = useState(null), [page, setPage] = useState(1), [error, setError] = useState('')
  useEffect(() => { get('/admin/security-events?page=' + page).then(setData).catch(e => setError(e.message)) }, [page])
  return <Card title="Security events">
    {error ? <p role="alert" className="care-error">{error}</p> : !data ? <L as="p" role="status">Loading…</L> : !data.items.length ? <Empty>No events yet.</Empty> : <>
      <Table label="Security events" items={data.items} columns={[
        ['createdAt', 'Time', row => fmt(row.createdAt)], ['event', 'Event', row => eventLabels[row.event] || row.event],
        ['result', 'Result'], ['ip', 'Network address'],
      ]}/>
      <div className="care-actions">
        <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)}><L>Newer</L></button>
        <button type="button" disabled={page * data.limit >= data.total} onClick={() => setPage(page + 1)}><L>Older</L></button>
      </div>
    </>}
  </Card>
}

export function AdminSecurity({ role }) {
  return <>
    <TwoStepCard/>
    {role === 'superadmin' && <SecurityEvents/>}
  </>
}

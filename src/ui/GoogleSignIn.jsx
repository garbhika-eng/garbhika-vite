import { useEffect, useRef, useState } from 'react'
import { get } from '../api/client.js'

let scriptPromise
function loadGoogle() {
  if (window.google?.accounts?.id) return Promise.resolve(window.google.accounts.id)
  scriptPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.onload = () => {
      const google = window.google?.accounts?.id
      if (google) resolve(google)
      else reject(new Error('Google sign-in failed to load.'))
    }
    script.onerror = () => reject(new Error('Google sign-in failed to load.'))
    document.head.append(script)
  })
  return scriptPromise
}

export default function GoogleSignIn({ onCredential, mode }) {
  const container = useRef(null)
  const callback = useRef(onCredential)
  const busy = useRef(false)
  const [ready, setReady] = useState(false)
  const [pendingCredential, setPendingCredential] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const activeMount = useRef(false)
  const [error, setError] = useState('')
  useEffect(() => { callback.current = onCredential }, [onCredential])

  async function submit(credential, acceptTerms = false) {
    if (busy.current) return
    busy.current = true
    setSubmitting(true)
    setError('')
    try {
      await callback.current(credential, mode, acceptTerms)
    } catch (failure) {
      if (activeMount.current) {
        setError(failure?.message || 'Google sign-in failed. Use your email and password.')
        setPendingCredential(null)
      }
    } finally {
      busy.current = false
      if (activeMount.current) setSubmitting(false)
    }
  }

  useEffect(() => {
    activeMount.current = true
    let active = true
    const element = container.current
    async function renderButton() {
      const { clientId } = await get('/auth/google/config')
      if (!active || !clientId) return
      const google = await loadGoogle()
      if (!active) return
      google.initialize({
        client_id: clientId,
        callback: ({ credential }) => {
          if (!active || busy.current) return
          if (mode === 'signup') {
            setError('')
            setPendingCredential(credential)
          } else {
            void submit(credential)
          }
        },
      })
      google.renderButton(element, {
        theme: 'outline',
        size: 'large',
        text: mode === 'signup' ? 'signup_with' : 'signin_with',
        width: Math.min(element.clientWidth || 400, 400),
      })
      setReady(true)
    }
    renderButton().catch(() => {
      if (active) setError('Google sign-in is temporarily unavailable. Use your email and password.')
    })
    return () => {
      active = false
      activeMount.current = false
      element.replaceChildren()
    }
  }, [])

  return <div>
    <div ref={container} hidden={Boolean(pendingCredential)} />
    {pendingCredential && <div>
      <p>To create your account, accept the <a href="/terms-of-service/" target="_blank" rel="noopener noreferrer">Terms</a> and <a href="/privacy-policy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.</p>
      <button type="button" disabled={submitting} onClick={() => submit(pendingCredential, true)}>
        {submitting ? 'Creating account…' : 'Accept and create account'}
      </button>
      <button type="button" disabled={submitting} onClick={() => setPendingCredential(null)}>Cancel</button>
    </div>}
    {error && <p role="alert">{error}</p>}
    {ready && <div style={{display: 'flex', alignItems: 'center', gap: 12, margin: '12px 0', color: '#4d444c'}}>
      <hr style={{flex: 1}} />or<hr style={{flex: 1}} />
    </div>}
  </div>
}

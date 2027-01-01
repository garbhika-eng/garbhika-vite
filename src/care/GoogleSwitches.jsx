import { call } from './api.js'
import { Card, ConfirmButton } from './ui.jsx'
import { L } from '../i18n/Locale.jsx'

const switches = [
  { key: 'signIn', name: 'Google sign-in', help: 'The “Continue with Google” button on the log in and sign up pages.' },
  { key: 'meet', name: 'Google Meet', help: 'Experts connect Google Calendar, and their new sessions get a Meet link.' },
]

// The main administrator switches the Google features on and off here. A change applies within seconds.
export default function GoogleSwitches({ google, canChange, onSaved }) {
  async function save(key, on) {
    await call('/admin/care/settings/google', { [key]: on }, 'PUT')
    onSaved()
  }
  return <Card title="Google sign-in and Google Meet" description="Switch these on only after your Google app is published. Until then people see a Google error.">
    {switches.map(({ key, name, help }) => {
      const { on, configured } = google[key]
      return <div className="care-row" key={key}>
        <div><L as="strong">{name}</L> <L className={`care-badge care-badge-${on ? 'positive' : 'muted'}`}>{on ? 'On' : 'Off'}</L></div>
        <L as="p" className="care-subtle">{help}</L>
        {!configured && <L as="p" role="status" className="care-subtle">The Google keys for this are not on the server yet.</L>}
        {canChange && (on || configured) && <div className="care-actions">
          <ConfirmButton
            label={on ? `Switch off ${name}` : `Switch on ${name}`}
            question={on ? `Switch off ${name}?` : `Switch on ${name}? Your Google app must be published.`}
            confirmLabel={on ? 'Yes, switch off' : 'Yes, switch on'}
            keepLabel="Cancel"
            onConfirm={() => save(key, !on)}
          />
        </div>}
      </div>
    })}
    {!google.meet.on && <L as="p" className="care-subtle">While Google Meet is off, sessions use the video call inside your website.</L>}
    {!google.videoConfigured && !google.meet.on && <L as="p" role="alert" className="care-error">The website video call is not set up yet (DAILY_API_KEY), so experts cannot be booked.</L>}
    {!canChange && <L as="p">Only the main administrator can change these.</L>}
  </Card>
}

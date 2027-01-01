// One page for a verified expert: every detail on the account, then everything she can change.
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { L } from '../i18n/Locale.jsx'
import { patch } from '../api/client.js'
import { useData, Status, Card, Badge, Field, ActionForm } from './ui.jsx'
import { ExpertProfileEditor, ExpertServiceEditor } from './Expert.jsx'
import { ApplicationPanel } from './ExpertOnboarding.jsx'
import Preferences from './Preferences.jsx'
import { PasswordCard } from './AccountPassword.jsx'
import { TwoStepCard } from './AdminSecurity.jsx'
import { WorkspaceIcon } from './ExpertWorkspace.jsx'

const serviceNames = { garbh: 'Garbh Sanskar & Coaching', yoga: 'Pregnancy Yoga', nutrition: 'Pregnancy Nutrition', psych: 'Psychological Support', mental: 'Mental Wellness', guidance: 'Pregnancy Guidance', lactation: 'Lactation' }
const sections = [['details', 'My details'], ['edit', 'Edit profile'], ['services', 'Services'], ['documents', 'Documents'], ['security', 'Phone & security']]
const day = value => value ? new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(value)) : ''
const show = id => document.getElementById(`expert-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

function Photo({ photoId, name }) {
  // The photo id is part of the address so a new upload is fetched again.
  const photo = useData(photoId ? `/expert/profile/photo?v=${photoId}` : null)
  const initials = (name || '').replace(/^Dr\.?\s+/i, '').split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase()
  return photo.data
    ? <img className="expert-summary-photo" src={`data:${photo.data.mime};base64,${photo.data.base64}`} alt={name}/>
    : <span className="expert-summary-photo" aria-hidden="true">{initials || 'G'}</span>
}

function Details({ user, profile, phone }) {
  const verification = profile.verification || {}
  const rows = [
    ['Name', user.name],
    ['Email', user.email],
    ['Phone number', phone || <L as="button" type="button" className="care-name-link" onClick={() => show('security')}>Add your number</L>],
    ['Professional title', profile.headline],
    ['City', profile.city],
    ['Languages', profile.languages?.join(', ')],
    ['Years of experience', profile.yearsExp],
    ['Registration', profile.registration],
    ['Services', profile.serviceTypes?.map(type => serviceNames[type] || type).join(', ')],
    ['Rating', profile.reviewCount ? `${profile.rating} / 5 (${profile.reviewCount})` : <L>No reviews yet</L>],
    ['Member since', day(profile.createdAt)],
    ['Verified on', day(verification.reviewedAt)],
    ['Intro call', verification.introCallAt ? day(verification.introCallAt) : <L>Not recorded</L>],
    ['Care coach', <L>{profile.isCoach ? 'Yes' : 'No'}</L>],
    ['About you', profile.bio, true],
  ]
  return <div className="care-facts" data-gm-skip="">
    {rows.map(([label, value, wide]) => <div key={label} className={wide ? 'care-fact-wide' : undefined}>
      <L as="span">{label}</L><strong>{value === 0 || value ? value : '—'}</strong>
    </div>)}
  </div>
}

function ToBeBooked({ readiness, go }) {
  const missing = readiness?.checks?.filter(check => !check.done) || []
  if (!missing.length) return null
  const open = check => check.action === 'calendar' ? go('calendar') : show(check.key === 'service' ? 'services' : check.key === 'credentials' ? 'documents' : 'edit')
  return <Card title="Before mothers can book you">
    <ul className="care-doc-list">
      {missing.map(check => <li key={check.key}>
        <span><L as="strong">{check.label}</L></span>
        {check.action !== null && <L as="button" type="button" onClick={() => open(check)}>{check.action === 'calendar' ? 'Open calendar' : 'Set it up'}</L>}
      </li>)}
    </ul>
  </Card>
}

export function ExpertProfilePage({ user, profileResource, readiness, application, onUpdate, go }) {
  const { hash } = useLocation()
  const preferences = useData('/me/notification-preferences')
  // Bumped after the number is saved, so the notification form reloads it and cannot put the old one back.
  const [phoneVersion, setPhoneVersion] = useState(0)
  const loaded = Boolean(profileResource.data)

  useEffect(() => {
    const target = { '#documents': 'documents', '#services': 'services' }[hash]
    if (!loaded || !target) return
    const timers = [setTimeout(() => show(target), 120), setTimeout(() => show(target), 900)]
    return () => timers.forEach(clearTimeout)
  }, [hash, loaded])

  return <Status resource={profileResource}>{({ profile, services, completion }) => <div className="care-stack expert-profile-page">
    <section className="care-card expert-summary">
      <Photo photoId={profile.photo?.id} name={user.name}/>
      <div className="expert-summary-text">
        <h2>{user.name}</h2>
        {profile.headline && <p>{profile.headline}</p>}
        <div className="care-account-tags">
          <Badge>{profile.verification.status}</Badge>
          {readiness.data && <L className={`care-badge care-badge-${readiness.data.listed ? 'positive' : 'pending'}`}>{readiness.data.listed ? 'Taking bookings' : 'Not taking bookings yet'}</L>}
        </div>
      </div>
    </section>
    <nav className="expert-section-nav" aria-label="Profile sections">
      {sections.map(([id, label]) => <L as="button" type="button" key={id} onClick={() => show(id)}>{label}</L>)}
    </nav>

    <div id="expert-details">
      <Card title="My details">
        <Details user={user} profile={profile} phone={preferences.data?.phone}/>
        <L as="p" className="care-subtle"><WorkspaceIcon className="expert-note-icon">lock</WorkspaceIcon> Your name, registration and services were checked during verification. Email experts@garbhika.com to change them.</L>
      </Card>
    </div>
    <ToBeBooked readiness={readiness.data} go={go}/>
    <div id="expert-edit">
      <Card title="Edit your public profile">
        <ExpertProfileEditor profile={profile} completion={completion} onSave={onUpdate}/>
      </Card>
    </div>
    <div id="expert-services">
      <Card title="Services and prices">
        <ExpertServiceEditor profile={profile} services={services} onSave={onUpdate}/>
      </Card>
    </div>
    <div id="expert-documents">
      <ApplicationPanel resource={application} onUpdate={onUpdate}/>
    </div>
    <div id="expert-security" className="care-stack">
      <Card title="Phone number">
        <Status resource={preferences}>{data => <ActionForm
          key={data.phone || 'none'}
          label="Save phone number"
          onSubmit={form => patch('/me', { name: user.name, phone: form.get('phone') })}
          onDone={() => { preferences.reload(); setPhoneVersion(version => version + 1) }}
        >
          <Field label="Phone number with country code" name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" defaultValue={data.phone}/>
        </ActionForm>}</Status>
      </Card>
      <Preferences key={phoneVersion}/>
      <PasswordCard role={user.role}/>
      <TwoStepCard/>
    </div>
  </div>}</Status>
}

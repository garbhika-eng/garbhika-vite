import { L } from '../i18n/Locale.jsx'
import { AdminExpertPhoto } from './AdminExpertPhoto.jsx'
import { useData, Status, Card, Badge, Table, DateCell, Field, ActionForm, fmt, readableStatus } from './ui.jsx'
import { useSelector } from 'react-redux'
import { post } from '../api/client.js'

const day = value => value ? new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(value)) : ''
const yesNo = value => value ? 'Yes' : 'No'
const stages = { ttc: 'Trying to conceive', pregnant: 'Pregnant', postpartum: 'After birth' }

// Label and value pairs in two even columns.
function Facts({ rows }) {
  return <div className="care-facts">
    {rows.filter(Boolean).map(([label, value, wide]) => <div key={label} className={wide ? 'care-fact-wide' : undefined}>
      <L as="span">{label}</L>
      <strong>{value === 0 || value ? value : '—'}</strong>
    </div>)}
  </div>
}

function AccountFacts({ account }) {
  return <Card title="Account">
    <Facts rows={[
      ['Name', account.name],
      ['Email', <a href={`mailto:${account.email}`}>{account.email}</a>],
      ['Phone number', account.phone ? <a href={`tel:${account.phone}`}>{account.phone}</a> : <L>Not added</L>],
      ['Email confirmed', <L>{yesNo(account.emailVerified)}</L>],
      ['Joined', account.createdAt && fmt(account.createdAt)],
      ['Last signed in', account.lastLoginAt ? fmt(account.lastLoginAt) : <L>Not recorded</L>],
      ['Terms accepted', account.termsAcceptedAt ? fmt(account.termsAcceptedAt) : <L>Not recorded</L>],
      ['Marketing emails', <L>{yesNo(account.marketingOptIn)}</L>],
    ]}/>
  </Card>
}

function MotherDetails({ mother }) {
  const { consents } = mother
  return <>
    <Card title="Pregnancy and preferences">
      <Facts rows={[
        ['Stage', mother.stage && <L>{stages[mother.stage] || readableStatus(mother.stage)}</L>],
        ['Due date', day(mother.dueDate)],
        mother.babyDob && ['Baby born on', day(mother.babyDob)],
        mother.firstPregnancy !== null && ['First pregnancy', <L>{yesNo(mother.firstPregnancy)}</L>],
        ['Preferred language', mother.language],
        ['Sign-up questions', <L>{mother.profileComplete ? 'Completed' : 'Not completed'}</L>],
        ['Interested in', mother.interests?.map(item => serviceNames[item] || item).join(', '), true],
      ]}/>
    </Card>
    <Card title="Membership and consent">
      <Facts rows={[
        ['Plan', mother.plan && readableStatus(mother.plan)],
        ['Session credits left', mother.credits],
        ['Care coach', mother.coach ? `${mother.coach.name} (${mother.coach.email})` : <L>Not assigned</L>, true],
        ['Terms and privacy', <L>{consents.terms && consents.privacy ? 'Accepted' : 'Not recorded'}</L>],
        ['Health details shared with experts', <L>{yesNo(consents.shareMedical)}</L>],
        ['WhatsApp updates', <L>{yesNo(consents.whatsapp)}</L>],
        mother.deletionAt && ['Account deletion requested for', fmt(mother.deletionAt)],
      ]}/>
    </Card>
  </>
}

function ExpertDetailsCards({ expert }) {
  const v = expert.verification
  return <>
    <Card title="Professional profile">
      <Facts rows={[
        ['Professional title', expert.headline],
        ['Registration', expert.registration],
        ['Years of experience', expert.yearsExp],
        ['City', expert.city],
        ['Languages', expert.languages.join(', ')],
        ['Services offered', expert.serviceTypes.map(type => serviceNames[type] || type).join(', ')],
        ['About', expert.bio, true],
      ]}/>
    </Card>
    <AdminExpertPhoto expertId={expert.profileId} hasPhoto={expert.hasPhoto}/>
    <Card title="Verification">
      <Facts rows={[
        ['Verification status', <Badge>{v.status}</Badge>],
        ['Submitted', v.submittedAt ? fmt(v.submittedAt) : <L>Not submitted</L>],
        ['Reviewed', v.reviewedAt ? fmt(v.reviewedAt) : <L>Not reviewed yet</L>],
        ['Reviewed by', v.reviewedBy],
        ['Intro call', v.introCallAt ? fmt(v.introCallAt) : <L>Not recorded</L>],
        ['Admin note', v.reason],
      ]}/>
      {expert.documents.length > 0 && <ul className="care-doc-list">
        {expert.documents.map((doc, index) => <li key={index}>
          <span><L as="strong">{readableStatus(doc.kind)}</L><small>{doc.name}{doc.expiresOn && ` · ${day(doc.expiresOn)}`}</small></span>
          <Badge>{doc.status}</Badge>
        </li>)}
      </ul>}
    </Card>
    <Card title="Bookings and services">
      <Facts rows={[
        ['Accepting bookings', <L>{yesNo(expert.accepting)}</L>],
        ['Rating', expert.reviewCount ? `${expert.rating} / 5 (${expert.reviewCount})` : <L>No reviews yet</L>],
        ['Platform commission', expert.commissionPct != null ? `${expert.commissionPct}%` : ''],
        ['Care coach', <L>{yesNo(expert.isCoach)}</L>],
        ['Safety on call', <L>{yesNo(expert.safetyOnCall)}</L>],
        ['Profile details still missing', expert.missing.length ? expert.missing.join(', ') : <L>Nothing</L>],
      ]}/>
      {expert.services.length ? <ul className="care-doc-list">
        {expert.services.map(service => <li key={service._id}>
          <span><strong>{service.title}</strong><small>{service.durationMin} min · ₹{service.priceInr}</small></span>
          <Badge>{service.active ? 'active' : 'paused'}</Badge>
        </li>)}
      </ul> : <L as="p" className="care-subtle">No services added yet.</L>}
    </Card>
  </>
}

const serviceNames = { garbh: 'Garbh Sanskar & Coaching', yoga: 'Pregnancy Yoga', nutrition: 'Pregnancy Nutrition', psych: 'Psychological Support', mental: 'Mental Wellness', guidance: 'Pregnancy Guidance', lactation: 'Lactation' }

// Only the owner can do this, for someone who lost both their phone and their recovery codes.
function ResetTwoStep({ account, onDone }) {
  return <Card title="Two-step sign-in" description="This account asks for an authenticator code. Reset it only after you have confirmed who is asking.">
    <ActionForm label="Reset two-step sign-in" onSubmit={form => post(`/admin/users/${account._id}/reset-mfa`, { reason: form.get('reason') })} onDone={onDone}>
      <Field label="Reason" name="reason" required minLength={3} maxLength={500}/>
    </ActionForm>
  </Card>
}

export function AdminAccountDetails({ id, selfId, canManage, onStatusChange }) {
  const details = useData(`/admin/care/users/${id}`)
  const isOwner = useSelector(state => state.auth.user?.role === 'superadmin')
  return <Status resource={details}>{({ account, mother, expert, sessions }) => <div className="care-stack care-account-view">
    <div className="care-account-head">
      <span className="care-person-avatar" aria-hidden="true">{(account.name || '').trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase() || '—'}</span>
      <div>
        <strong>{account.name}</strong>
        <small>{account.email}</small>
        <span className="care-account-tags"><L className="care-badge care-badge-info">{readableStatus(account.role)}</L><Badge>{account.status}</Badge></span>
      </div>
      {canManage && account._id !== selfId && <L as="button" type="button" onClick={() => onStatusChange(account)}>{account.status === 'suspended' ? 'Reactivate account' : 'Suspend account'}</L>}
    </div>
    <AccountFacts account={account}/>
    {isOwner && account.twoStep && <ResetTwoStep account={account} onDone={details.reload}/>}
    {mother && <MotherDetails mother={mother}/>}
    {expert && <ExpertDetailsCards expert={expert}/>}
    {sessions && <Card title="Sessions" description={sessions.total > sessions.items.length ? `Latest ${sessions.items.length} of ${sessions.total}.` : undefined}>
      <Table label="Sessions" items={sessions.items} empty="No sessions booked yet." columns={[
        ['with', account.role === 'expert' ? 'Mother' : 'Expert'],
        ['title', 'Session'],
        ['startAt', 'When', row => <DateCell value={row.startAt || row.date} empty="Awaiting a time"/>],
        ['status', 'Status', row => <Badge>{row.status}</Badge>],
      ]}/>
    </Card>}
    {mother && <L as="p" className="care-subtle">Health records, journals, documents and chats are private to the mother and her care team, so they are not shown here.</L>}
  </div>}</Status>
}

import { completionTitle } from './CompletionNotice.jsx'
import { L, LanguageControl } from '../i18n/Locale.jsx'
import { stopRealtime } from './realtime.js'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { signOut, refreshUser } from '../features/auth/authSlice.js'
import { patch } from '../api/client.js'
import { useData, Status, Card, Modal, ActionForm, Field, Empty, fmt } from './ui.jsx'
import { MotherHome, Sessions, CarePlan, JournalPage, Membership, MotherProfile, LibraryPage } from './Mother.jsx'
import { ExpertToday, ExpertRequests, ExpertBookings, ExpertCalendar, ExpertClients, ExpertEarnings, ExpertReviews, ExpertGroups } from './Expert.jsx'
import { ExpertWorkspace, WorkspaceIcon, getExpertSetup } from './ExpertWorkspace.jsx'
import Messages from './Messages.jsx'
import AdminView from './Admin.jsx'
import { CompleteProfileNotice, needsMotherProfile } from './bookingProfile.jsx'
import Preferences from './Preferences.jsx'
import { ExpertProfilePage } from './ExpertProfilePage.jsx'
import { PasswordCard } from './AccountPassword.jsx'
import { AdminSecurity, ReauthDialog, TwoStepCard } from './AdminSecurity.jsx'
import './workspace.css'

const motherTabs = [
  ['home', 'Home', 'home'], ['sessions', 'Sessions', 'event'], ['plan', 'Care plan', 'assignment'],
  ['messages', 'Messages', 'chat'], ['journal', 'Journal', 'menu_book'], ['library', 'Library & community', 'local_library'],
  ['billing', 'Membership', 'credit_card'], ['profile', 'Profile', 'badge'], ['account', 'Account & security', 'shield_person'],
]
const expertSetupTabs = [
  ['verification', 'Get verified', 'task_alt'], ['profile', 'Profile', 'badge'], ['account', 'Account & security', 'shield_person'],
]
const expertWorkTabs = [
  ['today', 'Today', 'dashboard'], ['requests', 'Requests', 'inbox'], ['bookings', 'Bookings', 'event'],
  ['calendar', 'Calendar', 'calendar_month'], ['clients', 'Clients', 'group'], ['messages', 'Messages', 'chat'],
  ['groups', 'Group sessions', 'diversity_3'], ['earnings', 'Earnings', 'payments'], ['reviews', 'Reviews', 'star'],
]
const expertTabs = [...expertSetupTabs, ...expertWorkTabs]
// Once verified, the three set-up pages become one Profile page at the end of the menu.
const verifiedExpertTabs = [...expertWorkTabs, ['profile', 'Profile', 'badge']]
const adminTabs = [
  ['overview', 'Overview', 'dashboard'], ['experts', 'Expert applications', 'how_to_reg'], ['bookings', 'Bookings', 'event'],
  ['users', 'Users', 'group'], ['payments', 'Payments & refunds', 'payments'], ['payouts', 'Expert payouts', 'account_balance'],
  ['inquiries', 'Inquiries', 'mail'], ['moderation', 'Moderation', 'shield'], ['groups', 'Group sessions', 'diversity_3'],
  ['content', 'Content', 'article'], ['settings', 'Settings', 'tune'], ['audit', 'Audit history', 'history'], ['account', 'Account & security', 'shield_person'],
  ['team', 'Staff access', 'admin_panel_settings'],
]

function WorkspaceNav({ tabs, view, go, pending = false, className, label = 'Workspace navigation' }) {
  return (
    <nav className={className} aria-label={label}>
      {tabs.map(([key, label, icon]) => (
        <button key={key} type="button" className={view === key ? 'active' : ''} aria-current={view === key ? 'page' : undefined} onClick={()=>go(key)}>
          <WorkspaceIcon>{icon}</WorkspaceIcon><L>{label}</L>
          {pending && <WorkspaceIcon className="workspace-lock">visibility</WorkspaceIcon>}
        </button>
      ))}
    </nav>
  )
}

function SetupLink({ setup, active, go }) {
  return (
    <button type="button" className={`workspace-setup-link ${active ? 'active' : ''}`} onClick={()=>go('verification')}>
      <span className="workspace-setup-link-title"><L as="strong">Get verified</L><b>{setup.count}/5</b></span>
      <span className="workspace-setup-track" aria-hidden="true"><span style={{ width: `${setup.count * 20}%` }}/></span>
      <L as="small">{setup.status === 'draft' ? `${5 - setup.count} setup steps remaining` : setup.label}</L>
    </button>
  )
}

export default function Dashboard() {
  const user = useSelector(state=>state.auth.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const [notifications, setNotifications] = useState(false)
  const [more, setMore] = useState(false)
  const admin = ['admin','superadmin','staff'].includes(user?.role)
  const expert = user?.role === 'expert'
  const application = useData(expert ? '/expert/profile/application' : null, 15000)
  const profile = useData(expert ? '/expert/profile' : null, 15000)
  const readiness = useData(expert ? '/expert/profile/booking-readiness' : null, 15000)
  const inbox = useData(user ? '/me/notifications?limit=100' : null, 60000)
  const unread = (inbox.data?.items || []).filter(item => !item.readAt).length


  if (!user) return <Navigate to="/login" replace/>
  const base = admin ? '/admin' : expert ? '/expert' : '/dashboard'
  if (location.pathname !== base && !location.pathname.startsWith(`${base}/`)) return <Navigate to={base} replace/>

  const setup = expert ? getExpertSetup(application.data, profile.data?.profile, readiness.data, user, profile.data?.completion) : null
  const approved = setup?.status === 'approved'
  const requested = location.pathname.split('/')[2]
  // Older links to the set-up pages now lead to the one Profile page.
  if (approved && (application.data || profile.data) && ['verification', 'account'].includes(requested)) return <Navigate to={`/expert/profile${location.hash}`} replace/>

  const tabs = admin ? adminTabs.filter(([key]) => {
    if (user.role !== 'staff') return key !== 'team' || user.role === 'superadmin'
    const grants = new Set(user.adminPermissions || [])
    const required = { overview:['overview.read'], experts:['experts.read','experts.review'], bookings:['bookings.read','bookings.manage'], users:['users.read'], payments:['payments.read','payments.refund'], payouts:['payouts.read'], inquiries:['inquiries.read','inquiries.manage'], moderation:['moderation.read','moderation.manage'], groups:['groups.read','groups.manage'], settings:['settings.read'], audit:['audit.read'], content:['content.read','content.manage'] }
    const implies = { 'experts.review':['experts.read'], 'bookings.manage':['bookings.read'], 'users.manage':['users.read'], 'payments.refund':['payments.read'], 'inquiries.manage':['inquiries.read'], 'moderation.manage':['moderation.read'], 'groups.manage':['groups.read'], 'content.manage':['content.read'] }
    const can = permission => grants.has(permission) || Object.entries(implies).some(([grant, included]) => grants.has(grant) && included.includes(permission))
    return key === 'account' || (required[key] || []).some(can)
  }) : expert ? approved ? verifiedExpertTabs : expertTabs : motherTabs
  const view = tabs.some(([key])=>key === requested) ? requested : expert ? approved ? 'today' : 'verification' : tabs[0][0]
  const title = tabs.find(([key])=>key === view)?.[1]
  const setupView = expert && !approved && ['verification','profile'].includes(view)
  const readOnly = expert && !approved && expertWorkTabs.some(([key])=>key===view)
  const needsCompletion = expert && ['draft','more_info','rejected'].includes(setup.status)
  const workspaceLabel = admin ? 'Admin workspace' : expert ? 'Expert workspace' : 'Mother workspace'
  const date = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' })
  const initials = (user.name || '').replace(/^Dr\.?\s+/i,'').split(/\s+/).filter(Boolean).slice(0,2).map(part=>part[0]).join('').toUpperCase()
  const mobileTabs = expert
    ? approved ? [...expertWorkTabs.slice(0, 2), verifiedExpertTabs.at(-1)] : [expertSetupTabs[0], ...expertWorkTabs.slice(0, 2)]
    : tabs.slice(0, 3)

  function go(key, hash = '') {
    navigate(`${base}/${key}${hash}`)
    setMore(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  async function leave() {
    stopRealtime()
    await dispatch(signOut())
    if (window.location.hostname === 'expert.garbhika.com') {
      window.location.replace('https://garbhika.com/login')
      return
    }
    navigate(admin ? '/admin-login' : '/login')
  }
  function refreshSetup() {
    application.reload()
    profile.reload()
    readiness.reload()
  }

  let content
  if (view === 'account') content = <Account/>
  else if (admin) content = <AdminView key={view} view={view} go={go}/>
  else if (approved && view === 'profile') content = <ExpertProfilePage user={user} profileResource={profile} readiness={readiness} application={application} onUpdate={refreshSetup} go={go}/>
  else if (setupView) content = (
    <ExpertWorkspace key={`${view}${location.hash}`} user={user} profileResource={profile} application={application} setup={setup}
      initialStep={location.hash === '#documents' ? 'documents' : 'profile'} editFullProfile={view === 'profile'} onUpdate={refreshSetup}/>
  )
  else if (expert) content = ({
    today: <ExpertToday go={go} readOnly={readOnly}/>, requests: <ExpertRequests readOnly={readOnly}/>, bookings: <ExpertBookings readOnly={readOnly} go={go}/>, calendar: <ExpertCalendar onSave={readiness.reload} readOnly={readOnly}/>,
    clients: <ExpertClients readOnly={readOnly}/>, messages: <Messages readOnly={readOnly}/>, groups: <ExpertGroups readOnly={readOnly}/>, earnings: <ExpertEarnings/>, reviews: <ExpertReviews readOnly={readOnly}/>,
  })[view]
  else content = ({
    home: <MotherHome go={go}/>, sessions: <Sessions/>, plan: <CarePlan/>, messages: <Messages/>, journal: <JournalPage/>,
    library: <LibraryPage/>, billing: <Membership/>, profile: <MotherProfile/>,
  })[view]

  return (
    <div className={`care-root care-dashboard reference-workspace workspace-role-${admin?'admin':expert?'expert':'mother'}`}>
      <aside className="care-sidebar" aria-label="Workspace menu">
        <Link className="care-brand" to="/">
          <span className="workspace-brand-mark"><WorkspaceIcon>spa</WorkspaceIcon></span>
          <span>Garbhika<L as="small">{workspaceLabel}</L></span>
        </Link>
        {expert && !approved ? (
          <>
            <SetupLink setup={setup} active={view === 'verification'} go={go}/>
            <div className="workspace-nav-group">
              <WorkspaceNav tabs={expertSetupTabs} view={view} go={go} label="Account setup"/>
            </div>
            <div className="workspace-nav-group">
              <L className="workspace-nav-label">Workspace · read only</L>
              <WorkspaceNav tabs={expertWorkTabs} view={view} go={go} pending/>
            </div>
          </>
        ) : (
          <div className="workspace-nav-group">
            <L className="workspace-nav-label">Workspace</L>
            <WorkspaceNav tabs={tabs} view={view} go={go}/>
          </div>
        )}
        <div className="workspace-sidebar-footer">
          <LanguageControl/>
          <div className="workspace-user">
            <span className="workspace-avatar" aria-hidden="true">{initials || 'G'}</span>
            <span className="workspace-user-text"><strong>{user.name}</strong><L as="small">{expert ? setup.label : admin ? 'Administrator' : 'Mother account'}</L></span>
            <L as="button" type="button" aria-label="Sign out" onClick={leave}><WorkspaceIcon>logout</WorkspaceIcon></L>
          </div>
        </div>
      </aside>

      <div className="care-main">
        <header className="care-top">
          <div className="workspace-heading">
            <L as="h1">{title}</L>
            <p>{date}</p>
          </div>
          {expert && <span className={`workspace-pill workspace-header-status ${setup.tone}`}><WorkspaceIcon>{setup.icon}</WorkspaceIcon><L>{setup.label}</L></span>}
          <div className="workspace-header-actions">
            <L as="button" type="button" className="workspace-icon-button care-bell" aria-label={unread ? `Open notifications, ${unread} unread` : 'Open notifications'} onClick={()=>setNotifications(true)}><WorkspaceIcon>notifications</WorkspaceIcon>{unread > 0 && <span className="care-bell-count" aria-hidden="true">{unread > 9 ? '9+' : unread}</span>}</L>
            <L as="button" type="button" className="workspace-icon-button workspace-mobile-menu" aria-label="Open workspace menu" onClick={()=>setMore(true)}><WorkspaceIcon>menu</WorkspaceIcon></L>
          </div>
        </header>
        <main className="workspace-content">
          {needsMotherProfile(user) && <CompleteProfileNotice showLink={view !== 'profile'}/>}
          {readOnly && (
            <section className="workspace-readonly-notice" aria-label="Read-only access">
              <WorkspaceIcon>visibility</WorkspaceIcon>
              <div><L as="strong">Read-only workspace</L><L as="p">You can view your details. Editing opens once you are verified.</L></div>
              <L as="button" type="button" onClick={()=>go('verification')}>View application</L>
            </section>
          )}
          {expert && !setupView && view !== 'profile' && !readOnly && !needsCompletion && profile.data?.completion?.complete === false && (
            <section className="expert-dashboard-notice" role="status">
              <div><L as="strong">{completionTitle(profile.data.completion)}</L><L as="p">{approved ? 'Until then you are not listed and cannot take new appointments. Confirmed appointments are not affected.' : 'This is needed before your profile can be verified.'}</L></div>
              <L as="button" type="button" onClick={()=>go('profile')}>Complete profile</L>
            </section>
          )}
          {needsCompletion && !setupView && !readOnly && (
            <section className="expert-dashboard-notice" role="status">
              <div><L as="strong">Please complete your expert profile</L><L as="p">Add your own photo and professional details, upload the required documents and submit your application for review. You can browse your dashboard while you finish.</L></div>
              <L as="button" type="button" onClick={()=>go('verification', '#documents')}>Complete profile</L>
            </section>
          )}
          <div key={view}>{content}</div>
        </main>
      </div>

      <div className="care-mobile-nav">
        <WorkspaceNav tabs={mobileTabs} view={view} go={go}/>
        <button type="button" onClick={()=>setMore(true)}><WorkspaceIcon>more_horiz</WorkspaceIcon><L>More</L></button>
      </div>
      {more && <Modal title="Your workspace" close={()=>setMore(false)}>
        <div className="care-stack">
          {expert && !approved ? <>
            <WorkspaceNav className="workspace-menu-list" tabs={expertSetupTabs} view={view} go={go}/>
            <L as="small" className="workspace-readonly-menu-label">Read-only workspace</L>
            <WorkspaceNav className="workspace-menu-list" tabs={expertWorkTabs} view={view} go={go} pending/>
          </> : <WorkspaceNav className="workspace-menu-list" tabs={tabs} view={view} go={go}/>}
          <LanguageControl/>
          <Link to="/"><L>Back to website</L></Link>
          <L as="button" type="button" onClick={leave}>Sign out</L>
        </div>
      </Modal>}
      {notifications && <Modal title="Notifications" close={()=>setNotifications(false)}><Notifications role={user.role} onRead={inbox.reload} onOpen={(key, hash)=>{setNotifications(false);go(key, hash)}}/></Modal>}
      {admin && <ReauthDialog/>}
    </div>
  )
}
// Where each notification leads in the signed-in workspace.
function notificationTarget(type='',role) {
 const is=(...starts)=>starts.some(start=>type.startsWith(start))
 if(['admin','superadmin','staff'].includes(role)){
  if(is('chat.safety','community','review'))return ['moderation']
  if(is('credential'))return ['experts','#approved']
  if(is('expert.appli'))return ['experts']
  if(is('booking','session'))return ['bookings']
  if(is('refund'))return ['payments']
  return null
 }
 if(role==='expert'){
  if(is('chat.safety','journal','note.overdue'))return ['today']
  if(is('booking.requested','request.expiring'))return ['requests']
  if(is('booking','session'))return ['bookings']
  if(is('chat'))return ['messages']
  if(is('review'))return ['reviews']
  if(is('payout'))return ['earnings']
  if(is('credential','expert'))return ['verification','#documents']
  if(is('group'))return ['groups']
  return null
 }
 if(is('chat'))return ['messages']
 if(is('booking','session','note','request'))return ['sessions']
 if(is('plan'))return ['plan']
 if(is('group','community'))return ['library']
 if(is('subscription','refund'))return ['billing']
 return null
}
function Notifications({role,onOpen,onRead}){
 const r=useData('/me/notifications?limit=50')
 const read=async n=>{if(n.readAt)return;await patch(`/me/notifications/${n._id}`,{});r.reload();onRead?.()}
 return <Status resource={r}>{d=><>{d.items.map(n=>{const target=notificationTarget(n.type,role);return <div className="care-row" key={n._id}>
  <L as="strong">{n.title}</L><L as="p">{n.body}</L><L as="small">{fmt(n.createdAt)}{n.readAt?'':' · New'}</L>
  <div className="care-actions">
   {target&&<L as="button" type="button" onClick={()=>{read(n).catch(()=>{});onOpen(...target)}}>Open</L>}
   {!n.readAt&&<L as="button" type="button" onClick={()=>read(n).catch(()=>{})}>Mark read</L>}
  </div>
 </div>})}{!d.items.length&&<Empty>You are all caught up.</Empty>}</>}</Status>
}
function Account(){const user=useSelector(s=>s.auth.user),dispatch=useDispatch();return <div className="care-stack"><Card title="Account name">{user.role==='expert'&&user.status==='active'?<><Field name="name" label="Name" defaultValue={user.name} readOnly/><L as="p" className="care-subtle">Your name was checked when you were verified. Email experts@garbhika.com to change it.</L></>:<ActionForm onSubmit={async f=>{await patch('/me',{name:f.get('name')});await dispatch(refreshUser())}}><Field name="name" label="Name" defaultValue={user.name} required minLength={2}/></ActionForm>}</Card><PasswordCard role={user.role}/>{['admin','superadmin','staff'].includes(user.role)?<AdminSecurity role={user.role}/>:<TwoStepCard/>}{user.role==='expert'&&<Preferences/>}</div>}

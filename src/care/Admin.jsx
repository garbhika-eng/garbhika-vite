import { AdminExpertPhoto } from './AdminExpertPhoto.jsx'
import { AdminAccountDetails } from './AdminAccountDetails.jsx'
import { CompletionNotice } from './CompletionNotice.jsx'
import {approvalState} from './verification.js'
import {L} from '../i18n/Locale.jsx'
import {CredentialReview} from './AdvancedCare.jsx'
import { useEffect,useState } from 'react'
import { useLocation } from 'react-router-dom'
import { PolicyTools,CommunityBoard } from './CompletionTools.jsx'
import { useSelector } from 'react-redux'
import { get,post } from '../api/client.js'
import { call,checkout } from './api.js'
import { useData,Status,Card,Field,Select,Toggle,Empty,Badge,Modal,ActionForm,Table,fmt,money,CareIcon,DateCell,CellText,PaymentCell,readableStatus,Pager } from './ui.jsx'
import AdminBookingForm from './AdminBookingForm.jsx'
import AdminContent from './AdminContent.jsx'
import GoogleSwitches from './GoogleSwitches.jsx'
import { DocumentLink } from './Messages.jsx'
const auditActions={
 'expert.application.submitted':'Expert application submitted',
 'credential.submitted':'Credential document submitted',
 'expert.verification':'Expert application reviewed',
 'refund.approved':'Refund approved', 'refund.denied':'Refund declined',
 'refund.after_payout':'Refund reviewed after payout', 'group.review':'Group session reviewed',
 'payout.paid':'Expert payout recorded', 'reported_message.read':'Reported message reviewed',
 'review.moderate':'Review moderated', 'booking.created':'Booking created',
 'booking.completed_by_admin':'Session marked complete', 'expert.settings':'Expert settings changed',
 'care.follow_up':'Urgent check-in followed up', 'reported_message.closed':'Message report closed',
 'user.status':'Account status changed', 'community.moderated':'Community post moderated',
 'booking.cancelled':'Booking cancelled', 'booking.reassigned':'Booking reassigned',
 'content.created':'Article draft created', 'content.updated':'Article edited', 'content.published':'Article published',
 'content.unpublished':'Article unpublished', 'settings.google':'Google sign-in or Meet switched', 'content.deleted':'Article deleted', 'content.starter_added':'Starter articles added',
}
const auditActionLabel=value=>auditActions[value]||String(value||'Activity').split(/[._]+/).filter(Boolean).map(word=>word[0].toUpperCase()+word.slice(1)).join(' ')
const serviceNames={garbh:'Garbh Sanskar & Coaching',yoga:'Pregnancy Yoga',nutrition:'Pregnancy Nutrition',psych:'Psychological Support',mental:'Mental Wellness',guidance:'Pregnancy Guidance',lactation:'Lactation'}
const pagedViews={experts:'/admin/care/experts',bookings:'/admin/care/bookings',users:'/admin/care/users',payments:'/admin/care/payments',inquiries:'/admin/care/inquiries',groups:'/admin/care/groups',payouts:'/admin/care/payouts',audit:'/admin/care/audit'}
export default function AdminView({view,go}) {
 const location=useLocation(),asked=location.hash.slice(1)
 const [modal,setModal]=useState(null),[expertFilter,setExpertFilter]=useState('pending'),[show,setShow]=useState(''),[page,setPage]=useState(1),user=useSelector(s=>s.auth.user)
 const [search,setSearch]=useState(''),[term,setTerm]=useState('')
 useEffect(()=>{const timer=setTimeout(()=>{if(search.trim()!==term){setTerm(search.trim());setPage(1)}},300);return()=>clearTimeout(timer)},[search,term])
 // Links such as /admin/bookings#unavailable open the matching list.
 useEffect(()=>{
  if(view==='experts'&&['pending','approved','changes'].includes(asked)){setExpertFilter(asked);setPage(1)}
  if(view==='bookings'&&['unavailable','unfinished'].includes(asked)){setShow(asked);setPage(1)}
 },[view,asked,location.key])
 let path={team:'/admin/staff',overview:'/admin/care/overview',moderation:'/admin/care/moderation',settings:'/admin/care/settings'}[view]
 if(pagedViews[view]){
  const query=new URLSearchParams({page,limit:25,...(view==='experts'?{group:expertFilter}:{}),...(view==='bookings'&&show?{show}:{}),...(view==='users'&&term?{q:term}:{})})
  path=`${pagedViews[view]}?${query}`
 }
 const r=useData(path,0,{keep:true})
 const grants=new Set(user?.adminPermissions||[])
 const implies={'experts.review':['experts.read'],'bookings.manage':['bookings.read'],'users.manage':['users.read'],'payments.refund':['payments.read'],'inquiries.manage':['inquiries.read'],'moderation.manage':['moderation.read'],'content.manage':['content.read'],'groups.manage':['groups.read']}
 const can=permission=>user?.role!=='staff'||grants.has(permission)||Object.entries(implies).some(([grant,includes])=>grants.has(grant)&&includes.includes(permission))
 const close=()=>setModal(null),done=()=>{close();r.reload()}
 // After a suspension or a verdict, list the booked sessions that now need someone to act.
 const finished=affected=>{if(affected?.length){setModal({type:'affected',items:affected});r.reload()}else done()}
 const showUnavailable=()=>{close();if(view==='bookings'){setShow('unavailable');setPage(1)}else go('bookings','#unavailable')}
 const pager=data=><Pager page={page} limit={25} total={data.total} onPage={setPage}/>
 const openAccount=account=>setModal({type:'accountDetails',accountId:account._id})
 // A mother's or expert's name in any list opens her account.
 const person=(record,fallback)=>can('users.read')&&record?._id?<button type="button" className="care-name-link" translate="no" onClick={()=>openAccount(record)}>{record.name||fallback||'—'}</button>:record?.name||fallback||'—'
 return <><div className={r.loading&&r.data?'care-busy':''}><Status resource={r}>{d=>{
 if(view==='content')return <AdminContent canManage={can('content.manage')}/>
 if(view==='team')return <StaffManagement data={d} reload={r.reload}/>
 if(view==='overview')return <div className="care-stack">
  <div className="care-metrics care-metrics-admin">{[
   ['Active mothers',d.mothers,'group'],['Verified experts',d.experts,'verified',d.expertsOnWebsite===undefined?'':`${d.expertsOnWebsite} shown on the website`],
   ['Sessions',d.sessions,'event'],['Gross payments',money(d.gmv),'payments'],
  ].map(([label,value,icon,note])=><Card key={label} title={label} className="care-metric" action={<span className="care-session-icon"><CareIcon>{icon}</CareIcon></span>}>
   <div className="care-stat">{value??'—'}</div>{note&&<L as="small" className="care-stat-note">{note}</L>}
  </Card>)}</div>
  <Card title="Action queue" className="care-record-card">
   <div className="care-admin-queue">{[
    ['Reported messages',d.reportedMessages,'moderation','','sms_failed'],
    ['Sessions with an unavailable expert',d.affectedSessions,'bookings','#unavailable','person_off'],
    ['Applications waiting for review',d.pendingExperts,'experts','','how_to_reg'],
    ['Documents to review',d.pendingDocuments,'experts','#approved','description'],
    ['Session requests',d.pendingRequests,'bookings','','inbox'],
    ['Sessions not marked complete',d.unfinishedSessions,'bookings','#unfinished','pending_actions'],
    ['Refunds pending',d.refunds,'payments','','payments'],
    ['Reported reviews',d.reportedReviews,'moderation','','flag'],
    ['Reported posts',d.reportedPosts,'moderation','','forum'],
   ].map(([label,count,target,hash,icon])=><button key={label} type="button" onClick={()=>go(target,hash)}>
    <span className="care-session-icon"><CareIcon>{icon}</CareIcon></span>
    <L>{label}</L><strong>{count??'—'}</strong><CareIcon>arrow_forward</CareIcon>
   </button>)}</div>
  </Card>
 </div>
 if(view==='experts'){
  const filters=[['pending','Pending review'],['approved','Verified experts'],['changes','Changes requested / rejected']]
  const statuses={pending:['pending'],approved:['approved'],changes:['more_info','rejected']}
  const rows=d.items.filter(expert=>statuses[expertFilter].includes(expert.verification.status))
  const empty={
   pending:'No applications need a decision.',
   approved:'No verified experts yet.',
   changes:'No changes requested or rejected applications.',
  }
  return <Card title={filters.find(([key])=>key===expertFilter)?.[1]} className="care-record-card">
   <div className="care-record-toolbar">
    <div className="care-filter-group" role="tablist" aria-label="Expert application status">
     {filters.map(([key,label])=><L as="button" type="button" key={key} role="tab" aria-selected={expertFilter===key} onClick={()=>{setExpertFilter(key);setPage(1)}}>
      {label}<span className="care-filter-count">{d.counts?.[key]??0}</span>
     </L>)}
    </div>
   </div>
   <Table label="Expert applications" onOpen={e=>setModal({type:'expertDetails',item:e,canReview:can('experts.review')})} items={rows} empty={r.loading?'Loading…':empty[expertFilter]} columns={[
    ['user','Expert',e=><div className="care-person-cell">
     <span className="care-person-avatar" aria-hidden="true">{(e.user?.name||'').trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase()||'—'}</span>
     <div className="care-cell-text"><L as="button" type="button" className="care-text-action" onClick={()=>setModal({type:'expertDetails',item:e,canReview:can('experts.review')})}>{e.user?.name||'—'}</L>{e.headline&&<small>{e.headline}</small>}</div>
    </div>],
    ['serviceTypes','Selected services',e=>e.serviceTypes?.length?<ul className="care-cell-tags">{e.serviceTypes.map(service=><L as="li" key={service}>{serviceNames[service]||service}</L>)}</ul>:<L className="care-cell-muted">Legacy profile</L>],
    ['city','City'],
    ['status','Verdict',e=><div className="care-cell-text"><Badge>{e.verification.status}</Badge>{e.verification.status==='approved'&&e.verification.documents?.some(doc=>doc.status==='pending')&&<L as="small">Renewal to review</L>}</div>],
    ['reviewedAt','Reviewed',e=>e.verification.reviewedAt?<div className="care-review-cell"><DateCell value={e.verification.reviewedAt}/><small>{e.verification.reviewedBy?.name||e.verification.reviewedBy?.email||'Admin'}</small></div>:<L className="care-cell-muted">Awaiting decision</L>],
    ['reason','Reason',e=>e.verification.reason||'—'],
   ]} actions={e=>!can('experts.review')?null:e.verification.status==='pending'
    ?<L as="button" onClick={()=>setModal({type:'verification',item:e})}>Review credentials</L>
    :<L as="button" onClick={()=>setModal({type:'reopen',item:e})}>Reopen review</L>}/>
   {pager(d)}
  </Card>
 }
 if(view==='bookings'||view==='payments'){
  const isBookings=view==='bookings'
  const title=isBookings?'All bookings':'Payments & refunds'
  const completePayment=async booking=>{
   const config=await get('/care/config')
   await checkout({booking,keyId:config.keyId,mock:config.mockPayments})
   r.reload()
  }
  return <Card title={title} className="care-record-card" action={isBookings&&can('bookings.manage')&&<L as="button" className="primary" onClick={()=>setModal({type:'createBooking'})}><CareIcon>add</CareIcon>Book for a customer</L>}>
   {isBookings&&<div className="care-record-toolbar"><div className="care-filter-group" role="group" aria-label="Filter bookings">
    {[['','All bookings'],['unavailable','Expert unavailable'],['unfinished','Not marked complete']].map(([key,label])=><L as="button" type="button" key={label} aria-pressed={show===key} onClick={()=>{setShow(key);setPage(1)}}>{label}</L>)}
   </div></div>}
   <Table label={title} items={d.items} empty={r.loading?'Loading…':'Nothing here yet.'} columns={[
    ['createdAt','Created',booking=><DateCell value={booking.createdAt}/>],
    ['mother','Mother',booking=><CellText>{person(booking.mother,booking.name)}</CellText>],
    ['expert','Expert',booking=>person(booking.expert,booking.expertName)],
    ['startAt','Session',booking=><DateCell value={booking.startAt||booking.preferredDate} empty="Awaiting a time"/>],
    ['status','Status',booking=><div className="care-cell-text"><Badge>{booking.status}</Badge>{booking.expertUnavailable&&<L as="small">Expert unavailable</L>}</div>],
    ['payment','Payment',booking=><PaymentCell payment={booking.payment}/>],
   ]} actions={booking=>{
    const ended=['confirmed','in_progress'].includes(booking.status)&&booking.endAt&&+new Date(booking.endAt)<=Date.now()
    const options=[
     can('payments.refund')&&booking.payment?.captured&&!booking.payment?.refunded&&['Refund',()=>setModal({type:'refund',item:booking})],
     isBookings&&can('bookings.manage')&&ended&&['Mark complete',()=>setModal({type:'complete',item:booking})],
     isBookings&&can('bookings.manage')&&booking.status==='confirmed'&&!ended&&['Reassign',()=>setModal({type:'reassign',item:booking})],
     isBookings&&can('bookings.manage')&&['held','confirmed','requested','proposed'].includes(booking.status)&&['Cancel appointment',()=>setModal({type:'cancelBooking',item:booking})],
     isBookings&&can('bookings.manage')&&booking.status==='held'&&booking.payment?.kind==='paid'&&!booking.payment?.captured&&['Complete payment',()=>completePayment(booking)],
    ].filter(Boolean)
    if(!options.length)return null
    if(options.length===1)return <L as="button" type="button" onClick={options[0][1]}>{options[0][0]}</L>
    return <details className="care-row-menu" name="booking-actions"><summary><L>Manage</L><CareIcon>expand_more</CareIcon></summary><div>
     {options.map(([label,run])=><L as="button" type="button" key={label} onClick={event=>{
      const disclosure=event.currentTarget.closest('details')
      disclosure.open=false
      disclosure.querySelector('summary')?.focus()
      run()
     }}>{label}</L>)}
    </div></details>
   }}/>
   {pager(d)}
  </Card>
 }
 if(view==='users')return <Card title="Users" className="care-record-card"><div className="care-search"><Field label="Find by name or email" type="search" placeholder="Type a name or email" value={search} onChange={e=>setSearch(e.target.value)}/></div><Table label="Users" onOpen={openAccount} items={d.items} empty={r.loading?'Loading…':term?'No account matches that search.':'Nothing here yet.'} columns={[
  ['name','Name',account=><button type="button" className="care-name-link" translate="no" onClick={()=>openAccount(account)}>{account.name||'—'}</button>],
  ['email','Email'],
  ['role','Role',account=><L>{readableStatus(account.role)}</L>],
  ['status','Status',account=><Badge>{account.status||'active'}</Badge>],
 ]} actions={account=>can('users.manage')&&account._id!==user.id&&<L as="button" onClick={()=>setModal({type:'user',item:account})}>{account.status==='suspended'?'Reactivate':'Suspend'}</L>}/>{pager(d)}</Card>
 if(view==='inquiries')return <Card title="Inquiries"><Table label="Inquiries" items={d.items} columns={[['name','Name'],['email','Email'],['topic','Topic'],['message','Message'],['status','Status',row=><Badge>{row.status}</Badge>]]} actions={x=>can('inquiries.manage')&&<L as="button" onClick={()=>setModal({type:'inquiry',item:x})}>Update status</L>}/>{pager(d)}</Card>
 if(view==='moderation')return <div className="care-stack">
  <Card title="Reported messages">{d.messages.map(x=><div className="care-row" key={x._id}><L as="strong">{x.motherName||'Mother'} ↔ {x.expertName||'Expert'}</L>{x.safetyFlag&&<L as="p" className="care-error">Safety alert: check on the mother first.</L>}<L as="p">Reported {fmt(x.createdAt)}</L><L as="button" onClick={()=>setModal({type:'message',item:x})}>Review reported content</L></div>)}{!d.messages.length&&<Empty>No reported messages.</Empty>}</Card>
  <Card title="Reported reviews">{d.reviews.map(x=><div className="care-row" key={x._id}><L as="strong">{x.mother?.name} → {x.expert?.name}</L><L as="p" translate="no">{x.text}</L><L as="p">Report: {x.reportReason}</L>{can('moderation.manage')&&<L as="button" onClick={()=>setModal({type:'review',item:x})}>Moderate</L>}</div>)}{!d.reviews.length&&<Empty>No reported reviews.</Empty>}</Card>
  <CommunityBoard admin canDecide={can('moderation.manage')}/>
 </div>
 if(view==='groups')return <Card title="Group sessions"><Table label="Group sessions" items={d.items} columns={[['title','Title'],['host','Expert',g=>g.host?.name],['startAt','Starts',g=><DateCell value={g.startAt}/>],['status','Status',row=><Badge>{row.status}</Badge>],['capacity','Capacity']]} actions={g=>can('groups.manage')&&g.status==='review'&&<L as="button" onClick={()=>setModal({type:'group',item:g})}>Review</L>}/>{pager(d)}</Card>
 if(view==='payouts')return <Card title="Expert payout batches"><Table label="Expert payout batches" items={d.items} columns={[['expert','Expert',p=>p.expert?.name],['gross','Gross',p=>money(p.gross)],['fee','Fee',p=>money(p.fee)],['tds','TDS',p=>money(p.tds)],['net','Net',p=>money(p.net)],['status','Status',row=><Badge>{row.status}</Badge>],['utr','UTR']]} actions={p=>p.status==='pending'&&user.role==='superadmin'&&<L as="button" onClick={()=>setModal({type:'payout',item:p})}>Record bank transfer</L>}/><L as="p" className="care-subtle">Record a completed transfer only after checking bank processing. A UTR is required.</L>{pager(d)}</Card>
if(view==='audit')return <Card title="Audit history"><Table label="Audit history" items={d.items} columns={[['createdAt','Time',a=><DateCell value={a.createdAt}/>],['actorEmail','Actor'],['action','Action',a=>auditActionLabel(a.action)],['resourceId','Target',a=>a.target||'—'],['details','Reason',a=>a.details?.reason||'—']]}/>{pager(d)}</Card>
 if(view==='settings')return <div className="care-stack">{d.google&&<GoogleSwitches google={d.google} canChange={user.role==='superadmin'} onSaved={r.reload}/>}<Card title="Membership policies"><Table items={Object.entries(d.plans).map(([id,p])=>({_id:id,...p}))} columns={[['name','Plan'],['price','Monthly price',p=>money(p.price)],['credits','Session credits']]}/><L as="p">Session credits reset at renewal. Free cancellation is available at least 12 hours before start.</L></Card><Card title="Operational settings">{d.items.map(x=><L as="p" key={x._id}>{x.key}: {typeof x.value==='object'?JSON.stringify(x.value):String(x.value)}</L>)}{user.role==='superadmin'?<ActionForm label="Update setting" onSubmit={f=>call('/admin/care/settings',{key:f.get('key'),value:f.get('value')},'PUT')} onDone={r.reload}><Field label="Setting"><select name="key"><L as="option" value="payoutTdsPct">TDS percentage (set with your accountant)</L><L as="option" value="supportEmail">Support email</L></select></Field><Field name="value" label="Value" required/></ActionForm>:<L as="p">Superadmin access is required to change settings.</L>}</Card><Card title="Care-plan templates">{d.templates.map(t=><L as="p" key={t._id}>{t.title} · {t.category}</L>)}{user.role!=='staff'?<ActionForm label="Add template" onSubmit={f=>post('/admin/care/templates',{title:f.get('title'),category:f.get('category'),frequency:'daily'})} onDone={r.reload}><Field name="title" label="Template task" required/><Field label="Category"><select name="category">{['Nutrition','Movement','Mind'].map(x=><L as="option" key={x}>{x}</L>)}</select></Field></ActionForm>:<L as="p">Administrator access is required to add care-plan templates.</L>}</Card><PolicyTools/></div>
 return null
 }}</Status></div>{modal&&<Modal title={{createBooking:'Book for a customer',expertDetails:'Expert details',accountDetails:'Account details',cancelBooking:'Cancel appointment and refund',verification:'Expert verification',reopen:'Reopen application review',refund:'Issue a refund',reassign:'Reassign session',user:'Update account status',inquiry:'Inquiry status',review:'Review moderation',group:'Group-session approval',payout:'Record completed payout',message:'Reported message review',complete:'Mark session complete',affected:'Sessions that need attention'}[modal.type]} close={close} wide={['expertDetails','verification','accountDetails'].includes(modal.type)} booking={modal.type==='createBooking'}>
 {modal.type==='createBooking'?<AdminBookingForm onDone={done}/>:modal.type==='accountDetails'?<AdminAccountDetails id={modal.accountId} selfId={user.id} canManage={can('users.manage')} onStatusChange={item=>setModal({type:'user',item})}/>:modal.type==='expertDetails'?<ExpertDetails item={modal.item} canReview={modal.canReview} onSaved={done}/>:modal.type==='verification'?<Verification item={modal.item} onDone={finished}/>:modal.type==='reopen'?<ActionForm label="Reopen application review" onDone={done} onSubmit={f=>call(`/admin/experts/${modal.item._id}/verification`,{status:'pending',reason:f.get('reason')},'PATCH')}><L as="p">The previous verdict remains in the audit history. The expert returns to Pending review.</L><Field label="Reason for reopening" name="reason" required minLength={3}/></ActionForm>:modal.type==='message'?<ReportedMessage item={modal.item} canClose={can('moderation.manage')} onDone={done}/>:modal.type==='affected'?<AffectedSessions items={modal.items} onShow={can('bookings.read')?showUnavailable:null}/>:<ActionForm key={modal.type} label="Confirm action" onDone={modal.type==='user'?undefined:done} onSubmit={f=>{
 const x=modal.item,reason=f.get('reason')
 if(modal.type==='refund')return post(`/admin/bookings/${x._id}/refund`,{fraction:Number(f.get('fraction')),reason})
 if(modal.type==='cancelBooking')return post(`/admin/bookings/${x._id}/cancel`,{reason})
 if(modal.type==='reassign')return post(`/admin/bookings/${x._id}/reassign`,{serviceId:f.get('serviceId'),reason})
 if(modal.type==='user')return call(`/admin/users/${x._id}/status`,{status:x.status==='suspended'?'active':'suspended',reason},'PATCH').then(result=>finished(result.affected))
 if(modal.type==='complete')return post(`/admin/bookings/${x._id}/complete`,{reason})
 if(modal.type==='inquiry')return call(`/admin/care/inquiries/${x._id}`,{status:f.get('status')},'PATCH')
 if(modal.type==='review')return call(`/admin/reviews/${x._id}`,{status:f.get('status'),reason},'PATCH')
 if(modal.type==='group')return call(`/admin/care/groups/${x._id}`,{status:f.get('status'),reason},'PATCH')
 if(modal.type==='payout')return post(`/admin/payouts/${x._id}/mark-paid`,{utr:f.get('utr')})
 }}>
 {modal.type==='complete'&&<L as="p">Use this when the session happened but the expert has not closed it.</L>}
 {modal.type==='user'&&modal.item.status!=='suspended'&&<L as="p">The account is signed out and cannot sign in until you reactivate it.</L>}
 {modal.type==='cancelBooking'&&<L as="p">Admin cancellation cancels the appointment and issues a full refund when payment has been captured.</L>}
 {modal.type==='refund'&&<><L as="p">{money(modal.item.payment.amount)} · {modal.item.name}</L><Field label="Refund"><select name="fraction"><L as="option" value="1">Full refund / credit back</L><L as="option" value="0.5">50% refund</L></select></Field></>}
 {modal.type==='reassign'&&<ReplacementServices/>}
 {modal.type==='inquiry'&&<Field label="Status"><select name="status" defaultValue={modal.item.status}>{['new','in_progress','resolved'].map(s=><L as="option" key={s}>{s}</L>)}</select></Field>}
 {modal.type==='review'&&<Field label="Decision"><select name="status"><L as="option" value="visible">Keep review</L><L as="option" value="removed">Remove review</L></select></Field>}
 {modal.type==='group'&&<Field label="Decision"><select name="status"><L as="option" value="live">Approve & publish</L><L as="option" value="rejected">Reject</L></select></Field>}
 {modal.type==='payout'?<Field label="Bank transfer UTR" name="utr" minLength={5} required/>:modal.type!=='inquiry'&&<Field label="Reason" name="reason" required minLength={3}/>}
 </ActionForm>}
 </Modal>}</>
}
function AffectedSessions({items,onShow}){
 return <div className="care-stack">
  <L as="p">These booked sessions have no available expert. The mothers have been told. Reassign or cancel each one.</L>
  {items.map(b=><div className="care-row" key={b._id}><L as="strong">{b.motherName}</L><L as="p">{b.startAt?fmt(b.startAt):'Awaiting a time'} · {readableStatus(b.status)}</L></div>)}
  {onShow&&<L as="button" type="button" className="primary" onClick={onShow}>Open these in Bookings</L>}
 </div>
}
function ExpertSettings({item,onSaved}){
 const user=useSelector(state=>state.auth.user),superadmin=user?.role==='superadmin',approved=item.verification?.status==='approved'
 return <Card title="Account settings" description="Changing these does not reopen the application review.">
  <ActionForm label="Save settings" onDone={onSaved} onSubmit={f=>call(`/admin/experts/${item._id}/settings`,{
   ...(superadmin?{commissionPct:Number(f.get('commissionPct')),isCoach:f.get('isCoach')==='on'}:{}),
   ...(approved?{safetyOnCall:f.get('safetyOnCall')==='on'}:{}),
   introCallDone:f.get('introCallDone')==='on',
   reason:f.get('reason'),
  },'PATCH')}>
   <label><input type="checkbox" name="introCallDone" defaultChecked={Boolean(item.verification?.introCallAt||item.verification?.checks?.[3])}/> <L>Intro call completed</L></label>
   {approved&&<label><input type="checkbox" name="safetyOnCall" defaultChecked={Boolean(item.safetyOnCall)}/> <L>On call for safety alerts (sees the names and contact details of mothers in flagged chats)</L></label>}
   {superadmin&&<>
    <label><input type="checkbox" name="isCoach" defaultChecked={Boolean(item.isCoach)}/> <L>Assign as a coach</L></label>
    <Field label="Commission"><select name="commissionPct" defaultValue={item.commissionPct||20}><L as="option" value="20">20% standard</L><L as="option" value="15">15% founding expert</L></select></Field>
   </>}
   <Field label="Reason for the change" name="reason"/>
  </ActionForm>
 </Card>
}
function ExpertDetails({item,canReview=true,onSaved}){
 const status=item.verification?.status||'unknown',services=(item.serviceTypes||[]).map(x=>serviceNames[x]||x)
 return <div className="care-stack expert-details-view">
  <Card title="Professional profile">
   <div className="verification-summary">
    <div><span>Name</span><strong>{item.user?.name||'—'}</strong></div>
    <div><span>Email</span><strong>{item.user?.email||'—'}</strong></div>
    <div><span>Account status</span><strong>{item.user?.status||'—'}</strong></div>
    <div><span>Professional role</span><strong>{item.headline||'—'}</strong></div>
    <div><span>Registration</span><strong>{item.registration||'—'}</strong></div>
    <div><span>Experience</span><strong>{Number(item.yearsExp)||0} years</strong></div>
    <div><span>City</span><strong>{item.city||'—'}</strong></div>
    <div><span>Languages</span><strong>{item.languages?.join(', ')||'—'}</strong></div>
    <div><span>Application status</span><strong><Badge>{status}</Badge></strong></div>
    <div><span>Booking status</span><strong>{item.accepting?'Accepting bookings':'Not accepting bookings'}</strong></div>
    <div className="verification-summary-wide"><span>Services selected</span><strong>{services.join(', ')||'Legacy profile'}</strong></div>
   </div>
   {item.bio&&<div className="expert-details-bio"><span>Professional background</span><p>{item.bio}</p></div>}
   <CompletionNotice completion={item.completion}/>
  </Card>
  <AdminExpertPhoto expertId={item._id} hasPhoto={Boolean(item.photo?.id)} canRemove={canReview}/>
  {canReview&&<ExpertSettings item={item} onSaved={onSaved}/>}
  {canReview ? <CredentialReview expertId={item._id} renderDocument={doc=><DocumentLink id={doc.documentId} name="Open document"/>}/> : <Card title="Verification documents"><L as="p">Your access is limited to application details. Credential documents require expert-review access.</L></Card>}
  <Card title="Review history">
   <div className="verification-summary">
    <div><span>Reviewed by</span><strong>{item.verification?.reviewedBy?.name||item.verification?.reviewedBy?.email||'—'}</strong></div>
    <div><span>Reviewed at</span><strong>{item.verification?.reviewedAt?fmt(item.verification.reviewedAt):'Not reviewed yet'}</strong></div>
    <div className="verification-summary-wide"><span>Admin reason</span><strong>{item.verification?.reason||'—'}</strong></div>
   </div>
  </Card>
 </div>
}
function ReplacementServices(){const r=useData('/experts?includeAvailability=false',0,{all:true});return <Status resource={r}>{d=><Field label="Replacement expert/session"><select name="serviceId" required><L as="option" value="">Choose an expert offering the same service and duration</L>{d.items.filter(e=>e.bookable).flatMap(e=>e.services.map(s=><L as="option" value={s._id} key={s._id}>{e.user.name} · {s.title} · {s.durationMin} min</L>))}</select></Field>}</Status>}
function Verification({ item, onDone }) {
  const [reviewProfile, setReviewProfile] = useState(item)
  const [reviewAttested, setReviewAttested] = useState(false)
  const [decision, setDecision] = useState('')
  const user = useSelector(state => state.auth.user)
  const approval = approvalState(reviewProfile)
  const reasonRequired = ['more_info', 'rejected'].includes(decision)

  return <div className="care-stack verification-review">
    <Card title="Expert details">
      <div className="verification-summary">
        <div><span>Name</span><strong>{item.user?.name || '—'}</strong></div>
        <div><span>Email</span><strong>{item.user?.email || '—'}</strong></div>
        <div><span>Role</span><strong>{item.headline || '—'}</strong></div>
        <div><span>Registration</span><strong>{item.registration || '—'}</strong></div>
        <div><span>Experience</span><strong>{item.yearsExp || 0} years</strong></div>
        <div><span>City</span><strong>{item.city || '—'}</strong></div>
        <div><span>Languages</span><strong>{item.languages?.join(', ') || '—'}</strong></div>
        <div><span>Services applied for</span><strong>{(item.serviceTypes||[]).map(x=>serviceNames[x]||x).join(', ')||'Legacy profile'}</strong></div>
      </div>
      {item.bio && <p className="verification-bio">{item.bio}</p>}
    </Card>

    <AdminExpertPhoto expertId={item._id} hasPhoto={Boolean(item.photo?.id)} canRemove onRemoved={()=>setReviewProfile(current=>({...current,completion:{complete:false,missing:[{key:'photo',label:'Your own profile photo'}]}}))}/>

    <CredentialReview expertId={item._id} onChanged={profile=>setReviewProfile(current=>({...current,verification:profile.verification}))} renderDocument={doc => <DocumentLink id={doc.documentId} name="Open document"/>}/>

    <Card title="Review and decide">
      <p className="care-subtle">Open the documents above and compare them with the expert details. Then confirm your review and choose a verdict.</p>
      {approval.blockers.length > 0 && (
        <div className="verification-blockers" role="status">
          <strong>To verify, first resolve:</strong>
          <ul>{approval.blockers.map(blocker => <li key={blocker}>{blocker}</li>)}</ul>
        </div>
      )}
      <ActionForm
        label="Submit verdict"
        onSubmit={form => {
          if (!reviewAttested) throw new Error('Confirm that you reviewed the documents and verified the expert details.')
          if (!decision) throw new Error('Choose a verdict.')
          if (decision === 'approved' && !approval.canApprove) {
            throw new Error(approval.blockers.join(' '))
          }
          return call(`/admin/experts/${item._id}/verification`, {
            status: decision,
            reviewAttested,
            reason: form.get('reason'),
            ...(user.role === 'superadmin' ? {
              isCoach: form.get('isCoach') === 'on',
              commissionPct: Number(form.get('commissionPct')),
            } : {}),
            ...(form.get('introCallDone') === 'on' ? { introCallDone: true } : {}),
          }, 'PATCH').then(result => onDone(result.affected))
        }}
      >
        <label className="verification-attestation">
          <input type="checkbox" checked={reviewAttested} onChange={event => setReviewAttested(event.target.checked)}/>
          <span>I have reviewed all submitted documents and verified this expert’s details.</span>
        </label>
        <label className="verification-attestation">
          <input type="checkbox" name="introCallDone" defaultChecked={Boolean(item.verification?.introCallAt)}/>
          <span>We have had the intro call with this expert (optional).</span>
        </label>
        <Field label="Verdict">
          <select value={decision} disabled={!reviewAttested} onChange={event => setDecision(event.target.value)}>
            <L as="option" value="">Choose a verdict</L>
            <L as="option" value="more_info">Request changes</L>
            <L as="option" value="rejected">Reject application</L>
            <L as="option" value="approved" disabled={!approval.canApprove}>Verify expert</L>
          </select>
        </Field>
        {reasonRequired && <Field label={decision === 'rejected' ? 'Reason for rejection' : 'What must the expert change?'} name="reason" required minLength={3}/>}
        {user.role === 'superadmin' && <details className="verification-advanced">
          <summary>Advanced account settings</summary>
          <label><input type="checkbox" name="isCoach" defaultChecked={item.isCoach}/> Assign as a coach</label>
          <Field label="Commission">
            <select name="commissionPct" defaultValue={item.commissionPct}>
              <L as="option" value="20">20% standard</L>
              <L as="option" value="15">15% founding expert</L>
            </select>
          </Field>
        </details>}
        {decision === 'approved' && approval.canApprove && (
          <p className="verification-publish-note">The expert is marked Verified. She appears in customer discovery only after completing their profile, adding a service, setting availability, and switching on bookings.</p>
        )}
      </ActionForm>
    </Card>
  </div>
}
function ReportedMessage({item,canClose,onDone}){const r=useData(`/admin/reported-messages/${item._id}`);return <Status resource={r}>{d=><div className="care-stack">
 {item.safetyFlag&&<L as="p" role="alert" className="care-error">This message may describe a risk to someone’s safety. Contact the mother now.</L>}
 <L as="p">Sent by the {d.sentBy}:</L>
 <p style={{whiteSpace:'pre-wrap'}} translate="no">{d.message.body}</p>
 {[['Mother',d.mother],['Expert',d.expert]].map(([label,person])=><div key={label}><L as="strong">{label}: {person?.name||'—'}</L><p className="care-contact" translate="no">{person?.email&&<a href={`mailto:${person.email}`}>{person.email}</a>}{person?.phone&&<a href={`tel:${person.phone}`}>{person.phone}</a>}</p></div>)}
 {canClose&&<ActionForm label="Close report" onDone={onDone} onSubmit={f=>call(`/admin/reported-messages/${item._id}`,{reason:f.get('reason')},'PATCH')}><Field label="What was done" name="reason" required minLength={3}/></ActionForm>}
</div>}</Status>}


const permissionLabels={
 'overview.read':'View dashboard overview','experts.read':'View expert applications','experts.review':'Review expert applications and credentials',
 'bookings.read':'View bookings','bookings.manage':'Manage bookings','users.read':'View customer accounts','users.manage':'Manage customer account status',
 'payments.read':'View payment records','payments.refund':'Issue refunds','inquiries.read':'View inquiries','inquiries.manage':'Update inquiries',
 'moderation.read':'View reported content','moderation.manage':'Moderate reported content','groups.read':'View group sessions','groups.manage':'Review group sessions',
 'payouts.read':'View payout records','audit.read':'View audit history','settings.read':'View operational settings',
 'content.read':'View blogs, glossary and knowledge base','content.manage':'Write and publish blogs, glossary and knowledge base'
}
function PermissionChecks({permissions=[]}){return <fieldset className="care-stack" style={{border:'1px solid var(--care-border,#e8dfe8)',borderRadius:12,padding:16}}><legend>Choose permitted areas</legend>{Object.entries(permissionLabels).map(([key,label])=><label key={key} style={{display:'flex',gap:9,alignItems:'center',padding:'5px 0'}}><input type="checkbox" name="permissions" value={key} defaultChecked={permissions.includes(key)}/><span>{label}</span></label>)}</fieldset>}
function StaffManagement({data,reload}){
 const items=data.items||[],permissions=data.permissions||Object.keys(permissionLabels)
 return <div className="care-stack">
  <Card title="Add staff account"><L as="p">Staff members can sign in to the admin workspace. Give each person only the access needed for their work.</L><ActionForm label="Create staff account" onSubmit={async form=>{await post('/admin/staff',{name:form.get('name'),email:form.get('email'),username:form.get('username'),password:form.get('password'),permissions:form.getAll('permissions')})}} onDone={reload}><Field name="name" label="Full name" required minLength={2}/><Field name="email" label="Email address" type="email" required/><Field name="username" label="Login username" required minLength={3} maxLength={40}/><Field name="password" label="Temporary sign-in password (12 characters or more)" type="password" autoComplete="new-password" required minLength={12}/><PermissionChecks permissions={[]}/></ActionForm></Card>
  <Card title="Staff access">{!items.length?<Empty>No staff accounts yet.</Empty>:items.map(staff=><section className="care-row" key={staff._id} style={{padding:'16px 0',borderBottom:'1px solid var(--care-border,#e8dfe8)'}}><L as="strong">{staff.name}</L><L as="p">{staff.email} · @{staff.adminUsername} · {staff.status}</L><ActionForm label="Save access" onSubmit={async form=>{await call(`/admin/staff/${staff._id}`,{permissions:form.getAll('permissions'),status:form.get('status'),reason:form.get('reason')},'PATCH')}} onDone={reload}><PermissionChecks permissions={staff.adminPermissions||[]}/><Field label="Account status"><select name="status" defaultValue={staff.status}><option value="active">Active</option><option value="suspended">Suspended</option></select></Field><Field name="reason" label="Reason for access change" required minLength={3}/></ActionForm><details><summary><L>Lost phone: reset two-step sign-in</L></summary><ActionForm label="Reset authenticator" onSubmit={async form=>{await post(`/admin/staff/${staff._id}/reset-mfa`,{reason:form.get('reason')})}} onDone={reload}><Field name="reason" label="Reason for the reset" required minLength={3}/></ActionForm></details></section>)}</Card>
 </div>
}

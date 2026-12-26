import {useSelector} from 'react-redux'
import {L} from '../i18n/Locale.jsx'
import {useEffect,useState} from 'react'
import {get,post} from '../api/client.js'
import {VERIFICATION_DOCUMENT_ACCEPT,uploadVerificationDocument} from './documentImages.js'
import {call} from './api.js'
import {useData,Status,Card,Field,Toggle,ActionForm,Empty,fmt,ConfirmButton} from './ui.jsx'
const expertiseNames={garbh:'Garbh Sanskar & Coaching',yoga:'Pregnancy Yoga',nutrition:'Pregnancy Nutrition',psych:'Psychological Support',mental:'Mental Wellness',guidance:'Pregnancy Guidance',lactation:'Lactation'}
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date())
export function RequestSlotPicker({booking,action='propose',onDone}){
 const [date,setDate]=useState(booking.request?.date||today()),[selected,setSelected]=useState([])
 const r=useData(`/expert/bookings/${booking._id}/open-slots?date=${date}&action=${action}`),max=action==='accept'?1:3
 useEffect(()=>setSelected([]),[action])
 return <ActionForm label={action==='accept'?'Accept selected time':'Propose selected times'} onSubmit={async()=>{if(!selected.length)throw new Error('Choose at least one available time.');await post(`/bookings/${booking._id}/${action}`,action==='accept'?{startAt:selected[0]}:{slots:selected})}} onDone={onDone}><L as="p">Times shown in IST. Availability is checked again when you submit. You may select {max===1?'one time':'up to three times'}.</L><Field label="Date (IST)" type="date" value={date} min={today()} onChange={e=>setDate(e.target.value)} required disabled={action==='accept'}/><Status resource={r}>{d=><div className="care-chips">{d.items.map(s=><L as="button" key={s.startAt} type="button" aria-pressed={selected.includes(s.startAt)} className={selected.includes(s.startAt)?'selected':''} disabled={!selected.includes(s.startAt)&&selected.length>=max} onClick={()=>setSelected(old=>old.includes(s.startAt)?old.filter(x=>x!==s.startAt):max===1?[s.startAt]:[...old,s.startAt])}>{fmt(s.startAt)}</L>)}{!d.items.length&&<Empty>No available slots on this date. {action==='propose'?'Choose another date.':'Propose an alternative date instead.'}</Empty>}</div>}</Status><L as="p">{selected.length} of {max} selected</L>{selected.map(slot=><div className="care-row" key={slot}>{fmt(slot)} <L as="button" type="button" onClick={()=>setSelected(old=>old.filter(x=>x!==slot))}>Remove</L></div>)}</ActionForm>
}
export function ScheduleFields({value,onChange}){
 const set=(k,v)=>onChange({...value,[k]:v}),days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
 return <><Field label="Schedule"><select value={value.mode} onChange={e=>set('mode',e.target.value)}><L as="option" value="daily">Daily</L><L as="option" value="times_per_week">Times per week</L><L as="option" value="weekdays">Specific weekdays</L><L as="option" value="as_needed">As needed</L></select></Field>{value.mode==='times_per_week'&&<Field label="Times per week" type="number" min={1} max={7} value={value.count} onChange={e=>set('count',Number(e.target.value))} required/>}{value.mode==='weekdays'&&<fieldset><L as="legend">Choose weekdays (IST)</L>{days.map((day,index)=><Toggle key={day} label={day} checked={value.weekdays.includes(index)} onChange={checked=>set('weekdays',checked?[...value.weekdays,index]:value.weekdays.filter(x=>x!==index))}/>)}</fieldset>}<div className="care-grid"><Field label="Start date (IST)" type="date" value={value.start} onChange={e=>set('start',e.target.value)} required/><Field label="End date (optional, IST)" type="date" min={value.start} value={value.end} onChange={e=>set('end',e.target.value)}/></div></>
}
function scheduleInput(value){if(value.mode==='weekdays'&&!value.weekdays.length)throw new Error('Select at least one weekday.');return {frequency:value.mode==='daily'?'daily':value.mode==='as_needed'?'as needed':'custom',schedule:{mode:value.mode,count:value.count,weekdays:value.weekdays},startAt:value.start+'T00:00:00+05:30',endAt:value.end?value.end+'T23:59:59.999+05:30':null}}
const initial=t=>({mode:t?.frequency==='daily'?'daily':t?.frequency==='as needed'?'as_needed':t?.schedule?.mode||'times_per_week',count:t?.schedule?.count||(t?.frequency==='3x week'?3:1),weekdays:t?.schedule?.weekdays||[],start:t?.startAt?new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date(t.startAt)):today(),end:t?.endAt?new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date(t.endAt)):''})
export function CareTasksEditor({clientId,tasks=[],reload}){
 const user=useSelector(s=>s.auth.user);const [editing,setEditing]=useState(null),[schedule,setSchedule]=useState(initial()),templates=useData('/care/templates')
 const edit=t=>{setEditing(t);setSchedule(initial(t))}
 return <Card title="Care-plan schedules">{tasks.map(t=><div key={t._id} className="care-row"><L as="strong">{t.title}</L><L as="p">{t.category} · {t.scheduleLabel||t.frequency} · {t.expert?.name}</L>{String(t.expert?._id||t.expert)===user?.id&&<><L as="button" type="button" onClick={()=>edit(t)}>Edit task</L><ConfirmButton label="Remove task" question="Remove this task from her care plan?" confirmLabel="Yes, remove" onConfirm={async()=>{await call(`/tasks/${t._id}`,undefined,'DELETE');reload?.()}}/></>}</div>)}<ActionForm key={editing?._id||'new'} resetOnDone label={editing?'Save task changes':'Add task'} onSubmit={f=>{const input={title:f.get('title'),category:f.get('category'),...scheduleInput(schedule)};return editing?call(`/tasks/${editing._id}`,input,'PATCH'):post(`/clients/${clientId}/tasks`,input)}} onDone={()=>{setEditing(null);setSchedule(initial());reload?.()}}><Field label="Task" name="title" defaultValue={editing?.title||''} required maxLength={300}/><Field label="Category"><select name="category" defaultValue={editing?.category||'Nutrition'}>{['Nutrition','Movement','Mind'].map(x=><L as="option" key={x}>{x}</L>)}</select></Field><ScheduleFields value={schedule} onChange={setSchedule}/>{editing&&<L as="button" type="button" onClick={()=>{setEditing(null);setSchedule(initial())}}>Cancel edit</L>}</ActionForm><Status resource={templates}>{d=><div><L as="h3">Care-plan templates</L>{d.items.map(t=><ActionForm key={t._id} label={'Assign '+t.title} onSubmit={()=>post(`/clients/${clientId}/tasks/from-template`,{templateId:t._id})} onDone={reload}/>)}{!d.items.length&&<Empty>No templates available.</Empty>}</div>}</Status></Card>
}
export function CredentialDocuments({ onUpdate } = {}){const r=useData('/expert/profile'),[uploadError,setUploadError]=useState(''),[file,setFile]=useState(null),[kind,setKind]=useState('registration');return <Status resource={r}>{d=><Card title="Documents & individual expiry"><L as="p">Upload each document separately. Registration and insurance need expiry dates. Renewals require administrator verification.</L>{d.profile.verification.autoPaused&&<L as="p" role="alert" className="care-warning">New bookings are paused until valid credentials are verified. Existing sessions remain available.</L>}{(d.profile.verification.documents||[]).map((doc,i)=><div key={String(doc.documentId)||i} className="care-row"><L as="strong">{doc.kind||'Existing document'} · {doc.name}</L><L as="p">{doc.status||'Legacy review'} · {doc.expiresOn?'Expires '+doc.expiresOn:doc.expiresAt?'Expires '+fmt(doc.expiresAt):'No expiry recorded'}</L>{doc.reviewReason&&<L as="p">{doc.reviewReason}</L>}</div>)}<ActionForm label="Submit document for verification" resetOnDone onSubmit={async f=>{const upload=await uploadVerificationDocument(file);await post('/expert/profile/credentials',{documentId:upload.document._id,kind,expiresOn:f.get('expiresOn')||null})}} onDone={()=>{setFile(null);r.reload();onUpdate?.()}}><Field label="Document type"><select value={kind} onChange={e=>setKind(e.target.value)}>{['identity','degree','registration','insurance','other'].map(x=><L as="option" key={x}>{x}</L>)}</select></Field><Field label="Document file (PDF, JPG or PNG, max 10 MB)" type="file" accept={VERIFICATION_DOCUMENT_ACCEPT} required onChange={e=>setFile(e.target.files?.[0]||null)}/><Field label="Expiry date (valid through this day, IST)" name="expiresOn" type="date" min={today()} required={['registration','insurance'].includes(kind)}/></ActionForm></Card>}</Status>}
// Verify or reject one document, for example a renewal from an expert who is already approved.
function DocumentDecision({ expertId, doc, onDone }) {
  const [status, setStatus] = useState('verified')
  const dated = ['registration', 'insurance'].includes(doc.kind)
  return <details open={doc.status === 'pending'}>
    <L as="summary">Review this document</L>
    <ActionForm label="Save document decision" onDone={onDone} onSubmit={form => call(`/admin/experts/${expertId}/documents/${doc.documentId}`, {
      status, reason: form.get('reason'), ...(form.get('expiresOn') ? { expiresOn: form.get('expiresOn') } : {}),
    }, 'PATCH')}>
      <Field label="Decision"><select value={status} onChange={event => setStatus(event.target.value)}><L as="option" value="verified">Verify</L><L as="option" value="rejected">Reject</L></select></Field>
      {(dated || doc.expiresOn) && <Field label="Expiry date on the document" name="expiresOn" type="date" required={dated} defaultValue={doc.expiresOn || ''}/>}
      <Field label="Note to the expert" name="reason" required minLength={3} defaultValue={status === 'verified' ? 'Checked against the original' : ''} key={status}/>
    </ActionForm>
  </details>
}
export function CredentialReview({ expertId, renderDocument, onChanged }) {
  const resource = useData(`/admin/experts/${expertId}/verification`)
  const changed = () => { resource.reload(); get(`/admin/experts/${expertId}/verification`).then(data => onChanged?.(data.profile)).catch(() => {}) }
  return <Status resource={resource}>{data => {
    const documents = data.profile.verification.documents || []
    return <Card title="Submitted documents">
      <p className="care-subtle">Review the files and expiry dates below. Missing or expired required documents prevent verification.</p>
      {!documents.length ? <Empty>No documents uploaded yet.</Empty> : (
        <div className="verification-document-list">
          {documents.map((doc, index) => (
            <div className="verification-document" key={String(doc.documentId) || index}>
            <div>
                <strong>{doc.kind==='service_qualification'?`${expertiseNames[doc.serviceType]||doc.serviceType} qualification`:doc.kind||'Unclassified'} · {doc.name}</strong>
                <span>{doc.status || 'Pending review'}{doc.expiresOn ? ` · Expires ${doc.expiresOn} (IST)` : ''}</span>
                {doc.reviewReason && <small>{doc.reviewReason}</small>}
              </div>
              {renderDocument?.(doc)}
              {doc.kind && doc.documentId && <DocumentDecision expertId={expertId} doc={doc} onDone={changed}/>}
            </div>
          ))}
        </div>
      )}
    </Card>
  }}</Status>
}

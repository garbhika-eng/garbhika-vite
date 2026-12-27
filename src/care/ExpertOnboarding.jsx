import PageContent from '../components/common/PageContent.jsx'
import PageFaq from '../components/common/PageFaq.jsx'
import {CompletionNotice} from './CompletionNotice.jsx'
import {photo, responsive } from '../redesign/media.js'
import {useEffect,useRef,useState} from 'react'
import {useDispatch,useSelector} from 'react-redux'
import {portalRedirect} from '../components/routing/portalHosts.js'
import {signOut} from '../features/auth/authSlice.js'
import {Link,useLocation,useNavigate} from 'react-router-dom'
import {post} from '../api/client.js'
import {Card,Field,Status,useData} from './ui.jsx'
import {CredentialDocuments} from './AdvancedCare.jsx'
import {VERIFICATION_DOCUMENT_ACCEPT,uploadVerificationDocument,verificationDocumentError} from './documentImages.js'
import './expert-docs.css'
import './expert-join.css'

const labels={identity:'Identity document (Aadhaar / PAN)',degree:'Degree certificate',registration:'Professional registration',insurance:'Professional insurance'}
export const serviceOptions=[
 ['garbh','Garbh Sanskar & Coaching','Garbh Sanskar or prenatal education training certificate'],
 ['yoga','Pregnancy Yoga','Yoga instructor qualification or certification'],
 ['nutrition','Pregnancy Nutrition','Nutrition or dietetics qualification certificate'],
 ['psych','Psychological Support','Psychology qualification and applicable professional registration'],
 ['mental','Mental Wellness','Mental wellness or counselling qualification certificate'],
 ['guidance','Pregnancy Guidance','Maternal health or pregnancy guidance qualification'],
 ['lactation','Lactation','Lactation consultant qualification or certification'],
]
const groups=[
 ['Professional details',['Full name, email address and a password','Professional role or headline','Registration body and number','Years of experience, city and languages','A short professional background']],
 ['Documents',['Identity document (Aadhaar or PAN)','Your highest relevant degree certificate','One qualification document for each service you choose','PDF, JPG or PNG, up to 10 MB each','An expiry date wherever your document checklist asks for one']],
 ['Your photo (required)',['A clear, recent photo of you','JPEG, PNG or WebP, up to 5 MB, at least 320 pixels on each side','Shown on your public profile once you are verified']],
]
const applySteps=[
 ['Create your account','Add your professional details below, then verify your email with the code we send.'],
 ['Complete your profile','In your expert workspace, upload your own photo and your documents.'],
 ['Submit for review','Send your application. Our team reviews it and your workspace shows the status and any feedback.'],
]
// The step a signed-in expert is on, taken from the saved application. 0 means nothing to show.
function applicationStep(user,data){
 if(user?.role!=='expert')return 0
 if(user.emailVerified===false)return 1
 if(!data)return 0
 if(data.status==='approved')return 4
 return data.status==='pending'&&data.submittedAt?3:2
}
const names={draft:'Complete your application',pending:'Pending admin review',more_info:'More information requested',rejected:'Changes needed before resubmission',approved:'Verified'}

export function ExpertApplication(){
 const {user,checked}=useSelector(s=>s.auth),location=useLocation(),navigate=useNavigate(),dispatch=useDispatch()
 const [busy,setBusy]=useState(false),[error,setError]=useState(''),[saved,setSaved]=useState(false),[selectedServices,setSelectedServices]=useState([])
 const [showProfile,setShowProfile]=useState(false)
 const verifiedChoice=new URLSearchParams(location.search).get('verified')==='1'
 useEffect(()=>{if(verifiedChoice)sessionStorage.removeItem('garbhika_expert_onboarding')},[verifiedChoice])
 const application=useData(user?.role==='expert'?'/expert/profile/application':null,15000)
 function openWorkspace(destination){
  const url=new URL(destination,window.location.origin)
  const portal=portalRedirect(window.location.hostname,url)
  if(portal)window.location.assign(portal)
  else navigate(destination)
 }
 async function signOutForApplication(){
  setBusy(true)
  try{await dispatch(signOut()).unwrap()}finally{setBusy(false)}
 }
 async function save(e){
  e.preventDefault();if(busy)return
  if(!selectedServices.length){setError('Select at least one service you are qualified to provide.');return}
  const f=new FormData(e.currentTarget);setBusy(true);setError('')
  try{
   const result=await post('/expert/apply',{name:f.get('name'),email:f.get('email'),password:f.get('password'),registration:f.get('registration'),yearsExp:Number(f.get('yearsExp')),city:f.get('city'),languages:String(f.get('languages')).split(',').map(x=>x.trim()).filter(Boolean),headline:f.get('headline'),bio:f.get('bio'),serviceTypes:selectedServices,acceptTerms:f.get('acceptTerms')==='on'})
   if(!result?.verificationRequired||!result.challenge)throw new Error(result?.message||'The application was saved, but email verification could not start. Please try again.')
   try{sessionStorage.setItem('garbhika_expert_onboarding','1');sessionStorage.setItem('garbhika_verification',JSON.stringify(result))}catch{}
   setSaved(true)
   navigate('/verify-email',{state:result})
  }catch(e){setError(e.message||'Could not continue. Please try again.')}finally{setBusy(false)}
 }
 const expert=user?.role==='expert',step=applicationStep(user,application.data),hero=photo('studio')
 function goToApplication(e){
  const target=document.getElementById('application')
  if(!target)return
  e.preventDefault()
  target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
  target.focus({preventScroll:true})
 }
 return <main className="care-root care-public expert-application-page join-page">
  <section className="join-hero" aria-labelledby="join-title">
   <div className="join-hero-copy">
    <p className="join-kicker">Expert application</p>
    <h1 id="join-title">Become a Garbhika expert</h1>
    <p className="join-lead">Join a trusted network supporting women through pregnancy and postpartum care.</p>
    <p>Apply to offer sessions in the services you are qualified for. Our team reviews every application before a profile can appear to families.</p>
    <div className="join-actions">
     <a className="join-btn primary" href="#application" onClick={goToApplication}>{expert?'Go to your application':'Start application'}</a>
     {checked&&!user&&<Link className="join-btn" to="/login">Resume application</Link>}
    </div>
   </div>
   <img className="join-hero-photo" src={hero.file} {...responsive(hero.file, '600px')} width={hero.w} height={hero.h} alt={hero.alt} fetchPriority="high" decoding="async"/>
  </section>

  <section id="application" className="join-block join-application" aria-label="Expert application" tabIndex={-1}><Card title={expert?'Your application':'Start your application'}>
   {!expert&&<p className="expert-onboarding-explainer">Your details create a private draft account. You will not appear to customers until you are verified and your profile, services and availability are ready.</p>}
   {!checked?<p role="status" style={{minHeight:'100vh'}}>Checking your session…</p>:user?(expert?(verifiedChoice?<section className="expert-next-step" aria-labelledby="expert-next-step-title"><p className="care-badge">Email verified</p><h3 id="expert-next-step-title">Choose your next step</h3><p>Your account and professional details are saved. Open your dashboard now, or continue to upload the documents required for your application.</p><div className="expert-next-step-actions"><button type="button" className="primary" onClick={()=>openWorkspace('/expert/today')}>Go to dashboard</button><button type="button" onClick={()=>openWorkspace('/expert/verification#documents')}>Complete profile &amp; submit</button></div></section>:<><p>Your account details are saved. Complete the document and submission steps below. <Link to="/expert/verification#documents">Open expert profile</Link></p><ApplicationPanel resource={application} onUpdate={application.reload}/></>):<div><p>You are signed in with a {user.role} account. Sign out to start a separate expert application.</p><button type="button" onClick={signOutForApplication} disabled={busy}>Sign out and start application</button></div>):saved?<div role="status"><p>Your details are saved. Verify the email code to choose your next step.</p></div>:<form className="care-form" onSubmit={save}>
   <div className="expert-form-section"><h3>Professional details</h3><p>Tell us about your qualifications and the care you provide.</p><div className="care-grid expert-application-grid"><Field label="Full name" name="name" required minLength={2}/><Field label="Email" name="email" type="email" required/><Field label="Password" name="password" type="password" required minLength={8} autoComplete="new-password"/><Field label="Professional role / headline" name="headline" required/><Field label="Registration body and number" name="registration" required minLength={3}/><Field label="Years of experience" name="yearsExp" type="number" min={0} step={1} required/><Field label="City" name="city" required/><Field label="Languages (comma separated)" name="languages" required/></div>
   <fieldset className="expert-services-choice"><legend>Which services are you qualified to provide?</legend><p>Select one or more. We’ll ask for qualification documents for each selected service.</p><div>{serviceOptions.map(([type,label,doc])=><label key={type} className={selectedServices.includes(type)?'selected':''}><input type="checkbox" checked={selectedServices.includes(type)} onChange={e=>setSelectedServices(v=>e.target.checked?[...v,type]:v.filter(x=>x!==type))}/><span><b>{label}</b><small>Document: {doc}</small></span></label>)}</div></fieldset>
   </div><Field label="Professional background (required)"><textarea name="bio" required maxLength={2000} placeholder="Summarize your training, experience and approach to care."/></Field>
   <label className="expert-consent"><input name="acceptTerms" type="checkbox" required/> <span>I accept the <Link to="/terms-of-service">expert terms</Link> and <Link to="/privacy-policy">privacy policy</Link>.</span></label>
   <button className="primary" disabled={busy}>{busy?'Saving details…':'Save details & continue to documents'}</button>
  </form>}
   {error&&<p role="alert" className="care-error">{error}</p>}
  </Card></section>

  <section className="join-block" aria-labelledby="join-who-title">
   <h2 id="join-who-title">Who should apply</h2>
   <div className="join-columns">
    <div className="join-panel">
     <h3>Apply if you</h3>
     <ul className="join-list">
      <li>hold a degree relevant to your work</li>
      <li>have a qualification for each service you want to offer</li>
      <li>can give your registration body and number</li>
      <li>are happy to show your own photo on your profile</li>
     </ul>
    </div>
    <div className="join-panel">
     <h3>Services you can apply for</h3>
     <ul className="join-chips">{serviceOptions.map(([type,label])=><li key={type}>{label}</li>)}</ul>
    </div>
   </div>
  </section>

  <section className="join-block" aria-labelledby="join-how-title">
   <h2 id="join-how-title">How to apply</h2>
   <ol className="join-steps">{applySteps.map(([title,body],i)=>{
    const n=i+1,state=!step?'':n<step?'done':n===step?'current':''
    return <li key={title} className={state} aria-current={state==='current'?'step':undefined}>
     <b aria-hidden="true">{state==='done'?'✓':n}</b>
     <h3>{title}</h3>
     <p>{body}</p>
     {state&&<span className="join-state">{state==='done'?'Done':n===3?'In review':'You are here'}</span>}
    </li>})}</ol>
  </section>

  <section className="join-block" aria-labelledby="join-ready-title">
   <h2 id="join-ready-title">What to have ready</h2>
   <div className="join-groups">{groups.map(([title,items])=><div className="join-panel" key={title}>
    <h3>{title}</h3>
    <ul className="join-list">{items.map(item=><li key={item}>{item}</li>)}</ul>
   </div>)}</div>
  </section>

  <PageContent />

  <PageFaq />

  <aside className="join-help" aria-labelledby="join-help-title">
   <div>
    <h2 id="join-help-title">{user?'Need help with your application?':'Already started?'}</h2>
    <p>{user?'Tell our team where you are stuck and use the email address on your application.':'Log in with the email address you applied with to continue where you left off.'}</p>
   </div>
   <div className="join-actions">
    {checked&&!user&&<Link className="join-btn primary" to="/login">Log in</Link>}
    <Link className="join-btn" to="/contact-us/">Contact us</Link>
   </div>
  </aside>
 </main>
}

const needsExpiry=k=>['registration','insurance'].includes(k)
const todayIST=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())
const fileSize=n=>n<1048576?Math.max(1,Math.round(n/1024))+' KB':(n/1048576).toFixed(1)+' MB'
const statusText={missing:'Required',pending:'Uploaded',draft:'Uploaded',approved:'Verified',rejected:'Needs changes',expired:'Expired'}
async function uploadDocument(kind,file,expiresOn,serviceType){
 const uploaded=await uploadVerificationDocument(file)
 await post('/expert/profile/credentials',{documentId:uploaded.document._id,kind,expiresOn:expiresOn||null,...(serviceType?{serviceType}:{})})
}

export function ApplicationPanel({ resource, onUpdate } = {}){
 const ownResource=useData(resource ? null : '/expert/profile/application',15000)
 const current=resource ?? ownResource
 const reload=()=>{if(!resource || !onUpdate)current.reload();onUpdate?.()}
 return <Status resource={current}>{d=>d.status==='approved'?<CredentialDocuments onUpdate={reload}/>:<DocumentsPanel d={d} reload={reload}/>}</Status>
}

const Icon=({name})=>{
 const p={width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true}
 if(name==='check')return <svg {...p}><path className="docs-check-path" d="M5 12.5l4.5 4.5L19 7.5"/></svg>
 if(name==='file')return <svg {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>
 if(name==='upload')return <svg {...p}><path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M5 20h14"/></svg>
 if(name==='x')return <svg {...p}><path d="M6 6l12 12M18 6L6 18"/></svg>
 return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
}

function DocRow({item,index,file,date,phase,error,locked,saved,onFile,onDate}){
 const input=useRef(null),[drag,setDrag]=useState(false)
 const ok=item.ready||saved,state=phase==='uploading'?'uploading':phase==='error'?'error':file?'selected':ok?'ready':'todo'
 const pick=f=>{if(f)onFile(f)}
 return <section className={'docs-row is-'+state} style={{'--i':index}}>
  <div className="docs-row-head">
   <span className="docs-badge-icon" aria-hidden="true">{state==='uploading'?<span className="docs-spinner"/>:state==='ready'||saved?<Icon name="check"/>:<Icon name={state==='selected'?'file':'clock'}/>}</span>
   <div className="docs-row-title"><h3>{item.label||labels[item.kind]||'Qualification document'}</h3>
    <p>{item.name?item.name:'No file uploaded yet'}{item.expiresOn?' · Expires '+item.expiresOn:''}</p></div>
   <span className={'docs-chip '+(saved?'approved':item.status)}>{saved?'Uploaded just now':statusText[item.status]||item.status}</span>
  </div>
  {item.reason&&<p className="docs-feedback">Admin feedback: {item.reason}</p>}
  <label className={'docs-drop'+(drag?' dragging':'')+(file?' has-file':'')+(locked?' locked':'')}
   onDragOver={e=>{e.preventDefault();if(!locked)setDrag(true)}} onDragLeave={()=>setDrag(false)}
   onDrop={e=>{e.preventDefault();setDrag(false);if(!locked)pick(e.dataTransfer.files?.[0])}}>
   <input ref={input} type="file" accept={VERIFICATION_DOCUMENT_ACCEPT} disabled={locked} onChange={e=>{const f=e.target.files?.[0];e.target.value='';pick(f)}} aria-label={(item.label||labels[item.kind]||'Qualification document')+' file (PDF, JPG or PNG, max 10 MB)'}/>
   {file?<><span className="docs-drop-icon"><Icon name="file"/></span><span className="docs-drop-text"><b>{file.name}</b><small>{fileSize(file.size)} · ready to upload</small></span>
     {!locked&&<button type="button" className="docs-remove" aria-label={'Remove '+file.name} onClick={e=>{e.preventDefault();e.stopPropagation();onFile(null)}}><Icon name="x"/></button>}</>
    :<><span className="docs-drop-icon"><Icon name="upload"/></span><span className="docs-drop-text"><b>{item.documentId?'Choose a replacement file':'Choose a file or drag it here'}</b><small>PDF, JPG or PNG · max 10 MB</small></span></>}
  </label>
  {needsExpiry(item.kind)&&file&&<label className="docs-expiry"><span>Expiry date (required)</span><input type="date" min={todayIST()} value={date||''} disabled={locked} onChange={e=>onDate(e.target.value)} required/></label>}
  {error&&<p role="alert" className="docs-error">{error}</p>}
 </section>
}

function DocumentsPanel({d,reload}){
 const [files,setFiles]=useState({}),[dates,setDates]=useState({}),[phase,setPhase]=useState({}),[fileErr,setFileErr]=useState({}),[saved,setSaved]=useState({})
 const [busy,setBusy]=useState(false),[stage,setStage]=useState(''),[step,setStep]=useState(0),[total,setTotal]=useState(1),[error,setError]=useState(''),[success,setSuccess]=useState(false)
 const items=d.checklist,submitted=d.status==='pending'&&!!d.submittedAt
 const todo=items.filter(i=>files[i.key]),covered=i=>i.ready||saved[i.key]||files[i.key]
 const coveredCount=items.filter(covered).length,allCovered=coveredCount===items.length
 const missingDate=todo.some(i=>needsExpiry(i.kind)&&!dates[i.key])
  // Submitting needs a complete profile; documents can be uploaded before that.
 const incomplete=d.completion?.complete===false
 const canGo=!busy&&!success&&allCovered&&!missingDate&&(todo.length>0||(!submitted&&!incomplete))
 const label=todo.length?`Upload ${todo.length} document${todo.length>1?'s':''}${incomplete?'':` & ${submitted?'resubmit':'submit for review'}`}`:'Submit application for admin review'
 const percent=busy||success?Math.round(step/total*100):Math.round(coveredCount/items.length*100)
 function setFile(kind,f){
  setError('')
  if(!f){setFiles(x=>{const c={...x};delete c[kind];return c});setFileErr(x=>({...x,[kind]:''}));setPhase(x=>({...x,[kind]:''}));return}
  const bad=verificationDocumentError(f);setFileErr(x=>({...x,[kind]:bad}));setPhase(x=>({...x,[kind]:''}))
  setFiles(x=>{const next={...x};if(bad)delete next[kind];else next[kind]=f;return next})
 }
 async function run(){
  if(!canGo)return
  const queue=items.filter(i=>files[i.key]);let n=0
  setBusy(true);setError('');setSuccess(false);setStep(0);setTotal(queue.length+1)
  try{
   for(const it of queue){
    setPhase(x=>({...x,[it.key]:'uploading'}));setStage(`Uploading ${it.label||labels[it.kind]} (${n+1} of ${queue.length})`)
    try{await uploadDocument(it.kind,files[it.key],dates[it.key],it.serviceType)}catch(e){setPhase(x=>({...x,[it.key]:'error'}));setFileErr(x=>({...x,[it.key]:e.message||'Upload failed. Try again.'}));throw e}
    n++;setStep(n);setPhase(x=>({...x,[it.key]:''}));setSaved(x=>({...x,[it.key]:true}))
    setFiles(x=>{const c={...x};delete c[it.key];return c})
   }
   if(incomplete){setStage('');reload();return}
   setStage('Submitting your application…')
   await post('/expert/profile/application/submit',{})
   setStep(queue.length+1);setStage('');setSuccess(true)
   setTimeout(reload,1800)
  }catch(e){setError(e.message||'Something went wrong. Your remaining files are kept, so you can try again.');setStage('')}
  finally{setBusy(false)}
 }
 const stepClass=n=>n===1?'complete':n===2?(submitted||success?'complete':'current'):(submitted||success?'current':'')
 return <Card title={names[d.status]||'Expert application'}>
  <div className="docs-panel">
   <ol className="docs-steps" aria-label="Application progress">{['Details saved','Verify documents','Admin review'].map((t,i)=><li key={t} className={stepClass(i+1)} aria-current={stepClass(i+1)==='current'?'step':undefined}><b>{stepClass(i+1)==='complete'?'✓':i+1}</b><span>{t}</span></li>)}</ol>
   <p className="docs-lead">Upload the common identity and degree documents, plus the qualification proof for each service you selected.</p>
   {d.reason&&<p role="status" className="docs-feedback">Admin feedback: {d.reason}</p>}
   <CompletionNotice completion={d.completion}><Link to="/expert/verification#profile">Open your profile step</Link></CompletionNotice>
   {submitted&&!success&&<p role="status" className="docs-note"><span className="docs-pulse" aria-hidden="true"/>Your application is submitted and pending admin review. Choosing a replacement file lets you resubmit.</p>}
   <div className="docs-meter" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label="Documents progress"><div className="docs-meter-top"><span>{busy?stage:success?'All done':`${coveredCount} of ${items.length} documents ready`}</span><b>{percent}%</b></div><div className={'docs-meter-bar'+(busy?' busy':'')}><i style={{width:percent+'%'}}/></div></div>
   <div className="docs-list">{items.map((it,i)=><DocRow key={it.key} item={it} index={i} file={files[it.key]} date={dates[it.key]} phase={phase[it.key]} error={fileErr[it.key]} locked={busy||success} saved={!!saved[it.key]} onFile={f=>setFile(it.key,f)} onDate={v=>setDates(x=>({...x,[it.key]:v}))}/>)}</div>
   {error&&<p role="alert" className="docs-error big">{error}</p>}
   {success?<div role="status" className="docs-success"><span className="docs-success-mark"><Icon name="check"/></span><div><b>Application submitted</b><small>Your documents are with the admin team for review.</small></div></div>
   :<div className="docs-actions"><button type="button" className="docs-submit" disabled={!canGo} onClick={run}>{busy?<><span className="docs-spinner"/>{stage||'Working…'}</>:<><Icon name="upload"/>{label}</>}</button>
    {!busy&&!canGo&&!(submitted&&!todo.length)&&<small className="docs-hint">{!allCovered?'Add a file for every document marked Required.':missingDate?'Add an expiry date for registration and insurance.':''}</small>}</div>}
  </div>
 </Card>
}

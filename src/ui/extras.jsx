import SlotOptions from '../care/SlotOptions.jsx'
import {L} from '../i18n/Locale.jsx'
import {useEffect,useState} from 'react'
import {Link} from 'react-router-dom'
import {get} from '../api/client.js'
import {signOut} from '../features/auth/authSlice.js'
import {useData} from '../care/ui.jsx'
import {stopRealtime} from '../care/realtime.js'
const rawId=x=>typeof x==='object'?x?._id:x
export function InlineBookingFields({logic:c,slotsAsButtons=false,children}){
 const directory=c.props.uiName==='Experts'?c.state._data?.experts:null
 const r=useData(directory?null:'/experts?includeAvailability=false'),u=c.props.user,member=useData(u&&['mother','user'].includes(u.role)?'/me/membership':null)
 const expertData=directory||r.data
 const choice=c.state._choice||{},date=c.state.form.preferredDate,[slots,setSlots]=useState([]),[error,setError]=useState(''),[slotLoading,setSlotLoading]=useState(false)
 const items=(expertData?.items||[]).filter(x=>x.bookable),selected=items.find(x=>rawId(x.user)===choice.expertId),services=selected?.services||[],preselected=!!c.state.active
 const credits=member.data?.profile?.credits||0,today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date()),paymentRequired=expertData?.paymentRequired===true
 const set=patch=>c.setState(s=>({_choice:{...s._choice,...patch}}))
 useEffect(()=>{if(r.data&&c.state._bookingPaymentAvailable!==paymentRequired)c.setState({_bookingPaymentAvailable:paymentRequired})},[expertData?.paymentRequired])
 useEffect(()=>{if(!paymentRequired&&choice.paymentKind!=='paid')set({paymentKind:'paid'});else if(paymentRequired&&credits>0&&c.state._choice?.paymentKind===undefined)set({paymentKind:'credit'})},[paymentRequired,credits])
 useEffect(()=>{
  if(selected?.bookingModes){const mode=choice.mode||'instant';if(!selected.bookingModes[mode])set({mode:selected.bookingModes.instant?'instant':'request',startAt:'',window:''})}
 },[selected?.bookingModes?.instant,selected?.bookingModes?.request,choice.expertId])
 useEffect(()=>{
  setError('')
  setSlots([])
  if(!date||!choice.expertId||!choice.serviceId||choice.mode==='request'){setSlotLoading(false);return}
  let alive=true
  setSlotLoading(true)
  get(`/experts/${choice.expertId}/slots?serviceId=${choice.serviceId}&from=${date}&to=${date}`).then(d=>{
   if(!alive)return;setSlots(d.items);if(!d.items.some(slot=>slot.startAt===choice.startAt))set({startAt:''})
  }).catch(e=>alive&&setError(e.message))
   .finally(()=>{if(alive)setSlotLoading(false)})
  return()=>{alive=false}
 },[date,choice.expertId,choice.serviceId,choice.mode])
 const chooseDate=e=>{const value=e.target.value;c.setState(s=>({form:{...s.form,preferredDate:value},_choice:{...s._choice,startAt:''}}))}
 return <div className="zip-fields zip-booking-options">
  {!preselected&&<label className="zip-field">Expert<select value={choice.expertId||''} onChange={e=>{const expert=items.find(x=>rawId(x.user)===e.target.value);set({expertId:e.target.value,expertName:expert?.user?.name||'',expertHeadline:expert?.headline||'',serviceId:'',serviceTitle:'',serviceDurationMin:0,servicePriceInr:0,startAt:''})}}><L as="option" value="">Choose a verified expert</L>{items.map(x=><L as="option" key={x._id} value={rawId(x.user)}>{x.user?.name} · {x.headline}</L>)}</select></label>}
  <label className="zip-field">Service<select value={choice.serviceId||''} onChange={e=>{const service=services.find(x=>x._id===e.target.value);set({serviceId:e.target.value,serviceTitle:service?.title||'',serviceDurationMin:service?.durationMin||0,servicePriceInr:service?.priceInr||0,startAt:''})}} disabled={!selected}><L as="option" value="">{selected?'Choose a service':'Choose an expert first'}</L>{services.map(x=><L as="option" key={x._id} value={x._id}>{x.title} · {x.durationMin} min · ₹{x.priceInr}</L>)}</select></label>
  <label className="zip-field">Session date (IST)<input type="date" min={today} value={date||''} onChange={chooseDate}/></label>
  <label className="zip-field">Booking type<select value={choice.mode||(selected?.bookingModes?.instant?'instant':'request')} onChange={e=>set({mode:e.target.value,startAt:'',window:''})}>{selected?.bookingModes?.instant&&<L as="option" value="instant">Book an available time</L>}{selected?.bookingModes?.request&&<L as="option" value="request">Request a preferred time</L>}</select></label>
  {choice.mode==='request'?<label className="zip-field">Preferred time window<select value={choice.window||''} onChange={e=>set({window:e.target.value})}><L as="option" value="">Choose a time window</L><L as="option" value="morning">Morning · 9 AM–12 PM</L><L as="option" value="afternoon">Afternoon · 12 PM–4 PM</L><L as="option" value="evening">Evening · 4 PM–8 PM</L></select></label>:slotsAsButtons?<SlotOptions slots={slots} value={choice.startAt} onSelect={startAt=>set({startAt})} busy={slotLoading} empty={!choice.serviceId?'Choose a service to view available times.':!date?'Choose a date to view available times.':error?'Available times could not be loaded.':'No open times on this date. Choose another date.'}/>:<label className="zip-field">Available time<select value={choice.startAt||''} onChange={e=>set({startAt:e.target.value})} disabled={!date||!choice.serviceId}><L as="option" value="">{date?'Choose an open slot':'Choose a date first'}</L>{slots.map(x=><L as="option" key={x.startAt} value={x.startAt}>{new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'}).format(new Date(x.startAt))+' IST'}</L>)}</select></label>}
  {children}
  {paymentRequired?<label className="zip-field">Payment<select value={choice.paymentKind||'paid'} onChange={e=>set({paymentKind:e.target.value})}><L as="option" value="paid">UPI / card / netbanking</L>{credits>0&&<L as="option" value="credit">Use 1 credit · {credits} left</L>}</select></label>:<L as="p" className="zip-booking-note zip-payment-bypass">{choice.mode==='request'?'No payment is collected. Your expert will review the request.':'No payment is collected for this booking.'}</L>}
  {!slotsAsButtons&&date&&choice.serviceId&&choice.mode!=='request'&&!slots.length&&!slotLoading&&!error&&<L as="p" className="zip-booking-note">No open times on this date. Choose another date or request a time.</L>}
  {!r.loading&&!items.length&&<L as="p" className="zip-booking-note">No experts are currently accepting bookings. Please check again shortly.</L>}
  {!u&&<L as="p" className="zip-booking-note">You can finish your booking after signing in.</L>}
  <label className="zip-consent"><input type="checkbox" checked={!!c.state.bookingAccepted} onChange={e=>c.setState({bookingAccepted:e.target.checked})}/><span>I accept the <Link to="/terms-of-service">booking terms</Link>, <Link to="/terms-of-service">cancellation policy</Link> and <Link to="/privacy-policy">privacy policy</Link>.</span></label>
  {c.state.errors?.bookingAccepted&&<L as="p" role="alert" className="care-error zip-booking-note">{c.state.errors.bookingAccepted}</L>}
  {c.state.errors?.preferredDate&&<L as="p" role="alert" className="care-error zip-booking-note">{c.state.errors.preferredDate}</L>}
  {(r.error||error)&&<L as="p" role="alert" className="care-error zip-booking-note">{r.error||error}</L>}
 </div>
}
export function AuthFields({logic:c}){const signup=c.state.mode==='signup'&&!c.props.admin,f=c.state.form||{},change=(key,value)=>c.setState(s=>({form:{...s.form,[key]:value}}));return <div className="zip-fields">{signup&&<><label className="zip-field">Confirm password<input type="password" autoComplete="new-password" value={f.confirmPassword||''} onChange={e=>change('confirmPassword',e.target.value)} required/></label><label style={{display:'flex',alignItems:'start',gap:10,fontSize:13,lineHeight:1.5}}><input type="checkbox" checked={!!f.acceptTerms} onChange={e=>change('acceptTerms',e.target.checked)} required/><span>I accept the <Link to="/terms-of-service">Terms</Link> and <Link to="/privacy-policy">Privacy Policy</Link>.</span></label></>}{!signup&&!c.props.admin&&<Link to="/forgot-password" style={{fontSize:13,display:'inline-block',padding:'4px 0'}}>Forgot password?</Link>}</div>}
export function UiSignOut({logic:c}){return <L as="button" type="button" onClick={async()=>{stopRealtime();await c.props.dispatch(signOut());c.props.navigate('/login')}} style={{display:'flex',gap:8,padding:'10px 12px',border:'1px solid currentColor',background:'transparent',borderRadius:10,fontSize:13,color:'inherit',cursor:'pointer',marginTop:8}}>Sign out</L>}
export { BridgeStatus } from './BridgeStatus.jsx'

import {sessionPortal} from './sessionPortal.js'
const API_URL=(import.meta.env.VITE_API_URL||'/api').replace(/\/$/,'')
// Images served by the API must use the API's address when it differs from the website's.
export const mediaUrl=path=>String(path||'').startsWith('/api/')?API_URL+path.slice(4):path||''
export const TOKEN_KEY='garbhika_token'
let memoryToken=null,refreshing=null,sessionRevision=0
try{localStorage.removeItem(TOKEN_KEY)}catch{}
export const accessToken=()=>memoryToken
export function setSessionToken(token){sessionRevision++;memoryToken=token||null;try{localStorage.removeItem(TOKEN_KEY)}catch{}}
export class ApiError extends Error{constructor(message,status){super(message);this.status=status}}
const unavailableMessage = 'Sorry, this service is temporarily unavailable. Please try again shortly.'
const technicalError = value => /(?:\bstack\b|\btrace\b|\bexception\b|\bundefined\b|\bnull\b|\b(?:mongodb|mongoose|redis|kms|aws|s3|jwt|secret|environment variable|env var|api key|health_data_key|internal server|database)\b|\bat\s+\w+\s*\()/i.test(value) || /\bE[A-Z_]{3,}\b|\bE11000\b|<\/?[a-z][^>]*>/.test(value)
export const friendlyErrorMessage = (value, fallback = 'We could not complete that. Please try again.') => {
  const message = typeof value === 'string' ? value.trim() : ''
  return message && !technicalError(message) ? message : fallback
}
const readJson = response => response.json().catch(()=>({}))
const responseError = (response, data, fallback) => Object.assign(new ApiError(
  response.status >= 500 ? unavailableMessage : friendlyErrorMessage(data.message, fallback),
  response.status,
), typeof data.reason === 'string' ? { reason: data.reason } : {})
async function request(url, options) {
  try {
    return await fetch(url,options)
  } catch (error) {
    if (error.name !== 'AbortError') throw new ApiError(unavailableMessage,0)
    throw error
  }
}
function sessionHeaders(){
 let cached=null
 try{cached=JSON.parse(localStorage.getItem('garbhika_user')||'null')}catch{}
 const portal=sessionPortal(globalThis.location?.hostname,globalThis.location?.pathname,cached)
 const rolePortal=sessionPortal('', '',cached)
 const expected=rolePortal===portal?(cached?.id||cached?._id):null
 return {'X-Garbhika-Portal':portal,...(expected?{'X-Garbhika-Session-User':String(expected)}:{})}
}
const withRefreshLock=fn=>globalThis.navigator?.locks?.request?globalThis.navigator.locks.request('garbhika-refresh-'+sessionHeaders()['X-Garbhika-Portal'],fn):fn()
async function refresh(){
 if(!refreshing){
  const revision=sessionRevision, headers=sessionHeaders()
  refreshing=withRefreshLock(async()=>{
   const r=await request(API_URL+'/auth/refresh',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json',...headers},body:'{}'})
   const d=await readJson(r)
   if(revision!==sessionRevision)throw new ApiError('Session changed. Please retry.',409)
   if(!r.ok)throw responseError(r,d,'Session expired.')
   if(!d.token||!d.user)throw new ApiError('Session expired.',401)
   if(headers['X-Garbhika-Session-User']&&String(d.user.id||d.user._id)!==headers['X-Garbhika-Session-User'])throw new ApiError('Session changed. Sign in again.',401)
   setSessionToken(d.token)
   return d
  }).finally(()=>{refreshing=null})
 }
 return refreshing
}
// Sensitive admin actions ask the person to confirm it's them; the dialog registers itself here.
let confirmIdentity=null
export const setReauthHandler=handler=>{confirmIdentity=handler}
export async function api(path,options={}){
 const {body,headers,...rest}=options
 const send=()=>request(API_URL+path,{...rest,credentials:'include',headers:{...sessionHeaders(),...(body!==undefined?{'Content-Type':'application/json'}:{}),...(memoryToken?{Authorization:'Bearer '+memoryToken}:{}),...headers},...(body!==undefined?{body:JSON.stringify(body)}:{})})
 let response=await send()
 if(response.status===401&&!/^\/auth\/(login|admin\/login|register|refresh|verification|google|mfa\/(enroll|verify))/.test(path)){
   try{await refresh();response=await send()}catch(e){if(e.status===401)window.dispatchEvent(new Event('garbhika:session-expired'));throw e}
 }
 let data=await readJson(response)
 if(response.status===403&&data.code==='reauth_required'&&confirmIdentity){
   if(!await confirmIdentity(data.method))throw new ApiError('Cancelled. Nothing was changed.',403)
   response=await send();data=await readJson(response)
 }
 if(!response.ok)throw responseError(response,data,'Request failed. Please try again.');return data
}
export const get=path=>api(path)
export const post=(path,body)=>api(path,{method:'POST',body})
export const patch=(path,body)=>api(path,{method:'PATCH',body})
export async function download(path,filename){const data=await api(path);const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}

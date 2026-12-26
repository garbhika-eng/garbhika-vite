import { useEffect, useRef, useState } from 'react'
import { get } from '../api/client.js'
import { L, T } from '../i18n/Locale.jsx'
import { expertPhotoError, PHOTO_ACCEPT, uploadExpertPhoto } from './expertPhoto.js'
import './expert-photo.css'

const dataUrl = photo => `data:${photo.mime};base64,${photo.base64}`

export function ExpertPhotoField({ photoId, onUploaded }) {
  const input = useRef(null)
  const [current, setCurrent] = useState('')
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!photoId) { setCurrent(''); return }
    let live = true
    get('/expert/profile/photo').then(photo => { if (live) setCurrent(dataUrl(photo)) }).catch(() => {})
    return () => { live = false }
  }, [photoId])

  useEffect(() => {
    if (!file) { setPreview(''); return }
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  function choose(event) {
    const picked = event.target.files?.[0]
    event.target.value = ''
    if (!picked) return
    const problem = expertPhotoError(picked)
    setError(problem)
    setDone(false)
    setConfirmed(false)
    setFile(problem ? null : picked)
  }

  async function upload() {
    if (!file || !confirmed || busy) return
    setBusy(true)
    setError('')
    try {
      await uploadExpertPhoto(file)
      setCurrent(preview ? await new Promise(resolve => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.readAsDataURL(file) }) : current)
      setFile(null)
      setDone(true)
      onUploaded?.()
    } catch (problem) {
      // The chosen file stays selected, so the expert can retry. Any earlier photo is unchanged.
      setError(problem.message || 'The upload failed. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  const shown = preview || current
  return (
    <fieldset className="expert-photo">
      <legend><T>Profile photo</T> <L className="expert-photo-required">Required</L></legend>
      <div className="expert-photo-preview">
        {shown ? <img src={shown} alt={preview ? 'Preview of the selected photo' : 'Your profile photo'}/> : <L>No photo yet</L>}
      </div>
      <div className="expert-photo-body">
        <L as="p">Upload a clear, recent photo of yourself. JPG, PNG or WebP, up to 5 MB, at least 320 × 320 pixels.</L>
        <L as="p" className="care-subtle">Our team can review it. Once you are approved and listed, it is shown publicly on your expert profile.</L>
        <input ref={input} type="file" accept={PHOTO_ACCEPT} onChange={choose} hidden aria-label="Profile photo file"/>
        <div className="expert-photo-actions">
          <L as="button" type="button" disabled={busy} onClick={() => input.current?.click()}>{photoId || file ? 'Change photo' : 'Choose photo'}</L>
          {file && <L as="button" type="button" className="primary" disabled={!confirmed || busy} onClick={upload}>{busy ? 'Uploading…' : error ? 'Try again' : 'Upload photo'}</L>}
        </div>
        {file && <label className="expert-photo-confirm"><input type="checkbox" checked={confirmed} disabled={busy} onChange={event => setConfirmed(event.target.checked)}/> <L>This is a photo of me.</L></label>}
        {busy && <div className="expert-photo-progress" role="progressbar" aria-label="Uploading photo"><i/></div>}
        {error && <L as="p" role="alert" className="care-error">{error}</L>}
        {done && <L as="p" role="status">Photo saved.</L>}
      </div>
    </fieldset>
  )
}

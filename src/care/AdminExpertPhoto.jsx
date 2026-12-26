import { useState } from 'react'
import { L } from '../i18n/Locale.jsx'
import { call } from './api.js'
import { ActionForm, Card, Field, useData } from './ui.jsx'
import './expert-photo.css'

export function AdminExpertPhoto({ expertId, hasPhoto, canRemove = false, onRemoved }) {
  const [removed, setRemoved] = useState(false)
  const photo = useData(hasPhoto && !removed ? `/admin/experts/${expertId}/photo` : null)
  return (
    <Card title="Profile photo">
      {!hasPhoto || removed
        ? <L as="p">{removed ? 'Photo removed. The expert has been asked to upload a new one.' : 'No photo uploaded.'}</L>
        : photo.data ? <img className="admin-expert-photo" src={`data:${photo.data.mime};base64,${photo.data.base64}`} alt="Uploaded by the expert"/>
        : <L as="p" role="status">{photo.error || 'Loading photo…'}</L>}
      {canRemove && hasPhoto && !removed && <details>
        <L as="summary">Remove this photo</L>
        <ActionForm label="Remove photo" onSubmit={form => call(`/admin/experts/${expertId}/photo`, { reason: form.get('reason') }, 'DELETE')} onDone={() => { setRemoved(true); onRemoved?.() }}>
          <L as="p" className="care-subtle">Use this if it is not a photo of the expert or is unsuitable. They are removed from listings until they upload another.</L>
          <Field label="Reason shown to the expert" name="reason" required minLength={3}/>
        </ActionForm>
      </details>}
    </Card>
  )
}

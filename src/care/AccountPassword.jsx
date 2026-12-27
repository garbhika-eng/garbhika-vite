import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { L } from '../i18n/Locale.jsx'
import { post } from '../api/client.js'
import { signOut } from '../features/auth/authSlice.js'
import { stopRealtime } from './realtime.js'
import { Card, Field, ActionForm } from './ui.jsx'

export function PasswordCard({ role }) {
  const dispatch = useDispatch(), navigate = useNavigate()
  return <Card title="Change password">
    {['admin', 'superadmin'].includes(role)
      ? <L as="p">Administrator credentials are managed through the backend environment.</L>
      : <ActionForm label="Update password" onSubmit={async form => {
        if (form.get('newPassword') !== form.get('confirm')) throw new Error('Passwords do not match.')
        await post('/me/password', { currentPassword: form.get('current'), newPassword: form.get('newPassword') })
        stopRealtime()
        await dispatch(signOut())
        navigate('/login')
      }}>
        <Field label="Current password" name="current" type="password" autoComplete="current-password" required/>
        <Field label="New password" name="newPassword" type="password" autoComplete="new-password" minLength={role === 'staff' ? 12 : 8} required/>
        <Field label="Confirm password" name="confirm" type="password" autoComplete="new-password" minLength={role === 'staff' ? 12 : 8} required/>
      </ActionForm>}
  </Card>
}

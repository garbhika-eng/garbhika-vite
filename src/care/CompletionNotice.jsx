import { L } from '../i18n/Locale.jsx'
import './expert-photo.css'

export const completionTitle = completion => completion?.missing?.some(item => item.key === 'photo')
  ? 'Upload your profile photo to complete your profile'
  : 'Complete your professional details'

export function CompletionNotice({ completion, children }) {
  if (!completion || completion.complete) return null
  const details = completion.missing.filter(item => item.key !== 'photo')
  return (
    <div className="expert-completion" role="status">
      <L as="strong">{completionTitle(completion)}</L>
      {details.length > 0 && <>
        {completion.missing.length > details.length && <L as="span">Complete your professional details</L>}
        <ul>{details.map(item => <L as="li" key={item.key}>{item.label}</L>)}</ul>
      </>}
      {children}
    </div>
  )
}

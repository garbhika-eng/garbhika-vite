import { post } from '../api/client.js'

// The server checks the file again; these rules only give faster feedback.
export const PHOTO_MAX_BYTES = 5 * 1024 * 1024
export const PHOTO_ACCEPT = 'image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp'
const EXTENSIONS = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }

const extensionType = file => EXTENSIONS[String(file?.name || '').split('.').pop().toLowerCase()] || ''
export const photoMime = file => file?.type || extensionType(file)

export function expertPhotoError(file) {
  if (!file) return 'Choose a photo to upload.'
  if (!Object.values(EXTENSIONS).includes(photoMime(file))) return 'Choose a JPG, PNG or WebP photo.'
  if (!file.size || file.size > PHOTO_MAX_BYTES) return 'The photo must be 5 MB or smaller.'
  return ''
}

export async function uploadExpertPhoto(file) {
  const error = expertPhotoError(file)
  if (error) throw new Error(error)
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).split(',')[1])
    reader.onerror = () => reject(new Error('Could not read the file.'))
    reader.readAsDataURL(file)
  })
  return post('/expert/profile/photo', { base64, mime: photoMime(file), name: extensionType(file) ? file.name : '', confirmOwnPhoto: true })
}

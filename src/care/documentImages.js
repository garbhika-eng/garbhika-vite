import {post} from '../api/client.js'

const MAX_BYTES = 10 * 1024 * 1024
const MIME_TYPES = ['image/jpeg', 'image/png']
const EXTENSIONS = {jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', pdf: 'application/pdf'}
export const DOCUMENT_IMAGE_ACCEPT = 'image/jpeg,image/png,.jpg,.jpeg,.png'

export const VERIFICATION_DOCUMENT_ACCEPT = DOCUMENT_IMAGE_ACCEPT + ',application/pdf,.pdf'

function fileMime(file) {
  return file.type || EXTENSIONS[file.name.split('.').pop().toLowerCase()]
}

function uploadError(file, allowPdf) {
  const mime = file && fileMime(file)
  if ((!MIME_TYPES.includes(mime) && !(allowPdf && mime === 'application/pdf')) ||
      file.size < 1 || file.size > MAX_BYTES)
    return allowPdf ? 'Choose a PDF, JPG or PNG file up to 10 MB.' : 'Choose a JPG or PNG image up to 10 MB.'
  return ''
}

export const verificationDocumentError = file => uploadError(file, true)

async function uploadFile(path, file, allowPdf) {
  const error = uploadError(file, allowPdf)
  if (error) throw new Error(error)
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).split(',')[1])
    reader.onerror = () => reject(new Error('Could not read the file.'))
    reader.readAsDataURL(file)
  })
  return post(path, {name: file.name, mime: fileMime(file), base64})
}

export const uploadDocumentImage = file => uploadFile('/care/documents', file, false)
export const uploadVerificationDocument = file => uploadFile('/expert/profile/verification-image', file, true)

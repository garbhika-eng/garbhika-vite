import { serviceGuides } from './services.js'
import { generalGuides } from './general.js'

// Keyed by route (with a trailing slash), matching public-page-sections.js.
export const topicGuides = { ...generalGuides, ...serviceGuides }

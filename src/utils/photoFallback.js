// Shows a person's initials if their photo cannot be loaded, instead of a broken image.
export function showInitials(event, name) {
  const image = event.currentTarget
  if (image.dataset.fallback) return
  image.dataset.fallback = 'initials'
  const letters = String(name || '').replace(/^Dr\.?\s+/i, '').split(/\s+/).map(word => word[0]).join('').slice(0, 2).toUpperCase()
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="#efe5ee"/><text x="48" y="60" font-family="Georgia,serif" font-size="34" text-anchor="middle" fill="#330d3b">${letters.replace(/[<>&]/g, '')}</text></svg>`
  image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`
}

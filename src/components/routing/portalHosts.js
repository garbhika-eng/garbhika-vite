const adminHost = 'admin.garbhika.com'
const expertHost = 'expert.garbhika.com'
const publicHost = 'garbhika.com'
const siteHosts = [publicHost, 'www.garbhika.com', adminHost, expertHost]

export function isPortalHost(hostname) {
  return hostname === adminHost || hostname === expertHost
}

export function portalHostForPath(pathname) {
  if (/^\/admin(?:-login)?(?:\/|$)/i.test(pathname)) return adminHost
  if (/^\/expert(?:\/|$)/i.test(pathname)) return expertHost
  return null
}

export function portalRedirect(hostname, { pathname, search, hash }) {
  if (!siteHosts.includes(hostname)) return null
  const portalHost = portalHostForPath(pathname)
  const isApplication = /^\/join-as-expert\/?$/i.test(pathname)
  // Let previously opened expert-host verification pages finish on their original origin.
  const isVerification = /^\/verify-email\/?$/i.test(pathname)
  const target = portalHost || (isApplication || (hostname === expertHost && !isVerification) ? publicHost : null)
  if (!target || target === hostname) return null
  return 'https://' + target + pathname + search + hash
}

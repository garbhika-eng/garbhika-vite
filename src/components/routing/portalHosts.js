const adminHost = 'admin.garbhika.com'
const expertHost = 'expert.garbhika.com'
const siteHosts = ['garbhika.com', 'www.garbhika.com', adminHost, expertHost]

export function isPortalHost(hostname) {
  return hostname === adminHost || hostname === expertHost
}

export function portalHostForPath(pathname) {
  if (/^\/admin(?:-login)?(?:\/|$)/i.test(pathname)) return adminHost
  if (/^\/(?:expert|join-as-expert)(?:\/|$)/i.test(pathname)) return expertHost
  return null
}

export function portalRedirect(hostname, { pathname, search, hash }) {
  if (!siteHosts.includes(hostname)) return null
  const target = portalHostForPath(pathname)
  if (!target || target === hostname) return null
  return 'https://' + target + pathname + search + hash
}

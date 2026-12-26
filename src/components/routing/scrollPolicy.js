const workspace = /^\/(dashboard|admin|expert)(\/|$)/

/** What a navigation should do with the scroll position: 'top', 'anchor' or 'keep'. */
export function scrollAction({ type, pathname, hash }) {
  if (workspace.test(pathname)) return 'keep' // signed-in workspaces manage their own panels
  if (type === 'POP') return 'keep' // back, forward, reload and native in-page anchors
  return hash ? 'anchor' : 'top'
}

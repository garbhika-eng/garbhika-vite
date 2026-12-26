// Keeps card rows even: every row holds the same number of cards, or all of them sit in one row.
// Card grids are listed here. Any other grid can join by adding data-balance to it.
const GRIDS = '.tg-list ul.is-grid, .tg-glossary dl, .pc-cards, .pc-steps, .pc-groups, .pc-warnings, '
  + '.site-content-sections, .editorial-list, .editorial-catalog, .editorial-topic-grid, .gr-steps, .gr-cards, .gr-stats .grid, '
  // the page grids that wrap by themselves (inline styles)
  + '.zip-ui [style*="repeat(auto-fit"], .zip-ui [style*="repeat(auto-fill"], [data-balance]'
const MIN_CARD = 210

/** How many columns to use for `count` cards when `fit` columns would fit in `width` pixels. */
export function balancedColumns(count, fit, width) {
  if (count <= fit || count % fit === 0) return fit
  for (let columns = fit - 1; columns > 1; columns -= 1) if (count % columns === 0) return columns
  return width / count >= MIN_CARD ? count : 1
}

const seen = new WeakMap()
const original = new WeakMap()

function balance(grid) {
  const cards = [...grid.children].filter(card => card.offsetParent !== null && !(card.style.gridColumn || '').includes('-1'))
  const width = grid.clientWidth
  if (!width) return
  // stays matched after its inline columns are replaced, so it is redone on resize
  grid.dataset.balance = ''
  if (!original.has(grid)) original.set(grid, grid.style.gridTemplateColumns)
  const state = `${width}:${cards.length}:${grid.style.gridTemplateColumns}`
  if (seen.get(grid) === state) return
  // back to the stylesheet's own columns, to see how many fit at this width
  grid.style.gridTemplateColumns = original.get(grid)
  const style = getComputedStyle(grid)
  if (style.display.includes('grid') && cards.length > 2) {
    const fit = style.gridTemplateColumns.split(' ').filter(track => parseFloat(track) > 1).length
    const columns = balancedColumns(cards.length, fit, width)
    if (columns !== fit) grid.style.setProperty('grid-template-columns', `repeat(${columns}, minmax(0, 1fr))`, 'important')
  }
  seen.set(grid, `${width}:${cards.length}:${grid.style.gridTemplateColumns}`)
}

export function startBalancing() {
  let frame = 0
  const run = () => { frame = 0; document.querySelectorAll(GRIDS).forEach(balance) }
  const queue = () => { frame ||= requestAnimationFrame(run) }
  new MutationObserver(queue).observe(document.body, { childList: true, subtree: true })
  new ResizeObserver(queue).observe(document.body)
  window.addEventListener('resize', queue)
  queue()
}

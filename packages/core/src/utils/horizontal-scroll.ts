/**
 * Turn plain vertical wheel steps into horizontal motion. Preserve native
 * trackpad gestures, browser zoom, and vertical scrolling in two-axis panes.
 */
export function horizontalWheel(node: HTMLElement, event: WheelEvent, contain = false) {
  if (event.defaultPrevented || !event.cancelable || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || event.deltaX || !event.deltaY) return
  if (node.scrollWidth - node.clientWidth <= 2) return
  const style = getComputedStyle(node)
  if (!/^(auto|scroll)$/.test(style.overflowX)) return
  if (node.scrollHeight > node.clientHeight + 2 && /^(auto|scroll)$/.test(style.overflowY)) return
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? node.clientWidth : 1
  const before = node.scrollLeft
  node.scrollLeft += event.deltaY * unit * (style.direction === 'rtl' ? -1 : 1)
  if (contain || node.scrollLeft !== before) event.preventDefault()
}

/** Attach to one strip, or delegate to matching descendants. Returns cleanup for useEffect/onMount. */
export function trackHorizontalScroll(root: HTMLElement, selector?: string) {
  function wheel(event: WheelEvent) {
    if (!(event.target instanceof Element)) return
    const node = selector ? event.target.closest(selector) : root
    if (!(node instanceof HTMLElement) || !root.contains(node)) return
    for (let child: Element | null = event.target; child && child !== node; child = child.parentElement) {
      if (child.matches('textarea,select,[contenteditable=true]')) return
      if (child.scrollHeight > child.clientHeight + 2 && /^(auto|scroll)$/.test(getComputedStyle(child).overflowY)) return
    }
    horizontalWheel(node, event)
  }
  root.addEventListener('wheel', wheel, { passive: false })
  return () => root.removeEventListener('wheel', wheel)
}

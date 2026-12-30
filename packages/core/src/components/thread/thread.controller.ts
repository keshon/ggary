export interface ThreadOptions {
  label: string
  /** Start at the latest message and follow new content until the reader scrolls away. */
  follow?: boolean
  /** ID of a message to reveal instead of following the tail. */
  jumpTarget?: string
  jumpLabel?: string
  onFollowingChange?: (following: boolean) => void
}

export function observeThread(root: HTMLElement, options: () => ThreadOptions, showJump: (direction: 'up' | 'down' | null) => void) {
  const content = root.querySelector<HTMLElement>(':scope > [data-part="messages"]')!
  const dock = root.querySelector<HTMLElement>(':scope > [data-part="dock"]')!
  let following = options().follow !== false && root.dataset.following !== 'false'
  let initialized = false
  function sync() {
    if (!root.clientHeight) return
    const atEnd = root.scrollHeight - root.clientHeight - root.scrollTop <= 4
    if (atEnd !== following) {
      following = atEnd
      options().onFollowingChange?.(following)
    }
    root.dataset.following = String(atEnd)
    const target = findTarget(root, options().jumpTarget)
    if (!target) return showJump(atEnd ? null : 'down')
    const bounds = root.getBoundingClientRect()
    const rect = target.getBoundingClientRect()
    const bottom = bounds.bottom - dock.offsetHeight
    showJump(rect.top < bounds.top - 1 ? 'up' : rect.bottom > bottom + 1 && rect.top > bounds.top + 1 ? 'down' : null)
  }
  function resize() {
    if (!root.clientHeight) return
    root.style.setProperty('--gg-thread-dock', dock.offsetHeight + 'px')
    if (following && options().follow !== false) root.scrollTop = root.scrollHeight
    initialized = true
    sync()
  }
  function onScroll() {
    if (initialized) sync()
  }
  root.addEventListener('scroll', onScroll)
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize)
  for (const element of [root, content, dock]) observer?.observe(element)
  resize()
  return () => {
    root.removeEventListener('scroll', onScroll)
    observer?.disconnect()
  }
}

function findTarget(root: HTMLElement, id?: string) {
  const target = id && root.ownerDocument.getElementById(id)
  return target && root.contains(target) ? target : null
}

export function jumpThread(root: HTMLElement, id?: string) {
  const target = findTarget(root, id)
  if (target) {
    root.scrollTop += target.getBoundingClientRect().top - root.getBoundingClientRect().top
  } else root.scrollTop = root.scrollHeight
  root.focus({ preventScroll: true })
}

/** Keep the same reading position across a disclosure or a timeline jump. */
export function captureThreadPosition(anchor: HTMLElement) {
  const root = anchor.closest<HTMLElement>('[data-gg-thread]')
  if (!root) return
  const offset = anchor.getBoundingClientRect().top - root.getBoundingClientRect().top
  return () => {
    if (!root.contains(anchor)) return
    root.scrollTop += anchor.getBoundingClientRect().top - root.getBoundingClientRect().top - offset
  }
}

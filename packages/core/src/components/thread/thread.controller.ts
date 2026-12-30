export interface ThreadMarker {
  id: string
  label: string
  preview?: string
  kind?: 'message' | 'error' | 'review'
}

export interface ThreadOptions {
  markers?: readonly ThreadMarker[]
  onMarkerSelect?: (marker: ThreadMarker) => void
  label: string
  /** Start at the latest message and follow new content until the reader scrolls away. */
  follow?: boolean
  /** ID of a message to reveal instead of following the tail. */
  jumpTarget?: string
  jumpLabel?: string
  onFollowingChange?: (following: boolean) => void
}

// Explicit navigation must win over the resize triggered by opening a disclosure.
const syncPosition = new WeakMap<HTMLElement, () => void>()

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
    root.style.setProperty('--gg-thread-reading-height', Math.max(0, root.clientHeight - dock.offsetHeight) + 'px')
    root.style.setProperty('--gg-thread-dock', dock.offsetHeight + 'px')
    if (following && options().follow !== false) root.scrollTop = root.scrollHeight
    initialized = true
    sync()
  }
  function onScroll() {
    if (initialized) sync()
  }
  syncPosition.set(root, sync)
  root.addEventListener('scroll', onScroll)
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize)
  for (const element of [root, content, dock]) observer?.observe(element)
  resize()
  return () => {
    syncPosition.delete(root)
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

/** Reveal a search result inside a thread without scrolling the outer page. */
export function revealThreadTarget(target: HTMLElement) {
  const root = target.closest<HTMLElement>('[data-gg-thread]')
  if (!root) return
  const disclosures: HTMLDetailsElement[] = []
  for (let node: HTMLElement | null = target; node && node !== root; node = node.parentElement) {
    if (node instanceof HTMLDetailsElement && !node.open) disclosures.push(node)
  }
  for (const node of disclosures.reverse()) node.open = true
  const top = root.getBoundingClientRect().top
  root.scrollTop += target.getBoundingClientRect().top - top - 16
  syncPosition.get(root)?.()
  const focus = target.matches('details') ? target.querySelector('summary') : root
  focus?.focus({ preventScroll: true })
  const marker = target.matches('details') ? focus :
    target.querySelector<HTMLElement>('[data-scope="turn"][data-part="root"][data-from="user"]') ?? target
  if (marker) {
    marker.setAttribute('data-gg-revealed', '')
    setTimeout(() => marker.removeAttribute('data-gg-revealed'), 1200)
  }
  return focus
}

export type AttachmentProps = { name: string; preview?: string } & (
  | { onRemove: () => void; removeLabel: string }
  | { onRemove?: undefined; removeLabel?: undefined }
)

/** Keep a single preview mounted while crossing consecutive markers. */
export function observeMarkerPreview(root: HTMLElement, show: (id: string | null, busy: boolean) => void) {
  let active: string | null = null
  let timer: ReturnType<typeof setTimeout>
  function change(event: Event) {
    const target = event.target
    if (!(target instanceof Element) || target.closest('[data-gg-thread]') !== root) return
    const id = target.closest<HTMLElement>('[data-marker-id]')?.dataset.markerId ?? null
    if (active === id && id) { clearTimeout(timer); show(id, false); return }
    if (!active && !id) return
    clearTimeout(timer)
    if (!id) {
      timer = setTimeout(() => { active = null; show(null, false) }, 70)
      return
    }
    const pending = active !== null && !matchMedia('(prefers-reduced-motion: reduce)').matches
    active = id
    show(id, pending)
    if (pending) timer = setTimeout(() => show(id, false), 85)
  }
  function hide() {
    clearTimeout(timer)
    active = null
    show(null, false)
  }
  function blur(event: FocusEvent) {
    if (!(event.relatedTarget instanceof Element && event.relatedTarget.closest('[data-marker-id]'))) hide()
  }
  root.addEventListener('pointerover', change)
  root.addEventListener('focusin', change)
  root.addEventListener('pointerleave', hide)
  root.addEventListener('focusout', blur, true)
  return () => {
    clearTimeout(timer)
    root.removeEventListener('pointerover', change)
    root.removeEventListener('focusin', change)
    root.removeEventListener('pointerleave', hide)
    root.removeEventListener('focusout', blur, true)
  }
}

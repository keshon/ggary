import { composerQuery, completeComposerQuery } from '../composer/composer.suggestions'

export interface ComposerSuggestion {
  /** Text to match, including its trigger. */
  value: string
  description?: string
  /** Optional replacement, for example a quoted file name. */
  insert?: string
}
export interface SuggestionsOptions {
  items: readonly ComposerSuggestion[]
  labels?: Record<string, string>
  emptyLabel?: string
  onValueChange: (value: string) => void
  onSelectItem?: (item: ComposerSuggestion) => void
  /** Ctrl/Command + Enter queues a draft. Plain Tab only completes a visible option. */
  onQueue?: (value: string) => void
}
export interface SuggestionList {
  items: ComposerSuggestion[]
  index: number
  label: string
}

export function matchSuggestions(items: readonly ComposerSuggestion[], prefix: string) {
  const needle = prefix.toLowerCase()
  const matches = items.filter(item => item.value[0] === prefix[0] && item.value.toLowerCase().includes(needle.slice(1)))
  const rank = (item: ComposerSuggestion) => Number(item.value.toLowerCase().startsWith(needle))
  return matches.sort((a, b) => rank(b) - rank(a))
}

/** Capture before the inner Composer handles Enter. Keep focus on the textarea. */
export function attachSuggestions(root: HTMLElement, id: string, options: () => SuggestionsOptions,
  render: (list: SuggestionList | null) => void) {
  const field = root.querySelector('textarea')
  if (!field) throw new Error('ComposerSuggestions requires a textarea or Composer')
  const input = field
  const events = new AbortController()
  const signal = events.signal
  let active: SuggestionList | null = null
  let previous = ''
  let composing = false
  let dismissed = false
  let frame = 0
  const current = () => composerQuery(input.value, input.selectionStart, input.selectionEnd,
    [...new Set(options().items.map(item => item.value[0]))].join(''))
  function close() {
    previous = ''
    active = null
    input.removeAttribute('aria-activedescendant')
    input.removeAttribute('aria-controls')
    render(null)
  }
  // Measure the actual gap to the nearest clipping ancestor, including nested threads.
  function fit() {
    const menu = root.querySelector<HTMLElement>('[role=listbox]')
    const panel = menu?.parentElement
    if (!panel || !menu) return
    let top = window.visualViewport?.offsetTop ?? 0
    for (let node = root.parentElement; node; node = node.parentElement) {
      if (getComputedStyle(node).overflowY !== 'visible') top = Math.max(top, node.getBoundingClientRect().top)
    }
    const available = panel.getBoundingClientRect().bottom - top - (panel.offsetHeight - menu.offsetHeight)
    menu.style.setProperty('--gg-suggestions-space', Math.max(0, Math.floor(available) - 2) + 'px')
    const option = menu.querySelector<HTMLElement>('[aria-selected=true]')
    if (!option) return
    if (option.offsetTop < menu.scrollTop) menu.scrollTop = option.offsetTop
    if (option.offsetTop + option.offsetHeight > menu.scrollTop + menu.clientHeight)
      menu.scrollTop = option.offsetTop + option.offsetHeight - menu.clientHeight
  }
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(fit)
  observer?.observe(root)
  const region = root.closest('[data-gg-thread]')
  if (region) observer?.observe(region)
  window.addEventListener('resize', fit, {signal})
  window.visualViewport?.addEventListener('resize', fit, {signal})
  function display(list: SuggestionList) {
    active = list
    render(list)
    input.setAttribute('aria-controls', id)
    if (list.items.length) input.setAttribute('aria-activedescendant', id + '-' + list.index)
    else input.removeAttribute('aria-activedescendant')
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(fit)
  }
  function sync() {
    if (composing || dismissed || input.ownerDocument.activeElement !== input) return
    const query = current()
    if (!query) { if (active) close(); return }
    const key = query.prefix + ':' + query.start
    if (previous === key) return
    previous = key
    display({ items: matchSuggestions(options().items, query.prefix), index: 0,
      label: options().labels?.[query.prefix[0]] ?? 'Suggestions' })
  }
  function select(index: number) {
    const item = active?.items[index]
    const query = current()
    if (!item || !query) return
    const result = completeComposerQuery(input.value, query, item.insert ?? item.value)
    close()
    options().onValueChange(result.value)
    options().onSelectItem?.(item)
    queueMicrotask(() => {
      if (signal.aborted) return
      input.focus({ preventScroll: true })
      input.setSelectionRange(result.caret, result.caret)
    })
  }
  function key(event: KeyboardEvent) {
    if (composing || event.isComposing || event.shiftKey || event.altKey) return
    if (event.metaKey || event.ctrlKey) {
      const queue = options().onQueue
      if (event.key !== 'Enter' || !queue || !input.value.trim() || input.value.trimStart().startsWith('/')) return
      event.preventDefault()
      event.stopPropagation()
      close()
      queue(input.value)
      return
    }
    sync()
    const { key } = event
    const list = active
    if (key === 'Escape' && list) {
      dismissed = true
      close()
    } else if (list?.items.length && (key === 'ArrowUp' || key === 'ArrowDown')) {
      const size = list.items.length
      display({ ...list, index: (list.index + size + (key === 'ArrowUp' ? -1 : 1)) % size })
    } else if (list?.items.length && (key === 'Enter' || key === 'Tab')) {
      if (key === 'Enter' && input.value.startsWith('/') && input.value === list.items[list.index].value) {
        close()
        return
      }
      select(list.index)
    } else return
    event.preventDefault()
    event.stopPropagation()
  }
  input.setAttribute('aria-autocomplete', 'list')
  input.addEventListener('keydown', key, {capture:true, signal})
  input.addEventListener('compositionstart', () => { composing = true; close() }, {signal})
  input.addEventListener('compositionend', () => { composing = false; sync() }, {signal})
  input.addEventListener('input', () => { dismissed = false; sync() }, {signal})
  input.addEventListener('selectionchange', sync, {signal})
  input.addEventListener('focus', sync, {signal})
  input.addEventListener('blur', () => { dismissed = false; close() }, {signal})
  sync()
  return {
    select,
    refresh() { previous = ''; sync() },
    destroy() {
      observer?.disconnect()
      events.abort()
      cancelAnimationFrame(frame)
      input.removeAttribute('aria-autocomplete')
      close()
    },
  }
}

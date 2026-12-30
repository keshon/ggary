/** A prefix must start a word. Never complete text beyond a selection. */
export function composerQuery(text: string, caret: number, end = caret, triggers = '@/') {
  if (caret !== end || caret <= 0 || caret > text.length) return
  const prefix = text.slice(0, caret).match(/\S+$/)?.[0]
  if (!prefix || !triggers.includes(prefix[0])) return
  const start = caret - prefix.length
  if (prefix[0] === '/' && start !== 0) return
  const tail = text.slice(caret).match(/^\S*/)?.[0] ?? ''
  return { prefix, start, end: caret + tail.length }
}

export function completeComposerQuery(text: string, query: { start: number; end: number }, value: string) {
  const rest = text.slice(query.end)
  const head = text.slice(0, query.start) + value
  const space = /^\s/.test(rest) ? '' : ' '
  return { value: head + space + rest, caret: head.length + space.length }
}

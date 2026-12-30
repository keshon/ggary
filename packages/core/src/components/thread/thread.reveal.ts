/** Pace a buffered reply in whole words. Resume by passing the remaining text.
 * The callback receives the cumulative visible prefix, including whitespace. */
export function revealText(text: string, render: (prefix: string) => void, charsPerSecond = 45) {
  if (!Number.isFinite(charsPerSecond) || charsPerSecond <= 0) throw new RangeError('Expected a positive speed')
  const words = text.match(/\s*\S+\s*|\s+/gu) ?? []
  let index = 0
  let end = 0
  let elapsed = 0
  let previous = performance.now()
  let frame = requestAnimationFrame(tick)
  function tick(now: number) {
    // Avoid a burst when a background tab becomes visible again.
    elapsed += Math.max(0, Math.min(100, now - previous))
    previous = now
    const before = end
    while (index < words.length && end <= elapsed * charsPerSecond / 1000) {
      end += words[index++]!.length
    }
    if (index < words.length) frame = requestAnimationFrame(tick)
    if (end !== before || !text) render(text.slice(0, end))
  }
  return () => cancelAnimationFrame(frame)
}

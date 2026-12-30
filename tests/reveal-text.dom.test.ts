import { expect, it, vi } from 'vitest'
import { revealText } from '../packages/core/src/components/thread'

it('reveals complete words, preserves whitespace and cancels pending frames', () => {
  vi.useFakeTimers()
  try {
    const render = vi.fn()
    const stop = revealText('Один  два\nтри', render, 10)
    vi.advanceTimersByTime(50)
    expect(render).toHaveBeenLastCalledWith('Один  ')
    stop()
    vi.advanceTimersByTime(2000)
    expect(render).toHaveBeenCalledTimes(1)
    revealText('два\nтри', render)
    vi.advanceTimersByTime(500)
    expect(render).toHaveBeenLastCalledWith('два\nтри')
  } finally {
    vi.useRealTimers()
  }
})

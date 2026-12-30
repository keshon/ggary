import { expect, it } from 'vitest'
import { trackHorizontalScroll as react } from '../packages/react/src/index'
import { trackHorizontalScroll as svelte } from '../packages/svelte/src/index'

for (const [name, attach] of [['React', react], ['Svelte', svelte]] as const) {
  it(name + ' delegates to new strips, preserving native gestures and boundary scroll', () => {
    const root = document.body.appendChild(document.createElement('div'))
    const detach = attach(root, '.strip')
    const strip = root.appendChild(document.createElement('div'))
    strip.className = 'strip'
    strip.style.cssText = 'width:120px;height:60px;overflow:auto'
    const child = strip.appendChild(document.createElement('div'))
    child.style.cssText = 'width:480px;height:10px'
    const wheel = (options: WheelEventInit = {}) => !child.dispatchEvent(new WheelEvent('wheel', {
      bubbles: true, cancelable: true, deltaY: 2, ...options,
    }))
    try {
      expect(wheel({ deltaMode: 1 })).toBe(true)
      expect(strip.scrollLeft).toBe(32)
      for (const gesture of [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { deltaX: 1 }]) {
        expect(wheel(gesture)).toBe(false)
      }
      expect(strip.scrollLeft).toBe(32)
      strip.scrollLeft = 1000
      expect(wheel()).toBe(false)
      expect(wheel({ deltaY: -10 })).toBe(true)
      child.style.height = '180px'
      expect(wheel()).toBe(false)
      child.style.cssText = 'width:10px;height:10px'
      expect(wheel()).toBe(false)
      child.style.width = '480px'
      detach()
      expect(wheel()).toBe(false)
    } finally {
      detach()
      root.remove()
    }
  })
}

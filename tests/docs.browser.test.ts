import { afterEach, describe, expect, it } from 'vitest'
import '../packages/theme-ggarry/src/index.css'
import { createElement, type ComponentType } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { flushSync, mount, unmount, type Component } from 'svelte'
import { PAGES } from '../apps/docs/src/manifest'

/**
 * The docs site: every page in the manifest has a demo in each framework,
 * and the two show the same thing — the same sections, and the same
 * specimens in the same order under the same labels — so a page cannot drift
 * between React and Svelte the way the old sandbox's two copies did.
 */

const reactDemos = import.meta.glob<{ default: ComponentType }>('../apps/docs/src/pages/*/*.tsx')
const svelteDemos = import.meta.glob<{ default: Component }>('../apps/docs/src/pages/*/*.svelte')
const find = <T,>(demos: Record<string, () => Promise<T>>, id: string) => Object.entries(demos).find(([path]) => path.includes(`/pages/${id}/`))?.[1]

const frames = (count = 3) =>
  new Promise<void>((resolve) => {
    let left = count
    const tick = () => (--left <= 0 ? resolve() : requestAnimationFrame(tick))
    requestAnimationFrame(tick)
  })

/** What a page shows: its sections, and each section's specimen labels, in order. */
const outline = (host: Element) =>
  [...host.querySelectorAll('.section')].map((section) => ({
    section: section.querySelector('.section-title')!.textContent,
    specimens: [...section.querySelectorAll('.specimen-label')].map((label) => label.textContent),
  }))

let reactRoot: Root | null = null
let svelteApp: ReturnType<typeof mount> | null = null
afterEach(() => {
  reactRoot?.unmount()
  reactRoot = null
  if (svelteApp) unmount(svelteApp)
  svelteApp = null
  document.body.replaceChildren()
})

describe('docs pages', () => {
  it('every page in the manifest has a demo in each framework, and every demo is in the manifest', () => {
    const ids = PAGES.map((page) => page.id)
    const folders = (demos: Record<string, unknown>) => [...new Set(Object.keys(demos).map((path) => path.split('/pages/')[1].split('/')[0]))].sort()
    expect(ids.filter((id) => !find(reactDemos, id))).toEqual([])
    expect(ids.filter((id) => !find(svelteDemos, id))).toEqual([])
    expect(folders(reactDemos).filter((id) => !ids.includes(id))).toEqual([])
    expect(folders(svelteDemos).filter((id) => !ids.includes(id))).toEqual([])
  })

  it.each(PAGES.map((page) => [page.id]))('%s shows the same specimens in React and in Svelte', async (id) => {
    const reactHost = document.createElement('div')
    const svelteHost = document.createElement('div')
    document.body.append(reactHost, svelteHost)
    const ReactPage = (await find(reactDemos, id)!()).default
    const SveltePage = (await find(svelteDemos, id)!()).default
    reactRoot = createRoot(reactHost)
    reactRoot.render(createElement(ReactPage))
    svelteApp = mount(SveltePage, { target: svelteHost })
    flushSync()
    await frames(3)
    // Examples without a visible label keep the control's accessible name, including through
    // display:contents wrappers inserted by the underlying control library.
    for (const host of [reactHost, svelteHost]) {
      for (const wrapper of host.querySelectorAll('[data-gg-hide-label]')) {
        const label = wrapper.querySelector('[data-part="label"]')
        expect(label?.textContent?.trim()).toBeTruthy()
        expect(getComputedStyle(label!).clipPath).toBe('inset(50%)')
      }
    }
    const react = outline(reactHost)
    expect(react.length).toBeGreaterThan(0)
    expect(outline(svelteHost)).toEqual(react)
    if (id === 'thread') {
      for (const host of [reactHost, svelteHost]) {
        const toolbar = host.querySelector('[data-part=toolbar]')!
        const button = toolbar.querySelector<HTMLButtonElement>('[data-icon-only]')!
        const box = button.getBoundingClientRect()
        expect(box.width).toBeGreaterThan(0)
        expect(box.width).toBe(box.height)
        button.click()
        const group = host.querySelector<HTMLDetailsElement>('[data-gg-step-group]')!
        group.querySelector('summary')!.click()
        await frames()
        expect(group.open).toBe(true)
        expect(toolbar.textContent).toContain('Workspace files')
      }
    }
    if (id === 'nav') {
      for (const host of [reactHost, svelteHost]) {
        const group = host.querySelector('[data-scope=nav][data-part=section]')!
        const rows = group.querySelectorAll<HTMLButtonElement>('[data-part=row] > button')
        rows[1].click()
        await frames()
        expect(rows[1].getAttribute('aria-current')).toBe('page')
        group.querySelector('button')!.click()
        await frames()
        expect(rows[1].getClientRects()).toHaveLength(0)
      }
    }
    if (id === 'split') {
      for (const host of [reactHost, svelteHost]) {
        const [selected, next] = host.querySelectorAll('[data-scope=list][data-part=item]')
        expect(next.getBoundingClientRect().top - selected.getBoundingClientRect().bottom).toBeGreaterThanOrEqual(2)
      }
    }
  })
})

describe('Svelte form examples', () => {
  it('browses a read-only region without changing the submitted path', async () => {
    const Page = (await find(svelteDemos, 'cascader')!()).default
    svelteApp = mount(Page, { target: document.body })
    flushSync()
    const form = document.querySelector('form')!
    const trigger = form.querySelector<HTMLButtonElement>('[data-part="trigger"][data-readonly]')!
    trigger.click()
    await frames()
    const city = [...document.querySelectorAll<HTMLElement>('[role="option"]')].find(item => item.textContent?.trim() === 'Moscow')
    expect(city).toBeTruthy()
    city!.click()
    await frames()
    expect(new FormData(form).get('territory')).toBe('tat')
  })

  for (const [page, field, target] of [
    ['cascader', 'city', 'button'],
    ['range-slider', 'budget', 'input'],
    ['time-picker', 'call', 'input'],
    ['date-picker', 'due', 'input'],
  ]) {
    it(`${page} links its summary to the editable control and clears on reset`, async () => {
      const Page = (await find(svelteDemos, page)!()).default
      svelteApp = mount(Page, { target: document.body })
      flushSync()
      const form = document.querySelector('form')!
      expect(new FormData(form).has(field)).toBe(true)
      expect(new FormData(form).has('archived')).toBe(false)
      form.requestSubmit()
      await frames()
      const link = form.querySelector<HTMLAnchorElement>('[data-scope="form-summary"][data-part="link"]')!
      expect(link).toBeTruthy()
      link.click()
      await frames()
      expect(document.activeElement).toBe(document.getElementById(link.hash.slice(1)))
      expect(document.activeElement?.localName).toBe(target)
      form.reset()
      await frames()
      expect(form.querySelector('[data-scope="form-summary"][data-part="link"]')).toBeNull()
    })
  }
})

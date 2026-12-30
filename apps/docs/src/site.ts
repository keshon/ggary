import type { NavGroup } from '@ggary/core/nav'
import { MANIFEST, PAGES, type DocPage } from './manifest'

/**
 * What the site's chrome knows before a framework draws it: the mark, the two
 * frameworks, the route and the navigation. React and Svelte each draw the
 * chrome with their own components from these.
 */

// A tinted stage separates objects with their own surface. Transparent
// controls and text need the same ground they have in a working panel.
const insetDemos = new Set([
  'button', 'button-group', 'menu', 'context-menu', 'command-palette',
  'dialog', 'sheet', 'popover', 'popconfirm',
  'container', 'flex', 'stack', 'grid', 'columns',
  'card', 'panel', 'config-provider', 'gantt',
  'composer', 'approval', 'failure', 'login', '404', '503',
])

export function demoSurface(id: string) {
  return insetDemos.has(id) ? 'inset' : 'surface'
}

/** Two G's, one inside the other, sharing a crossbar. */
export const LOGO = `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="butt" stroke-linejoin="miter" aria-hidden="true">
  <path d="M19.11 4.41 A12 12 0 1 0 28 16 H16" />
  <path d="M17.55 10.20 A6 6 0 1 0 22 16" />
</svg>`

export const FRAMEWORKS = [
  { value: 'react', label: 'React', href: `${import.meta.env.BASE_URL}react.html` },
  { value: 'svelte', label: 'Svelte', href: `${import.meta.env.BASE_URL}svelte.html` },
]

/** The same page in the other framework. */
export function goToFramework(value: string): void {
  const framework = FRAMEWORKS.find((candidate) => candidate.value === value)
  if (!framework) return
  const file = framework.href.split('/').pop() as string
  if (location.pathname.endsWith(`/${file}`)) return
  const dir = location.pathname.slice(0, location.pathname.lastIndexOf('/') + 1)
  location.href = dir + file + location.hash
}

/** A route starts #/; any other hash is a place on the page being read. */
const isRoute = (hash: string) => hash === '' || hash.startsWith('#/')

/** The page the route names: #/button. An unknown or empty route is the first page. */
export function currentPage(): DocPage {
  const id = location.hash.replace(/^#\/?/, '')
  return PAGES.find((page) => page.id === id) ?? PAGES[0]
}

export function onRouteChange(listener: (page: DocPage) => void): () => void {
  const handle = () => {
    if (!isRoute(location.hash)) return
    listener(currentPage())
    window.scrollTo(0, 0)
  }
  window.addEventListener('hashchange', handle)
  return () => window.removeEventListener('hashchange', handle)
}

const navigationCollator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' })
const searchable = (value: string) => value.toLocaleLowerCase('en').replace(/[^a-z0-9]+/g, ' ').trim()

/**
 * The navigation, from the manifest, with the page being read marked. Groups
 * retain their semantic order; component names are alphabetical within them.
 * A query matches a component's name, route or group name.
 */
export function navGroups(current: DocPage, query = ''): NavGroup[] {
  const needle = searchable(query)

  return MANIFEST.flatMap((group) => {
    const groupMatches = searchable(group.title).includes(needle)
    const pages = [...group.pages]
      .filter((page) => !needle || groupMatches || searchable(`${page.title} ${page.id}`).includes(needle))
      .sort((a, b) => navigationCollator.compare(a.title, b.title))

    return pages.length
      ? [{
          label: group.title,
          items: pages.map((page) => ({ label: page.title, href: `#/${page.id}`, current: page.id === current.id })),
        }]
      : []
  })
}

/**
 * A page opens at its top with nothing focused. What a page shows open on
 * load — a dialog, a popover — takes the focus as it opens, as it should in an
 * app, and the browser scrolls to it; here it is only on show.
 */
export function settlePage(): void {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const active = document.activeElement
      if (active instanceof HTMLElement && active.closest('.page')) active.blur()
        const side = document.querySelector<HTMLElement>('.side')
        const item = side?.querySelector<HTMLElement>('[aria-current="page"]')
        if (side && item && side.clientHeight) {
          const bounds = side.getBoundingClientRect()
          const selected = item.getBoundingClientRect()
          if (selected.top < bounds.top || selected.bottom > bounds.bottom) {
            side.scrollTop += selected.top - bounds.top - (side.clientHeight - selected.height) / 2
          }
        }
      window.scrollTo(0, 0)
    })
  )
}

/** The fixed sections every page has, in this order, when it has them. */
export const SECTIONS = [
  { key: 'variants', title: 'Variants' },
  { key: 'sizes', title: 'Sizes' },
  { key: 'states', title: 'States' },
  { key: 'composition', title: 'Composition' },
] as const
export type SectionKey = (typeof SECTIONS)[number]['key']

/** Links inside navigation specimens belong to the example, not the docs router. */
export function keepDemoRoute(event: { target: EventTarget | null; preventDefault(): void }) {
  if (event.target instanceof Element && event.target.closest(".specimen :is([data-scope='nav'], [data-scope='rail']) a")) {
    event.preventDefault()
  }
}

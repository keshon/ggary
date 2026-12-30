import { createAnatomy } from '../../types'

/**
 * The side column: groups of links, each group named. An item with sections
 * of its own stands in a `branch`, beside the `toggle` that opens its
 * `subitems`.
 */
export const navAnatomy = createAnatomy('nav', ['root', 'group', 'group-label', 'item', 'icon', 'count', 'branch', 'toggle', 'toggle-icon', 'subitems', 'section', 'section-toggle', 'section-label', 'section-count', 'rows', 'row', 'row-button', 'row-label', 'actions'] as const)
export type NavPart = (typeof navAnatomy.parts)[number]

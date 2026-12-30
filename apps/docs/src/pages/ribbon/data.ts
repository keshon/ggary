/** What the ribbon demos share: commands and overflow examples. */
import type { RibbonItem } from '@ggary/core/ribbon'
import type { IconName } from '@ggary/icons'

export const tabs: RibbonItem[] = [
  { value: 'home', label: 'Home' },
  { value: 'view', label: 'View' },
  { value: 'share', label: 'Share' },
]

export const readOnlyTabs = tabs.map(item => ({ ...item, disabled: item.value === 'share' }))

type Group = { label: string; tools: { icon: IconName; name: string }[] }

export const groups: Record<string, Group[]> = {
  home: [
    { label: 'Clipboard', tools: [{ icon: 'copy', name: 'Copy' }, { icon: 'paste', name: 'Paste' }] },
    { label: 'Records', tools: [{ icon: 'plus', name: 'New' }, { icon: 'edit', name: 'Edit' }, { icon: 'archive', name: 'Archive' }] },
    { label: 'History', tools: [{ icon: 'undo', name: 'Undo' }, { icon: 'redo', name: 'Redo' }] },
  ],
  view: [
    { label: 'Layout', tools: [{ icon: 'list', name: 'List' }, { icon: 'grid', name: 'Grid' }, { icon: 'columns', name: 'Columns' }] },
    { label: 'Results', tools: [{ icon: 'filter', name: 'Filter' }, { icon: 'sort', name: 'Sort' }] },
  ],
  share: [
    { label: 'Team', tools: [{ icon: 'link', name: 'Copy link' }, { icon: 'send', name: 'Send' }] },
    { label: 'Files', tools: [{ icon: 'upload', name: 'Import' }, { icon: 'download', name: 'Export' }] },
  ],
}

/** More tabs than fit: the tab row scrolls, with fades where it runs on. */
export const toolTabs: RibbonItem[] = [
  { value: 'tools', label: 'Tools' },
  { value: 'edit', label: 'Edit' },
  { value: 'view', label: 'View' },
  ...['History', 'Change', 'Order', 'Share', 'Find', 'Play', 'Align', 'Send'].map(label => ({ value: label.toLowerCase(), label })),
]

/** More groups than fit: the panel scrolls sideways, under the wheel too. */
export const overflowGroups: Group[] = [
  { label: 'Edit', tools: [{ icon: 'cut', name: 'Cut' }, { icon: 'copy', name: 'Copy' }, { icon: 'paste', name: 'Paste' }] },
  { label: 'History', tools: [{ icon: 'undo', name: 'Undo' }, { icon: 'redo', name: 'Redo' }, { icon: 'save', name: 'Save' }] },
  { label: 'Change', tools: [{ icon: 'edit', name: 'Edit' }, { icon: 'trash', name: 'Delete' }, { icon: 'filter', name: 'Filter' }] },
  { label: 'Order', tools: [{ icon: 'sort', name: 'Sort' }, { icon: 'grid', name: 'Grid' }, { icon: 'globe', name: 'Globe' }] },
  { label: 'View', tools: [{ icon: 'zoom-in', name: 'Zoom in' }, { icon: 'zoom-out', name: 'Zoom out' }, { icon: 'expand', name: 'Expand' }] },
  { label: 'Share', tools: [{ icon: 'download', name: 'Download' }, { icon: 'upload', name: 'Upload' }, { icon: 'share', name: 'Share' }] },
  { label: 'Find', tools: [{ icon: 'search', name: 'Search' }, { icon: 'pin', name: 'Pin' }, { icon: 'settings', name: 'Settings' }] },
  { label: 'Play', tools: [{ icon: 'play', name: 'Play' }, { icon: 'stop', name: 'Stop' }, { icon: 'skip', name: 'Skip' }] },
  { label: 'Align', tools: [{ icon: 'sidebar', name: 'Sidebar' }, { icon: 'columns', name: 'Columns' }, { icon: 'list', name: 'List' }] },
  { label: 'Send', tools: [{ icon: 'send', name: 'Send' }, { icon: 'archive', name: 'Archive' }, { icon: 'pin', name: 'Pin' }] },
]

export function toolsFor(tab: string) {
  if (tab === 'tools') return overflowGroups
  return groups[tab] ?? overflowGroups.filter(group => group.label.toLowerCase() === tab)
}

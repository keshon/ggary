import { expect, it, vi } from 'vitest'
import { mount, unmount } from 'svelte'
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { DataTree } from '../packages/react/src/index'
import SvelteTree from '../packages/svelte/src/components/data-tree/DataTree.svelte'
import '../packages/theme-ggarry/src/index.css'

for (const framework of ['React', 'Svelte']) {
  for (const table of [false, true]) it(framework + (table ? ' table' : ' tree') + ' selects a nested leaf with its original keys', async () => {
    const target = document.body.appendChild(document.createElement('div'))
    const posts = [{ title: 'One' }, { title: 'Two' }]
    const props = { table, value: table ? posts : { posts }, onSelectPath: vi.fn() }
    const root = framework === 'React' ? createRoot(target) : null
    const component = root ? null : mount(SvelteTree, { target, props })
    root?.render(createElement(DataTree, props))
    try {
      await vi.waitFor(() => expect(target.querySelectorAll('button')).toHaveLength(2))
      expect(target.querySelectorAll('tbody tr')).toHaveLength(table ? 2 : 0)
      target.querySelectorAll('button')[1].click()
      expect(props.onSelectPath).toHaveBeenCalledWith(table ? ['1', 'title'] : ['posts', '1', 'title'], 'Two')
    } finally {
      root?.unmount()
      if (component) await unmount(component)
      target.remove()
    }
  })
}

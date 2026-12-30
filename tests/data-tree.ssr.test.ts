import { expect, test } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { render } from 'svelte/server'
import { DataTree } from '../packages/react/src/components/data-tree'
import SvelteTree from '../packages/svelte/src/components/data-tree/DataTree.svelte'

for (const expandDepth of [0, 1, 2]) {
  test('DataTree renders matching fields and disclosures at depth ' + expandDepth, () => {
    const props = { expandDepth, value: { revision: 7, posts: [{ title: '<demo>', active: false }], empty: [], last: null } }
    const react = renderToStaticMarkup(createElement(DataTree, props))
    const svelte = render(SvelteTree, { props }).body
    for (const html of [react, svelte]) {
      expect(html).toContain('&lt;demo')
      expect(html).toContain('0 items')
      expect(html).toContain('data-kind="boolean"')
      expect(html.match(/<details[^>]*\bopen/g)?.length ?? 0).toBe(expandDepth)
    }
    const text = (html: string) => html.replace(/<[^>]*>|\s/g, '').replaceAll('&gt;', '>')
    expect(text(react)).toEqual(text(svelte))
  })
}

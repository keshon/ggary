<script lang="ts">
  import { navAnatomy } from '@ggary/core/nav'
import { getConfig } from '../config-provider/context'
  const config = getConfig()

  import type { Snippet } from 'svelte'

  let p: {
  size?: 'sm' | 'md' | 'lg'
  label: string
  current?: boolean
  onSelect: () => void
  indicator?: Snippet
  actions?: Snippet
  } = $props()
</script>
<div {...navAnatomy.attrs('row')} data-size={p.size ?? config().size}>
      <button {...navAnatomy.attrs('row-button')} type="button" title={p.label} aria-current={p.current ? 'page' : undefined} onclick={p.onSelect}>
        <span {...navAnatomy.attrs('row-label')}>{p.label}</span>{@render p.indicator?.()}
      </button>
      <div {...navAnatomy.attrs('actions')}>{@render p.actions?.()}</div>
    </div>

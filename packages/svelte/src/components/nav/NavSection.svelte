<script lang="ts">
  import { navAnatomy } from '@ggary/core/nav'
import { getConfig } from '../config-provider/context'
  const config = getConfig()

  import type { Snippet } from 'svelte'
  import Icon from '../icon/Icon.svelte'
  let p: {
  size?: 'sm' | 'md' | 'lg'
  label: string
  title?: string
  count?: number
  expanded: boolean
  onExpandedChange: (expanded: boolean) => void
  icon?: Snippet
  indicator?: Snippet
  children: Snippet
  } = $props()
</script>
<div {...navAnatomy.attrs('section')} data-size={p.size ?? config().size}>
      <button {...navAnatomy.attrs('section-toggle')} type="button" title={p.title} aria-expanded={p.expanded} onclick={() => p.onExpandedChange(!p.expanded)}>
        <Icon name="chevron-right"/>{@render p.icon?.()}<strong {...navAnatomy.attrs('section-label')}>{p.label}</strong><small {...navAnatomy.attrs('section-count')}>{p.count}</small>{@render p.indicator?.()}
      </button>
      <div {...navAnatomy.attrs('rows')} hidden={!p.expanded}>{@render p.children?.()}</div>
    </div>

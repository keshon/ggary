<script lang="ts">
  import { stepGroupAnatomy } from '@ggary/core/step'
import { getConfig } from '../config-provider/context'
  const config = getConfig()

  import type { Snippet } from 'svelte'
  import Icon from '../icon/Icon.svelte'
  let p: {
  size?: 'sm' | 'md' | 'lg'
  title: string
  open?: boolean
  prefix?: Snippet
  status?: Snippet
  children: Snippet
  } = $props()
</script>
<details {...stepGroupAnatomy.attrs('root')} data-size={p.size ?? config().size} data-gg-step-group="" open={p.open}>
      <summary {...stepGroupAnatomy.attrs('summary')}><Icon name="chevron-right"/>{@render p.prefix?.()}<strong {...stepGroupAnatomy.attrs('title')}>{p.title}</strong>
        <span {...stepGroupAnatomy.attrs('status')}>{@render p.status?.()}</span>
      </summary>
      <div {...stepGroupAnatomy.attrs('trace')} data-gg-trace="">{@render p.children?.()}</div>
    </details>

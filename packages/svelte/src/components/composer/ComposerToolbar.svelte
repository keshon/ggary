<script lang="ts">
  import { composerAnatomy } from '@ggary/core/composer'

  import type { Snippet } from 'svelte'

  let p: {
  label: string
  children: Snippet
  } = $props()
</script>
<div {...composerAnatomy.attrs('toolbar')} role="group" aria-label={p.label} data-gg-compact="">
      {@render p.children?.()}
    </div>

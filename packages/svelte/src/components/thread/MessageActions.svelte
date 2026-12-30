<script lang="ts">
  import type { Snippet } from 'svelte'
  let { label, children }: { label: string; children: Snippet } = $props()
</script>

<div role="group" aria-label={label} data-part="message-actions" data-gg-message-actions="">{@render children()}</div>

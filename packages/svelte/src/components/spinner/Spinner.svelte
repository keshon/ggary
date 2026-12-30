<script lang="ts">
  import { connect, type SpinnerProps } from '@ggary/core/spinner'
  import { svelteNormalizer } from '@ggary/core'

  let { label, size, variant }: SpinnerProps = $props()
  const api = $derived(connect({ label, size, variant }, svelteNormalizer))
</script>

<span {...api.rootProps}>
  {#if api.dots}
    <span {...api.dotProps}></span><span {...api.dotProps}></span><span {...api.dotProps}></span>
  {:else}
    <span {...api.trackProps}></span><span {...api.arcProps}></span>
  {/if}
</span>

<script lang="ts">
  import { Tabs } from '../../../packages/svelte/src/index'

  let { panels = true, value, ...rest }: any = $props()
</script>

{#snippet panel(item: { label: string })}
  Panel {item.label}
{/snippet}

{#if value !== undefined}
  <!-- The owner accepts requests only through a later prop update. -->
  <Tabs {...rest} panel={panels ? panel : undefined} bind:value={() => value, () => {}} />
{:else}
  <Tabs {...rest} panel={panels ? panel : undefined} />
{/if}

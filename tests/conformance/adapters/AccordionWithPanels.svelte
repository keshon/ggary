<script lang="ts">
  import { Accordion } from '../../../packages/svelte/src/index'

  let { value, ...rest }: any = $props()
</script>

{#snippet panel(item: { label: string })}
  Body {item.label}
{/snippet}

{#if value !== undefined}
  <Accordion {...rest} {panel} bind:value={() => value, () => {}} />
{:else}
  <Accordion {...rest} {panel} />
{/if}

<script lang="ts">
  import { CommandPalette } from '../../../packages/svelte/src/index'

  let { open, ...rest }: any = $props()
</script>

{#if open !== undefined}
  <!-- The owner accepts requests only through a later prop update. -->
  <CommandPalette {...rest} bind:open={() => open, () => {}} />
{:else}
  <CommandPalette {...rest} />
{/if}

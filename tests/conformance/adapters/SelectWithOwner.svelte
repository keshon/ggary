<script lang="ts">
  import { Select } from '../../../packages/svelte/src/index'

  let { value, ...rest }: any = $props()
</script>

{#if value !== undefined}
  <!-- The owner accepts requests only through a later prop update. -->
  <Select {...rest} bind:value={() => value, () => {}} />
{:else}
  <Select {...rest} />
{/if}

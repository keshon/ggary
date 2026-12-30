<script lang="ts">
  import { Gantt } from '../../../packages/svelte/src/index'

  let { collapsed, ...rest }: any = $props()
</script>

{#if collapsed !== undefined}
  <!-- The owner accepts requests only through a later prop update. -->
  <Gantt {...rest} bind:collapsed={() => collapsed, () => {}} />
{:else}
  <Gantt {...rest} />
{/if}

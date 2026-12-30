<script lang="ts">
  import { Table } from '../../../packages/svelte/src/index'
  import { textOf } from '../../../packages/core/src/components/table'

  let { renderCell, sort, ...rest }: any = $props()
</script>

{#snippet cell(row: any, column: any, index: number)}
  {@const custom = renderCell ? renderCell(row, column, index) : undefined}
  {#if custom != null}{custom}{:else}{textOf(column.value ? column.value(row) : row[column.id])}{/if}
{/snippet}

{#if sort !== undefined}
  <!-- The owner accepts requests only through a later prop update. -->
  <Table {...rest} {cell} bind:sort={() => sort, () => {}} />
{:else}
  <Table {...rest} {cell} />
{/if}

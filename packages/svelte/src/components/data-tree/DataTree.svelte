<script lang="ts">
  import { describeValue, recordTable, type DataTreeProps } from '@ggary/core/data-tree'
  import Icon from '../icon/Icon.svelte'
  let { value, expandDepth = 2, table, onSelectPath }: DataTreeProps = $props()
  let records = $derived(table && recordTable(value))
</script>

{#snippet branch(item: unknown, depth: number, path: string[], label?: string)}
  {@const info = describeValue(item)}
  {#if !info.entries?.length}
    {#snippet content()}
      {#if label !== undefined}<span data-part="key">{label}</span>{/if}
      <span data-part="value" data-kind={info.kind}>{info.text}</span>
    {/snippet}
    {#if onSelectPath}
      <button type="button" data-part="pair" title={path.join('/')} onclick={() => onSelectPath?.(path, item)}>{@render content()}</button>
    {:else}
      <div data-part="pair">{@render content()}</div>
    {/if}
  {:else if label === undefined}
    {#each info.entries as [name, child] (name)}
      {@render branch(child, depth - 1, [...path, name], info.array ? '[' + name + ']' : name)}
    {/each}
  {:else}
    <details data-part="branch" open={depth > 0}>
      <summary data-part="summary"><Icon name="chevron-right" /><span data-part="key">{label}</span><span data-part="value" data-kind={info.kind}>{info.text}</span></summary>
      <div data-part="children">
        {#each info.entries as [name, child] (name)}
          {@render branch(child, depth - 1, [...path, name], info.array ? '[' + name + ']' : name)}
        {/each}
      </div>
    </details>
  {/if}
{/snippet}

<div data-scope="data-tree" data-part="root">
  {#if records}
    <table data-part="table">
      <thead data-part="head"><tr data-part="row"><th data-part="heading" scope="col">#</th>{#each records.columns as name}<th data-part="heading" scope="col">{name}</th>{/each}</tr></thead>
      <tbody data-part="body">
        {#each records.rows as row, i}
          <tr data-part="row">
            <th data-part="heading" scope="row">{i}</th>
            {#each records.columns as name}
              <td data-part="cell">{@render branch(Object.prototype.hasOwnProperty.call(row, name) ? row[name] : undefined, expandDepth + 1, [String(i), name])}</td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  {:else}
    {@render branch(value, expandDepth + 1, [])}
  {/if}
</div>

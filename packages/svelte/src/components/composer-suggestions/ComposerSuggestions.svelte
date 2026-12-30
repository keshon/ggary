<script lang="ts">
  import { suggestionsAnatomy } from '@ggary/core/composer-suggestions'

  import { onMount, type Snippet } from 'svelte'
  import { attachSuggestions, type SuggestionsOptions, type SuggestionList } from '@ggary/core/composer-suggestions'
  let props: SuggestionsOptions & { children: Snippet } = $props()
  const id = $props.id()
  let root: HTMLDivElement
  let controller: ReturnType<typeof attachSuggestions>
  let list = $state<SuggestionList | null>(null)
  onMount(() => {
    controller = attachSuggestions(root, id, () => props, value => list = value)
    return () => controller.destroy()
  })
  $effect(() => {
    void props.items
    controller?.refresh()
  })
</script>

<div bind:this={root} {...suggestionsAnatomy.attrs('root')}>
  {#if list}
    <div {...suggestionsAnatomy.attrs('panel')}>
      <div {...suggestionsAnatomy.attrs('heading')}>{list.label} · {list.items.length}</div>
      <div {id} role="listbox" aria-label={list.label} {...suggestionsAnatomy.attrs('list')}>
        {#each list.items as item, index (item.value)}
          <button type="button" role="option" tabindex="-1" aria-selected={list.index === index}
            id={id + '-' + index} {...suggestionsAnatomy.attrs('option')}
            onmousedown={event => event.preventDefault()} onclick={() => controller.select(index)}>
            <code {...suggestionsAnatomy.attrs('value')}>{item.value}</code><span {...suggestionsAnatomy.attrs('description')}>{item.description}</span>
          </button>
        {/each}
      </div>
      {#if !list.items.length}<div {...suggestionsAnatomy.attrs('empty')} role="status">{props.emptyLabel ?? 'No matches'}</div>{/if}
    </div>
  {/if}
  {@render props.children()}
</div>

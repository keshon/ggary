<script lang="ts">
  import { threadAnatomy } from '@ggary/core/thread'

  import { type Snippet } from 'svelte'
  import { observeMarkerPreview, observeThread, jumpThread, type ThreadOptions } from '@ggary/core/thread'
  import Button from '../button/Button.svelte'
  import Skeleton from '../skeleton/Skeleton.svelte'
  import Icon from '../icon/Icon.svelte'

  let props: ThreadOptions & { children: Snippet; composer?: Snippet; hidden?: boolean } = $props()
  let root: HTMLDivElement
  let preview = $state<{id: string | null; busy: boolean}>({ id: null, busy: false })
  let current = $derived(props.markers?.find(item => item.id === preview.id))
  $effect(() => observeMarkerPreview(root, (id, busy) => preview = { id, busy }))
  let away = $state<'up' | 'down' | null>(null)
  $effect(() => {
    void props.jumpTarget
    void props.follow
    return observeThread(root, () => props, value => away = value)
  })
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard scrolling of the conversation) -->
<div bind:this={root} role="region" aria-label={props.label} tabindex="0"
  hidden={props.hidden} data-gg-thread="" {...threadAnatomy.attrs('root')} data-jump={away ?? undefined}>
  {#if props.markers?.length}
    <div data-part="markers" data-gg-markers="">
      <div data-part="marker-list" role="group" aria-label={props.label}>
        {#each props.markers as marker (marker.id)}
          <button type="button" data-part="marker" data-marker-id={marker.id} aria-label={marker.label} data-kind={marker.kind}
            onclick={() => props.onMarkerSelect ? props.onMarkerSelect(marker) : jumpThread(root, marker.id)}>
          </button>
        {/each}
      </div>
      <span data-part="preview" aria-hidden="true" data-visible={!!current}>
        {#if preview.busy}<Skeleton title lines={2}/>{:else}
          <strong data-part="preview-title">{current?.label}</strong>
          {#if current?.preview}<small data-part="preview-text">{current.preview}</small>{/if}
        {/if}
      </span>
    </div>
  {/if}
  <div {...threadAnatomy.attrs('messages')}>{@render props.children()}</div>
  <div {...threadAnatomy.attrs('dock')}>
    {#if away}
      <div {...threadAnatomy.attrs('jump')}>
        <Button size="sm" emphasis="subtle" onclick={ () => jumpThread(root, props.jumpTarget)}><Icon name={away === 'up' ? 'arrow-up' : 'arrow-down'}/>{props.jumpLabel ?? 'Latest'}</Button>
      </div>
    {/if}
    {@render props.composer?.()}
  </div>
</div>

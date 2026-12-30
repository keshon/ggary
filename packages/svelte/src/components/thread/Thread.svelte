<script lang="ts">
  import { threadAnatomy } from '@ggary/core/thread'

  import { type Snippet } from 'svelte'
  import { observeThread, jumpThread, type ThreadOptions } from '@ggary/core/thread'
  import Button from '../button/Button.svelte'
  import Icon from '../icon/Icon.svelte'

  let props: ThreadOptions & { children: Snippet; composer?: Snippet; hidden?: boolean } = $props()
  let root: HTMLDivElement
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

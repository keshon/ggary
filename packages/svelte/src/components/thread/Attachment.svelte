<script lang="ts">
  import type { AttachmentProps } from '@ggary/core/thread'
  import Button from '../button/Button.svelte'
  import Icon from '../icon/Icon.svelte'
  let { name, preview, removeLabel, onRemove }: AttachmentProps = $props()
</script>

<div data-part="attachment" data-gg-attachment="">
  {#if preview}<img data-part="thumbnail" src={preview} alt="" />{:else}<Icon name="attachment" />{/if}
  <span data-part="filename" title={name}>{name}</span>
  {#if onRemove}<Button size="sm" emphasis="minimal" iconOnly aria-label={removeLabel} onclick={onRemove}><Icon name="close" /></Button>{/if}
</div>

<script lang="ts">
  import { Thread, Attachment, MessageActions, Turn, Prose, Composer } from '../../packages/svelte/src/index'
  let { remove }: { remove: () => void } = $props()
</script>

<div style="width: 950px; height: 360px">
  <Thread label="History" markers={[{ id: 'early', label: 'First question' }]}>
    <div style="height: 900px">
      <div id="early"><Turn who="Assistant"><Prose><p>Answer</p></Prose></Turn></div>
      <MessageActions label="Answer actions"><button>Quote</button></MessageActions>
    </div>
    {#snippet composer()}
      <Composer label="Reply" placeholder="Reply">
        {#snippet attachments()}
          <Attachment name="file.txt" removeLabel="Remove" onRemove={remove} />
        {/snippet}
      </Composer>
    {/snippet}
  </Thread>
</div>

<script lang="ts">
  import { Composer, ComposerToolbar, Button, Icon, StepGroup, Thread } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
  let files = $state(false)
  let messages = $state(Array.from({length:18}, (_, i) => 'Checked file ' + (i+1)))
</script>
<DemoPage>
  {#snippet variants()}
    <Specimen label="Follow new messages · scroll up to pause" wide>
      <div style="height:320px;width:100%">
        <Thread label="Conversation">
          {#snippet composer()}<Composer label="Reply" onSend={v=>messages.push(v)}/>
            <ComposerToolbar label="Tools"><Button size="sm" iconOnly aria-label="Show files" aria-pressed={files} onclick={()=>files=!files}><Icon name="folder"/></Button>{#if files}Workspace files{/if}</ComposerToolbar>
          {/snippet}
          <StepGroup title="Checks">{#snippet status()}<span>2 calls</span>{/snippet}Lint · Tests</StepGroup>
          {#each messages as m}<p>{m}</p>{/each}
        </Thread>
      </div>
    </Specimen>
  {/snippet}
</DemoPage>

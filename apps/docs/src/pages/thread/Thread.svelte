<script lang="ts">
  import './thread-demo.css'
  import { conversation } from './conversation'
  import { Composer, ComposerToolbar, Button, Icon, Stack, StepGroup, Turn, Thread } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
  let files = $state(false)
  let messages = $state([] as string[])
</script>
<DemoPage>
  {#snippet variants()}
    <Specimen label="Follow new messages Â· scroll up to pause" wide>
      <div class="thread-demo">
        <Thread label="Conversation">
          {#snippet composer()}
            <Composer label="Reply" placeholder="Write a reply…" onSend={v=>messages.push(v)}/>
            <ComposerToolbar label="Tools">
              <Button size="sm" emphasis="minimal" iconOnly aria-label="Show workspace files" aria-pressed={files} onclick={()=>files=!files}>
                <Icon name="folder"/>
              </Button>
              <small>Workspace files (2)</small>
            </ComposerToolbar>
            {#if files}<small>Search.tsx · Search.test.tsx</small>{/if}
          {/snippet}
          <Stack gap="loose">
            {#each conversation.slice(0, -1) as text,i}<Turn who={i%2?'Agent':'You'} from={i%2?'agent':'user'}>{text}</Turn>{/each}
            <StepGroup title="Checks">{#snippet status()}<span>2 calls</span>{/snippet}Lint · Tests</StepGroup>
            <Turn who="Agent">{conversation.at(-1)}</Turn>
            {#each messages as text}<Turn who="You" from="user">{text}</Turn>{/each}
          </Stack>
        </Thread>
      </div>
    </Specimen>
  {/snippet}
</DemoPage>

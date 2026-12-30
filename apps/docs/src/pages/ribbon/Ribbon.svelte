<script lang="ts">
  import { Icon, Ribbon, RibbonGroup, RibbonSeparator, RibbonTool, ToolbarButton } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
  import { readOnlyTabs, tabs, toolTabs, toolsFor } from './data'

  let last = $state<Record<string, string>>({})
</script>

{#snippet example(kind: 'strip' | 'cards' | 'locked' | 'overflow')}
  {@const cards = kind === 'cards'}
  {@const items = kind === 'overflow' ? toolTabs : kind === 'locked' ? readOnlyTabs : tabs}
  <div class:ribbon-window={kind === 'overflow'}>
    <Ribbon label="Record tools" {items} variant={cards ? 'cards' : 'strip'} defaultValue={kind === 'overflow' ? 'tools' : kind === 'locked' ? 'view' : 'home'}>
      {#snippet panel(item)}
        {#each toolsFor(item.value) as group, index (group.label)}
          {#if index > 0}<RibbonSeparator />{/if}
          <RibbonGroup label={group.label}>
            {#each group.tools as tool (tool.name)}
              {#snippet button()}
                <ToolbarButton size="sm" emphasis="minimal" aria-label={tool.name} title={tool.name}
                  onclick={() => last[kind] = [item.label, group.label, tool.name].join(' / ')}>
                  <Icon name={tool.icon} size={cards ? 'lg' : 'md'} />
                  {#if cards}{tool.name}{/if}
                </ToolbarButton>
              {/snippet}
              {#if cards}<RibbonTool>{@render button()}</RibbonTool>{:else}{@render button()}{/if}
            {/each}
          </RibbonGroup>
        {/each}
      {/snippet}
    </Ribbon>
    <output class="ribbon-command">{last[kind] || 'Select a command to preview its event.'}</output>
  </div>
{/snippet}

<DemoPage>
  {#snippet variants()}
    <Specimen label="Strip · compact tools" wide>{@render example('strip')}</Specimen>
    <Specimen label="Cards · icons and captions" wide>{@render example('cards')}</Specimen>
  {/snippet}
  {#snippet states()}
    <Specimen label="Share disabled · restricted workspace" wide>{@render example('locked')}</Specimen>
  {/snippet}
  {#snippet composition()}
    <Specimen label="Narrow window · scroll tabs and groups independently" wide>{@render example('overflow')}</Specimen>
  {/snippet}
</DemoPage>

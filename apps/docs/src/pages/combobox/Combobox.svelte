<script lang="ts">
  import { Button, Combobox, ConfigProvider, Dialog, Popover } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
  import { companies, searchCompanies } from '../../data/inputs-pickers'
  import { tags } from './data'

  let dialogOpen = $state(false)
  let createdTags = $state([...tags])
  let submitted = $state('No submission yet')
  const SIZES = ['sm', 'md', 'lg'] as const
  let accepted = $state<string | null>('acme')
  let requested = $state<string | null>(null)
</script>

<DemoPage>
  {#snippet variants()}
    <Specimen label="No visible label" hideLabel><Combobox label="Company" items={companies} placeholder="Find a company" /></Specimen>
    <Specimen label="items"><Combobox label="Company" items={companies} defaultValue="acme" /></Specimen>
    <Specimen label="load, selectedItems">
      <Combobox label="Company" load={searchCompanies} defaultValue="cobalt" selectedItems={[companies[2]]} placeholder="Type to search" />
    </Specimen>
    <Specimen label="multiple" wide><Combobox label="Tags" items={tags} multiple defaultValue={['enterprise', 'renewal', 'partner']} placeholder="Add a tag" /></Specimen>
  {/snippet}
  {#snippet sizes()}
    {#each SIZES as size (size)}
      <Specimen label={`size="${size}"`}><Combobox {size} label="Company" items={companies} defaultValue="borealis" /></Specimen>
    {/each}
  {/snippet}
  {#snippet states()}
    <Specimen label="placeholder"><Combobox label="Company" items={companies} placeholder="Anyone" /></Specimen>
    <Specimen label="disabled"><Combobox label="Company" items={companies} defaultValue="delta" disabled /></Specimen>
    <Specimen label="multiple disabled" wide><Combobox label="Tags" items={tags} multiple defaultValue={['trial', 'startup']} disabled /></Specimen>
  {/snippet}
  {#snippet composition()}
    <Specimen label="controlled owner can refuse" wide>
      <div class="select-pilot-layout">
        <Combobox label="Controlled company" items={companies}
          bind:value={() => accepted, next => requested = Array.isArray(next) ? next[0] ?? null : next ?? null} />
        <div class="select-pilot-actions">
          <Button onclick={() => accepted = requested}>Accept requested value</Button>
          <output>Requested: {requested ?? 'none'}</output>
        </div>
      </div>
    </Specimen>
    <Specimen label="async creation + multiple" wide>
      <Combobox label="Create tags" items={createdTags} multiple placeholder="Type a new tag" onCreate={async text => {
        if (text.toLowerCase() === 'error') throw new Error('Demo creation failure; try another name')
        const item = { value: `created:${text}`, label: text }; createdTags = [...createdTags, item]; return item
      }} />
    </Specimen>
    <Specimen label="native submission/reset" wide>
      <form class="select-pilot-layout" onsubmit={event => { event.preventDefault(); submitted = new FormData(event.currentTarget).getAll('tags').join(', ') || 'Empty selection' }}>
        <Combobox label="Form tags" name="tags" items={tags} multiple defaultValue={['enterprise']} />
        <div class="select-pilot-actions"><Button type="submit">Submit tags</Button><Button type="reset">Reset tags</Button><output>{submitted}</output></div>
      </form>
    </Specimen>
    <Specimen label="Dialog + local dark/RTL" wide>
      <ConfigProvider mode="dark" dir="rtl">
        <Dialog title="Combobox host">
          {#snippet trigger(props)}<Button {...props}>Open Combobox host</Button>{/snippet}
          <Combobox label="Hosted company" items={companies} placeholder="Type to filter" />
        </Dialog>
      </ConfigProvider>
    </Specimen>
    <Specimen label="Popover + remote search" wide>
      <Popover title="Remote companies">
        {#snippet trigger(props)}<Button {...props}>Open remote search</Button>{/snippet}
        <Combobox label="Remote company" load={searchCompanies} placeholder="Type to search" />
      </Popover>
    </Specimen>
    <Specimen label="Dialog + multiple selection" wide>
      <Dialog title="Manage tags" bind:open={dialogOpen}>
        {#snippet trigger(props)}<Button {...props}>Edit tags</Button>{/snippet}
        <div class="select-pilot-layout"><Combobox label="Dialog tags" items={tags} multiple defaultValue={['enterprise']} /></div>
        {#snippet footer()}<Button emphasis="high" onclick={() => dialogOpen = false}>Done</Button>{/snippet}
      </Dialog>
    </Specimen>
  {/snippet}
</DemoPage>

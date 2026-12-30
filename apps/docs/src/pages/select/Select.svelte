<script lang="ts">
  import { Button, ConfigProvider, Dialog, Form, FormSummary, Popover, Select, Sheet, TimePicker } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
  import { stages } from '../../data/inputs-pickers'

  const SIZES = ['sm', 'md', 'lg'] as const

  let result = $state('No submission yet')
  let accepted = $state<string | null>('talks')
  let requested = $state<string | null>(null)
  let calls = $state(0)
  let loaded = $state(false)
</script>

<DemoPage>
  {#snippet variants()}
    <Specimen label="No visible label" hideLabel><Select label="Stage" items={stages} placeholder="Choose a stage" /></Specimen>
  {/snippet}
  {#snippet sizes()}
    {#each SIZES as size (size)}
      <Specimen label={`size="${size}"`}><Select {size} label="Stage" items={stages} defaultValue="talks" /></Specimen>
    {/each}
  {/snippet}
  {#snippet states()}
    <Specimen label="Default selection"><Select label="Stage" items={stages} defaultValue="talks" /></Specimen>
    <Specimen label="placeholder"><Select label="Stage" items={stages} placeholder="Choose a stage" /></Specimen>
    <Specimen label="defaultValue"><Select label="Stage" items={stages} defaultValue="offer" /></Specimen>
    <Specimen label="disabled"><Select label="Stage" items={stages} defaultValue="won" disabled /></Specimen>
  {/snippet}
  {#snippet composition()}
    <Specimen label="dark island + RTL" wide>
      <ConfigProvider mode="dark" dir="rtl"><Select label="Scoped stage" items={stages} defaultValue="talks" /></ConfigProvider>
    </Specimen>
    <Specimen label="nested popover" wide>
      <Popover title="Select inside popover">
        {#snippet trigger(props)}<Button {...props}>Open select popover</Button>{/snippet}
        <Select label="Popover stage" items={stages} defaultValue="talks" />
      </Popover>
    </Specimen>
    <Specimen label="modal dialog" wide>
      <Dialog title="Select inside dialog">
        {#snippet trigger(props)}<Button {...props}>Open select dialog</Button>{/snippet}
        <div class="select-pilot-layout">
          <Select label="Dialog stage" items={stages} defaultValue="talks" />
          <TimePicker label="Dialog time" locale="en-GB" defaultValue="14:30" />
        </div>
      </Dialog>
    </Specimen>
    <Specimen label="modal sheet" wide>
      <Sheet title="Select inside sheet">
        {#snippet trigger(props)}<Button {...props}>Open select sheet</Button>{/snippet}
        <Select label="Sheet stage" items={stages} defaultValue="talks" />
      </Sheet>
    </Specimen>
    <Specimen label="validation, submission, reset" wide>
      <Form validate={data => data.get('stage') ? {} : { stage: 'Choose a stage' }}
        onSubmit={data => { result = 'Submitted: ' + data.get('stage') }}>
        <div class="select-pilot-layout">
          <FormSummary />
          <Select label="Form stage" name="stage" items={stages} placeholder="Choose a stage" />
          <div class="select-pilot-actions">
            <Button type="submit">Submit stage</Button>
            <Button type="reset">Reset stage</Button>
          </div>
          <output>{result}</output>
        </div>
      </Form>
    </Specimen>
    <Specimen label="controlled owner can refuse" wide>
      <div class="select-pilot-layout">
        <Select label="Controlled stage" items={stages}
          bind:value={() => accepted, next => { requested = next; calls++ }} />
        <output>Requested: {requested ?? 'none'}; callbacks: {calls}</output>
        <div class="select-pilot-actions">
          <Button disabled={calls === 0} onclick={() => accepted = requested}>Accept requested value</Button>
        </div>
      </div>
    </Specimen>
    <Specimen label="dynamic empty list" wide>
      <div class="select-pilot-layout">
        <Select label="Dynamic stage" items={loaded ? stages : []} />
        <div class="select-pilot-actions">
          <Button onclick={() => loaded = !loaded}>{loaded ? 'Clear options' : 'Load options'}</Button>
        </div>
      </div>
    </Specimen>
  {/snippet}
</DemoPage>

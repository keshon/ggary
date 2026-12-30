<script lang="ts">
  import { Button, Cluster, ConfigProvider, DatePicker, Field, Fieldset, Form, FormSummary, Input, Stack } from '@ggary/svelte'
  import { rangePresets } from '@ggary/core/date-picker'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'

  const SIZES = ['sm', 'md', 'lg'] as const

  let saved = $state('')
  function validate(data: FormData) {
    if (!data.get('due')) return { due: 'Choose a due date' }
    if (!String(data.get('period')).includes('/')) return { period: 'Choose a start and end date' }
    return {}
  }
  function submit(data: FormData) {
    if (data.get('due') === '2026-10-14') return { errors: { due: 'This date is fully booked. Choose another day.' } }
    saved = `Saved date: ${data.get('due')}; period: ${data.get('period')}.`
  }
</script>

<DemoPage>
  {#snippet variants()}
    <Specimen label="No visible label" hideLabel><DatePicker label="Due date" locale="en-GB" defaultValue="2026-10-14" /></Specimen>
    <Specimen label={`mode="single"`}><DatePicker label="Follow up on" locale="en-GB" mode="single" defaultValue="2026-10-14" /></Specimen>
    <Specimen label={`mode="range"`} wide>
      <DatePicker label="Registered between" locale="en-GB" mode="range" defaultValue={{ start: '2026-10-12', end: '2026-10-16' }} />
    </Specimen>
    <Specimen label={`mode="range" months={2}`} wide>
      <DatePicker label="Stay" locale="en-GB" mode="range" months={2} defaultValue={{ start: '2026-10-26', end: '2026-11-06' }} />
    </Specimen>
    <Specimen label="time" wide><DatePicker label="Meeting starts" locale="en-GB" time defaultValue="2026-10-14T15:30" /></Specimen>
  {/snippet}
  {#snippet sizes()}
    {#each SIZES as size (size)}
      <Specimen label={`size="${size}"`}><DatePicker {size} label="Close by" locale="en-GB" defaultValue="2026-11-30" /></Specimen>
    {/each}
  {/snippet}
  {#snippet states()}
    <Specimen label="empty"><DatePicker label="Follow up on" locale="en-GB" /></Specimen>
  {/snippet}
  {#snippet composition()}
    <Specimen label="Field · required, ranges, server errors and reset" wide>
      <Form {validate} onreset={() => saved = ''} onSubmit={submit}>
        <Stack>
          <FormSummary />
          <DatePicker name="due" label="Due date" locale="en-GB" min="2026-10-01" max="2026-12-31" />
          <p>Choose 14 October to test a booking conflict.</p>
          <DatePicker name="period" label="Date range" mode="range" locale="en-GB" />
          <Field label="Read-only date" readOnly><Input name="fixed" readOnly defaultValue="2026-10-14" /></Field>
          <Fieldset disabled legend="Disabled section"><DatePicker name="archived" label="Archived date" defaultValue="2026-10-14" /></Fieldset>
          <Cluster><Button type="submit" emphasis="high">Save dates</Button><Button type="reset">Reset dates</Button></Cluster>
          <p role="status">{saved || 'No dates saved yet.'}</p>
        </Stack>
      </Form>
    </Specimen>
    <Specimen label={`mode="range" presets={rangePresets()}`} wide>
      <DatePicker label="Registered between" locale="en-GB" mode="range" presets={rangePresets()} />
    </Specimen>
    <Specimen label='local dark, dir="rtl"'>
      <ConfigProvider mode="dark" dir="rtl">
        <DatePicker label="RTL date" locale="en-GB" defaultValue="2026-10-14" />
      </ConfigProvider>
    </Specimen>
  {/snippet}
</DemoPage>

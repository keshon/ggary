<script lang="ts">
  import { Button, Cluster, ConfigProvider, DatePicker, Field, Form, FormSummary, Input, Stack, TimePicker } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'

  const SIZES = ['sm', 'md', 'lg'] as const

  let saved = $state('')
  function validate(data: FormData) {
    if (!data.get('call')) return { call: 'Choose a call time' }
    if (!String(data.get('appointment')).includes('T')) return { appointment: 'Choose a date and time' }
    return {}
  }
  function submit(data: FormData) {
    if (data.get('call') === '14:30') return { errors: { call: 'This time is fully booked. Choose another time.' } }
    saved = `Saved time: ${data.get('call')}; appointment: ${data.get('appointment')}.`
  }
</script>

<DemoPage>
  {#snippet variants()}
    <Specimen label="No visible label" hideLabel><TimePicker label="Call time" locale="en-GB" defaultValue="14:30" /></Specimen>
    <Specimen label={`locale="en-GB"`}><TimePicker label="Call at" locale="en-GB" defaultValue="14:30" /></Specimen>
    <Specimen label={`locale="en-US"`}><TimePicker label="Call at" locale="en-US" defaultValue="14:30" /></Specimen>
  {/snippet}
  {#snippet sizes()}
    {#each SIZES as size (size)}
      <Specimen label={`size="${size}"`}><TimePicker {size} label="Starts" locale="en-GB" defaultValue="09:00" /></Specimen>
    {/each}
  {/snippet}
  {#snippet states()}
    <Specimen label="empty"><TimePicker label="Call at" locale="en-GB" /></Specimen>
  {/snippet}
  {#snippet composition()}
    <Specimen label="Field · time and DateTime constraints" wide>
      <Form {validate} onreset={() => saved = ''} onSubmit={submit}>
        <Stack>
          <FormSummary />
          <TimePicker name="call" label="Call time" locale="en-GB" min="09:00" max="18:00" />
          <p>Choose 14:30 to test a booking conflict.</p>
          <DatePicker name="appointment" label="Appointment" time locale="en-GB" />
          <Field label="Read-only time" readOnly><Input name="fixed" readOnly defaultValue="14:30" /></Field>
          <Cluster><Button type="submit" emphasis="high">Save times</Button><Button type="reset">Reset times</Button></Cluster>
          <p role="status">{saved || 'No times saved yet.'}</p>
        </Stack>
      </Form>
    </Specimen>
    <Specimen label='local dark, dir="rtl"'>
    <ConfigProvider mode="dark" dir="rtl">
      <TimePicker label="RTL time" locale="en-GB" defaultValue="14:30" />
    </ConfigProvider>
  </Specimen>
  {/snippet}
</DemoPage>

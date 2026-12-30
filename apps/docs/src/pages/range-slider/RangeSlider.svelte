<script lang="ts">
  import { Button, Cluster, Fieldset, Form, FormSummary, RangeSlider, Stack } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
  import { euro, minutes } from './data'

  const SIZES = ['sm', 'md', 'lg'] as const
  const DISPLAYS = ['header', 'bubbles', 'inputs'] as const

  let saved = $state('')
  function submit(data: FormData) {
    const range = data.getAll('budget')
    if (range[1] === '80') return { errors: { budget: 'An upper limit of 80 demonstrates a server error. Change the upper limit.' } }
    saved = `Saved budget: ${range.join('–')}; fixed: ${data.getAll('fixed').join('–')}; archived: ${data.has('archived') ? 'yes' : 'no'}.`
  }
</script>

<DemoPage>
  {#snippet variants()}
    <Specimen label="No visible label" hideLabel wide><RangeSlider label="Price" prefix="€" min={0} max={200} defaultValue={[40, 120]} formatValue={euro} /></Specimen>
    {#each DISPLAYS as valueDisplay (valueDisplay)}
      <Specimen label={`valueDisplay="${valueDisplay}"`} wide>
        <RangeSlider label="Price" {valueDisplay} prefix="€" min={0} max={200} defaultValue={[40, 120]} formatValue={euro} />
      </Specimen>
    {/each}
  {/snippet}
  {#snippet sizes()}
    {#each SIZES as size (size)}
      <Specimen label={`size="${size}"`} wide><RangeSlider {size} label="Price" min={0} max={200} defaultValue={[40, 120]} formatValue={euro} /></Specimen>
    {/each}
  {/snippet}
  {#snippet states()}
    <Specimen label={`valueDisplay="bubbles" defaultValue={[60, 75]}`} wide>
      <RangeSlider label="Budget" valueDisplay="bubbles" min={0} max={200} defaultValue={[60, 75]} formatValue={euro} />
    </Specimen>
    <Specimen label="disabled" wide><RangeSlider label="Retries" min={0} max={10} defaultValue={[1, 3]} marks={[0, 5, 10]} disabled /></Specimen>
    <Specimen label="invalid" wide><RangeSlider label="Price" min={0} max={200} defaultValue={[0, 200]} formatValue={euro} invalid /></Specimen>
  {/snippet}
  {#snippet composition()}
    <Specimen label="Field · two endpoints, server errors, read-only and reset" wide>
      <Form onreset={() => saved = ''} onSubmit={submit}>
        <Stack>
          <FormSummary />
          <RangeSlider name="budget" label="Budget" defaultValue={[20, 80]} valueDisplay="inputs" minGap={5} />
          <p>Change the upper limit from 80 to save this range.</p>
          <RangeSlider readOnly name="fixed" label="Read-only range" defaultValue={[10, 50]} valueDisplay="inputs" />
          <Fieldset disabled legend="Disabled section"><RangeSlider label="Archived range" name="archived" defaultValue={[30, 60]} valueDisplay="inputs" /></Fieldset>
          <Cluster><Button type="submit" emphasis="high">Save ranges</Button><Button type="reset">Reset ranges</Button></Cluster>
          <p role="status">{saved || 'No ranges saved yet.'}</p>
        </Stack>
      </Form>
    </Specimen>
    <Specimen label="marks" wide>
      <RangeSlider label="Run time" min={0} max={60} defaultValue={[2, 45]} formatValue={minutes} marks={[0, 15, 30, 45, 60]} />
    </Specimen>
    <Specimen label={`valueDisplay="inputs" suffix="min" minGap={5}`} wide>
      <RangeSlider label="Run time" valueDisplay="inputs" suffix="min" min={0} max={60} minGap={5} defaultValue={[10, 30]} formatValue={minutes} name={['time_min', 'time_max']} />
    </Specimen>
  {/snippet}
</DemoPage>

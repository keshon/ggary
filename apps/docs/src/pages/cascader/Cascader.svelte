<script lang="ts">
  import { Button, Cascader, Cluster, ConfigProvider, Fieldset, Form, FormSummary, Stack } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
  import { regions, teams } from './data'

  const SIZES = ['sm', 'md', 'lg'] as const

  let saved = $state('')
  function validate(data: FormData) {
    if (!data.get('city')) return { city: 'Choose a city' }
    return {}
  }
  function submit(data: FormData) {
    if (data.get('city') === 'chelny') return { errors: { city: 'Delivery to Naberezhnye Chelny is temporarily unavailable.' } }
    saved = `Saved city: ${data.get('city')}; region: ${data.get('territory')}. Archived city submitted: ${data.has('archived') ? 'yes' : 'no'}.`
  }
</script>

<DemoPage>
  {#snippet variants()}
    <Specimen label="No visible label" hideLabel><Cascader label="City" items={regions} placeholder="Choose a city" /></Specimen>
  {/snippet}
  {#snippet sizes()}
    {#each SIZES as size (size)}
      <Specimen label={`size="${size}"`}><Cascader {size} label="City" items={regions} defaultValue={['rs', 'beg']} /></Specimen>
    {/each}
  {/snippet}
  {#snippet states()}
    <Specimen label="placeholder"><Cascader label="City" items={regions} placeholder="Choose a city" /></Specimen>
    <Specimen label="defaultValue"><Cascader label="City" items={regions} defaultValue={['ru', 'tat', 'kzn']} /></Specimen>
    <Specimen label="disabled"><Cascader label="City" items={regions} defaultValue={['kz', 'ala']} disabled /></Specimen>
  {/snippet}
  {#snippet composition()}
    <Specimen label="Field · native required, server errors, read-only and reset" wide>
      <Form {validate} onreset={() => saved = ''} onSubmit={submit}>
        <Stack>
          <FormSummary />
          <Cascader name="city" label="Shipping city" items={regions} placeholder="Choose a city" />
          <p>Choose Naberezhnye Chelny to test a delivery error.</p>
          <Cascader label="Read-only region" items={regions} selectParents readOnly defaultValue={['ru', 'tat']} name="territory" />
          <Fieldset disabled legend="Disabled section"><Cascader disabled name="archived" label="Archived city" items={regions} defaultValue={['kz', 'ala']} /></Fieldset>
          <Cluster><Button type="submit" emphasis="high">Save choices</Button><Button type="reset">Reset choices</Button></Cluster>
          <p role="status">{saved || 'No choices saved yet.'}</p>
        </Stack>
      </Form>
    </Specimen>
    <Specimen label="selectParents"><Cascader label="Team" items={teams} selectParents defaultValue={['sales', 'smb']} placeholder="Any team" /></Specimen>
    <Specimen label="stable default · fullWidth" wide>
      <div style="display:grid;gap:12px;inline-size:100%">
        <Cascader label="Default width" items={regions} defaultValue={['rs', 'beg']} />
        <Cascader fullWidth label="Full row" items={regions} defaultValue={['ru', 'tat', 'kzn']} />
      </div>
    </Specimen>
    <Specimen label='local dark, dir="rtl"'>
      <ConfigProvider mode="dark" dir="rtl">
        <Cascader label="RTL city" items={regions} defaultValue={['ru', 'tat', 'kzn']} />
      </ConfigProvider>
    </Specimen>
  {/snippet}
</DemoPage>

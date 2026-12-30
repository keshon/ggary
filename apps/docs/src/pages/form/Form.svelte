<script lang="ts">
  import { Button, CheckboxGroup, Cluster, Combobox, DatePicker, Field, Fieldset, Form, FormSummary, Input, RadioGroup, Select, Stack } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
  import { companies, stages } from '../../data/inputs-pickers'
  import { dealRules, saveDeal, submitOnLoad } from './data'

  let saved = $state('')
  const people = [{ value: 'alex', label: 'Alex' }, { value: 'sam', label: 'Sam' }]
  function validateSettings(data: FormData) {
    const errors: Record<string, string> = {}
    if (!data.get('stage')) errors.stage = 'Choose a project stage'
    if (!data.get('company')) errors.company = 'Choose a company'
    if (!data.get('reviewers')) errors.reviewers = 'Choose at least one reviewer'
    return errors
  }
  function saveSettings(data: FormData) {
    if (data.getAll('channels').includes('digest')) return { errors: { channels: 'Digest delivery is temporarily unavailable. Choose another channel.' } }
    saved = `Saved settings for ${data.get('code')}, company ${data.get('company')}, reviewers ${data.getAll('reviewers').join(', ')}.`
  }
</script>

<DemoPage>
  {#snippet states()}
    <Specimen label="onSubmit · FormSummary" wide>
      <div {@attach submitOnLoad}>
        <Form validate={dealRules} onSubmit={saveDeal}>
          <Stack>
            <FormSummary />
            <Field name="title" label="Deal title"><Input name="title" required defaultValue="Annual licence" /></Field>
            <Combobox fullWidth name="company" label="Company" items={companies} defaultValue="acme" />
            <Select fullWidth name="stage" label="Stage" items={stages} defaultValue="talks" />
            <DatePicker name="due" label="Close by" locale="en-GB" defaultValue="2026-11-30" />
            <Button emphasis="high" type="submit">Create deal</Button>
          </Stack>
        </Form>
      </div>
    </Specimen>
    <Specimen label="validate · FormSummary" wide>
      <div {@attach submitOnLoad}>
        <Form validate={dealRules} onSubmit={saveDeal}>
          <Stack>
            <FormSummary />
            <Field name="title" label="Deal title" error="Give the deal a title"><Input name="title" required /></Field>
            <Combobox fullWidth name="company" label="Company" items={companies} placeholder="Type to search" />
            <Select fullWidth name="stage" label="Stage" items={stages} defaultValue="offer" />
            <Field name="amount" label="Amount, €" hint="Required once an offer is sent">
              <Input name="amount" type="number" min={0} step={1000} />
            </Field>
            <DatePicker name="due" label="Close by" locale="en-GB" />
            <Field name="contact" label="Contact email" error="Enter a valid email address">
              <Input name="contact" type="email" defaultValue="anna.petrova@" />
            </Field>
            <Button emphasis="high" type="submit">Create deal</Button>
          </Stack>
        </Form>
      </div>
    </Specimen>
  {/snippet}
  {#snippet composition()}
    <Specimen label="Custom native control + named groups" wide>
      <Form validate={validateSettings} onSubmit={saveSettings} onreset={() => saved = ''}>
        <Stack>
          <FormSummary />
          <Field name="code" label="Project code" hint="Three uppercase letters and three digits, e.g. APP-123" required error="Use the format APP-123">
            <Input name="code" required pattern={"[A-Z]{3}-[0-9]{3}"} placeholder="APP-123" />
          </Field>
          <Select fullWidth label="Project stage" name="stage" items={stages} />
          <Combobox fullWidth label="Project company" name="company" items={companies} />
          <Combobox fullWidth label="Reviewers" name="reviewers" multiple items={people} />
          <Combobox fullWidth label="Project owner" name="owner" bind:value={() => 'alex', () => {}} items={people} />
          <Select fullWidth label="Delivery policy" name="policy" bind:value={() => 'immediate', () => {}}
            items={[{ value: 'immediate', label: 'Immediate' }, { value: 'scheduled', label: 'Scheduled' }]} />
          <Fieldset legend="Notification channels" required error="Choose at least one channel" hint="Digest demonstrates a server-side error on save.">
            <CheckboxGroup name="channels" required items={[{ value: 'mentions', label: 'Mentions' }, { value: 'replies', label: 'Replies' }, { value: 'digest', label: 'Weekly digest' }]} />
          </Fieldset>
          <RadioGroup name="frequency" label="Frequency" defaultValue="immediate" items={[{ value: 'immediate', label: 'As it happens' }, { value: 'hourly', label: 'Hourly summary' }]} />
          <Cluster>
            <Button emphasis="high" type="submit">Save settings</Button>
            <Button type="reset">Reset</Button>
          </Cluster>
          <p role="status">{saved || 'No saved settings yet.'}</p>
        </Stack>
      </Form>
    </Specimen>
  {/snippet}
</DemoPage>

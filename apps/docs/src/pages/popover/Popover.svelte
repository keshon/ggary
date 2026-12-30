<script lang="ts">
  import { Button, CheckboxGroup, ConfigProvider, Dialog, Field, Input, Popover, RadioGroup, Select } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
</script>

{#snippet filters()}
  <CheckboxGroup
    label="Show"
    name="show"
    defaultValue={['open']}
    items={[
      { value: 'open', label: 'Only open issues' },
      { value: 'mine', label: 'Assigned to me' },
    ]}
  />
  <RadioGroup
    label="Sort"
    name="sort"
    defaultValue="newest"
    items={[
      { value: 'newest', label: 'Newest first' },
      { value: 'oldest', label: 'Oldest first' },
    ]}
  />
{/snippet}

<DemoPage>
  {#snippet variants()}
    <Specimen label="title" wide>
        <Popover closeOnOutside={false} title="Filters">
          {#snippet trigger(props)}<Button {...props}>Filters</Button>{/snippet}
          {@render filters()}
        </Popover>
    </Specimen>
    <Specimen label="title + closeButton" wide>
        <Popover closeOnOutside={false} title="Share" closeButton placement="bottom-end">
          {#snippet trigger(props)}<Button emphasis="low" {...props}>Share…</Button>{/snippet}
          <Field label="Link" hint="Anyone with the link can view"><Input readOnly defaultValue="https://example.com/p/atlas" /></Field>
        </Popover>
    </Specimen>
  {/snippet}
  {#snippet composition()}
    <Specimen label="Select + nested Popover">
    <Popover compact title="Preferences" closeButton>
      {#snippet trigger(props)}<Button {...props}>Open preferences</Button>{/snippet}
      <div class="select-pilot-layout">
        <Field label="Name"><Input defaultValue="Garry" /></Field>
        <Select label="Preference role" defaultValue="editor" items={[{ value: 'editor', label: 'Editor' }, { value: 'viewer', label: 'Viewer' }]} />
        <Popover title="Nested preferences">
          {#snippet trigger(props)}<Button {...props}>Open nested popover</Button>{/snippet}
          <Input aria-label="Nested preference" defaultValue="Nested value" />
        </Popover>
      </div>
    </Popover>
  </Specimen>
    <Specimen label="Dialog + local dark/RTL + Popover">
    <ConfigProvider mode="dark" dir="rtl">
      <Dialog title="Popover host">
        {#snippet trigger(props)}<Button {...props}>Open popover host</Button>{/snippet}
        <Popover title="Hosted preferences">
          {#snippet trigger(props)}<Button {...props}>Open hosted popover</Button>{/snippet}
          <div class="select-pilot-layout">
            <Input aria-label="Hosted input" defaultValue="Hosted value" />
            <Select label="Hosted role" defaultValue="editor" items={[{ value: 'editor', label: 'Editor' }, { value: 'viewer', label: 'Viewer' }]} />
          </div>
        </Popover>
      </Dialog>
    </ConfigProvider>
  </Specimen>
    <Specimen label="trigger">
      <Popover title="Filters">
        {#snippet trigger(props)}<Button {...props}>Filters</Button>{/snippet}
        {@render filters()}
      </Popover>
    </Specimen>
  {/snippet}
</DemoPage>

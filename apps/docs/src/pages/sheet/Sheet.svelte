<script lang="ts">
  import { Button, Dialog, Field, Input, Select, Sheet, Switch } from '@ggary/svelte'
  import DialogSpecimen from '../../svelte/DialogSpecimen.svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
  import { roles } from '../../data/overlays'

</script>

{#snippet parameters()}
  <div class="sheet-parameters">
  <Select label="Model" items={roles} defaultValue="editor" />
  <Field label="Agents" hint="1 to 12"><Input type="number" defaultValue="7" /></Field>
  <Switch defaultChecked>Keep logs</Switch>
  </div>
{/snippet}

{#snippet apply()}<Button emphasis="high">Apply</Button>{/snippet}

<DemoPage>
  {#snippet variants()}
    {#each ['end', 'start'] as const as side (side)}
      <Specimen label={`side="${side}"`} wide>
        <div class="frame">
          <DialogSpecimen placement={side} title="Run parameters" description="Applied to the next run." footer={apply}>{@render parameters()}</DialogSpecimen>
        </div>
      </Specimen>
    {/each}
  {/snippet}
  {#snippet sizes()}
    {#each ['sm', 'md', 'lg'] as const as size (size)}
      <Specimen label={`size="${size}"`} wide>
        <div class="frame">
          <DialogSpecimen {size} placement="end" title="Run parameters" footer={apply}>{@render parameters()}</DialogSpecimen>
        </div>
      </Specimen>
    {/each}
  {/snippet}
  {#snippet composition()}
    <Specimen label="Scrollable sheet" wide>
      <Dialog placement="end" title="Run settings" description="Scroll and Select integration." footer={apply}>
        {#snippet trigger(props)}<Button {...props}>Open sheet</Button>{/snippet}
        <div class="select-pilot-layout">
          {@render parameters()}
          {#each Array(12) as _, i}<p>Scrollable content {i + 1}</p>{/each}
        </div>
      </Dialog>
    </Specimen>
    <Specimen label="trigger">
      <Sheet title="Run parameters" description="Applied to the next run." footer={apply}>
        {#snippet trigger(props)}<Button {...props}>Parameters…</Button>{/snippet}
        {@render parameters()}
      </Sheet>
    </Specimen>
  {/snippet}
</DemoPage>

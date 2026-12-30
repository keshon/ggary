<script lang="ts">
  import { Button, ConfigProvider, Dialog, Menu, Popover } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
  import { applyView, documentMenu, initialView, viewMenu } from '../../data/actions'

  // The view menu stays open as it is used: its toggles are the owner's, and it answers them.
  let view = $state(initialView)
</script>

<DemoPage>
  {#snippet composition()}
    <Specimen label="actions + links + submenus">
      <Menu items={documentMenu}>
        {#snippet trigger(props)}<Button {...props}>Document</Button>{/snippet}
      </Menu>
    </Specimen>
    <Specimen label="owner-controlled checkbox/radio">
      <Menu label="View options" closeOnSelect={false} items={viewMenu(view)} onSelect={(value, { checked }) => (view = applyView(view, value, checked))}>
        {#snippet trigger(props)}<Button emphasis="low" {...props}>View</Button>{/snippet}
      </Menu>
    </Specimen>
    <Specimen label="Dialog + Menu + local dark/RTL">
      <ConfigProvider mode="dark" dir="rtl">
        <Dialog title="Menu host">
          {#snippet trigger(props)}<Button {...props}>Open menu host</Button>{/snippet}
          <Menu items={documentMenu}>
            {#snippet trigger(props)}<Button {...props}>Hosted actions</Button>{/snippet}
          </Menu>
        </Dialog>
      </ConfigProvider>
    </Specimen>
    <Specimen label="Popover + Menu">
      <Popover title="Actions host">
        {#snippet trigger(props)}<Button {...props}>Open actions popover</Button>{/snippet}
        <Menu items={documentMenu}>
          {#snippet trigger(props)}<Button {...props}>Popover actions</Button>{/snippet}
        </Menu>
      </Popover>
    </Specimen>
  {/snippet}
</DemoPage>

<script lang="ts">
  import { Menubar } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
  import { appMenus, applyView, initialView } from '../../data/actions'

  import { stageOpen, stageMnemonics } from './data'

  let view = $state(initialView)
  const menus = $derived(appMenus(view))
  const onSelect = (value: string, { checked }: { checked?: boolean }) => (view = applyView(view, value, checked))

  function stage(host: HTMLElement) {
    const frame = requestAnimationFrame(() => {
      stageOpen(host, 'file')
      stageMnemonics()
    })
    return () => cancelAnimationFrame(frame)
  }
</script>

<DemoPage>
  {#snippet states()}
    <Specimen label="disabled" wide><Menubar label="Application" {menus} {onSelect} /></Specimen>
    <Specimen label="mnemonics" wide><Menubar label="Application" mnemonics {menus} {onSelect} /></Specimen>

    <Specimen label="open" wide>
      <div {@attach stage}><Menubar label="Application" {menus} {onSelect} /></div>
    </Specimen>
  {/snippet}
</DemoPage>

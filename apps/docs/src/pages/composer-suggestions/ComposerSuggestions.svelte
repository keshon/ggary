<script lang="ts">
  import { Composer, ComposerSuggestions } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
  const items = [{value:'/help',description:'Show commands'}, {value:'/model',description:'Show model'}, {value:'@README.md',description:'Workspace file'}]
  let value = $state('')
  const update = (v:string) => value = v
</script>
<DemoPage>
  {#snippet variants()}
    <Specimen label="Type / or @ · arrows to browse · Tab to insert · Esc to close" wide>
      <div style="width:100%;padding-top:150px">
        <ComposerSuggestions {items} onValueChange={update}>
          <Composer label="Draft" placeholder="Type / or @" {value} onValueChange={update}/>
        </ComposerSuggestions>
      </div>
    </Specimen>
  {/snippet}
</DemoPage>

<script lang="ts">
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
</script>

<DemoPage>
  {#snippet composition()}
    <Specimen label="Page not found" wide>
      <div class="example-frame">
        <div class="example-error">
          <span class="example-error-code" aria-hidden="true">404</span>
          <h3>Page not found</h3>
          <p>The page you’re looking for may have moved or been removed.</p>
          <div class="example-error-actions"><a class="example-back" href="#/">Back to components</a></div>
        </div>
      </div>
    </Specimen>
  {/snippet}
</DemoPage>

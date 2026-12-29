<script lang="ts">
  import { Button, Icon } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
  let retrying = $state(false)
  let retried = $state(false)

  async function retry() {
    retrying = true
    retried = false
    await new Promise(resolve => setTimeout(resolve, 450))
    retrying = false
    retried = true
  }
</script>

<DemoPage>
  {#snippet composition()}
    <Specimen label="Service unavailable" wide>
      <div class="example-frame">
        <div class="example-error">
          <span class="example-error-code example-error-warn" aria-hidden="true">503</span>
          <h3>Service unavailable</h3>
          <p>The dashboard couldn’t reach the service. Try again in a moment.</p>
          <code>GET /api/deals · 503 Service Unavailable</code>
          <div class="example-error-actions">
            <Button emphasis="high" disabled={retrying} onclick={retry}><Icon name="refresh" />{retrying ? 'Retrying…' : 'Retry'}</Button>
            <a class="example-back" href="#/">Back to components</a>
          </div>
          {#if retried}<p role="status">The service is still unavailable.</p>{/if}
        </div>
      </div>
    </Specimen>
  {/snippet}
</DemoPage>

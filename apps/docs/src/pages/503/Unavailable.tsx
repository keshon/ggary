import { useState } from 'react'
import { Button, Icon } from '@ggary/react'
import { DemoPage, Specimen } from '../../react/DemoPage'

export default function UnavailablePage() {
  const [retrying, setRetrying] = useState(false)
  const [retried, setRetried] = useState(false)

  async function retry() {
    setRetrying(true)
    setRetried(false)
    await new Promise(resolve => setTimeout(resolve, 450))
    setRetrying(false)
    setRetried(true)
  }

  return <DemoPage composition={<Specimen label="Service unavailable" wide>
    <div className="example-frame">
      <div className="example-error">
        <span className="example-error-code example-error-warn" aria-hidden="true">503</span>
        <h3>Service unavailable</h3>
        <p>The dashboard couldn’t reach the service. Try again in a moment.</p>
        <code>GET /api/deals · 503 Service Unavailable</code>
        <div className="example-error-actions">
          <Button emphasis="high" disabled={retrying} onClick={retry}><Icon name="refresh" />{retrying ? 'Retrying…' : 'Retry'}</Button>
          <a className="example-back" href="#/">Back to components</a>
        </div>
        {retried && <p role="status">The service is still unavailable.</p>}
      </div>
    </div>
  </Specimen>} />
}

import { DemoPage, Specimen } from '../../react/DemoPage'

export default function NotFoundPage() {
  return <DemoPage composition={<Specimen label="Page not found" wide>
    <div className="example-frame">
      <div className="example-error">
        <span className="example-error-code" aria-hidden="true">404</span>
        <h3>Page not found</h3>
        <p>The page you’re looking for may have moved or been removed.</p>
        <div className="example-error-actions"><a className="example-back" href="#/">Back to components</a></div>
      </div>
    </div>
  </Specimen>} />
}

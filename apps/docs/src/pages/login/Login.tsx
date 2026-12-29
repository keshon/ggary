import { useState } from 'react'
import { Button, Checkbox, Field, Form, FormSummary, Input } from '@ggary/react'
import { DemoPage, Specimen } from '../../react/DemoPage'
import { LOGO } from '../../site'
import { signIn } from './data'

export default function LoginPage() {
  const [pending, setPending] = useState(false)
  return <DemoPage composition={<Specimen label="Sign in" wide>
    <div className="example-frame">
      <div className="example-auth">
        <span className="example-auth-mark" dangerouslySetInnerHTML={{ __html: LOGO }} />
        <Form className="example-login" onSubmit={signIn} onStatusChange={status => setPending(status === 'submitting')}>
          <header><h3>Sign in</h3><p>Enter your credentials to continue.</p></header>
          <FormSummary />
          <Field name="username" label="Username"><Input name="username" autoComplete="username" required /></Field>
          <Field name="password" label="Password"><Input name="password" type="password" autoComplete="current-password" reveal required /></Field>
          <Checkbox name="remember" defaultChecked>Keep me signed in</Checkbox>
          <Button type="submit" emphasis="high" fullWidth disabled={pending}>{pending ? 'Signing in…' : 'Sign in'}</Button>
        </Form>
      </div>
    </div>
  </Specimen>} />
}

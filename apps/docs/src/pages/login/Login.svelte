<script lang="ts">
  import { Button, Checkbox, Field, Form, FormSummary, Input } from '@ggary/svelte'
  import DemoPage from '../../svelte/DemoPage.svelte'
  import Specimen from '../../svelte/Specimen.svelte'
  import { LOGO } from '../../site'
  import { signIn } from './data'
  let pending = $state(false)
</script>

<DemoPage>
  {#snippet composition()}
    <Specimen label="Sign in" wide>
      <div class="example-frame">
        <div class="example-auth">
          <span class="example-auth-mark">{@html LOGO}</span>
          <Form class="example-login" onSubmit={signIn} onStatusChange={status => pending = status === 'submitting'}>
            <header><h3>Sign in</h3><p>Enter your credentials to continue.</p></header>
            <FormSummary />
            <Field name="username" label="Username"><Input name="username" autocomplete="username" required /></Field>
            <Field name="password" label="Password"><Input name="password" type="password" autocomplete="current-password" reveal required /></Field>
            <Checkbox name="remember" defaultChecked>Keep me signed in</Checkbox>
            <Button type="submit" emphasis="high" fullWidth disabled={pending}>{pending ? 'Signing in…' : 'Sign in'}</Button>
          </Form>
        </div>
      </div>
    </Specimen>
  {/snippet}
</DemoPage>

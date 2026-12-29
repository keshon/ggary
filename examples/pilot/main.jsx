import React, { useState, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import '@ggary/theme-ggarry'
import {
  Stack,
  Cluster,
  Panel,
  Button,
  Checkbox,
  Dialog,
  Diff,
  Icon,
  Input,
  Log,
  SegmentedControl,
} from '@ggary/react'
import './workspace.css'

const pages = { Operations: 'database', Agent: 'terminal', Users: 'users' }
const modes = ['Light', 'Dark']
function Choice({ label, values, value, change }) {
  return (
    <SegmentedControl
      label={label}
      items={values.map((value) => ({ value, label: value }))}
      value={value}
      onValueChange={change}
    />
  )
}
function App() {
  const [page, setPage] = useState('Operations')
  const [mode, setMode] = useState('Light')
  useLayoutEffect(() => {
    document.documentElement.dataset.mode = mode.toLowerCase()
  }, [mode])
  return (
    <>
      <header className="topbar">
        <strong>
          <img src="/ggary.svg" alt="" width="28" height="28" />
          GGary
        </strong>
        <Choice label="Mode" values={modes} value={mode} change={setMode} />
      </header>
      <div className="shell">
        <div className="navigation">
          <nav data-gg-nav="" aria-label="Workspace">
            {Object.entries(pages).map(([name, icon]) => (
              <button
                key={name}
                aria-current={page === name ? 'page' : undefined}
                onClick={() => setPage(name)}
              >
                <Icon name={icon} />
                {name}
              </button>
            ))}
          </nav>
          <small>Local simulation · No live connections</small>
        </div>
        <main>
          <section hidden={page !== 'Operations'}>
            <Stack>
              <Operations />
            </Stack>
          </section>
          <section hidden={page !== 'Agent'}>
            <Stack>
              <Agent />
            </Stack>
          </section>
          <section hidden={page !== 'Users'}>
            <Stack>
              <Users />
            </Stack>
          </section>
        </main>
      </div>
    </>
  )
}
const nodes = Array.from({ length: 20 }, (_, i) => ({
  name:
    (i === 8 ? 'edge-replication-secondary-eu-west' : ['ams', 'fra', 'hel', 'lon', 'sin'][i % 5] + '-edge') +
    '-' +
    String(i + 1).padStart(2, '0'),
  region: ['Amsterdam', 'Frankfurt', 'Helsinki', 'London', 'Singapore'][i % 5],
  latency: [12, 18, 35, 27, 162][i % 5] + i,
}))
function Status({ state }) {
  return (
    <span className="status" data-state={state}>
      {state}
    </span>
  )
}
function Operations() {
  const [selected, select] = useState([0, 1, 2])
  const [active, inspect] = useState(0)
  const [states, setStates] = useState({})
  const [open, show] = useState(false)
  const [logs, log] = useState([{ level: 'info', time: '09:40', text: '20 nodes connected' }])
  const busy = Object.values(states).includes('Updating')
  const failed = Object.keys(states).find((k) => states[k] === 'Failed')
  function record(text, level = 'info') {
    log((old) => [...old, { time: Date.now(), text, level }])
  }
  function run(ids, retry = false) {
    show(false)
    select([])
    inspect(ids.at(-1))
    record((retry ? 'Retrying ' : 'Updating ') + ids.map((i) => nodes[i].name).join(', '))
    setStates((prev) => ({ ...prev, ...Object.fromEntries(ids.map((i) => [i, 'Updating'])) }))
    ids.forEach((id, index) =>
      setTimeout(
        () => {
          const failure = !retry && index === ids.length - 1
          setStates((prev) => ({ ...prev, [id]: failure ? 'Failed' : 'Updated' }))
          record(
            nodes[id].name + (failure ? ' · Timeout before restart' : ' · Healthy on 2.8.0'),
            failure ? 'error' : 'info',
          )
        },
        900 + index * 250,
      ),
    )
  }
  return (
    <>
      <Cluster className="title">
        <Stack>
          <h1>Nodes</h1>
          <small>Production / 20 nodes</small>
        </Stack>
        <Dialog
          open={open}
          onOpenChange={show}
          title="Update nodes"
          description="Install 2.8.0 and restart the selected nodes. Connections may drop briefly."
          trigger={(props) => (
            <Button {...props} emphasis="high" disabled={busy || !selected.length || failed !== undefined}>
              <Icon name="arrow-up" />
              Update selected ({selected.length})
            </Button>
          )}
          footer={
            <>
              <Button onClick={() => show(false)}>Cancel</Button>
              <Button emphasis="high" onClick={() => run(selected)}>
                Start update
              </Button>
            </>
          }
        >
          {selected.map((i) => (
            <div key={i}>
              <code>{nodes[i].name}</code>
            </div>
          ))}
        </Dialog>
      </Cluster>
      <div className="columns">
        <Panel body="flush" className="list">
          <table>
            <thead>
              <tr>
                <th>Node</th>
                <th>Region</th>
                <th>Latency</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {nodes.map(({ name, region, latency }, i) => (
                <tr key={name} className={active === i ? 'active' : ''}>
                  <td>
                    <div className="row">
                      <Checkbox
                        aria-label={'Select ' + name}
                        checked={selected.includes(i)}
                        disabled={busy || !!states[i] || failed !== undefined}
                        onCheckedChange={(v) =>
                          select(v ? [...selected, i] : selected.filter((n) => n !== i))
                        }
                      />
                      <button className="link" onClick={() => inspect(i)}>
                        {name}
                      </button>
                    </div>
                  </td>
                  <td>{region}</td>
                  <td>
                    <code>{latency} ms</code>
                  </td>
                  <td>
                    <Status state={states[i] || 'Online'} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
        <aside>
          <Stack>
            <Panel>
              <Stack gap="tight">
                <small>Inspector</small>
                <h2>{nodes[active].name}</h2>
              </Stack>
              <dl>
                <dt>Region</dt>
                <dd>{nodes[active].region}</dd>
                <dt>Version</dt>
                <dd>{states[active] === 'Updated' ? '2.8.0' : '2.7.4'}</dd>
                <dt>Latency</dt>
                <dd>{nodes[active].latency} ms</dd>
              </dl>
              <h3>Response time · last hour</h3>
              <svg width="100%" viewBox="0 0 280 60" aria-label="Sample latency history" role="img">
                {Array.from({ length: 56 }, (_, i) => {
                  const h = 12 + Math.abs(Math.sin(i * 12 + active) * 16) + (i % 17 === 5 ? 23 : 0)
                  return (
                    <rect key={i} x={i * 5} y={60 - h} width="3" height={h} rx="1" fill="var(--gg-accent)" />
                  )
                })}
              </svg>
            </Panel>
            <Panel>
              <h2>Activity</h2>
              <p role="status">
                {busy
                  ? 'Updating nodes…'
                  : failed !== undefined
                    ? nodes[failed].name + ' timed out'
                    : Object.keys(states).length + ' of 20 updated'}
              </p>
              {failed !== undefined && (
                <Button emphasis="high" onClick={() => run([Number(failed)], true)}>
                  Retry failed node
                </Button>
              )}
              <Log label="Deployment log" lines={logs} />
            </Panel>
          </Stack>
        </aside>
      </div>
    </>
  )
}
function Agent() {
  const [result, set] = useState('')
  const [draft, write] = useState('')
  const [notes, save] = useState([])
  return (
    <>
      <Cluster className="title">
        <Stack>
          <h1>Health checks</h1>
          <small>Agent / Run 048</small>
        </Stack>
        <Status state={result || 'Needs approval'} />
      </Cluster>
      <div className="columns">
        <Panel>
          <Stack>
            <Stack>
              <h2>Increase the probe timeout</h2>
              <p>
                Slow connections in Singapore are triggering false alarms. Give each probe another five
                seconds.
              </p>
            </Stack>
            <hr />
            <Stack gap="tight">
              <strong>
                <Icon name="terminal" /> Agent
              </strong>
              <p>
                I found one shared timeout in the edge configuration. This change keeps the retry limit at
                three.
              </p>
            </Stack>
            <Diff
              path="edge/health.toml"
              before={'[probe]\ntimeout = 5\nretries = 3'}
              after={'[probe]\ntimeout = 10\nretries = 3'}
            />
            {!result ? (
              <>
                <h3>Apply this change to the local draft?</h3>
                <Cluster gap="tight">
                  <Button emphasis="high" onClick={() => set('Applied')}>
                    Apply patch
                  </Button>
                  <Button onClick={() => set('Declined')}>Decline</Button>
                </Cluster>
              </>
            ) : (
              <p role="status">
                {result === 'Applied' ? 'Draft updated. Deployment is still manual.' : 'Draft unchanged.'}
              </p>
            )}
            <hr />
            {notes.map((n, i) => (
              <p key={i}>{n}</p>
            ))}
            <form
              className="row"
              onSubmit={(e) => {
                e.preventDefault()
                save([...notes, draft.trim()])
                write('')
              }}
            >
              <Input
                aria-label="Run note"
                placeholder="Add a run note…"
                value={draft}
                onValueChange={write}
              />
              <Button type="submit" disabled={!draft.trim()}>
                Add note
              </Button>
            </form>
          </Stack>
        </Panel>
        <aside>
          <Panel className="run-details">
            <h2>Run details</h2>
            <ol>
              {['Read configuration', 'Compare regions', 'Prepare patch'].map((step) => (
                <li key={step}>
                  <Icon name="check" />
                  {step}
                </li>
              ))}
              <li>
                <Icon name={result ? 'check' : 'clock'} />
                {result || 'Awaiting decision'}
              </li>
            </ol>
            <small>1 file · 2,804 tokens</small>
          </Panel>
        </aside>
      </div>
    </>
  )
}
const names = [
  'Mira Vega',
  'Kai Ellis',
  'Ana Patel',
  'Olivia Park',
  'Ren Ito',
  'Ali Noor',
  'Tom Rivera',
  'Leo Wong',
]
function Users() {
  const [users, set] = useState(
    names.map((name, i) => ({ name, role: i === 0 ? 'Owner' : i % 2 ? 'Editor' : 'Viewer' })),
  )
  const [query, search] = useState('')
  const [edit, choose] = useState(null)
  const [role, change] = useState('')
  const visible = users.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()))
  return (
    <>
      <Cluster className="title">
        <Stack>
          <h1>Users</h1>
          <small>Workspace / Access settings</small>
        </Stack>
        <Input aria-label="Search users" placeholder="Search users…" value={query} onValueChange={search} />
      </Cluster>
      <Panel body="flush">
        {visible.map((u) => (
          <div className="person" key={u.name}>
            <b>
              {u.name
                .split(' ')
                .map((s) => s[0])
                .join('')}
            </b>
            <span>{u.name}</span>
            <small>{u.role}</small>
            <Dialog
              size="sm"
              title={'Access for ' + u.name}
              description="Choose a workspace role."
              open={edit === u}
              onOpenChange={(open) => {
                choose(open ? u : null)
                change(u.role)
              }}
              trigger={(props) => (
                <Button {...props} disabled={u.role === 'Owner'}>
                  Edit
                </Button>
              )}
              footer={
                <Button
                  emphasis="high"
                  onClick={() => {
                    set(users.map((x) => (x === u ? { ...u, role } : x)))
                    choose(null)
                  }}
                >
                  Save changes
                </Button>
              }
            >
              <Stack gap="tight">
                <Choice label="Role" values={['Editor', 'Viewer']} value={role} change={change} />
                <div className="role-help">
                  {role === 'Editor'
                    ? 'Can view and change workspace settings.'
                    : 'Can view workspace settings without changing them.'}
                </div>
              </Stack>
            </Dialog>
          </div>
        ))}
        {!visible.length && <p className="pad">No matching users</p>}
      </Panel>
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)

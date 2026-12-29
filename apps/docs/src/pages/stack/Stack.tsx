import { Button, Card, Cluster, Field, Input, Panel, Stack } from '@ggary/react'
import { DemoPage, Specimen } from '../../react/DemoPage'
import { gaps, tiles } from '../../data/layout'

export default function StackPage() {
  return (
    <DemoPage
      variants={gaps.map((gap) => (
        <Specimen key={gap} label={`gap="${gap}"`}>
          <Stack gap={gap}>
            {tiles.slice(0, 2).map((tile) => (
              <Card key={tile.title} title={tile.title}>
                {tile.value}
              </Card>
            ))}
            <Button emphasis="low">All weeks</Button>
          </Stack>
        </Specimen>
      ))}
      composition={
        <Specimen label="Profile · automatic spacing" wide>
          <Panel>
            <Stack>
              <h3>Sender profile</h3>
              <p>These details appear on outgoing messages.</p>
            </Stack>
            <Stack>
              <Field label="Name"><Input defaultValue="Daria M." /></Field>
              <Field label="Signature"><Input defaultValue="Daria M., sales" /></Field>
            </Stack>
            <Cluster>
              <Button emphasis="high">Save</Button>
              <Button>Cancel</Button>
            </Cluster>
          </Panel>
        </Specimen>
      }
    />
  )
}

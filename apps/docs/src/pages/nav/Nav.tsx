import { useState } from 'react'
import { Nav, NavRow, NavSection } from '@ggary/react'
import { DemoPage, Specimen } from '../../react/DemoPage'
import { decoratedGroups, groups, withSections } from './data'

/** Opened by the reader, not by the reading: the sections stay open though none is current. */
function Opened() {
  const [open, setOpen] = useState<Record<string, boolean>>({ '#/menu': true })
  return <Nav label="Components" groups={withSections('#/button')} open={open} onOpenChange={(href, next) => setOpen({ ...open, [href]: next })} />
}

export default function NavPage() {
  const [expanded, toggle] = useState(true)
  const [selected, select] = useState(0)
  return (
    <DemoPage
      variants={
        <>
          <Specimen label="NavSection · NavRow">
          <NavSection label="Sessions" count={2} expanded={expanded} onExpandedChange={toggle}>
            <NavRow label="Planning" current={selected===0} onSelect={()=>select(0)}/>
            <NavRow label="Review" current={selected===1} onSelect={()=>select(1)}/>
          </NavSection>
        </Specimen>
        <Specimen label="groups">
            <Nav label="Sections" groups={groups} />
          </Specimen>
          <Specimen label="icon · count">
            <Nav label="Sections" groups={decoratedGroups} />
          </Specimen>
          <Specimen label="numbered">
            <Nav label="Sections" numbered groups={groups} />
          </Specimen>
        </>
      }
      states={
        <>
          <Specimen label="items">
            <Nav label="Components" groups={withSections('#/button')} />
          </Specimen>
          <Specimen label="items · current">
            <Nav label="Components" groups={withSections('#/context-menu')} />
          </Specimen>
          <Specimen label="items · open">
            <Opened />
          </Specimen>
        </>
      }
    />
  )
}

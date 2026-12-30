import { Fragment, useState } from 'react'
import { Icon, Ribbon, RibbonGroup, RibbonSeparator, RibbonTool, ToolbarButton } from '@ggary/react'
import { DemoPage, Specimen } from '../../react/DemoPage'
import { readOnlyTabs, tabs, toolTabs, toolsFor } from './data'

function Example({ cards = false, locked = false, overflow = false }) {
  const [last, setLast] = useState('')
  const items = overflow ? toolTabs : locked ? readOnlyTabs : tabs
  return (
    <div className={overflow ? 'ribbon-window' : undefined}>
      <Ribbon label="Record tools" items={items} variant={cards ? 'cards' : 'strip'} defaultValue={overflow ? 'tools' : locked ? 'view' : 'home'}>
        {item => toolsFor(item.value).map((group, index) => (
          <Fragment key={group.label}>
            {index > 0 && <RibbonSeparator />}
            <RibbonGroup label={group.label}>
              {group.tools.map(tool => {
                const button = (
                  <ToolbarButton key={tool.name} size="sm" emphasis="minimal" aria-label={tool.name}
                    title={tool.name} onClick={() => setLast([item.label, group.label, tool.name].join(' / '))}>
                    <Icon name={tool.icon} size={cards ? 'lg' : 'md'} />
                    {cards && tool.name}
                  </ToolbarButton>
                )
                return cards ? <RibbonTool key={tool.name}>{button}</RibbonTool> : button
              })}
            </RibbonGroup>
          </Fragment>
        ))}
      </Ribbon>
      <output className="ribbon-command">{last || 'Select a command to preview its event.'}</output>
    </div>
  )
}

export default function RibbonPage() {
  return (
    <DemoPage
      variants={<>
        <Specimen label="Strip · compact tools" wide><Example /></Specimen>
        <Specimen label="Cards · icons and captions" wide><Example cards /></Specimen>
      </>}
      states={<Specimen label="Share disabled · restricted workspace" wide><Example locked /></Specimen>}
      composition={<Specimen label="Narrow window · scroll tabs and groups independently" wide><Example overflow /></Specimen>}
    />
  )
}

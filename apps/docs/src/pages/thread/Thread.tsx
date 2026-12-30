import { useState } from 'react'
import { Composer, ComposerToolbar, Button, Icon, StepGroup, Thread } from '@ggary/react'
import { DemoPage, Specimen } from '../../react/DemoPage'


export default function ThreadPage() {
  const [messages, append] = useState(Array.from({length:18}, (_, i) => 'Checked file ' + (i+1)))
  const [files, show] = useState(false)
  return <DemoPage variants={<Specimen label="Follow new messages · scroll up to pause" wide>
    <div style={{height:320,width:'100%'}}>
      <Thread label="Conversation" composer={<><Composer label="Reply" onSend={v=>append([...messages,v])}/><ComposerToolbar label="Tools"><Button size="sm" iconOnly aria-label="Show files" aria-pressed={files} onClick={()=>show(!files)}><Icon name="folder"/></Button>{files && "Workspace files"}</ComposerToolbar></>}>
        <StepGroup title="Checks" status={<span>2 calls</span>}>Lint · Tests</StepGroup>
        {messages.map((m,i)=><p key={i}>{m}</p>)}
      </Thread>
    </div>
  </Specimen>}/>
}

import './thread-demo.css'
import { conversation } from './conversation'
import { useState } from 'react'
import { Composer, ComposerToolbar, Button, Icon, Stack, StepGroup, Turn, Thread } from '@ggary/react'
import { DemoPage, Specimen } from '../../react/DemoPage'


export default function ThreadPage() {
  const [messages, append] = useState([] as string[])
  const [files, show] = useState(false)
  return <DemoPage variants={<Specimen label="Follow new messages Â· scroll up to pause" wide>
    <div className="thread-demo">
      <Thread label="Conversation" composer={<>
        <Composer label="Reply" placeholder="Write a reply…" onSend={v=>append([...messages,v])}/>
        <ComposerToolbar label="Tools">
          <Button size="sm" emphasis="minimal" iconOnly aria-label="Show workspace files" aria-pressed={files} onClick={()=>show(!files)}>
            <Icon name="folder"/>
          </Button>
              <small>Workspace files (2)</small>
        </ComposerToolbar>
        {files && <small>Search.tsx · Search.test.tsx</small>}
      </>}>
        <Stack gap="loose">
          {conversation.slice(0, -1).map((text,i)=><Turn key={i} who={i%2?'Agent':'You'} from={i%2?'agent':'user'}>{text}</Turn>)}
          <StepGroup title="Checks" status={<span>2 calls</span>}>Lint · Tests</StepGroup>
          <Turn who="Agent">{conversation.at(-1)}</Turn>
          {messages.map((text,i)=><Turn key={i} who="You" from="user">{text}</Turn>)}
        </Stack>
      </Thread>
    </div>
  </Specimen>}/>
}

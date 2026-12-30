import { useState } from 'react'
import { Composer, ComposerSuggestions } from '@ggary/react'
import { DemoPage, Specimen } from '../../react/DemoPage'
const items = [{value:'/help',description:'Show commands'}, {value:'/model',description:'Show model'}, {value:'@README.md',description:'Workspace file'}]

export default function ComposerSuggestionsPage() {
  const [value, update] = useState('')
  return <DemoPage variants={<Specimen label="Type / or @ · arrows to browse · Tab to insert · Esc to close" wide>
    <div style={{width:'100%',paddingTop:150}}>
      <ComposerSuggestions items={items} onValueChange={update}>
        <Composer label="Draft" placeholder="Type / or @" value={value} onValueChange={update}/>
      </ComposerSuggestions>
    </div>
  </Specimen>}/>
}

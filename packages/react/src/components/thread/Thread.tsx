import { threadAnatomy } from '@ggary/core/thread'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { observeThread, jumpThread, type ThreadOptions } from '@ggary/core/thread'
import { Button } from '../button'
import { Icon } from '../icon'

export interface ThreadProps extends ThreadOptions {
  children: ReactNode
  composer?: ReactNode
  hidden?: boolean
}

export function Thread(props: ThreadProps) {
  const root = useRef<HTMLDivElement>(null)
  const latest = useRef(props)
  latest.current = props
  const [away, setAway] = useState<'up' | 'down' | null>(null)
  useLayoutEffect(() => observeThread(root.current!, () => latest.current, setAway), [props.follow, props.jumpTarget])
  return (
    <div ref={root} role="region" aria-label={props.label} tabIndex={0}
      hidden={props.hidden} data-gg-thread="" {...threadAnatomy.attrs('root')} data-jump={away ?? undefined}>
      <div {...threadAnatomy.attrs('messages')}>{props.children}</div>
      <div {...threadAnatomy.attrs('dock')}>
        {away && <div {...threadAnatomy.attrs('jump')}>
          <Button size="sm" emphasis="subtle" onClick={ () => jumpThread(root.current!, props.jumpTarget)}><Icon name={away === 'up' ? 'arrow-up' : 'arrow-down'}/>{props.jumpLabel ?? 'Latest'}</Button>
        </div>}
        {props.composer}
      </div>
    </div>
  )
}

import { Skeleton } from '../skeleton'
import { threadAnatomy } from '@ggary/core/thread'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { observeMarkerPreview, observeThread, jumpThread, type ThreadOptions } from '@ggary/core/thread'
import { Button } from '../button'
import { Icon } from '../icon'

export interface ThreadProps extends ThreadOptions {
  children: ReactNode
  composer?: ReactNode
  hidden?: boolean
}

export function Thread(props: ThreadProps) {
  const root = useRef<HTMLDivElement>(null)
  const [preview, setPreview] = useState<{id: string | null; busy: boolean}>({ id: null, busy: false })
  const current = props.markers?.find(item => item.id === preview.id)
  useLayoutEffect(() => observeMarkerPreview(root.current!, (id, busy) => setPreview({ id, busy })), [])
  const latest = useRef(props)
  latest.current = props
  const [away, setAway] = useState<'up' | 'down' | null>(null)
  useLayoutEffect(() => observeThread(root.current!, () => latest.current, setAway), [props.follow, props.jumpTarget])
  return (
    <div ref={root} role="region" aria-label={props.label} tabIndex={0}
      hidden={props.hidden} data-gg-thread="" {...threadAnatomy.attrs('root')} data-jump={away ?? undefined}>
      {!!props.markers?.length && <div data-part="markers" data-gg-markers="">
        <div data-part="marker-list" role="group" aria-label={props.label}>
          {props.markers.map(marker => <button key={marker.id} type="button" data-part="marker" data-marker-id={marker.id} aria-label={marker.label}
            data-kind={marker.kind} onClick={() => props.onMarkerSelect ? props.onMarkerSelect(marker) : jumpThread(root.current!, marker.id)}>
          </button>)}
        </div>
        <span data-part="preview" aria-hidden="true" data-visible={!!current}>
          {preview.busy ? <Skeleton title lines={2}/> : <>
            <strong data-part="preview-title">{current?.label}</strong>
            {current?.preview && <small data-part="preview-text">{current.preview}</small>}
          </>}
        </span>
      </div>}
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

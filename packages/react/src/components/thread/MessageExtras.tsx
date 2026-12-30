import type { ReactNode } from 'react'
import { Button } from '../button'
import { Icon } from '../icon'
import type { AttachmentProps } from '@ggary/core/thread'

export function Attachment({ name, preview, removeLabel, onRemove }: AttachmentProps) {
  return <div data-part="attachment" data-gg-attachment="">
    {preview ? <img data-part="thumbnail" src={preview} alt="" /> : <Icon name="attachment" />}
    <span data-part="filename" title={name}>{name}</span>
    {onRemove && <Button size="sm" emphasis="minimal" iconOnly aria-label={removeLabel} onClick={onRemove}><Icon name="close" /></Button>}
  </div>
}

export function MessageActions({ label, children }: { label: string; children: ReactNode }) {
  return <div role="group" aria-label={label} data-part="message-actions" data-gg-message-actions="">{children}</div>
}

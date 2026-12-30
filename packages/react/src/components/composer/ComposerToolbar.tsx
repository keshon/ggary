import { composerAnatomy } from '@ggary/core/composer'
import type { ReactNode } from 'react'

export interface ComposerToolbarProps {
  label: string
  children: ReactNode
}
export function ComposerToolbar(p: ComposerToolbarProps) {
  return (
    <div {...composerAnatomy.attrs('toolbar')} role="group" aria-label={p.label} data-gg-compact="">
      {p.children}
    </div>
  )
}

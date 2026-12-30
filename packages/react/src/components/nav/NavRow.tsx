import { navAnatomy } from '@ggary/core/nav'
import { useConfigured } from '../config-provider'
import type { ReactNode } from 'react'

export interface NavRowProps {
  size?: 'sm' | 'md' | 'lg'
  label: string
  current?: boolean
  onSelect: () => void
  indicator?: ReactNode
  actions?: ReactNode
}
export function NavRow(p: NavRowProps) {
  const { size } = useConfigured(p, { size: true })
  return (
    <div {...navAnatomy.attrs('row')} data-size={size}>
      <button {...navAnatomy.attrs('row-button')} type="button" title={p.label} aria-current={p.current ? 'page' : undefined} onClick={p.onSelect}>
        <span {...navAnatomy.attrs('row-label')}>{p.label}</span>{p.indicator}
      </button>
      <div {...navAnatomy.attrs('actions')}>{p.actions}</div>
    </div>
  )
}

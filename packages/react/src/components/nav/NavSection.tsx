import { navAnatomy } from '@ggary/core/nav'
import { useConfigured } from '../config-provider'
import type { ReactNode } from 'react'
import { Icon } from '../icon'
export interface NavSectionProps {
  size?: 'sm' | 'md' | 'lg'
  label: string
  title?: string
  count?: number
  expanded: boolean
  onExpandedChange: (expanded: boolean) => void
  icon?: ReactNode
  indicator?: ReactNode
  children: ReactNode
}
export function NavSection(p: NavSectionProps) {
  const { size } = useConfigured(p, { size: true })
  return (
    <div {...navAnatomy.attrs('section')} data-size={size}>
      <button {...navAnatomy.attrs('section-toggle')} type="button" title={p.title} aria-expanded={p.expanded} onClick={() => p.onExpandedChange(!p.expanded)}>
        <Icon name="chevron-right"/>{p.icon}<strong {...navAnatomy.attrs('section-label')}>{p.label}</strong><small {...navAnatomy.attrs('section-count')}>{p.count}</small>{p.indicator}
      </button>
      <div {...navAnatomy.attrs('rows')} hidden={!p.expanded}>{p.children}</div>
    </div>
  )
}

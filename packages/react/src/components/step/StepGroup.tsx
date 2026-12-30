import { stepGroupAnatomy } from '@ggary/core/step'
import { useConfigured } from '../config-provider'
import type { ReactNode } from 'react'
import { Icon } from '../icon'
export interface StepGroupProps {
  size?: 'sm' | 'md' | 'lg'
  title: string
  open?: boolean
  prefix?: ReactNode
  status?: ReactNode
  children: ReactNode
}
export function StepGroup(p: StepGroupProps) {
  const { size } = useConfigured(p, { size: true })
  return (
    <details {...stepGroupAnatomy.attrs('root')} data-size={size} data-gg-step-group="" open={p.open}>
      <summary {...stepGroupAnatomy.attrs('summary')}><Icon name="chevron-right"/>{p.prefix}<strong {...stepGroupAnatomy.attrs('title')}>{p.title}</strong>
        <span {...stepGroupAnatomy.attrs('status')}>{p.status}</span>
      </summary>
      <div {...stepGroupAnatomy.attrs('trace')} data-gg-trace="">{p.children}</div>
    </details>
  )
}

export type SpinnerSize = 'sm' | 'md' | 'lg'

export interface SpinnerProps {
  /** What is being waited for. Default "Loading". */
  label?: string
  size?: SpinnerSize
  /** Use dots to distinguish activity from a nearby circular progress meter. */
  variant?: 'ring' | 'dots'
}

import { createAnatomy } from '../../types'

export const spinnerAnatomy = createAnatomy('spinner', ['root', 'track', 'arc', 'dot'] as const)
export type SpinnerPart = (typeof spinnerAnatomy.parts)[number]

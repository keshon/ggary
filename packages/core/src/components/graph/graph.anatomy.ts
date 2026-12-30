import { createAnatomy } from '../../types'

export const graphAnatomy = createAnatomy('graph', ['root', 'node', 'edge', 'group'] as const)

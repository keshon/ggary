import { createAnatomy } from '../../types'

export const dataTreeAnatomy = createAnatomy('data-tree', ['root', 'pair', 'key', 'value', 'children', 'branch', 'summary', 'table', 'head', 'body', 'row', 'heading', 'cell'] as const)

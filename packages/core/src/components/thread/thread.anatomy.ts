import { createAnatomy } from '../../types'

export const threadAnatomy = createAnatomy('thread', ["root","messages","dock","jump"] as const)

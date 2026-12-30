export interface GraphLink {
  source: string
  target: string
}

/** Stable topological order, including disconnected steps and parallel links. */
export function graphOrder(ids: readonly string[], links: readonly GraphLink[]): string[] {
  const count = new Map(ids.map(id => [id, 0]))
  const next = new Map(ids.map(id => [id, [] as string[]]))
  for (const { source, target } of links) {
    if (!count.has(source) || !count.has(target)) throw new Error('Missing graph endpoint')
    next.get(source)!.push(target)
    count.set(target, count.get(target)! + 1)
  }
  const queue = ids.filter(id => count.get(id) === 0)
  for (const id of queue) {
    for (const child of next.get(id)!) {
      const remaining = count.get(child)! - 1
      count.set(child, remaining)
      if (!remaining) queue.push(child)
    }
  }
  if (queue.length !== ids.length) throw new Error('Circular dependency')
  return queue
}

export function canLinkGraph(ids: readonly string[], links: readonly GraphLink[], link: GraphLink) {
  try {
    graphOrder(ids, [...links, link])
    return true
  } catch {
    return false
  }
}

/** Zoom around a point in viewport pixels, preserving its world coordinates. */
export function graphZoomAt(view: { x: number; y: number; zoom: number }, point: { x: number; y: number }, zoom: number) {
  if (!(zoom > 0 && view.zoom > 0 && Number.isFinite(zoom) && Number.isFinite(view.zoom))) throw new RangeError('Invalid zoom')
  const ratio = zoom / view.zoom
  return { x: point.x - (point.x - view.x) * ratio, y: point.y - (point.y - view.y) * ratio, zoom }
}

/** World units for a dot grid with a minimum visible dot size. */
export function graphGrid(zoom: number) {
  if (!(zoom > 0 && Number.isFinite(zoom))) throw new RangeError('Invalid zoom')
  return { gap: 22 * 2 ** Math.max(0, Math.round(-Math.log2(zoom))), size: 2 * Math.max(.9, zoom) / zoom }
}

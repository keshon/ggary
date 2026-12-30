import { expect, it } from 'vitest'
import { graphOrder, canLinkGraph, graphGrid, graphZoomAt, graphCubic, graphCurveClear, graphTransition } from '../packages/core/src/components/graph'

it('keeps bends tangent and detects cards crossing the cable', () => {
  const start = { x: 0, y: 0 }, end = { x: 100, y: 80 }
  const [a, b] = graphTransition(start, end)
  expect(a[3]).toEqual(b[0])
  expect(a[3].y - a[2].y).toBe(b[1].y - b[0].y)
  const curve = graphCubic(start, end)
  expect(graphCurveClear(curve, [{ left: 45, right: 55, top: 35, bottom: 45 }])).toBe(false)
  expect(graphCurveClear(curve, [{ left: 0, right: 10, top: 60, bottom: 80 }])).toBe(true)
})

it('orders parallel field bindings and rejects loops or missing endpoints', () => {
  const ids = ['out', 'idle', 'in']
  const edges = Array(2).fill({ source: 'in', target: 'out' })
  expect(graphOrder(ids, edges)).toEqual(['idle', 'in', 'out'])
  expect(canLinkGraph(ids, edges, { source: 'out', target: 'in' })).toBe(false)
  expect(canLinkGraph(ids, edges, { source: 'idle', target: 'none' })).toBe(false)
  expect(canLinkGraph(ids, edges, { source: 'idle', target: 'out' })).toBe(true)
})

it('keeps the cursor anchored and dots visible across canvas zoom levels', () => {
  for (const zoom of [.18, .32, 1, 2.2]) {
    const next = graphZoomAt({ x: -40, y: 30, zoom: 2 }, { x: 80, y: 70 }, zoom)
    expect((80 - next.x) / zoom).toBeCloseTo(60)
    expect((70 - next.y) / zoom).toBeCloseTo(20)
    expect(graphGrid(zoom).size * zoom).toBeGreaterThanOrEqual(1.79)
  }
  expect(() => graphGrid(0)).toThrow(RangeError)
})

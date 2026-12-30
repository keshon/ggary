import { diffSequence, LCS_CELLS } from './diff.lines'
import type { DiffLine, DiffRow } from './diff.types'

export interface Fragment { text: string; changed: boolean }

// Keep identifiers and numbers whole, including the unchanged digits of 10 → 100.
const tokens = (text: string) => text.match(/[\p{L}\p{M}\p{N}_$]+|\s+|./gu) ?? []

function fragments(parts: DiffLine[], side: 'del' | 'add') {
  const result: Fragment[] = []
  for (const part of parts) {
    if (part.kind !== 'context' && part.kind !== side) continue
    const changed = part.kind === side
    const last = result[result.length - 1]
    if (last?.changed === changed) last.text += part.text
    else result.push({ text: part.text, changed })
  }
  return result
}

/** Pair equal-sized replacement blocks only. Never match across context or folds. */
export function inlineChanges(rows: DiffRow[]) {
  const result = new Map<number, Fragment[]>()
  let budget = LCS_CELLS
  for (let i = 0; i < rows.length && budget > 0;) {
    if (rows[i].kind !== 'del') {
      i++
      continue
    }
    const start = i
    while (rows[i]?.kind === 'del') i++
    const middle = i
    while (rows[i]?.kind === 'add') i++
    if (middle - start !== i - middle) continue
    for (let j = 0; j < middle - start && budget > 0; j++) {
      const left = (rows[start + j] as DiffLine).text
      const right = (rows[middle + j] as DiffLine).text
      if (!left || !right || left === right || left.length + right.length > 8192) continue
      const a = tokens(left)
      const b = tokens(right)
      const cost = (a.length + 1) * (b.length + 1)
      if (cost > budget) continue
      budget -= cost
      const parts = diffSequence(a, b, cost)
      if (!parts.some(part => part.kind === 'context' && part.text.trim())) continue
      result.set(start + j, fragments(parts, 'del'))
      result.set(middle + j, fragments(parts, 'add'))
    }
  }
  return result
}

export interface DataTreeProps {
  value: unknown
  /** Number of nested levels to expand initially. */
  expandDepth?: number
  /** Show a root array of records as a table. Other shapes keep the tree layout. */
  table?: boolean
  /** Select a leaf using its original object keys and zero-based array indices. */
  onSelectPath?: (path: string[], value: unknown) => void
}

export function describeValue(value: unknown) {
  const array = Array.isArray(value)
  const entries = value !== null && typeof value === 'object' ? Object.entries(value) : null
  const kind = value === null ? 'null' : array ? 'array' : typeof value
  const size = entries?.length ?? 0
  const unit = array ? 'item' : 'field'
  const text = entries ? size + ' ' + unit + (size === 1 ? '' : 's')
    : value === '' ? '""' : value === undefined ? '—' : String(value)
  return { entries, kind, text, array }
}


export function recordTable(value: unknown) {
  if (!Array.isArray(value) || !value.length ||
    !value.every(row => row && typeof row === 'object' && !Array.isArray(row))) return null
  const rows: Record<string, unknown>[] = value
  const columns = [...new Set(rows.flatMap(row => Object.keys(row)))]
  return columns.length ? { rows, columns } : null
}

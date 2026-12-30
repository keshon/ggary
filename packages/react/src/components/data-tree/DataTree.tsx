import React from 'react'
import { describeValue, recordTable, type DataTreeProps } from '@ggary/core/data-tree'
import { Icon } from '../icon'

function Branch({ value, depth, label, path, onSelectPath }: DataTreeProps & { path: string[]; depth: number; label?: string }) {
  const { entries, text, kind, array } = describeValue(value)
  const key = label !== undefined && <span data-part="key">{label}</span>
  if (!entries || !entries.length) {
    const content = <>{key}<span data-part="value" data-kind={kind}>{text}</span></>
    return onSelectPath
      ? <button type="button" data-part="pair" title={path.join('/')} onClick={() => onSelectPath(path, value)}>{content}</button>
      : <div data-part="pair">{content}</div>
  }
  const children = entries.map(([name, child]) =>
    <Branch key={name} path={[...path, name]} onSelectPath={onSelectPath} value={child} depth={depth - 1} label={array ? '[' + name + ']' : name} />)
  if (label === undefined) return <>{children}</>
  return <details data-part="branch" open={depth > 0}>
    <summary data-part="summary"><Icon name="chevron-right" />{key}<span data-part="value" data-kind={kind}>{text}</span></summary>
    <div data-part="children">{children}</div>
  </details>
}

export function DataTree({ value, expandDepth = 2, table, onSelectPath }: DataTreeProps) {
  const records = table && recordTable(value)
  if (records) return <div data-scope="data-tree" data-part="root">
    <table data-part="table">
      <thead data-part="head"><tr data-part="row"><th data-part="heading" scope="col">#</th>{records.columns.map(name => <th data-part="heading" scope="col" key={name}>{name}</th>)}</tr></thead>
      <tbody data-part="body">{records.rows.map((row, i) => <tr data-part="row" key={i}>
        <th data-part="heading" scope="row">{i}</th>
        {records.columns.map(name => <td data-part="cell" key={name}>
          <Branch path={[String(i), name]} onSelectPath={onSelectPath} depth={expandDepth + 1}
            value={Object.prototype.hasOwnProperty.call(row, name) ? row[name] : undefined} />
        </td>)}
      </tr>)}</tbody>
    </table>
  </div>
  return <div data-scope="data-tree" data-part="root"><Branch path={[]} onSelectPath={onSelectPath} value={value} depth={expandDepth + 1} /></div>
}

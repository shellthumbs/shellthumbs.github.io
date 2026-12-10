import { useMemo, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import styles from './SortableDataTable.module.css'

export interface DataColumn<T extends Record<string, unknown>> {
  key: keyof T & string
  label: string
  width?: number
  render?: (value: unknown, row: T) => ReactNode
}

export interface SortableDataTableProps<T extends Record<string, unknown>> {
  rows: T[]
  columns: DataColumn<T>[]
  rowKey: keyof T & string
  caption: string
  emptyMessage?: string
  defaultSort?: { key: keyof T & string; direction: 'asc' | 'desc' }
}

export function SortableDataTable<T extends Record<string, unknown>>({
  rows,
  columns,
  rowKey,
  caption,
  emptyMessage = 'No matching rows.',
  defaultSort,
}: SortableDataTableProps<T>) {
  const [sort, setSort] = useState<{ key: string; direction: 'asc' | 'desc' }>(
    defaultSort ?? { key: columns[0]?.key ?? '', direction: 'asc' },
  )

  const sorted = useMemo(() => {
    if (!sort.key) return rows
    return [...rows].sort((a, b) => {
      const av = String(a[sort.key] ?? '').toLowerCase()
      const bv = String(b[sort.key] ?? '').toLowerCase()
      const cmp = av.localeCompare(bv)
      return sort.direction === 'asc' ? cmp : -cmp
    })
  }, [rows, sort])

  const toggleSort = (key: string) => {
    setSort((prev) =>
      prev.key === key ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' } : { key, direction: 'asc' },
    )
  }

  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <caption className={styles.srOnly}>{caption}</caption>
        <thead>
          <tr>
            {columns.map((col) => {
              const active = sort.key === col.key
              return (
                <th key={col.key} className={styles.th} style={col.width ? { width: col.width } : undefined}>
                  <button type="button" className={styles.sortBtn} onClick={() => toggleSort(col.key)}>
                    <span>{col.label}</span>
                    {active ? (
                      sort.direction === 'asc' ? (
                        <ArrowUp size={12} />
                      ) : (
                        <ArrowDown size={12} />
                      )
                    ) : (
                      <ArrowUpDown size={12} style={{ opacity: 0.4 }} />
                    )}
                  </button>
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className={styles.empty}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            sorted.map((row) => (
              <tr key={String(row[rowKey])} className={styles.tr}>
                {columns.map((col) => (
                  <td key={col.key} className={styles.td}>
                    {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

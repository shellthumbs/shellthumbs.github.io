import { useId } from 'react'
import { Search, X } from 'lucide-react'
import styles from './SearchField.module.css'

export interface SearchFieldProps {
  label: string
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
}

export function SearchField({ label, value, onValueChange, placeholder }: SearchFieldProps) {
  const id = useId()
  return (
    <div className={styles.wrapper}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <div className={styles.field}>
        <Search size={15} className={styles.icon} aria-hidden="true" />
        <input
          id={id}
          type="search"
          className={styles.input}
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          placeholder={placeholder}
        />
        {value && (
          <button
            type="button"
            className={styles.clearBtn}
            aria-label="Clear search"
            onClick={() => onValueChange('')}
          >
            <X size={14} />
          </button>
        )}
      </div>
    </div>
  )
}

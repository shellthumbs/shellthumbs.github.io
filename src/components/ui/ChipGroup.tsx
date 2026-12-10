import styles from './ChipGroup.module.css'

export interface ChipOption {
  value: string
  label: string
}

export interface ChipGroupProps {
  label: string
  options: ChipOption[]
  value: string[]
  onValueChange: (values: string[]) => void
  multiple?: boolean
}

export default function ChipGroup({ label, options, value, onValueChange, multiple = false }: ChipGroupProps) {
  const toggle = (v: string) => {
    if (multiple) {
      onValueChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v])
    } else {
      onValueChange([v])
    }
  }

  return (
    <div className={styles.group} role="group" aria-label={label}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={styles.chip}
          aria-pressed={value.includes(opt.value)}
          onClick={() => toggle(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

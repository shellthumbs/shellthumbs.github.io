import { useEffect, useRef, useState } from 'react'
import styles from './SegmentedControl.module.css'

export interface SegmentedOption {
  value: string
  label: string
}

export interface SegmentedControlProps {
  label: string
  options: SegmentedOption[]
  value: string
  onValueChange: (value: string) => void
}

export default function SegmentedControl({ label, options, value, onValueChange }: SegmentedControlProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const [thumb, setThumb] = useState<{ left: number; width: number }>({ left: 3, width: 0 })

  useEffect(() => {
    const root = rootRef.current
    const activeBtn = btnRefs.current[value]
    if (!root || !activeBtn) return
    const rootRect = root.getBoundingClientRect()
    const btnRect = activeBtn.getBoundingClientRect()
    setThumb({ left: btnRect.left - rootRect.left, width: btnRect.width })
  }, [value, options])

  return (
    <div ref={rootRef} className={styles.root} role="group" aria-label={label}>
      {thumb.width > 0 && (
        <span className={styles.thumb} aria-hidden="true" style={{ left: thumb.left, width: thumb.width }} />
      )}
      {options.map((opt) => (
        <button
          key={opt.value}
          ref={(el) => {
            btnRefs.current[opt.value] = el
          }}
          type="button"
          className={styles.option}
          aria-pressed={value === opt.value}
          onClick={() => onValueChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

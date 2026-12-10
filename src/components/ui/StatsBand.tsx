import { useEffect, useRef, useState } from 'react'
import styles from './StatsBand.module.css'

export interface StatItem {
  value: number
  prefix?: string
  suffix?: string
  label: string
  detail?: string
}

export interface StatsBandProps {
  stats: StatItem[]
  layout?: 'divided' | 'plain'
  duration?: number
}

function CountUpValue({
  target,
  duration = 1.0,
  active,
}: {
  target: number
  duration?: number
  active: boolean
}) {
  const decimals = Number.isInteger(target)
    ? 0
    : (target.toString().split('.')[1]?.length ?? 1)
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!active) return
    const ms = Math.max(200, duration * 1000)
    let raf = 0
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms)
      const eased = 1 - Math.pow(1 - t, 3)
      const current = target * eased
      setVal(decimals > 0 ? Number(current.toFixed(decimals)) : Math.round(current))
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, duration, active, decimals])

  return <>{decimals > 0 ? val.toFixed(decimals) : val}</>
}

export function StatsBand({ stats, layout = 'plain', duration = 1.0 }: StatsBandProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className={styles.section}>
      <div
        className={`${styles.grid} ${layout === 'divided' ? styles.divided : styles.plain}`}
        style={{ '--stats-cols': stats.length } as React.CSSProperties}
      >
        {stats.map((s) => (
          <div key={s.label} className={styles.item}>
            <div className={styles.valueRow}>
              {s.prefix && <span className={styles.affix}>{s.prefix}</span>}
              <span className={styles.number}>
                <CountUpValue target={s.value} duration={duration} active={visible} />
              </span>
              {s.suffix && <span className={styles.affix}>{s.suffix}</span>}
            </div>
            <div className={styles.meta}>
              <p className={styles.label}>{s.label}</p>
              {s.detail && <p className={styles.detail}>{s.detail}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

import React, { useCallback, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import styles from './ImageCompare.module.css'

interface ImageCompareProps {
  beforeSrc: string
  afterSrc: string
  beforeAlt?: string
  afterAlt?: string
  beforeLabel?: string
  afterLabel?: string
  initialPosition?: number
}

export function ImageCompare({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Without ShellThumbs',
  afterAlt = 'With ShellThumbs',
  beforeLabel = 'Without ShellThumbs',
  afterLabel = 'With ShellThumbs',
  initialPosition = 50,
}: ImageCompareProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(initialPosition)
  const [dragging, setDragging] = useState(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0) return
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.max(0, Math.min(100, pct)))
  }, [])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    updateFromClientX(e.clientX)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    updateFromClientX(e.clientX)
  }

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    setDragging(false)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setPosition((p) => Math.max(0, p - 2))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setPosition((p) => Math.min(100, p + 2))
    }
  }

  return (
    <div
      ref={containerRef}
      className={styles.root}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="slider"
      aria-label="Before and after File Explorer comparison"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <img src={afterSrc} alt={afterAlt} width={1680} height={1050} className={styles.image} draggable={false} loading="lazy" />

      <div
        className={styles.overlay}
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img src={beforeSrc} alt={beforeAlt} width={1680} height={1050} className={styles.image} draggable={false} loading="lazy" />
      </div>

      <span className={`${styles.badge} ${styles.badgeLeft}`}>{beforeLabel}</span>
      <span className={`${styles.badge} ${styles.badgeRight}`}>{afterLabel}</span>

      <div className={styles.divider} style={{ left: `${position}%` }}>
        <div className={styles.handle} aria-hidden="true">
          <ChevronLeft size={14} strokeWidth={2.4} />
          <ChevronRight size={14} strokeWidth={2.4} />
        </div>
      </div>
    </div>
  )
}

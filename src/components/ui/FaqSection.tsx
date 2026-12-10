import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import styles from './FaqSection.module.css'

export interface FaqItem {
  question: string
  answer: string
  category?: string
}

export interface FaqSectionProps {
  title: string
  description?: string
  items: FaqItem[]
  variant?: 'accordion' | 'rail' | 'search'
}

export function FaqSection({ title, description, items }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        {description && <p className={styles.description}>{description}</p>}
      </div>

      <div className={styles.list}>
        {items.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <div key={item.question} className={styles.item} data-open={isOpen ? 'true' : 'false'}>
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
              >
                <span>{item.question}</span>
                <ChevronDown size={18} className={styles.chevron} />
              </button>
              <div className={styles.panel}>
                <div className={styles.panelInner}>
                  <p className={styles.answer}>{item.answer}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

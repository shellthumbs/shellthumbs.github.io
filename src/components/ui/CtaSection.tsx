import { Button } from './Button'
import styles from './CtaSection.module.css'

export interface CtaAction {
  label: string
  href?: string
  onClick?: () => void
}

export interface CtaSectionProps {
  variant?: 'centered'
  title: string
  description: string
  primaryAction: CtaAction
  secondaryAction?: CtaAction
  note?: string
  faces?: unknown[]
}

export function CtaSection({ title, description, primaryAction, secondaryAction, note }: CtaSectionProps) {
  const trigger = (action: CtaAction) => {
    if (action.onClick) action.onClick()
    else if (action.href) window.open(action.href, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
      <div className={styles.actions}>
        <Button variant="primary" size="lg" onClick={() => trigger(primaryAction)}>
          {primaryAction.label}
        </Button>
        {secondaryAction && (
          <Button variant="secondary" size="lg" onClick={() => trigger(secondaryAction)}>
            {secondaryAction.label}
          </Button>
        )}
      </div>
      {note && <p className={styles.note}>{note}</p>}
    </div>
  )
}

import { CircleAlert, CircleCheck, CircleX, Info } from 'lucide-react'
import type { ReactNode } from 'react'
import styles from './Callout.module.css'

export type CalloutTone = 'ok' | 'error' | 'warn' | 'info'

const ICONS = { ok: CircleCheck, error: CircleX, warn: CircleAlert, info: Info }

interface CalloutProps {
  tone: CalloutTone
  title?: ReactNode
  children?: ReactNode
}

/** Mensaje de estado. El tono siempre va con ícono y texto, nunca solo con color. */
export function Callout({ tone, title, children }: CalloutProps) {
  const Icon = ICONS[tone]
  return (
    <div className={`${styles.callout} ${styles[tone]}`}>
      <Icon className={styles.icon} aria-hidden="true" />
      <div className={styles.body}>
        {title && <p className={styles.title}>{title}</p>}
        {children && <div className={styles.text}>{children}</div>}
      </div>
    </div>
  )
}

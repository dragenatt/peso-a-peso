import { APP_NAME } from '../config/app'
import styles from './Brand.module.css'

/** Tres monedas que suben como escalones: se avanza peso a peso hasta la meta. */
export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className={styles.mark}>
      <circle cx="7" cy="24.5" r="5.5" fill="var(--pen)" />
      <circle cx="16" cy="16" r="5.5" fill="var(--pen)" />
      <circle cx="25" cy="7.5" r="5.5" fill="var(--marker)" stroke="var(--ink)" strokeWidth="1.5" />
    </svg>
  )
}

export function Brand() {
  return (
    <span className={styles.brand}>
      <LogoMark />
      <span className={styles.name}>{APP_NAME}</span>
    </span>
  )
}

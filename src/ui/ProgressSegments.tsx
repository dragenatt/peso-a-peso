import styles from './ProgressSegments.module.css'

interface ProgressSegmentsProps {
  total: number
  done: number
  /** Segmento en curso (se marca a la mitad). */
  current?: number
  label: string
  tone?: 'pen' | 'inverse'
  size?: 'sm' | 'md'
}

/** Barra de progreso por partes: cada segmento es una lección o un paso. */
export function ProgressSegments({ total, done, current, label, tone = 'pen', size = 'md' }: ProgressSegmentsProps) {
  return (
    <div
      className={`${styles.bar} ${styles[tone]} ${styles[size]}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done}
    >
      {Array.from({ length: total }, (_, index) => {
        const state = index < done ? styles.done : index === current ? styles.current : ''
        return <span key={index} className={`${styles.segment} ${state}`} />
      })}
    </div>
  )
}

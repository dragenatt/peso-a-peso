import type { CSSProperties } from 'react'
import { formatMoney } from '../../../lib/money'
import { weeksToGoal } from '../../../lib/savings'
import styles from './charts.module.css'

interface WeeklySavingsChartProps {
  perWeek: number
  goal: number
  goalLabel: string
  /** Más barras dejan de leerse en un celular. */
  maxBars?: number
}

/** Ahorro acumulado semana a semana hasta llegar a la meta. Una sola serie, sin leyenda. */
export function WeeklySavingsChart({ perWeek, goal, goalLabel, maxBars = 30 }: WeeklySavingsChartProps) {
  const weeks = weeksToGoal(goal, perWeek)

  if (weeks === null) {
    return <p className={styles.empty}>Sin ahorro, la barra no crece: {goalLabel} nunca llegarían.</p>
  }

  const shown = Math.min(weeks, maxBars)
  const top = Math.max(goal, perWeek * shown)
  const reached = shown === weeks
  const summary = reached
    ? `Ahorrando ${formatMoney(perWeek)} por semana, juntas ${formatMoney(goal)} en la semana ${weeks}.`
    : `Ahorrando ${formatMoney(perWeek)} por semana, en ${shown} semanas llevarías ${formatMoney(perWeek * shown)}; la meta llegaría hasta la semana ${weeks}.`

  return (
    <figure className={styles.chart}>
      <div className={styles.plot} style={{ '--goal': goal / top } as CSSProperties} aria-hidden="true">
        <div className={styles.goalLine}>
          <span className={styles.goalLabel}>Meta {formatMoney(goal)}</span>
        </div>
        <div className={styles.bars} style={{ gap: shown > 16 ? '2px' : '4px' }}>
          {Array.from({ length: shown }, (_, i) => {
            const value = perWeek * (i + 1)
            const last = reached && i === shown - 1
            return (
              <span
                key={i}
                className={`${styles.bar} ${last ? styles.barGoal : ''}`}
                style={{ height: `${(Math.min(value, top) / top) * 100}%` }}
                title={`Semana ${i + 1}: ${formatMoney(value)}`}
              />
            )
          })}
        </div>
      </div>
      <div className={styles.axis} aria-hidden="true">
        <span>Semana 1</span>
        <span>{reached ? `Semana ${weeks}: llegas` : `Semana ${shown}`}</span>
      </div>
      <figcaption className="visually-hidden">{summary}</figcaption>
    </figure>
  )
}

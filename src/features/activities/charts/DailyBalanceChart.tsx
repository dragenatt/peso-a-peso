import { formatMoney } from '../../../lib/money'
import styles from './charts.module.css'

interface Point {
  day: string
  balance: number
}

interface DailyBalanceChartProps {
  original: Point[]
  adjusted: Point[]
}

/** Saldo al cierre de cada día. La raya marca lo que pasó; la barra, cómo quedaría con los cambios. */
export function DailyBalanceChart({ original, adjusted }: DailyBalanceChartProps) {
  const changed = adjusted.some((point, i) => point.balance !== original[i].balance)
  const top = Math.ceil(Math.max(50, ...adjusted.map((p) => p.balance), ...original.map((p) => p.balance)) / 50) * 50
  const height = (value: number) => `${(Math.max(0, value) / top) * 100}%`
  const last = adjusted.length - 1

  return (
    <figure className={styles.chart}>
      <div className={styles.legend} aria-hidden="true">
        <span className={styles.legendItem}>
          <span className={styles.legendBar} />
          {changed ? 'Saldo sin los gastos marcados' : 'Saldo al cierre del día'}
        </span>
        {changed && (
          <span className={styles.legendItem}>
            <span className={styles.legendTick} />
            Lo que pasó
          </span>
        )}
      </div>
      <div className={styles.dayPlot} aria-hidden="true">
        {adjusted.map((point, i) => (
          <div key={point.day} className={styles.dayColumn}>
            <div className={styles.dayArea}>
              {i === last && (
                <span className={styles.valueLabel} style={{ bottom: height(point.balance) }}>
                  {formatMoney(point.balance)}
                </span>
              )}
              <span
                className={styles.dayBar}
                style={{ height: height(point.balance) }}
                title={`${point.day}: ${formatMoney(point.balance)}`}
              />
              {changed && (
                <span
                  className={styles.dayTick}
                  style={{ bottom: height(original[i].balance) }}
                  title={`${point.day}, lo que pasó: ${formatMoney(original[i].balance)}`}
                />
              )}
            </div>
            <span className={styles.dayName}>{point.day.slice(0, 3)}</span>
          </div>
        ))}
      </div>
      <figcaption className="visually-hidden">
        Saldo al cierre de cada día: {adjusted.map((p) => `${p.day} ${formatMoney(p.balance)}`).join(', ')}.
      </figcaption>
    </figure>
  )
}

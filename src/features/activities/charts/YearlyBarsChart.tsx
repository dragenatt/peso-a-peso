import type { CSSProperties } from 'react'
import styles from './charts.module.css'

interface YearlyBarsChartProps {
  /** Valor de hoy y de cada año hasta el último posible: fija la escala para que no salte al mover los años. */
  values: number[]
  /** Años que ya pasaron: se dibujan las barras de hoy hasta ese año. */
  years: number
  /** Raya punteada para comparar: la alcancía, tus $100. */
  reference: { value: number; label: string }
  /** Qué mide cada barra. Es una sola serie: la leyenda solo la nombra. */
  legend: string
  color: string
  format: (value: number) => string
}

const yearName = (year: number) => (year === 0 ? 'Hoy' : `Año ${year}`)

/** Un valor por año contra una raya de comparación. Los años que faltan quedan vacíos. */
export function YearlyBarsChart({ values, years, reference, legend, color, format }: YearlyBarsChartProps) {
  const top = Math.max(reference.value, ...values)
  const shown = values.slice(0, years + 1)
  const summary = `${legend}: ${shown.map((value, i) => `${yearName(i)}, ${format(value)}`).join('; ')}. ${reference.label}.`

  return (
    <figure className={styles.chart}>
      <div className={styles.legend} aria-hidden="true">
        <span className={styles.legendItem}>
          <span className={styles.legendBar} style={{ background: color }} />
          {legend}
        </span>
        <span className={styles.legendItem}>
          <span className={styles.legendDash} />
          {reference.label}
        </span>
      </div>
      <div className={styles.plot} style={{ '--goal': reference.value / top } as CSSProperties} aria-hidden="true">
        <div className={styles.goalLine} />
        <div className={styles.bars} style={{ gap: '4px' }}>
          {values.map((value, i) =>
            i <= years ? (
              <span
                key={i}
                className={styles.yearBar}
                style={{ height: `${(value / top) * 100}%`, background: color }}
                title={`${yearName(i)}: ${format(value)}`}
              >
                {i === years && <span className={styles.barValue}>{format(value)}</span>}
              </span>
            ) : (
              <span key={i} className={styles.yearSlot} />
            ),
          )}
        </div>
      </div>
      <div className={styles.axis} aria-hidden="true">
        <span>Hoy</span>
        <span>{yearName(values.length - 1)}</span>
      </div>
      <figcaption className="visually-hidden">{summary}</figcaption>
    </figure>
  )
}

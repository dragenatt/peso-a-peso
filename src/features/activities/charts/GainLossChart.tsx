import type { CSSProperties } from 'react'
import styles from './charts.module.css'

interface GainLossChartProps {
  /** Lo que se gana (positivo) o se pierde (negativo) en cada caso, y lo que se tendría al final. */
  bars: { label: string; value: number; total: string }[]
  /** Cómo se nombra el total debajo de cada barra: «Tendría». */
  totalLabel: string
  /** La mayor pérdida y la mayor ganancia posibles: fijan la escala para que no salte al mover los controles. */
  domain: { min: number; max: number }
  /** Qué mide cada barra. Es una sola serie: el título la nombra y no hace falta leyenda. */
  title: string
  format: (value: number) => string
}

/** Barras que suben si se gana y bajan si se pierde, desde la raya de lo que se puso. */
export function GainLossChart({ bars, totalLabel, domain, title, format }: GainLossChartProps) {
  const range = domain.max - domain.min
  const summary = `${title}: ${bars.map((bar) => `${bar.label}, ${format(bar.value)}, ${totalLabel.toLowerCase()} ${bar.total}`).join('; ')}.`

  return (
    <figure className={styles.chart}>
      <p className={styles.chartTitle} aria-hidden="true">
        {title}
      </p>
      <div className={styles.glPlot} style={{ '--zero': domain.max / range } as CSSProperties} aria-hidden="true">
        <div className={styles.glZero} />
        {bars.map((bar) => {
          const loss = bar.value < 0
          const top = loss ? domain.max / range : (domain.max - bar.value) / range
          return (
            <div key={bar.label} className={styles.glColumn}>
              <span
                className={`${styles.glBar} ${loss ? styles.glLoss : ''}`}
                style={{ top: `${top * 100}%`, height: `${(Math.abs(bar.value) / range) * 100}%` }}
                title={`${bar.label}: ${format(bar.value)}`}
              >
                <span className={styles.glValue}>{format(bar.value)}</span>
              </span>
            </div>
          )
        })}
      </div>
      <div className={styles.glLabels} aria-hidden="true">
        {bars.map((bar) => (
          <span key={bar.label} className={styles.glLabel}>
            <span className={styles.glName}>{bar.label}</span>
            <span>{totalLabel}</span>
            <span>{bar.total}</span>
          </span>
        ))}
      </div>
      <figcaption className="visually-hidden">{summary}</figcaption>
    </figure>
  )
}

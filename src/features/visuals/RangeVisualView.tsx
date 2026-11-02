import type { RangeVisual } from '../../content/types'
import { formatSignedMoney, formatSignedPercent } from '../../lib/money'
import styles from './visuals.module.css'

const FORMATS: Record<RangeVisual['format'], (value: number) => string> = {
  money: formatSignedMoney,
  percent: formatSignedPercent,
}

/** Cada opción como un tramo del peor al mejor caso; la raya del cero es «ni gana ni pierde». */
export function RangeVisualView({ visual }: { visual: RangeVisual }) {
  const format = FORMATS[visual.format]
  const low = Math.min(0, ...visual.rows.map((row) => row.min))
  const high = Math.max(0, ...visual.rows.map((row) => row.max))
  const at = (value: number) => ((value - low) / (high - low || 1)) * 100
  const range = (row: RangeVisual['rows'][number]) =>
    row.min === row.max ? format(row.min) : `${format(row.min)} a ${format(row.max)}`
  const description = visual.rows.map((row) => `${row.label}: ${range(row)}`).join('; ')

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>{visual.title}</figcaption>
      <ul className={styles.ranges} aria-hidden="true">
        {visual.rows.map((row) => (
          <li key={row.label} className={styles.rangeRow}>
            <span className={styles.barHead}>
              <span className={styles.barLabel}>{row.label}</span>
              <span className={styles.barValue}>{range(row)}</span>
            </span>
            <span className={styles.rangeTrack}>
              <span className={styles.rangeZero} style={{ left: `${at(0)}%` }} />
              <span
                className={styles.rangeSpan}
                style={{ left: `${at(row.min)}%`, width: `${at(row.max) - at(row.min)}%` }}
              />
              <span className={styles.rangeDot} style={{ left: `${at(row.min)}%` }} />
              {row.max !== row.min && <span className={styles.rangeDot} style={{ left: `${at(row.max)}%` }} />}
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.legend} aria-hidden="true">
        <span className={styles.legendZero} />
        Ni gana ni pierde
      </p>
      <p className="visually-hidden">{description}.</p>
    </figure>
  )
}

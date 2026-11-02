import type { BillVisual } from '../../content/types'
import { formatMoney } from '../../lib/money'
import styles from './visuals.module.css'

/** El billete dividido con los colores de cada categoría, y abajo cada parte con su nombre. */
export function BillVisualView({ visual }: { visual: BillVisual }) {
  const color = (category: string) => `var(--cat-${category})`
  const description = `${formatMoney(visual.total)}: ${visual.parts.map((part) => `${part.label}, ${formatMoney(part.amount)}`).join('; ')}.`

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>{visual.title}</figcaption>
      <div className={styles.bill} aria-hidden="true">
        {visual.parts.map((part) => (
          <span
            key={part.category}
            className={styles.billSegment}
            style={{ flexGrow: part.amount, background: color(part.category) }}
          />
        ))}
      </div>
      <ul className={styles.billLegend} aria-hidden="true">
        {visual.parts.map((part) => (
          <li key={part.category}>
            <span className={styles.swatch} style={{ background: color(part.category) }} />
            <span className={styles.billLabel}>{part.label}</span>
            <span className={styles.barValue}>{formatMoney(part.amount)}</span>
          </li>
        ))}
      </ul>
      <p className="visually-hidden">{description}</p>
    </figure>
  )
}

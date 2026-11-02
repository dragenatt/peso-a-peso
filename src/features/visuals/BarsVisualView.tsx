import type { BarsVisual } from '../../content/types'
import { formatMoney, formatPercent, formatPrice } from '../../lib/money'
import styles from './visuals.module.css'

const FORMATS: Record<BarsVisual['format'], (value: number) => string> = {
  money: formatMoney,
  price: formatPrice,
  percent: (value) => formatPercent(value),
  weeks: (value) => `${value} ${value === 1 ? 'semana' : 'semanas'}`,
}

/**
 * Una barra por cifra, cada una con su valor escrito. Si una se resalta, lleva su
 * texto y las demás van en gris: se nota sin depender del color.
 */
export function BarsVisualView({ visual }: { visual: BarsVisual }) {
  const format = FORMATS[visual.format]
  const top = Math.max(1, visual.reference?.value ?? 0, ...visual.bars.map((bar) => bar.value))
  const emphasis = visual.bars.some((bar) => bar.highlight)
  const percent = (value: number) => `${(value / top) * 100}%`
  const description =
    visual.bars.map((bar) => `${bar.label}, ${format(bar.value)}${bar.highlight ? ` (${bar.highlight})` : ''}`).join('; ') +
    (visual.reference ? `. ${visual.reference.label}: ${format(visual.reference.value)}` : '')

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>{visual.title}</figcaption>
      <ul className={styles.bars} aria-hidden="true">
        {visual.bars.map((bar) => (
          <li key={bar.label} className={styles.barRow}>
            <span className={styles.barHead}>
              <span className={styles.barLabel}>{bar.label}</span>
              {bar.highlight && <span className={styles.highlight}>{bar.highlight}</span>}
              <span className={styles.barValue}>{format(bar.value)}</span>
            </span>
            <span className={styles.barTrack}>
              <span
                className={`${styles.barFill} ${emphasis && !bar.highlight ? styles.barMuted : ''}`}
                style={{ width: percent(bar.value) }}
              />
              {visual.reference && <span className={styles.barReference} style={{ left: percent(visual.reference.value) }} />}
            </span>
          </li>
        ))}
      </ul>
      {visual.reference && (
        <p className={styles.legend} aria-hidden="true">
          <span className={styles.legendDash} />
          {visual.reference.label}: {format(visual.reference.value)}
        </p>
      )}
      <p className="visually-hidden">{description}.</p>
    </figure>
  )
}

import { ArrowRight } from 'lucide-react'
import type { FlowVisual } from '../../content/types'
import { VisualIcon } from './VisualIcon'
import styles from './visuals.module.css'

/** Filas de pasos unidos por flechas; si no caben, bajan de renglón con su flecha. */
export function FlowVisualView({ visual }: { visual: FlowVisual }) {
  const description = visual.rows
    .map((row) => {
      const steps = row.steps.map((step) => (step.via ? `${step.via}, ${step.label}` : step.label)).join(' → ')
      return row.label ? `${row.label}: ${steps}` : steps
    })
    .join('. ')

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>{visual.title}</figcaption>
      <div className={styles.flowRows} aria-hidden="true">
        {visual.rows.map((row, r) => (
          <div key={row.label ?? r} className={styles.flowRow}>
            {row.label && <p className={styles.rowLabel}>{row.label}</p>}
            <ol className={styles.flow}>
              {row.steps.map((step, i) => (
                <li key={`${step.label}-${i}`} className={styles.flowStep}>
                  {i > 0 && (
                    <span className={styles.arrow}>
                      <ArrowRight />
                      {step.via && <span className={styles.via}>{step.via}</span>}
                    </span>
                  )}
                  <span className={styles.node}>
                    <span className={styles.icon}>
                      <VisualIcon name={step.icon} />
                    </span>
                    <span className={styles.nodeLabel}>{step.label}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <p className="visually-hidden">{description}.</p>
    </figure>
  )
}

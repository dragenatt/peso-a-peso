import type { CSSProperties, ReactNode } from 'react'
import styles from './Slider.module.css'

interface SliderProps {
  id: string
  label: string
  value: number
  min?: number
  max: number
  step: number
  onChange: (value: number) => void
  /** Color de la categoría: llena la barra y marca la etiqueta. */
  color?: string
  /** Marca fija sobre la barra, por ejemplo el mínimo indispensable. */
  marker?: { value: number; label: string }
  /** Lo que anuncia un lector de pantalla, por ejemplo «$75 de $200». */
  valueText?: string
  hint?: ReactNode
  output: ReactNode
  describedBy?: string
}

export function Slider({
  id,
  label,
  value,
  min = 0,
  max,
  step,
  onChange,
  color = 'var(--pen)',
  marker,
  valueText,
  hint,
  output,
  describedBy,
}: SliderProps) {
  const fraction = (n: number) => (max > min ? (n - min) / (max - min) : 0)
  const hintId = hint ? `${id}-pista` : undefined
  const describedByIds = [hintId, describedBy].filter(Boolean).join(' ') || undefined

  return (
    <div className={styles.slider} style={{ '--fill': color, '--frac': fraction(value) } as CSSProperties}>
      <div className={styles.header}>
        <label htmlFor={id} className={styles.label}>
          <span className={styles.swatch} aria-hidden="true" />
          {label}
        </label>
        <output htmlFor={id} className={styles.output}>
          {output}
        </output>
      </div>
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      <div className={styles.track}>
        <input
          id={id}
          className={styles.input}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          aria-valuetext={valueText}
          aria-describedby={describedByIds}
        />
        {marker && (
          <span
            className={styles.marker}
            style={{ '--at': fraction(marker.value) } as CSSProperties}
            aria-hidden="true"
          >
            <span className={styles.markerLabel}>{marker.label}</span>
          </span>
        )}
      </div>
    </div>
  )
}

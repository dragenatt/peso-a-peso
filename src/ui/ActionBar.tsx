import { ArrowLeft } from 'lucide-react'
import { useId } from 'react'
import { Button, ButtonLink } from './Button'
import styles from './ActionBar.module.css'

export type Action = { label: string; onClick: () => void; disabled?: boolean } | { label: string; to: string }

interface ActionBarProps {
  onBack?: () => void
  primary: Action
  /** Por qué la acción principal todavía no está disponible. */
  hint?: string
}

/** Barra inferior de las lecciones y retos: regresar a la izquierda, avanzar a la derecha. */
export function ActionBar({ onBack, primary, hint }: ActionBarProps) {
  const hintId = useId()
  const disabled = 'onClick' in primary && primary.disabled
  return (
    <footer className={styles.bar}>
      <div className={styles.inner}>
        {onBack ? (
          <Button variant="secondary" onClick={onBack} icon={<ArrowLeft aria-hidden="true" />} className={styles.back}>
            <span className={styles.backText}>Atrás</span>
          </Button>
        ) : (
          <span />
        )}
        <div className={styles.primary}>
          {disabled && hint && (
            <p id={hintId} className={styles.hint}>
              {hint}
            </p>
          )}
          {'to' in primary ? (
            <ButtonLink to={primary.to} size="lg">
              {primary.label}
            </ButtonLink>
          ) : (
            <Button
              size="lg"
              onClick={primary.onClick}
              disabled={primary.disabled}
              aria-describedby={disabled && hint ? hintId : undefined}
            >
              {primary.label}
            </Button>
          )}
        </div>
      </div>
    </footer>
  )
}

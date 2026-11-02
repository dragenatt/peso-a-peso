import type { Ref } from 'react'
import type { SituationStep } from '../../../content/types'
import { ActionBar } from '../../../ui/ActionBar'
import { FocusFrame } from '../../../ui/FocusLayout'
import { RichText } from '../../../ui/RichText'
import { DataNotes } from './DataNotes'
import styles from './steps.module.css'

interface SituationViewProps {
  step: SituationStep
  prediction: string | null
  onPredict: (optionId: string) => void
  headingRef: Ref<HTMLHeadingElement>
  onNext: () => void
}

export function SituationView({ step, prediction, onPredict, headingRef, onNext }: SituationViewProps) {
  const waiting = Boolean(step.prediction) && prediction === null

  return (
    <FocusFrame
      footer={
        <ActionBar
          primary={{ label: 'Continuar', onClick: onNext, disabled: waiting }}
          hint="Elige una respuesta para continuar."
        />
      }
    >
      <div className={styles.stack}>
        {step.character && (
          <p className={styles.character}>
            <span className={styles.avatar} aria-hidden="true">
              {step.character.name.charAt(0)}
            </span>
            {step.character.name}, {step.character.age} años
          </p>
        )}
        <h1 ref={headingRef} tabIndex={-1} className={`${styles.title} ${styles.situationTitle}`}>
          {step.title}
        </h1>
        <div className={styles.story}>
          {step.body.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
        <DataNotes sources={step.sources} fictional={step.fictional} />

        {step.prediction && (
          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>{step.prediction.question}</legend>
            <div className={styles.options}>
              {step.prediction.options.map((option) => (
                <label key={option.id} className={styles.option}>
                  <input
                    type="radio"
                    name="prediccion"
                    value={option.id}
                    checked={prediction === option.id}
                    onChange={() => onPredict(option.id)}
                  />
                  <span className={styles.radio} aria-hidden="true" />
                  <span className={styles.optionLabel}>{option.label}</span>
                </label>
              ))}
            </div>
            <p className={styles.note} aria-live="polite">
              {prediction
                ? 'Guardamos tu respuesta. No se califica: la comprobarás en la actividad.'
                : 'No hay respuesta incorrecta: es lo que tú crees que pasará.'}
            </p>
          </fieldset>
        )}
      </div>
    </FocusFrame>
  )
}

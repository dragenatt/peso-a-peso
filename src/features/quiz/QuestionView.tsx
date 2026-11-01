import { CircleCheck, CircleX } from 'lucide-react'
import type { Ref } from 'react'
import type { Question } from '../../content/types'
import { Callout } from '../../ui/Callout'
import { RichText } from '../../ui/RichText'
import styles from '../lesson/steps/steps.module.css'
import { answerText } from './answers'
import type { Grade } from './grading'

interface QuestionViewProps {
  question: Question
  /** Opción elegida o número escrito. */
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  grade: Grade | null
  error: string | null
  headingRef?: Ref<HTMLElement>
}

export function QuestionView({ question, value, onChange, onSubmit, grade, error, headingRef }: QuestionViewProps) {
  const locked = grade !== null

  const feedback = grade && (
    <div aria-live="polite">
      <Callout
        tone={grade.correct ? 'ok' : 'error'}
        title={grade.correct ? 'Correcto' : question.kind === 'number' ? `La respuesta es ${answerText(question)}` : 'No exactamente'}
      >
        <p>
          <RichText text={grade.feedback} />
        </p>
        {!grade.correct && question.kind === 'choice' && (
          <p>
            La respuesta correcta es: <strong>{answerText(question)}</strong>.
          </p>
        )}
      </Callout>
    </div>
  )

  if (question.kind === 'choice') {
    return (
      <div className={styles.stack}>
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend} ref={headingRef as Ref<HTMLLegendElement>} tabIndex={-1}>
            <RichText text={question.prompt} />
          </legend>
          <div className={styles.options}>
            {question.options.map((option) => {
              const chosen = value === option.id
              const state = !locked ? '' : option.correct ? styles.optionCorrect : chosen ? styles.optionWrong : ''
              return (
                <label key={option.id} className={`${styles.option} ${state}`}>
                  <input
                    type="radio"
                    name={question.id}
                    value={option.id}
                    checked={chosen}
                    disabled={locked}
                    onChange={() => onChange(option.id)}
                  />
                  <span className={styles.radio} aria-hidden="true" />
                  <span className={styles.optionLabel}>
                    <RichText text={option.label} />
                  </span>
                  {locked && option.correct && <CircleCheck className={styles.optionMark} aria-label="Respuesta correcta" />}
                  {locked && chosen && !option.correct && <CircleX className={styles.optionMark} aria-label="Tu respuesta" />}
                </label>
              )
            })}
          </div>
        </fieldset>
        {feedback}
      </div>
    )
  }

  const inputId = `respuesta-${question.id}`
  return (
    <div className={styles.stack}>
      <label htmlFor={inputId} className={styles.legend} ref={headingRef as Ref<HTMLLabelElement>} tabIndex={-1}>
        <RichText text={question.prompt} />
      </label>
      <div className={styles.numberRow}>
        <div className={styles.numberField}>
          {question.unit === 'pesos' && (
            <span className={styles.unit} aria-hidden="true">
              $
            </span>
          )}
          <input
            id={inputId}
            inputMode="decimal"
            autoComplete="off"
            value={value}
            readOnly={locked}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !locked) onSubmit()
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${inputId}-error` : undefined}
          />
          {question.unit === 'semanas' && <span className={styles.unit}>semanas</span>}
        </div>
      </div>
      {error && (
        <p id={`${inputId}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
      {feedback}
    </div>
  )
}

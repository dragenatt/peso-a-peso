import { CircleCheck, CircleX } from 'lucide-react'
import type { Ref } from 'react'
import type { Question } from '../../content/types'
import { Callout } from '../../ui/Callout'
import { RichText } from '../../ui/RichText'
import styles from '../lesson/steps/steps.module.css'
import { VisualView } from '../visuals/VisualView'
import { answerText, type Answer } from './answers'
import type { Grade } from './grading'
import { FillInput } from './inputs/FillInput'
import { MatchInput } from './inputs/MatchInput'
import { OrderInput } from './inputs/OrderInput'
import { TrueFalseInput } from './inputs/TrueFalseInput'

interface QuestionViewProps {
  question: Question
  answer: Answer
  onChange: (answer: Answer) => void
  onSubmit: () => void
  grade: Grade | null
  error: string | null
  headingRef?: Ref<HTMLElement>
}

export function QuestionView({ question, answer, onChange, onSubmit, grade, error, headingRef }: QuestionViewProps) {
  const locked = grade !== null
  const legendRef = headingRef as Ref<HTMLLegendElement>

  const feedback = grade && (
    <div aria-live="polite" className={styles.feedbackIn}>
      <Callout
        tone={grade.correct ? 'ok' : 'error'}
        title={grade.correct ? 'Correcto' : question.kind === 'number' ? `La respuesta es ${answerText(question)}` : 'No exactamente'}
      >
        <p>
          <RichText text={grade.feedback} />
        </p>
        {!grade.correct && question.kind !== 'number' && (
          <p>
            La respuesta correcta es: <strong>{answerText(question)}</strong>.
          </p>
        )}
      </Callout>
    </div>
  )

  const input = (() => {
    if (question.kind === 'truefalse' && answer.kind === 'truefalse') {
      return <TrueFalseInput question={question} answer={answer} onChange={onChange} locked={locked} headingRef={legendRef} />
    }
    if (question.kind === 'order' && answer.kind === 'order') {
      return <OrderInput question={question} answer={answer} onChange={onChange} locked={locked} headingRef={legendRef} />
    }
    if (question.kind === 'match' && answer.kind === 'match') {
      return <MatchInput question={question} answer={answer} onChange={onChange} locked={locked} headingRef={legendRef} />
    }
    if (question.kind === 'fill' && answer.kind === 'fill') {
      return <FillInput question={question} answer={answer} onChange={onChange} locked={locked} headingRef={legendRef} />
    }
    if (question.kind === 'choice' && answer.kind === 'choice') {
      return (
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend} ref={legendRef} tabIndex={-1}>
            <RichText text={question.prompt} />
          </legend>
          {question.visual && <VisualView visual={question.visual} />}
          <div className={styles.options}>
            {question.options.map((option) => {
              const chosen = answer.optionId === option.id
              const state = !locked ? '' : option.correct ? styles.optionCorrect : chosen ? styles.optionWrong : ''
              return (
                <label key={option.id} className={`${styles.option} ${state}`}>
                  <input
                    type="radio"
                    name={question.id}
                    value={option.id}
                    checked={chosen}
                    disabled={locked}
                    onChange={() => onChange({ kind: 'choice', optionId: option.id })}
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
      )
    }
    if (question.kind === 'number' && answer.kind === 'number') {
      const inputId = `respuesta-${question.id}`
      return (
        <>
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
                value={answer.text}
                readOnly={locked}
                onChange={(event) => onChange({ kind: 'number', text: event.target.value })}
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
        </>
      )
    }
    return null
  })()

  return (
    <div className={styles.stack}>
      {input}
      {feedback}
    </div>
  )
}

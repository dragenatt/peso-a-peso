import { CircleCheck, CircleX } from 'lucide-react'
import type { TrueFalseQuestion } from '../../../content/types'
import { RichText } from '../../../ui/RichText'
import steps from '../../lesson/steps/steps.module.css'
import styles from './inputs.module.css'
import type { InputProps } from './types'

const CHOICES = [
  { value: true, label: 'Verdadero' },
  { value: false, label: 'Falso' },
]

export function TrueFalseInput({ question, answer, onChange, locked, headingRef }: InputProps<TrueFalseQuestion>) {
  return (
    <fieldset className={steps.fieldset}>
      <legend className={steps.legend} ref={headingRef} tabIndex={-1}>
        <span className={styles.eyebrow}>¿Verdadero o falso?</span>
        <RichText text={question.prompt} />
      </legend>
      <div className={`${steps.options} ${styles.twoColumns}`}>
        {CHOICES.map((choice) => {
          const chosen = answer.value === choice.value
          const correct = choice.value === question.answer
          const state = !locked ? '' : correct ? steps.optionCorrect : chosen ? steps.optionWrong : ''
          return (
            <label key={choice.label} className={`${steps.option} ${state}`}>
              <input
                type="radio"
                name={question.id}
                checked={chosen}
                disabled={locked}
                onChange={() => onChange({ kind: 'truefalse', value: choice.value })}
              />
              <span className={steps.radio} aria-hidden="true" />
              <span className={steps.optionLabel}>{choice.label}</span>
              {locked && correct && <CircleCheck className={steps.optionMark} aria-label="Respuesta correcta" />}
              {locked && chosen && !correct && <CircleX className={steps.optionMark} aria-label="Tu respuesta" />}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

import { CircleCheck, CircleX } from 'lucide-react'
import { Fragment, useMemo } from 'react'
import type { FillQuestion } from '../../../content/types'
import { RichText } from '../../../ui/RichText'
import steps from '../../lesson/steps/steps.module.css'
import { BLANK } from '../answers'
import { shuffled } from '../shuffle'
import styles from './inputs.module.css'
import type { InputProps } from './types'

/** Tocar una ficha llena el primer hueco vacío; tocar un hueco lleno lo vacía. */
export function FillInput({ question, answer, onChange, locked, headingRef }: InputProps<FillQuestion>) {
  const bank = useMemo(() => shuffled([...question.answers, ...question.distractors], question.id), [question])
  const parts = question.sentence.split(BLANK)

  const place = (word: string) => {
    const empty = answer.words.indexOf(null)
    if (empty < 0) return
    onChange({ kind: 'fill', words: answer.words.map((current, i) => (i === empty ? word : current)) })
  }
  const clear = (blank: number) =>
    onChange({ kind: 'fill', words: answer.words.map((current, i) => (i === blank ? null : current)) })

  return (
    <fieldset className={steps.fieldset}>
      <legend className={steps.legend} ref={headingRef} tabIndex={-1}>
        <RichText text={question.prompt} />
      </legend>
      <p className={styles.sentence}>
        {parts.map((part, i) => {
          const word = answer.words[i]
          const right = word === question.answers[i]
          return (
            <Fragment key={i}>
              {part}
              {i < parts.length - 1 &&
                (word === null || word === undefined ? (
                  <span className={styles.blank}>
                    <span className="visually-hidden">hueco {i + 1}, vacío</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    className={`${styles.blank} ${styles.filled} ${locked ? (right ? styles.right : styles.wrong) : ''}`}
                    disabled={locked}
                    onClick={() => clear(i)}
                    aria-label={`Hueco ${i + 1}: ${word}${locked ? (right ? ', bien' : ', mal') : '. Tócalo para quitarlo'}`}
                  >
                    {word}
                    {locked && (right ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />)}
                  </button>
                ))}
            </Fragment>
          )
        })}
      </p>
      {!locked && (
        <div className={styles.bank} role="group" aria-label="Fichas">
          {bank.map((word) => (
            <button
              key={word}
              type="button"
              className={styles.chip}
              disabled={answer.words.includes(word)}
              onClick={() => place(word)}
            >
              {word}
            </button>
          ))}
        </div>
      )}
    </fieldset>
  )
}

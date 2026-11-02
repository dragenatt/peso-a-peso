import { CircleCheck, CircleX } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { MatchQuestion } from '../../../content/types'
import { RichText } from '../../../ui/RichText'
import steps from '../../lesson/steps/steps.module.css'
import { shuffled } from '../shuffle'
import styles from './inputs.module.css'
import type { InputProps } from './types'

/**
 * Se toca uno de la izquierda y luego su pareja de la derecha. Cada pareja lleva el
 * mismo número en los dos lados, para que no dependa solo del color.
 */
export function MatchInput({ question, answer, onChange, locked, headingRef }: InputProps<MatchQuestion>) {
  const [selected, setSelected] = useState<string | null>(null)
  const rights = useMemo(() => shuffled(question.pairs, question.id), [question])
  const numberOf = (leftId: string) => question.pairs.findIndex((pair) => pair.id === leftId) + 1
  const ownerOf = (rightId: string) => Object.keys(answer.pairs).find((left) => answer.pairs[left] === rightId)
  const without = (leftId: string) =>
    Object.fromEntries(Object.entries(answer.pairs).filter(([left]) => left !== leftId))

  const tapLeft = (leftId: string) => {
    if (leftId in answer.pairs) {
      onChange({ kind: 'match', pairs: without(leftId) })
      setSelected(null)
      return
    }
    setSelected(selected === leftId ? null : leftId)
  }

  const tapRight = (rightId: string) => {
    const owner = ownerOf(rightId)
    if (!selected) {
      if (owner) onChange({ kind: 'match', pairs: without(owner) })
      return
    }
    const pairs = owner ? without(owner) : { ...answer.pairs }
    pairs[selected] = rightId
    onChange({ kind: 'match', pairs })
    setSelected(null)
  }

  const selectedLabel = question.pairs.find((pair) => pair.id === selected)?.left

  return (
    <fieldset className={steps.fieldset}>
      <legend className={steps.legend} ref={headingRef} tabIndex={-1}>
        <RichText text={question.prompt} />
      </legend>
      <div className={styles.match}>
        <ul className={styles.column}>
          {question.pairs.map((pair) => {
            const paired = pair.id in answer.pairs
            const right = answer.pairs[pair.id] === pair.id
            const state = locked ? (right ? styles.right : styles.wrong) : ''
            return (
              <li key={pair.id}>
                <button
                  type="button"
                  className={`${styles.card} ${paired ? styles.paired : ''} ${selected === pair.id ? styles.selected : ''} ${state}`}
                  aria-pressed={selected === pair.id}
                  disabled={locked}
                  onClick={() => tapLeft(pair.id)}
                >
                  {paired && (
                    <span className={styles.number}>
                      <span className="visually-hidden">Pareja </span>
                      {numberOf(pair.id)}
                    </span>
                  )}
                  <span className={styles.cardLabel}>{pair.left}</span>
                  {locked && (right ? <CircleCheck aria-label="Bien unida" /> : <CircleX aria-label="Mal unida" />)}
                </button>
              </li>
            )
          })}
        </ul>
        <ul className={styles.column}>
          {rights.map((pair) => {
            const owner = ownerOf(pair.id)
            return (
              <li key={pair.id}>
                <button
                  type="button"
                  className={`${styles.card} ${owner ? styles.paired : ''}`}
                  disabled={locked}
                  onClick={() => tapRight(pair.id)}
                >
                  {owner && (
                    <span className={styles.number}>
                      <span className="visually-hidden">Pareja </span>
                      {numberOf(owner)}
                    </span>
                  )}
                  <span className={styles.cardLabel}>{pair.right}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
      <p className={styles.status} aria-live="polite">
        {locked ? '' : selectedLabel ? `Ahora toca la pareja de «${selectedLabel}».` : ''}
      </p>
    </fieldset>
  )
}

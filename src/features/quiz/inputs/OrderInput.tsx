import { CircleCheck, CircleX } from 'lucide-react'
import { useMemo } from 'react'
import type { OrderQuestion } from '../../../content/types'
import { RichText } from '../../../ui/RichText'
import steps from '../../lesson/steps/steps.module.css'
import { shuffled } from '../shuffle'
import styles from './inputs.module.css'
import type { InputProps } from './types'

/** Se tocan los pasos en orden; tocar uno ya puesto lo regresa a las fichas. */
export function OrderInput({ question, answer, onChange, locked, headingRef }: InputProps<OrderQuestion>) {
  const bank = useMemo(() => shuffled(question.items, question.id), [question])
  const labelOf = (id: string) => question.items.find((item) => item.id === id)?.label ?? ''
  const remaining = bank.filter((item) => !answer.ids.includes(item.id))

  return (
    <fieldset className={steps.fieldset}>
      <legend className={steps.legend} ref={headingRef} tabIndex={-1}>
        <RichText text={question.prompt} />
      </legend>
      <ol className={styles.slots} aria-label="Tu orden">
        {question.items.map((_, position) => {
          const id = answer.ids[position]
          if (!id) {
            return (
              <li key={`vacio-${position}`} className={styles.slotEmpty}>
                <span className={styles.number} aria-hidden="true">
                  {position + 1}
                </span>
                <span className="visually-hidden">Lugar {position + 1}, vacío</span>
              </li>
            )
          }
          const right = id === question.items[position].id
          const status = locked ? (right ? ', en su lugar' : ', fuera de lugar') : '. Tócalo para quitarlo'
          return (
            <li key={id}>
              <button
                type="button"
                className={`${styles.slot} ${locked ? (right ? styles.right : styles.wrong) : ''}`}
                disabled={locked}
                onClick={() => onChange({ kind: 'order', ids: answer.ids.filter((placed) => placed !== id) })}
                aria-label={`Lugar ${position + 1}: ${labelOf(id)}${status}`}
              >
                <span className={styles.number} aria-hidden="true">
                  {position + 1}
                </span>
                <span className={styles.cardLabel}>{labelOf(id)}</span>
                {locked && (right ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />)}
              </button>
            </li>
          )
        })}
      </ol>
      {!locked && remaining.length > 0 && (
        <div className={styles.bank} role="group" aria-label="Pasos por acomodar">
          {remaining.map((item) => (
            <button
              key={item.id}
              type="button"
              className={styles.chip}
              onClick={() => onChange({ kind: 'order', ids: [...answer.ids, item.id] })}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </fieldset>
  )
}

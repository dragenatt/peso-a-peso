import { CircleCheck, CircleX } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { SortActivity } from '../../../content/types'
import { formatMoney } from '../../../lib/money'
import type { ActivityOutcome, ActivityProps } from '../types'
import styles from './SortActivityView.module.css'

export function SortActivityView({ config, revealed, onOutcome }: ActivityProps<SortActivity>) {
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const total = config.items.length
  const remaining = total - Object.keys(answers).length
  const correct = config.items.filter((item) => answers[item.id] === item.category).length
  const labelOf = (id: string) => config.categories.find((c) => c.id === id)?.label ?? id

  const outcome = useMemo<ActivityOutcome>(
    () => ({
      ready: remaining === 0,
      hint: remaining === 1 ? 'Te falta clasificar 1 compra.' : `Te faltan ${remaining} compras por clasificar.`,
      headline:
        correct === total
          ? `Clasificaste bien las ${total} compras.`
          : `Clasificaste bien ${correct} de ${total} compras.`,
      notes: [
        correct === total
          ? { tone: 'ok', text: 'Separaste lo indispensable de lo que puede esperar.' }
          : total - correct === 1
            ? { tone: 'warn', text: 'Revisa la compra con tache (✗): debajo está la explicación.' }
            : { tone: 'warn', text: 'Revisa las compras con tache (✗): debajo de cada una está la explicación.' },
      ],
    }),
    [remaining, correct, total],
  )

  useEffect(() => onOutcome(outcome), [outcome, onOutcome])

  return (
    <ul className={styles.items}>
      {config.items.map((item) => {
        const answer = answers[item.id]
        const right = answer === item.category
        const state = revealed ? (right ? styles.right : styles.wrong) : ''
        return (
          <li key={item.id} className={`${styles.item} ${state}`}>
            <div className={styles.head}>
              <span className={styles.label}>{item.label}</span>
              <span className={styles.price}>{formatMoney(item.price)}</span>
            </div>
            <div className={styles.choices} role="group" aria-label={`${item.label}: ¿necesidad o deseo?`}>
              {config.categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={styles.choice}
                  aria-pressed={answer === category.id}
                  disabled={revealed}
                  onClick={() => setAnswers((current) => ({ ...current, [item.id]: category.id }))}
                >
                  {category.label}
                </button>
              ))}
            </div>
            {revealed && (
              <p className={styles.feedback}>
                {right ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
                <span>
                  <strong>{right ? 'Correcto.' : `Es ${labelOf(item.category).toLowerCase()}.`}</strong> {item.feedback}
                </span>
              </p>
            )}
          </li>
        )
      })}
    </ul>
  )
}

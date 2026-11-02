import { CircleCheck, CircleX } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { CompareActivity, CompareOption, CompareRound } from '../../../content/types'
import { formatMoney, formatPrice } from '../../../lib/money'
import { bestOffer, buyFor, unitPrice } from '../../../lib/shopping'
import { RichText } from '../../../ui/RichText'
import type { ActivityOutcome, ActivityProps } from '../types'
import styles from './CompareActivityView.module.css'

/** Lo que se ve de cada opción al revisar: su precio por unidad y, si sobra algo, cuánto se paga. */
function detailOf(round: CompareRound, option: CompareOption) {
  const each = `${formatPrice(unitPrice(option.price, option.quantity, round.unit.per))} ${round.unit.label}`
  if (!round.uses) return each
  const { paid, leftover } = buyFor(option, round.uses)
  return leftover > 0 ? `${each}, pero pagas ${formatMoney(paid)} y sobran ${leftover}` : each
}

export function CompareActivityView({ config, revealed, onOutcome }: ActivityProps<CompareActivity>) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const best = useMemo(
    () => Object.fromEntries(config.rounds.map((round) => [round.id, bestOffer(round.options, round.uses)])),
    [config.rounds],
  )

  const total = config.rounds.length
  const remaining = total - Object.keys(answers).length
  const correct = config.rounds.filter((round) => answers[round.id] === best[round.id].id).length

  const outcome = useMemo<ActivityOutcome>(
    () => ({
      ready: remaining === 0,
      hint: remaining === 1 ? 'Te falta elegir en 1 producto.' : `Te faltan ${remaining} productos por elegir.`,
      headline:
        correct === total
          ? `Elegiste la opción que más rinde en los ${total} productos.`
          : `Elegiste la opción que más rinde en ${correct} de ${total} productos.`,
      notes: [
        correct === total
          ? { tone: 'ok', text: 'Comparaste el precio por unidad y pensaste en lo que de verdad se usa.' }
          : total - correct === 1
            ? { tone: 'warn', text: 'Revisa el producto con tache (✗): debajo está la explicación.' }
            : { tone: 'warn', text: 'Revisa los productos con tache (✗): debajo de cada uno está la explicación.' },
      ],
    }),
    [remaining, correct, total],
  )

  useEffect(() => onOutcome(outcome), [outcome, onOutcome])

  return (
    <ul className={styles.rounds}>
      {config.rounds.map((round) => {
        const answer = answers[round.id]
        const winner = best[round.id]
        const right = answer === winner.id
        const state = revealed ? (right ? styles.right : styles.wrong) : ''
        return (
          <li key={round.id} className={`${styles.round} ${state}`}>
            <div className={styles.head}>
              <span className={styles.product}>{round.product}</span>
              <span className={styles.context}>{round.context}</span>
            </div>
            <div className={styles.options} role="group" aria-label={`${round.product}: ¿cuál conviene?`}>
              {round.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={`${styles.option} ${revealed && option.id === winner.id ? styles.winner : ''}`}
                  aria-pressed={answer === option.id}
                  disabled={revealed}
                  onClick={() => setAnswers((current) => ({ ...current, [round.id]: option.id }))}
                >
                  <span className={styles.optionLabel}>{option.label}</span>
                  <span className={styles.optionPrice}>{formatMoney(option.price)}</span>
                  {revealed && <span className={styles.optionDetail}>{detailOf(round, option)}</span>}
                  {revealed && option.id === winner.id && (
                    <span className={styles.winnerTag}>
                      <CircleCheck aria-hidden="true" /> Conviene
                    </span>
                  )}
                </button>
              ))}
            </div>
            {revealed && (
              <p className={styles.feedback}>
                {right ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
                <span>
                  <strong>{right ? 'Correcto.' : `Conviene «${winner.label}».`}</strong> <RichText text={round.feedback} />
                </span>
              </p>
            )}
          </li>
        )
      })}
    </ul>
  )
}

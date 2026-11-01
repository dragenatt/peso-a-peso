import { useEffect, useMemo, useState } from 'react'
import type { LedgerActivity } from '../../../content/types'
import { balance, dailyBalances } from '../../../lib/ledger'
import { formatMoney, formatSignedMoney } from '../../../lib/money'
import { DailyBalanceChart } from '../charts/DailyBalanceChart'
import type { ActivityOutcome, ActivityProps, Note } from '../types'
import styles from './LedgerActivityView.module.css'

/** «A», «B» y «C» */
const list = (labels: string[]) => {
  const quoted = labels.map((label) => `«${label}»`)
  return quoted.length <= 1 ? (quoted[0] ?? '') : `${quoted.slice(0, -1).join(', ')} y ${quoted[quoted.length - 1]}`
}

export function LedgerActivityView({ config, onOutcome }: ActivityProps<LedgerActivity>) {
  const [skipped, setSkipped] = useState<ReadonlySet<string>>(new Set())
  const { movements, days, person } = config

  const original = balance(movements)
  const adjusted = balance(movements, skipped)

  const toggle = (id: string) =>
    setSkipped((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const outcome = useMemo<ActivityOutcome>(() => {
    const chosen = movements.filter((m) => skipped.has(m.id))
    const essentials = [...new Set(chosen.filter((m) => m.essential).map((m) => m.label))]
    const ants = movements.filter((m) => m.ant)
    const missingAnts = ants.filter((m) => !skipped.has(m.id)).map((m) => m.label)

    const notes: Note[] = []
    if (essentials.length > 0) {
      notes.push({
        tone: 'warn',
        text: `Marcaste ${list(essentials)}: es comida, una necesidad. Dejar de comer no es una forma sana de ahorrar.`,
      })
    }
    if (missingAnts.length === 0) {
      notes.push({ tone: 'ok', text: 'Encontraste todos los gastos hormiga de la semana.' })
    } else if (missingAnts.length < ants.length) {
      notes.push({ tone: 'info', text: `Todavía hay gastos pequeños que podían esperar: ${list(missingAnts)}.` })
    }
    for (const m of chosen) {
      if (m.skipNote) notes.push({ tone: 'info', text: m.skipNote })
    }

    return {
      ready: skipped.size > 0,
      hint: `Marca al menos un gasto que ${person} pudo evitar.`,
      headline: `Sin esos gastos, ${person} terminaría la semana con **${formatMoney(adjusted)}** en lugar de **${formatMoney(original)}**.`,
      notes,
    }
  }, [movements, skipped, person, adjusted, original])

  useEffect(() => onOutcome(outcome), [outcome, onOutcome])

  return (
    <div className={styles.ledger}>
      <div className={styles.summary} aria-live="polite">
        <span className={styles.summaryLabel}>Saldo del viernes</span>
        <span className={styles.summaryValue}>{formatMoney(adjusted)}</span>
        {adjusted !== original && <span className={styles.before}>Antes: {formatMoney(original)}</span>}
      </div>

      <DailyBalanceChart original={dailyBalances(movements, days)} adjusted={dailyBalances(movements, days, skipped)} />

      <div className={styles.days}>
        {days.map((day) => (
          <section key={day} className={styles.day} aria-labelledby={`dia-${day}`}>
            <h3 id={`dia-${day}`} className={styles.dayName}>
              {day}
            </h3>
            <ul className={styles.rows}>
              {movements
                .filter((m) => m.day === day)
                .map((m) =>
                  m.kind === 'income' ? (
                    <li key={m.id} className={`${styles.row} ${styles.income}`}>
                      <span className={styles.label}>{m.label}</span>
                      <span className={styles.amount}>{formatSignedMoney(m.amount)}</span>
                    </li>
                  ) : (
                    <li key={m.id}>
                      <label className={`${styles.row} ${styles.expense}`}>
                        <input type="checkbox" checked={skipped.has(m.id)} onChange={() => toggle(m.id)} />
                        <span className={styles.label}>{m.label}</span>
                        <span className={styles.amount}>{formatSignedMoney(-m.amount)}</span>
                        <span className={styles.toggle} aria-hidden="true">
                          {skipped.has(m.id) ? 'Evitado' : 'Evitar'}
                        </span>
                      </label>
                      {skipped.has(m.id) && m.essential && (
                        <p className={styles.warning}>Es comida: quitarla no es ahorrar.</p>
                      )}
                    </li>
                  ),
                )}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}

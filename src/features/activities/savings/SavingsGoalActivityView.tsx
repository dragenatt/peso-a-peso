import { useEffect, useMemo, useState } from 'react'
import type { SavingsGoalActivity } from '../../../content/types'
import { formatMoney } from '../../../lib/money'
import { weeksToGoal } from '../../../lib/savings'
import { Callout } from '../../../ui/Callout'
import { Slider } from '../../../ui/Slider'
import { weeksPhrase } from '../budget/messages'
import { WeeklySavingsChart } from '../charts/WeeklySavingsChart'
import type { ActivityOutcome, ActivityProps, Note } from '../types'
import styles from './SavingsGoalActivityView.module.css'

export function SavingsGoalActivityView({ config, onOutcome }: ActivityProps<SavingsGoalActivity>) {
  const [perWeek, setPerWeek] = useState(config.initial)
  const [touched, setTouched] = useState(false)
  const { person, goal, income, needs } = config

  const weeks = weeksToGoal(goal.amount, perWeek) ?? 0
  const initialWeeks = weeksToGoal(goal.amount, config.initial) ?? 0
  const remaining = income - perWeek
  const short = remaining < needs

  const outcome = useMemo<ActivityOutcome>(() => {
    const notes: Note[] = []
    if (short) {
      notes.push({
        tone: 'warn',
        text: `Le quedan ${formatMoney(remaining)} y necesita **${formatMoney(needs)}** para comer en la escuela. Ese plan no se puede sostener.`,
      })
    } else if (remaining === needs) {
      notes.push({
        tone: 'info',
        text: 'Cubre su comida, pero no le queda nada para salir. Se puede, aunque es difícil de sostener muchas semanas.',
      })
    }
    if (perWeek > config.initial) {
      notes.push({
        tone: short ? 'info' : 'ok',
        text: `Comparado con ${formatMoney(config.initial)} por semana, llega ${initialWeeks - weeks} semanas antes.`,
      })
    } else if (perWeek < config.initial) {
      notes.push({
        tone: 'info',
        text: `Comparado con ${formatMoney(config.initial)} por semana, tarda ${weeks - initialWeeks} semanas más.`,
      })
    }
    return {
      ready: touched,
      hint: 'Mueve el control para probar otra cantidad.',
      headline: `Con **${formatMoney(perWeek)}** a la semana, ${person} junta ${formatMoney(goal.amount)} en ${weeksPhrase(weeks)}.`,
      notes,
    }
  }, [short, remaining, needs, perWeek, config.initial, initialWeeks, weeks, touched, person, goal.amount])

  useEffect(() => onOutcome(outcome), [outcome, onOutcome])

  return (
    <div className={styles.savings}>
      <Slider
        id="ahorro-semanal"
        label="Ahorro por semana"
        value={perWeek}
        min={config.min}
        max={config.max}
        step={config.step}
        color="var(--cat-ahorro)"
        output={formatMoney(perWeek)}
        valueText={`${formatMoney(perWeek)} por semana`}
        hint={`${person} recibe ${formatMoney(income)} a la semana.`}
        onChange={(value) => {
          setPerWeek(value)
          setTouched(true)
        }}
      />

      <dl className={styles.figures} aria-live="polite">
        <div className={styles.figure}>
          <dt>Llega a {goal.label} en</dt>
          <dd>
            <span className={styles.big}>{weeks}</span> {weeks === 1 ? 'semana' : 'semanas'}
          </dd>
        </div>
        <div className={`${styles.figure} ${short ? styles.figureWarn : ''}`}>
          <dt>Le queda para comer y salir</dt>
          <dd>
            <span className={styles.big}>{formatMoney(remaining)}</span> a la semana
          </dd>
        </div>
      </dl>

      {short && (
        <Callout tone="warn">
          <p>No le alcanza para comer en la escuela: necesita {formatMoney(needs)} a la semana.</p>
        </Callout>
      )}

      <WeeklySavingsChart perWeek={perWeek} goal={goal.amount} goalLabel={goal.label} />
    </div>
  )
}

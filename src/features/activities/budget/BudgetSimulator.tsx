import { useState, type CSSProperties } from 'react'
import { clampAllocation, needShortfalls, unassignedAmount, type Allocation, type BudgetCategory, type BudgetScenario } from '../../../lib/budget'
import { formatMoney } from '../../../lib/money'
import { Slider } from '../../../ui/Slider'
import { WeeklySavingsChart } from '../charts/WeeklySavingsChart'
import styles from './BudgetSimulator.module.css'

const STEP = 5

interface BudgetSimulatorProps {
  scenario: BudgetScenario
  allocation: Allocation
  onChange: (allocation: Allocation) => void
}

const colorOf = (category: BudgetCategory) => `var(--cat-${category.id})`

function hintFor(category: BudgetCategory, scenario: BudgetScenario) {
  if (category.min !== undefined && category.dailyCost && category.days) {
    return `Mínimo ${formatMoney(category.min)}: ${formatMoney(category.dailyCost)} al día por ${category.days} días.`
  }
  if (category.min !== undefined) return `Mínimo ${formatMoney(category.min)}.`
  if (category.target) return `Para ${category.target.label}: ${formatMoney(category.target.amount)}.`
  if (category.isSavings && scenario.goal) return `Tu meta: ${scenario.goal.label}, de ${formatMoney(scenario.goal.amount)}.`
  return category.hint
}

/** Reparte el dinero entre categorías. No deja asignar más de lo que hay: para subir una, hay que bajar otra. */
export function BudgetSimulator({ scenario, allocation, onChange }: BudgetSimulatorProps) {
  const [limited, setLimited] = useState<string | null>(null)
  const unassigned = unassignedAmount(scenario.total, allocation)
  const shortfalls = needShortfalls(scenario.categories, allocation)
  const savings = scenario.categories.find((c) => c.isSavings)

  const change = (category: BudgetCategory, requested: number) => {
    const allowed = clampAllocation(scenario.total, allocation, category.id, requested)
    setLimited(allowed < requested ? category.id : null)
    onChange({ ...allocation, [category.id]: allowed })
  }

  const parts = scenario.categories
    .map((c) => `${c.label} ${formatMoney(allocation[c.id] ?? 0)}`)
    .concat(unassigned > 0 ? [`sin repartir ${formatMoney(unassigned)}`] : [])
    .join(', ')

  return (
    <div className={styles.simulator}>
      <div className={styles.summary}>
        <p className={styles.figure}>
          <span className={styles.figureLabel}>Tu dinero</span>
          <span className={styles.figureValue}>{formatMoney(scenario.total)}</span>
        </p>
        <p className={`${styles.figure} ${styles.right}`} aria-live="polite">
          <span className={styles.figureLabel}>{unassigned > 0 ? 'Sin repartir' : 'Todo repartido'}</span>
          <span className={styles.figureValue}>{formatMoney(unassigned)}</span>
        </p>
      </div>

      {/* El billete: se divide en el color de cada categoría. Lo gris rayado es lo que falta repartir. */}
      <div className={styles.bill} role="img" aria-label={`Reparto de ${formatMoney(scenario.total)}: ${parts}.`}>
        {scenario.categories.map((category) => {
          const value = allocation[category.id] ?? 0
          if (value <= 0) return null
          return (
            <span
              key={category.id}
              className={styles.segment}
              style={{ flexGrow: value, background: colorOf(category) } as CSSProperties}
              title={`${category.label}: ${formatMoney(value)}`}
            />
          )
        })}
        {unassigned > 0 && (
          <span
            className={`${styles.segment} ${styles.unassigned}`}
            style={{ flexGrow: unassigned }}
            title={`Sin repartir: ${formatMoney(unassigned)}`}
          />
        )}
      </div>

      <div className={styles.sliders}>
        {scenario.categories.map((category) => {
          const value = allocation[category.id] ?? 0
          const shortfall = shortfalls.find((s) => s.categoryId === category.id)
          const messageId = `${category.id}-mensaje`
          return (
            <div key={category.id} className={styles.row}>
              <Slider
                id={`categoria-${category.id}`}
                label={category.label}
                value={value}
                max={scenario.total}
                step={STEP}
                color={colorOf(category)}
                marker={category.min ? { value: category.min, label: `mín. ${formatMoney(category.min)}` } : undefined}
                hint={hintFor(category, scenario)}
                output={formatMoney(value)}
                valueText={`${formatMoney(value)} de ${formatMoney(scenario.total)}`}
                describedBy={messageId}
                onChange={(next) => change(category, next)}
              />
              <p id={messageId} className={styles.message} aria-live="polite">
                {limited === category.id
                  ? 'Ya repartiste todo tu dinero. Para subir aquí, baja otra categoría.'
                  : shortfall && value > 0
                    ? shortfall.daysCovered !== undefined
                      ? `Alcanza para ${shortfall.daysCovered} de ${shortfall.days} días. Faltan ${formatMoney(shortfall.missing)}.`
                      : `Faltan ${formatMoney(shortfall.missing)} para el mínimo.`
                    : ''}
              </p>
            </div>
          )
        })}
      </div>

      {savings && scenario.goal && (
        <section className={styles.projection} aria-label="Proyección de tu ahorro">
          <p className={styles.projectionTitle}>
            Si repites este plan cada semana
          </p>
          <WeeklySavingsChart
            perWeek={allocation[savings.id] ?? 0}
            goal={scenario.goal.amount}
            goalLabel={scenario.goal.label}
          />
        </section>
      )}
    </div>
  )
}

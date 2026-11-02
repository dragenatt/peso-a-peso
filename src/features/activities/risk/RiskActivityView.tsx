import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import type { RiskActivity, RiskOption } from '../../../content/types'
import { clampAllocation, unassignedAmount, type Allocation } from '../../../lib/budget'
import { afterYear, portfolioAfterYear, type YearKind } from '../../../lib/investing'
import { formatMoney, formatPercent, formatSignedMoney } from '../../../lib/money'
import { Slider } from '../../../ui/Slider'
import { GainLossChart } from '../charts/GainLossChart'
import type { ActivityOutcome, ActivityProps, Note } from '../types'
import styles from './RiskActivityView.module.css'

const YEARS: { kind: YearKind; label: string }[] = [
  { kind: 'bueno', label: 'Año bueno' },
  { kind: 'normal', label: 'Año normal' },
  { kind: 'malo', label: 'Año malo' },
]

const colorOf = (option: RiskOption) => `var(--risk-${option.risk})`

/** Cómo le va a una opción en cada tipo de año, en palabras. */
function returnsText({ returns }: RiskOption) {
  if (returns.bueno === returns.malo) return `Gana ${formatPercent(returns.bueno)} cada año, pase lo que pase.`
  const bad = returns.malo < 0 ? `pierde ${formatPercent(-returns.malo)}` : `gana ${formatPercent(returns.malo)}`
  return `Un año bueno gana ${formatPercent(returns.bueno)}; uno normal, ${formatPercent(returns.normal)}; uno malo ${bad}.`
}

/**
 * Reparte un ahorro entre opciones de distinto riesgo. Lo que no se invierte se
 * queda en la opción segura, así que para subir una inversión hay que bajar otra.
 */
export function RiskActivityView({ config, onOutcome }: ActivityProps<RiskActivity>) {
  const [safe, ...risky] = config.options
  const [invested, setInvested] = useState<Allocation>(() => Object.fromEntries(risky.map((o) => [o.id, 0])))
  const [limited, setLimited] = useState<string | null>(null)
  const [touched, setTouched] = useState(false)
  const { money, person } = config

  const kept = unassignedAmount(money, invested)
  const total = money - kept
  const allocation = useMemo(() => ({ ...invested, [safe.id]: kept }), [invested, safe.id, kept])
  const results = useMemo(
    () => YEARS.map((year) => ({ ...year, value: portfolioAfterYear(config.options, allocation, year.kind) })),
    [config.options, allocation],
  )
  const after = (kind: YearKind) => results.find((r) => r.kind === kind)?.value ?? money
  const good = after('bueno')
  const bad = after('malo')
  const allInOne = risky.some((o) => invested[o.id] === money)

  // La escala va de lo peor a lo mejor que puede pasar con todo en una sola opción.
  const domain = useMemo(() => {
    const changes = config.options.flatMap((o) => YEARS.map((y) => afterYear(money, o.returns[y.kind]) - money))
    return { min: Math.min(0, ...changes), max: Math.max(0, ...changes) }
  }, [config.options, money])

  const change = (option: RiskOption, requested: number) => {
    const allowed = clampAllocation(money, invested, option.id, requested)
    setLimited(allowed < requested ? option.id : null)
    setInvested({ ...invested, [option.id]: allowed })
    setTouched(true)
  }

  const outcome = useMemo<ActivityOutcome>(() => {
    const notes: Note[] = []
    if (total === 0) {
      notes.push({
        tone: 'info',
        text: `Sin invertir no arriesga nada, pero tampoco puede ganar más de **${formatMoney(good - money)}**. Mueve parte de su dinero a las inversiones y compara.`,
      })
    } else if (bad < money) {
      notes.push({
        tone: 'warn',
        text: `En un año malo perdería **${formatMoney(money - bad)}** de sus ${formatMoney(money)}. Si fuera a necesitar ese dinero pronto, sería arriesgar demasiado.`,
      })
    } else {
      notes.push({
        tone: 'ok',
        text: `Aun en un año malo conservaría sus ${formatMoney(money)}, y en uno bueno ganaría **${formatMoney(good - money)}**: repartir hizo que el mal año pesara menos.`,
      })
    }
    if (allInOne) {
      notes.push({
        tone: 'warn',
        text: 'Todo está en una sola inversión: si a esa le va mal, no hay nada que compense la pérdida.',
      })
    }
    return {
      ready: touched,
      hint: 'Mueve dinero a una inversión para ver qué pasa.',
      headline:
        total === 0
          ? `${person} dejó sus **${formatMoney(money)}** en la cuenta: después de un año tendría **${formatMoney(good)}**, sea bueno o malo.`
          : `Con **${formatMoney(total)}** invertidos, después de un año ${person} tendría entre **${formatMoney(bad)}**, si es malo, y **${formatMoney(good)}**, si es bueno.`,
      notes,
    }
  }, [total, good, bad, money, person, allInOne, touched])

  useEffect(() => onOutcome(outcome), [outcome, onOutcome])

  const parts = config.options.map((o) => `${o.label} ${formatMoney(allocation[o.id] ?? 0)}`).join(', ')

  return (
    <div className={styles.risk}>
      <div className={styles.summary}>
        <p className={styles.figure}>
          <span className={styles.figureLabel}>Sus ahorros</span>
          <span className={styles.figureValue}>{formatMoney(money)}</span>
        </p>
        <p className={`${styles.figure} ${styles.right}`} aria-live="polite">
          <span className={styles.figureLabel}>En inversiones</span>
          <span className={styles.figureValue}>{formatMoney(total)}</span>
        </p>
      </div>

      {/* El billete: cada opción con su tono, de claro (sin riesgo) a oscuro (más riesgo). */}
      <div className={styles.bill} role="img" aria-label={`Reparto de ${formatMoney(money)}: ${parts}.`}>
        {config.options.map((option) => {
          const value = allocation[option.id] ?? 0
          if (value <= 0) return null
          return (
            <span
              key={option.id}
              className={styles.segment}
              style={{ flexGrow: value, background: colorOf(option) } as CSSProperties}
              title={`${option.label}: ${formatMoney(value)}`}
            />
          )
        })}
      </div>

      <div className={styles.rows}>
        <div className={styles.row}>
          <p className={styles.safeHeader}>
            <span className={styles.safeLabel}>
              <span className={styles.swatch} style={{ background: colorOf(safe) }} aria-hidden="true" />
              {safe.label}
            </span>
            <span className={styles.safeValue} aria-live="polite">
              {formatMoney(kept)}
            </span>
          </p>
          <p className={styles.safeHint}>{returnsText(safe)} Aquí queda lo que no invierte.</p>
        </div>

        {risky.map((option) => {
          const messageId = `${option.id}-mensaje`
          return (
            <div key={option.id} className={`${styles.row} ${styles.sliderRow}`}>
              <Slider
                id={`inversion-${option.id}`}
                label={option.label}
                value={invested[option.id] ?? 0}
                max={money}
                step={config.step}
                color={colorOf(option)}
                hint={returnsText(option)}
                output={formatMoney(invested[option.id] ?? 0)}
                valueText={`${formatMoney(invested[option.id] ?? 0)} de ${formatMoney(money)}`}
                describedBy={messageId}
                onChange={(next) => change(option, next)}
              />
              <p id={messageId} className={styles.message} aria-live="polite">
                {limited === option.id ? 'Ya no queda dinero en la cuenta. Para subir aquí, baja la otra inversión.' : ''}
              </p>
            </div>
          )
        })}
      </div>

      <section className={styles.projection} aria-label="Después de un año">
        <p className={styles.projectionTitle}>Después de un año…</p>
        <GainLossChart
          title={`Lo que ganaría o perdería ${person}`}
          bars={results.map((result) => ({
            label: result.label,
            value: result.value - money,
            total: formatMoney(result.value),
          }))}
          totalLabel="Tendría"
          domain={domain}
          format={formatSignedMoney}
        />
      </section>
    </div>
  )
}

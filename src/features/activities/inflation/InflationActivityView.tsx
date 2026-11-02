import { useEffect, useMemo, useState } from 'react'
import type { InflationActivity } from '../../../content/types'
import { percentChange, priceAfter, purchasingPower } from '../../../lib/inflation'
import { formatMoney, formatPercent, formatPrice, roundCents } from '../../../lib/money'
import { Slider } from '../../../ui/Slider'
import { YearlyBarsChart } from '../charts/YearlyBarsChart'
import figures from '../figures.module.css'
import type { ActivityOutcome, ActivityProps, Note } from '../types'
import styles from './InflationActivityView.module.css'

const yearsText = (years: number) => `${years} ${years === 1 ? 'año' : 'años'}`

export function InflationActivityView({ config, onOutcome }: ActivityProps<InflationActivity>) {
  const [rateId, setRateId] = useState(config.initialRate)
  const [years, setYears] = useState(config.years.initial)
  const [touched, setTouched] = useState(false)
  const { money } = config

  const option = config.rates.find((r) => r.id === rateId) ?? config.rates[0]
  const cost = priceAfter(money, option.rate, years)
  const share = formatPercent(purchasingPower(option.rate, years) * 100, 0)
  const doubled = cost >= money * 2

  const outcome = useMemo<ActivityOutcome>(() => {
    const notes: Note[] = []
    // Multiplicar la tasa por los años da menos: cada año sube sobre lo que ya había subido.
    const increase = percentChange(money, cost)
    const multiplied = roundCents(option.rate * years)
    if (increase - multiplied >= 1) {
      notes.push({
        tone: 'info',
        text: `Los aumentos se acumulan: cada año los precios suben sobre lo que ya habían subido. Por eso en ${yearsText(years)} no suben ${years} × ${option.label} = ${formatPercent(multiplied)}, sino **${formatPercent(increase, 1)}**.`,
      })
    }
    if (doubled) {
      notes.push({
        tone: 'warn',
        text: `La canasta costaría más del doble: tus ${formatMoney(money)} alcanzarían para menos de la mitad.`,
      })
    }
    return {
      ready: touched,
      hint: 'Elige cuánto suben los precios o mueve los años.',
      headline:
        years === 0
          ? `Hoy, tus **${formatMoney(money)}** alcanzan justo para la canasta.`
          : `Si los precios suben ${option.label} cada año, en **${yearsText(years)}** la misma canasta costaría **${formatPrice(cost)}**: tus ${formatMoney(money)} alcanzarían para el **${share}** de lo que compras hoy.`,
      notes,
    }
  }, [money, cost, option, years, doubled, touched, share])

  useEffect(() => onOutcome(outcome), [outcome, onOutcome])

  return (
    <div className={styles.inflation}>
      <section className={styles.basket} aria-labelledby="canasta-de-hoy">
        <h3 id="canasta-de-hoy" className={styles.basketTitle}>
          Tu canasta de hoy
        </h3>
        <ul className={styles.items}>
          {config.basket.map((item) => (
            <li key={item.id} className={styles.item}>
              <span>{item.label}</span>
              <span className={styles.price}>{formatMoney(item.price)}</span>
            </li>
          ))}
          <li className={`${styles.item} ${styles.total}`}>
            <span>Total</span>
            <span className={styles.price}>{formatMoney(money)}</span>
          </li>
        </ul>
      </section>

      <fieldset className={styles.rates}>
        <legend className={styles.ratesLegend}>¿Cuánto suben los precios cada año?</legend>
        <div className={styles.rateOptions}>
          {config.rates.map((rate) => (
            <label key={rate.id} className={styles.rate}>
              <input
                type="radio"
                name="inflacion-anual"
                value={rate.id}
                checked={rate.id === rateId}
                onChange={() => {
                  setRateId(rate.id)
                  setTouched(true)
                }}
              />
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.rateValue}>{rate.label}</span>
              <span className={styles.rateDetail}>{rate.detail}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Slider
        id="anos-que-pasan"
        label="Años que pasan"
        value={years}
        max={config.years.max}
        step={1}
        output={yearsText(years)}
        valueText={yearsText(years)}
        onChange={(value) => {
          setYears(value)
          setTouched(true)
        }}
      />

      <dl className={figures.figures} aria-live="polite">
        <div className={figures.figure}>
          <dt>La misma canasta costará</dt>
          <dd className={figures.big}>{formatPrice(cost)}</dd>
          <dd className={figures.detail}>{years === 0 ? 'Hoy' : `En ${yearsText(years)}`}</dd>
        </div>
        <div className={`${figures.figure} ${doubled ? figures.figureWarn : ''}`}>
          <dt>Tus {formatMoney(money)} alcanzan para</dt>
          <dd className={figures.big}>{share}</dd>
          <dd className={figures.detail}>de la canasta</dd>
        </div>
      </dl>

      <YearlyBarsChart
        values={Array.from({ length: config.years.max + 1 }, (_, year) => priceAfter(money, option.rate, year))}
        years={years}
        reference={{ value: money, label: `Tus ${formatMoney(money)}` }}
        legend="Lo que cuesta la canasta cada año"
        color="var(--pen)"
        format={formatPrice}
      />
    </div>
  )
}

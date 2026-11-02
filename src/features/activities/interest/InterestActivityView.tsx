import { useEffect, useMemo, useState } from 'react'
import type { InterestActivity } from '../../../content/types'
import { balancesByPeriod, simpleInterest } from '../../../lib/interest'
import { formatMoney, formatPercent, formatSignedMoney } from '../../../lib/money'
import { Slider } from '../../../ui/Slider'
import { YearlyBarsChart } from '../charts/YearlyBarsChart'
import figures from '../figures.module.css'
import type { ActivityOutcome, ActivityProps, Note } from '../types'
import styles from './InterestActivityView.module.css'

const yearsText = (years: number) => `${years} ${years === 1 ? 'año' : 'años'}`

export function InterestActivityView({ config, onOutcome }: ActivityProps<InterestActivity>) {
  const [years, setYears] = useState(config.years.initial)
  const [touched, setTouched] = useState(false)
  const { person, principal, rate } = config

  const perYear = simpleInterest(principal, rate, 1)
  const interest = simpleInterest(principal, rate, years)
  const total = principal + interest

  const outcome = useMemo<ActivityOutcome>(() => {
    const notes: Note[] = [
      {
        tone: 'info',
        text: `Cada año gana **${formatMoney(perYear)}**, el ${formatPercent(rate)} de ${formatMoney(principal)}: con interés simple, todos los años gana lo mismo.`,
      },
    ]
    if (interest >= principal) {
      notes.push({
        tone: 'ok',
        text: `En ${yearsText(years)}, los intereses ya igualan lo que depositó: su dinero se duplicó.`,
      })
    }
    return {
      ready: touched,
      hint: 'Mueve el control para elegir cuántos años.',
      headline: `En **${yearsText(years)}**, la cuenta le paga **${formatMoney(interest)}** de intereses: ${person} tendría **${formatMoney(total)}**. En la alcancía seguiría con ${formatMoney(principal)}.`,
      notes,
    }
  }, [perYear, rate, principal, interest, years, touched, person, total])

  useEffect(() => onOutcome(outcome), [outcome, onOutcome])

  return (
    <div className={styles.interest}>
      <Slider
        id="anos-en-la-cuenta"
        label="Años en la cuenta"
        value={years}
        min={1}
        max={config.years.max}
        step={1}
        color="var(--cat-ahorro)"
        output={yearsText(years)}
        valueText={yearsText(years)}
        hint={`${person} deposita ${formatMoney(principal)} en una cuenta que paga ${formatPercent(rate)} al año.`}
        onChange={(value) => {
          setYears(value)
          setTouched(true)
        }}
      />

      <dl className={figures.figures} aria-live="polite">
        <div className={figures.figure}>
          <dt>En la alcancía</dt>
          <dd className={figures.big}>{formatMoney(principal)}</dd>
          <dd className={figures.detail}>No gana intereses</dd>
        </div>
        <div className={figures.figure}>
          <dt>En la cuenta</dt>
          <dd className={figures.big}>{formatMoney(total)}</dd>
          <dd className={figures.detail}>{formatSignedMoney(interest)} de intereses</dd>
        </div>
      </dl>

      <YearlyBarsChart
        values={[principal, ...balancesByPeriod(principal, rate, config.years.max)]}
        years={years}
        reference={{ value: principal, label: `Alcancía: ${formatMoney(principal)}` }}
        legend="En la cuenta, al final de cada año"
        color="var(--cat-ahorro)"
        format={formatMoney}
      />
    </div>
  )
}

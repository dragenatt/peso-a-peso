import { useEffect, useMemo, useState } from 'react'
import type { BankActivity } from '../../../content/types'
import { bankYear } from '../../../lib/bank'
import { formatMoney } from '../../../lib/money'
import { Callout } from '../../../ui/Callout'
import { Slider } from '../../../ui/Slider'
import figures from '../figures.module.css'
import type { ActivityOutcome, ActivityProps, Note } from '../types'
import styles from './BankActivityView.module.css'

export function BankActivityView({ config, onOutcome }: ActivityProps<BankActivity>) {
  const [lent, setLent] = useState(config.initial)
  const [touched, setTouched] = useState(false)
  const { deposits, withdrawals } = config

  const { earned, paid, margin, cash } = bankYear(deposits, lent, config.depositRate, config.loanRate)
  const losing = margin < 0
  const short = cash < withdrawals

  const outcome = useMemo<ActivityOutcome>(() => {
    const notes: Note[] = []
    if (losing) {
      notes.push({
        tone: 'warn',
        text: `Cobras ${formatMoney(earned)} de intereses y pagas **${formatMoney(paid)}**: el banco pierde dinero. Si casi no presta, no le alcanza para pagarles a quienes ahorran.`,
      })
    } else if (margin === 0) {
      notes.push({ tone: 'info', text: 'Cobras justo lo que pagas: no queda nada para sueldos, sucursal ni ganancia.' })
    }
    if (short) {
      notes.push({
        tone: 'warn',
        text: `Te quedan **${formatMoney(cash)}** en efectivo. Si en un mismo día los vecinos piden **${formatMoney(withdrawals)}**, no podrías pagarles.`,
      })
    }
    if (margin > 0 && !short) {
      notes.push({
        tone: 'ok',
        text: 'Cobras más de lo que pagas y te queda efectivo para los retiros: así trabaja un banco.',
      })
    }
    return {
      ready: touched,
      hint: 'Mueve el control para decidir cuánto prestar.',
      headline: `Prestaste **${formatMoney(lent)}** de los **${formatMoney(deposits)}** que te confiaron: al año cobras ${formatMoney(earned)} de intereses y pagas ${formatMoney(paid)}.`,
      notes,
    }
  }, [losing, margin, short, earned, paid, cash, withdrawals, touched, lent, deposits])

  useEffect(() => onOutcome(outcome), [outcome, onOutcome])

  return (
    <div className={styles.bank}>
      <Slider
        id="dinero-prestado"
        label="Dinero que prestas"
        value={lent}
        max={deposits}
        step={config.step}
        output={formatMoney(lent)}
        valueText={`${formatMoney(lent)} de ${formatMoney(deposits)}`}
        hint={`Los vecinos te confiaron ${formatMoney(deposits)}.`}
        onChange={(value) => {
          setLent(value)
          setTouched(true)
        }}
      />

      <dl className={figures.figures} aria-live="polite">
        <div className={`${figures.figure} ${losing ? figures.figureWarn : ''}`}>
          <dt>Le queda al banco en un año</dt>
          <dd className={figures.big}>{formatMoney(margin)}</dd>
          <dd className={figures.detail}>
            Cobra {formatMoney(earned)} y paga {formatMoney(paid)}
          </dd>
        </div>
        <div className={`${figures.figure} ${short ? figures.figureWarn : ''}`}>
          <dt>Efectivo para retiros</dt>
          <dd className={figures.big}>{formatMoney(cash)}</dd>
          <dd className={figures.detail}>En un mal día piden {formatMoney(withdrawals)}</dd>
        </div>
      </dl>

      {losing && (
        <Callout tone="warn">
          <p>Así, el banco pierde dinero: les paga intereses a quienes ahorran, pero casi no cobra.</p>
        </Callout>
      )}
      {short && (
        <Callout tone="warn">
          <p>No alcanza para los retiros de un mal día: faltarían {formatMoney(withdrawals - cash)}.</p>
        </Callout>
      )}
    </div>
  )
}

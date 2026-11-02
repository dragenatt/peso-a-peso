import { Lightbulb } from 'lucide-react'
import type { Ref } from 'react'
import type { ExampleRow, ExampleStep } from '../../../content/types'
import { formatMoney, formatSignedMoney } from '../../../lib/money'
import { ActionBar } from '../../../ui/ActionBar'
import { FocusFrame } from '../../../ui/FocusLayout'
import { RichText } from '../../../ui/RichText'
import { DataNotes } from './DataNotes'
import styles from './steps.module.css'

interface ExampleViewProps {
  step: ExampleStep
  headingRef: Ref<HTMLHeadingElement>
  onBack: () => void
  onNext: () => void
}

function amountText(row: ExampleRow) {
  if (row.kind === 'income') return formatSignedMoney(row.amount)
  if (row.kind === 'expense' || row.kind === 'saving') return formatSignedMoney(-row.amount)
  return formatMoney(row.amount)
}

export function ExampleView({ step, headingRef, onBack, onNext }: ExampleViewProps) {
  return (
    <FocusFrame footer={<ActionBar onBack={onBack} primary={{ label: 'Continuar', onClick: onNext }} />}>
      <div className={styles.stack}>
        <h1 ref={headingRef} tabIndex={-1} className={styles.title}>
          {step.title}
        </h1>
        <p className={styles.lead}>
          {/* Un solo hijo: .lead es una cuadrícula y pondría cada negrita en su propio renglón. */}
          <span>
            <RichText text={step.intro} />
          </span>
        </p>

        {step.rows && (
          <table className={styles.ledger}>
            <caption className="visually-hidden">{step.title}</caption>
            <tbody>
              {step.rows.map((row) => (
                <tr key={row.label} className={row.kind ? styles[row.kind] : undefined}>
                  <th scope="row">
                    {row.label}
                    {row.note && <span className={styles.rowNote}>{row.note}</span>}
                  </th>
                  <td>{amountText(row)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {step.cases && (
          <ul className={styles.cases}>
            {step.cases.map((item) => (
              <li key={item.text} className={styles.case}>
                <span className={styles.caseText}>
                  <RichText text={item.text} />
                </span>
                <span className={styles.verdict}>{item.verdict}</span>
              </li>
            ))}
          </ul>
        )}

        <p className={styles.takeaway}>
          <Lightbulb aria-hidden="true" />
          <span>
            <RichText text={step.takeaway} />
          </span>
        </p>

        <DataNotes sources={step.sources} fictional={step.fictional} />
      </div>
    </FocusFrame>
  )
}

import { useRef, useState, type Ref } from 'react'
import type { ActivityStep, Prediction } from '../../../content/types'
import { ActionBar } from '../../../ui/ActionBar'
import { Callout } from '../../../ui/Callout'
import { FocusFrame } from '../../../ui/FocusLayout'
import { RichText } from '../../../ui/RichText'
import { ActivityRenderer } from '../../activities/ActivityRenderer'
import type { ActivityOutcome } from '../../activities/types'
import { DataNotes } from './DataNotes'
import styles from './steps.module.css'

interface ActivityViewProps {
  step: ActivityStep
  prediction?: Prediction
  chosenPrediction: string | null
  headingRef: Ref<HTMLHeadingElement>
  onBack: () => void
  onNext: () => void
}

function PredictionReveal({ prediction, chosen }: { prediction: Prediction; chosen: string | null }) {
  const option = prediction.options.find((o) => o.id === chosen)
  const matched = chosen === prediction.answerId
  const title = !option ? 'Lo que pasó' : matched ? `Tu predicción fue correcta: «${option.label}»` : `Predijiste: «${option.label}»`
  return (
    <Callout tone={matched ? 'ok' : 'info'} title={title}>
      <p>
        <RichText text={prediction.reveal} />
      </p>
    </Callout>
  )
}

export function ActivityView({ step, prediction, chosenPrediction, headingRef, onBack, onNext }: ActivityViewProps) {
  const [outcome, setOutcome] = useState<ActivityOutcome | null>(null)
  const [revealed, setRevealed] = useState(false)
  const resultRef = useRef<HTMLElement>(null)

  const reveal = () => {
    setRevealed(true)
    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      resultRef.current?.focus({ preventScroll: true })
    })
  }

  return (
    <FocusFrame
      footer={
        <ActionBar
          onBack={onBack}
          primary={
            revealed
              ? { label: 'Continuar', onClick: onNext }
              : { label: 'Ver qué pasó', onClick: reveal, disabled: !outcome?.ready }
          }
          hint={outcome?.hint}
        />
      }
    >
      <div className={styles.stack}>
        <h1 ref={headingRef} tabIndex={-1} className={styles.title}>
          {step.title}
        </h1>
        <p className={styles.lead}>{step.instructions}</p>

        <div className={`${styles.workspace} grid-paper`}>
          <ActivityRenderer config={step.activity} revealed={revealed} onOutcome={setOutcome} />
        </div>
        <DataNotes sources={step.sources} fictional={step.fictional} />

        {revealed && outcome && (
          <section ref={resultRef} tabIndex={-1} className={styles.result} aria-labelledby="que-paso">
            <h2 id="que-paso" className={styles.subtitle}>
              ¿Qué pasó?
            </h2>
            <p className={styles.headline} aria-live="polite">
              <RichText text={outcome.headline} />
            </p>
            {outcome.notes.length > 0 && (
              <ul className={styles.notes}>
                {outcome.notes.map((note) => (
                  <li key={note.text}>
                    <Callout tone={note.tone}>
                      <p>
                        <RichText text={note.text} />
                      </p>
                    </Callout>
                  </li>
                ))}
              </ul>
            )}
            <p className={styles.insight}>
              <RichText text={step.activity.insight} />
            </p>
            {prediction && <PredictionReveal prediction={prediction} chosen={chosenPrediction} />}
          </section>
        )}
      </div>
    </FocusFrame>
  )
}

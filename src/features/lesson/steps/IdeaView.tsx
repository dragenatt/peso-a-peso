import type { Ref } from 'react'
import type { IdeaStep } from '../../../content/types'
import { ActionBar } from '../../../ui/ActionBar'
import { FocusFrame } from '../../../ui/FocusLayout'
import { RichText } from '../../../ui/RichText'
import { VisualView } from '../../visuals/VisualView'
import { DataNotes } from './DataNotes'
import styles from './steps.module.css'

interface IdeaViewProps {
  step: IdeaStep
  headingRef: Ref<HTMLHeadingElement>
  onBack: () => void
  onNext: () => void
}

function Formula({ text }: { text: string }) {
  const [left, ...right] = text.split(' = ')
  return (
    <p className={`${styles.formula} grid-paper`}>
      <strong>{left}</strong>
      {right.length > 0 && <> = {right.join(' = ')}</>}
    </p>
  )
}

export function IdeaView({ step, headingRef, onBack, onNext }: IdeaViewProps) {
  const List = step.ordered ? 'ol' : 'ul'

  return (
    <FocusFrame footer={<ActionBar onBack={onBack} primary={{ label: 'Continuar', onClick: onNext }} />}>
      <div className={styles.stack}>
        <h1 ref={headingRef} tabIndex={-1} className={styles.title}>
          {step.title}
        </h1>
        <div className={styles.lead}>
          {step.body.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>

        {step.visual && <VisualView visual={step.visual} />}

        {step.formula && <Formula text={step.formula} />}

        {step.points && (
          <section className={styles.stack} aria-label={step.pointsTitle}>
            {step.pointsTitle && <h2 className={styles.sectionTitle}>{step.pointsTitle}</h2>}
            <List className={`${styles.points} ${step.ordered ? styles.orderedPoints : ''}`}>
              {step.points.map((point) => (
                <li key={point.title} className={styles.point}>
                  <span className={styles.pointTitle}>{point.title}</span>
                  <span>
                    <RichText text={point.text} />
                  </span>
                </li>
              ))}
            </List>
          </section>
        )}

        {step.keyTerm && (
          <aside className={styles.keyTerm} aria-label={`Término clave: ${step.keyTerm.term}`}>
            <p className={styles.keyTermLabel}>{step.keyTerm.term}</p>
            <p>{step.keyTerm.definition}</p>
          </aside>
        )}

        <DataNotes sources={step.sources} fictional={step.fictional} />
      </div>
    </FocusFrame>
  )
}

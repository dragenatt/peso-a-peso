import { Circle, CircleCheck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { pageTitle } from '../../config/app'
import { findLesson } from '../../content/curriculum'
import { challenges } from '../../content/practica/retos'
import type { Challenge } from '../../content/types'
import { checkCriteria, evaluateBudget, totalAllocated } from '../../lib/budget'
import { ActionBar } from '../../ui/ActionBar'
import { ButtonLink } from '../../ui/Button'
import { Callout } from '../../ui/Callout'
import { FocusFrame, FocusLayout } from '../../ui/FocusLayout'
import { RichText } from '../../ui/RichText'
import { BudgetSimulator } from '../activities/budget/BudgetSimulator'
import { describeFinding } from '../activities/budget/messages'
import { timestamp, useProgress } from '../progress/progressContext'
import styles from './ChallengeRunner.module.css'

export function ChallengeRunner({ challenge }: { challenge: Challenge }) {
  const { progress, dispatch } = useProgress()
  const [allocation, setAllocation] = useState(challenge.initial)
  const [reviewed, setReviewed] = useState<boolean | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const reviewRef = useRef<HTMLElement>(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  const results = checkCriteria(challenge.scenario, challenge.criteria, allocation)
  const allMet = results.every((r) => r.met)
  const evaluation = evaluateBudget(challenge.scenario, allocation)
  const index = challenges.findIndex((c) => c.id === challenge.id)
  const nextChallenge = challenges[index + 1] ?? null
  const lesson = findLesson(challenge.relatedLessonId)?.lesson
  const previouslyDone = progress.practice[challenge.id]?.completed ?? false

  const review = () => {
    dispatch({ type: 'practiceAttempted', challengeId: challenge.id, success: allMet, at: timestamp() })
    setReviewed(allMet)
    requestAnimationFrame(() => {
      reviewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      reviewRef.current?.focus({ preventScroll: true })
    })
  }

  const changePlan = (next: typeof allocation) => {
    setAllocation(next)
    setReviewed(null)
  }

  const primary =
    reviewed === true
      ? nextChallenge
        ? { label: `Siguiente reto: ${nextChallenge.title}`, to: `/practicar/${nextChallenge.id}` }
        : { label: 'Volver a Practicar', to: '/practicar' }
      : { label: 'Revisar mi plan', onClick: review, disabled: totalAllocated(allocation) === 0 }

  const missingNotes = evaluation.findings
    .filter((f) => f.code === 'need-short' || f.code === 'unassigned' || f.code === 'no-saving' || f.code === 'saving')
    .map((f) => describeFinding(f, challenge.scenario))

  return (
    <FocusLayout
      closeTo="/practicar"
      closeLabel="Salir del reto"
      header={
        <p className={styles.header}>
          <span className={styles.kicker}>Reto</span> {challenge.title}
        </p>
      }
    >
      <title>{pageTitle(`Reto: ${challenge.title}`)}</title>
      <FocusFrame footer={<ActionBar primary={primary} hint="Reparte tu dinero para revisar el plan." />}>
        <div className={styles.stack}>
          <div className={styles.situation}>
            <h1 ref={headingRef} tabIndex={-1} className={styles.title}>
              {challenge.situation.title}
            </h1>
            {challenge.situation.body.map((paragraph) => (
              <p key={paragraph} className={styles.story}>
                <RichText text={paragraph} />
              </p>
            ))}
            {previouslyDone && <p className={styles.note}>Ya lograste este reto. Puedes intentarlo con otro plan.</p>}
          </div>

          <div className={`${styles.workspace} grid-paper`}>
            <BudgetSimulator scenario={challenge.scenario} allocation={allocation} onChange={changePlan} />
          </div>

          <section className={styles.objectives} aria-labelledby="objetivos">
            <h2 id="objetivos" className={styles.subtitle}>
              Objetivos
            </h2>
            <ul className={styles.criteria}>
              {results.map(({ criterion, met }) => (
                <li key={criterion.label} className={met ? styles.met : ''}>
                  {met ? <CircleCheck aria-hidden="true" /> : <Circle aria-hidden="true" />}
                  <span>{criterion.label}</span>
                  <span className="visually-hidden">{met ? '(cumplido)' : '(pendiente)'}</span>
                </li>
              ))}
            </ul>
          </section>

          {reviewed !== null && (
            <section ref={reviewRef} tabIndex={-1} className={styles.review} aria-live="polite">
              {reviewed ? (
                <Callout tone="ok" title="Reto logrado">
                  <p>{challenge.success}</p>
                </Callout>
              ) : (
                <>
                  <Callout tone="warn" title="Todavía no">
                    <p>
                      Te falta:{' '}
                      {results
                        .filter((r) => !r.met)
                        .map((r) => r.criterion.label.toLowerCase())
                        .join('; ')}
                      . Ajusta las barras y vuelve a revisar.
                    </p>
                  </Callout>
                  {missingNotes.map((note) => (
                    <Callout key={note.text} tone={note.tone}>
                      <p>
                        <RichText text={note.text} />
                      </p>
                    </Callout>
                  ))}
                  {lesson && (
                    <p className={styles.note}>
                      ¿Necesitas repasar? <ButtonLink variant="quiet" to={`/aprender/${lesson.id}`}>{lesson.title}</ButtonLink>
                    </p>
                  )}
                </>
              )}
            </section>
          )}
        </div>
      </FocusFrame>
    </FocusLayout>
  )
}

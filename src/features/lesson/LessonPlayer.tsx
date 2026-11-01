import { useEffect, useRef, useState } from 'react'
import { pageTitle } from '../../config/app'
import { nivel1, type LessonLocation } from '../../content/curriculum'
import { FocusLayout } from '../../ui/FocusLayout'
import { ProgressSegments } from '../../ui/ProgressSegments'
import { timestamp, useProgress } from '../progress/progressContext'
import { nextLessonAfter } from '../progress/selectors'
import styles from './LessonPlayer.module.css'
import { lessonStepCount, STEP_LABELS, type QuizAnswer } from './steps'
import { ActivityView } from './steps/ActivityView'
import { ClosingView } from './steps/ClosingView'
import { ExampleView } from './steps/ExampleView'
import { IdeaView } from './steps/IdeaView'
import { QuizView } from './steps/QuizView'
import { SituationView } from './steps/SituationView'

export function LessonPlayer({ location }: { location: LessonLocation }) {
  const { lesson, unit, position } = location
  const { progress, dispatch } = useProgress()

  // Se lee una sola vez al abrir: si la dejó a medias, retoma en el mismo paso.
  const [saved] = useState(() => progress.lessons[lesson.id])
  const resuming = saved?.status === 'in-progress'
  const closingIndex = lesson.steps.length
  const total = lessonStepCount(lesson)

  const [stepIndex, setStepIndex] = useState(() => (resuming ? Math.min(saved.stepIndex, closingIndex - 1) : 0))
  const [prediction, setPrediction] = useState<string | null>(() => (resuming ? saved.prediction : null))
  const [answers, setAnswers] = useState<QuizAnswer[]>([])
  const headingRef = useRef<HTMLHeadingElement>(null)
  // Solo abrir una lección para echarle un vistazo no la marca «en curso»:
  // cuenta a partir de que el estudiante avanza o elige una predicción.
  const recorded = useRef(Boolean(saved))

  useEffect(() => {
    if (stepIndex >= closingIndex || (stepIndex === 0 && !recorded.current)) return
    recorded.current = true
    dispatch({ type: 'lessonStepReached', lessonId: lesson.id, stepIndex, at: timestamp() })
  }, [dispatch, lesson.id, closingIndex, stepIndex])

  // Cada pantalla empieza arriba y con el foco en su título (útil con lector de pantalla).
  useEffect(() => {
    window.scrollTo({ top: 0 })
    headingRef.current?.focus({ preventScroll: true })
  }, [stepIndex])

  const goTo = (index: number) => setStepIndex(Math.max(0, Math.min(index, closingIndex)))
  const next = () => goTo(stepIndex + 1)
  const back = () => goTo(stepIndex - 1)

  const predict = (optionId: string) => {
    recorded.current = true
    setPrediction(optionId)
    dispatch({ type: 'lessonPredicted', lessonId: lesson.id, optionId, at: timestamp() })
  }

  const finishQuiz = (quizAnswers: QuizAnswer[]) => {
    setAnswers(quizAnswers)
    const correct = quizAnswers.filter((answer) => answer.correct).length
    dispatch({
      type: 'lessonCompleted',
      lessonId: lesson.id,
      score: { correct, total: quizAnswers.length },
      at: timestamp(),
    })
    goTo(closingIndex)
  }

  const repeat = () => {
    setPrediction(null)
    setAnswers([])
    goTo(0)
  }

  const situation = lesson.steps.find((step) => step.kind === 'situation')
  const step = lesson.steps[stepIndex]
  const kind = step ? step.kind : 'closing'

  const header = (
    <div className={styles.progress}>
      <p className={styles.stepLabel}>
        <span className={styles.lessonName}>
          Lección {position} de {unit.lessons.length}: {lesson.title}
        </span>
        <span className={styles.stepName}>
          {STEP_LABELS[kind]}
          <span className={styles.count}>
            {' '}
            {stepIndex + 1}/{total}
          </span>
        </span>
      </p>
      <ProgressSegments
        total={total}
        done={step ? stepIndex : total}
        current={stepIndex}
        label={`Paso ${stepIndex + 1} de ${total}: ${STEP_LABELS[kind]}`}
        size="sm"
      />
    </div>
  )

  let view
  if (!step) {
    view = (
      <ClosingView
        lesson={lesson}
        answers={answers}
        nextLesson={nextLessonAfter(nivel1, lesson.id)}
        headingRef={headingRef}
        onRepeat={repeat}
      />
    )
  } else if (step.kind === 'situation') {
    view = <SituationView step={step} prediction={prediction} onPredict={predict} headingRef={headingRef} onNext={next} />
  } else if (step.kind === 'idea') {
    view = <IdeaView step={step} headingRef={headingRef} onBack={back} onNext={next} />
  } else if (step.kind === 'example') {
    view = <ExampleView step={step} headingRef={headingRef} onBack={back} onNext={next} />
  } else if (step.kind === 'activity') {
    view = (
      <ActivityView
        step={step}
        prediction={situation?.kind === 'situation' ? situation.prediction : undefined}
        chosenPrediction={prediction}
        headingRef={headingRef}
        onBack={back}
        onNext={next}
      />
    )
  } else {
    view = <QuizView step={step} headingRef={headingRef} onBack={back} onFinish={finishQuiz} />
  }

  return (
    <FocusLayout closeTo="/aprender" closeLabel="Salir de la lección (tu avance queda guardado)" header={header}>
      <title>{pageTitle(lesson.title)}</title>
      <div key={stepIndex} className={styles.step}>
        {view}
      </div>
    </FocusLayout>
  )
}

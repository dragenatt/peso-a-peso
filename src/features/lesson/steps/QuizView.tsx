import { useEffect, useRef, useState, type Ref } from 'react'
import type { Question, QuizStep } from '../../../content/types'
import { ActionBar } from '../../../ui/ActionBar'
import { FocusFrame } from '../../../ui/FocusLayout'
import { describeAnswer, emptyAnswer, isComplete, type Answer } from '../../quiz/answers'
import { gradeAnswer, type Grade } from '../../quiz/grading'
import { QuestionView } from '../../quiz/QuestionView'
import type { QuizAnswer } from '../steps'
import styles from './steps.module.css'

/** Qué falta para poder comprobar, según el tipo de pregunta. */
const HINTS: Record<Question['kind'], string> = {
  choice: 'Elige una respuesta.',
  number: 'Escribe tu respuesta.',
  truefalse: 'Elige verdadero o falso.',
  order: 'Toca los pasos en orden.',
  match: 'Une cada pareja.',
  fill: 'Toca las fichas para completar.',
}

interface QuizViewProps {
  step: QuizStep
  headingRef: Ref<HTMLHeadingElement>
  onBack: () => void
  onFinish: (answers: QuizAnswer[]) => void
}

export function QuizView({ step, headingRef, onBack, onFinish }: QuizViewProps) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<QuizAnswer[]>([])
  const [answer, setAnswer] = useState<Answer>(() => emptyAnswer(step.questions[0]))
  const [grade, setGrade] = useState<Grade | null>(null)
  const [error, setError] = useState<string | null>(null)
  const questionRef = useRef<HTMLElement>(null)

  const question = step.questions[index]
  const isLast = index === step.questions.length - 1
  const complete = isComplete(question, answer)

  useEffect(() => {
    if (index > 0) questionRef.current?.focus()
  }, [index])

  const check = () => {
    const result = gradeAnswer(question, answer)
    if (!result) {
      if (question.kind === 'number') setError('Escribe solo el número, por ejemplo 70.')
      return
    }
    const response = describeAnswer(question, answer)
    setError(null)
    setGrade(result)
    setAnswers((current) => [...current, { questionId: question.id, correct: result.correct, response }])
  }

  const advance = () => {
    if (isLast) {
      onFinish(answers)
      return
    }
    setIndex(index + 1)
    setAnswer(emptyAnswer(step.questions[index + 1]))
    setGrade(null)
    setError(null)
  }

  const primary = grade
    ? { label: isLast ? 'Ver lo que aprendí' : 'Siguiente pregunta', onClick: advance }
    : { label: 'Comprobar', onClick: check, disabled: !complete }

  return (
    <FocusFrame
      footer={
        <ActionBar onBack={index === 0 && !grade ? onBack : undefined} primary={primary} hint={HINTS[question.kind]} />
      }
    >
      <div className={styles.stack}>
        <div>
          <p className={styles.counter}>
            Pregunta {index + 1} de {step.questions.length}
          </p>
          <h1 ref={headingRef} tabIndex={-1} className={styles.title}>
            {step.title}
          </h1>
        </div>
        <QuestionView
          key={question.id}
          question={question}
          answer={answer}
          onChange={(next) => {
            setAnswer(next)
            setError(null)
          }}
          onSubmit={() => {
            if (complete) check()
          }}
          grade={grade}
          error={error}
          headingRef={questionRef}
        />
      </div>
    </FocusFrame>
  )
}

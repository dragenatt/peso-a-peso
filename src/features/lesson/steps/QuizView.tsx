import { useEffect, useRef, useState, type Ref } from 'react'
import type { QuizStep } from '../../../content/types'
import { formatMoney } from '../../../lib/money'
import { ActionBar } from '../../../ui/ActionBar'
import { FocusFrame } from '../../../ui/FocusLayout'
import { gradeChoice, gradeNumber, parseAmount, type Grade } from '../../quiz/grading'
import { QuestionView } from '../../quiz/QuestionView'
import type { QuizAnswer } from '../steps'
import styles from './steps.module.css'

interface QuizViewProps {
  step: QuizStep
  headingRef: Ref<HTMLHeadingElement>
  onBack: () => void
  onFinish: (answers: QuizAnswer[]) => void
}

export function QuizView({ step, headingRef, onBack, onFinish }: QuizViewProps) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<QuizAnswer[]>([])
  const [value, setValue] = useState('')
  const [grade, setGrade] = useState<Grade | null>(null)
  const [error, setError] = useState<string | null>(null)
  const questionRef = useRef<HTMLElement>(null)

  const question = step.questions[index]
  const isLast = index === step.questions.length - 1

  useEffect(() => {
    if (index > 0) questionRef.current?.focus()
  }, [index])

  const check = () => {
    if (question.kind === 'choice') {
      const result = gradeChoice(question, value)
      const response = question.options.find((o) => o.id === value)?.label ?? ''
      setGrade(result)
      setAnswers((current) => [...current, { questionId: question.id, correct: result.correct, response }])
      return
    }
    const amount = parseAmount(value)
    if (amount === null) {
      setError('Escribe solo el número, por ejemplo 70.')
      return
    }
    const result = gradeNumber(question, amount)
    const response = question.unit === 'pesos' ? formatMoney(amount) : `${amount} semanas`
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
    setValue('')
    setGrade(null)
    setError(null)
  }

  const primary = grade
    ? { label: isLast ? 'Ver lo que aprendí' : 'Siguiente pregunta', onClick: advance }
    : { label: 'Comprobar', onClick: check, disabled: value.trim() === '' }

  return (
    <FocusFrame
      footer={
        <ActionBar
          onBack={index === 0 && !grade ? onBack : undefined}
          primary={primary}
          hint={question.kind === 'choice' ? 'Elige una respuesta.' : 'Escribe tu respuesta.'}
        />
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
          value={value}
          onChange={(next) => {
            setValue(next)
            setError(null)
          }}
          onSubmit={() => {
            if (value.trim() !== '') check()
          }}
          grade={grade}
          error={error}
          headingRef={questionRef}
        />
      </div>
    </FocusFrame>
  )
}

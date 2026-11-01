import { CircleCheck, CircleX, RotateCcw } from 'lucide-react'
import type { Ref } from 'react'
import type { Lesson } from '../../../content/types'
import { ActionBar } from '../../../ui/ActionBar'
import { Button, ButtonLink } from '../../../ui/Button'
import { FocusFrame } from '../../../ui/FocusLayout'
import { RichText } from '../../../ui/RichText'
import { answerText } from '../../quiz/answers'
import type { QuizAnswer } from '../steps'
import styles from './steps.module.css'

interface ClosingViewProps {
  lesson: Lesson
  answers: QuizAnswer[]
  nextLesson: Lesson | null
  headingRef: Ref<HTMLHeadingElement>
  onRepeat: () => void
}

export function ClosingView({ lesson, answers, nextLesson, headingRef, onRepeat }: ClosingViewProps) {
  const quiz = lesson.steps.find((step) => step.kind === 'quiz')
  const questions = quiz?.kind === 'quiz' ? quiz.questions : []
  const correct = answers.filter((a) => a.correct).length

  return (
    <FocusFrame
      footer={
        <ActionBar
          primary={
            nextLesson
              ? { label: `Siguiente: ${nextLesson.title}`, to: `/aprender/${nextLesson.id}` }
              : { label: 'Practicar lo aprendido', to: '/practicar' }
          }
        />
      }
    >
      <div className={styles.stack}>
        <div className={styles.done}>
          <CircleCheck className={styles.doneIcon} aria-hidden="true" />
          <div>
            <h1 ref={headingRef} tabIndex={-1} className={styles.title}>
              Lo que aprendiste
            </h1>
            <p className={styles.muted}>Completaste «{lesson.title}».</p>
          </div>
        </div>

        <ul className={styles.summary}>
          {lesson.summary.map((idea) => (
            <li key={idea}>
              <RichText text={idea} />
            </li>
          ))}
        </ul>

        {answers.length > 0 && (
          <section className={styles.stack} aria-labelledby="tus-respuestas">
            <div>
              <h2 id="tus-respuestas" className={styles.subtitle}>
                Tus respuestas
              </h2>
              <p className={styles.muted}>
                Respondiste bien {correct} de {questions.length}.{' '}
                {correct === questions.length
                  ? 'Dominas las ideas de esta lección.'
                  : 'Revisa por qué en las que fallaste: equivocarse aquí es parte de aprender.'}
              </p>
            </div>
            <ol className={styles.review}>
              {questions.map((question) => {
                const answer = answers.find((a) => a.questionId === question.id)
                const ok = answer?.correct ?? false
                const why =
                  question.kind === 'choice'
                    ? (question.options.find((o) => o.correct)?.feedback ?? '')
                    : question.explanation
                return (
                  <li key={question.id} className={`${styles.reviewItem} ${ok ? styles.reviewOk : styles.reviewWrong}`}>
                    {ok ? (
                      <CircleCheck className={styles.reviewMark} aria-label="Correcta" />
                    ) : (
                      <CircleX className={styles.reviewMark} aria-label="Incorrecta" />
                    )}
                    <div className={styles.reviewBody}>
                      <p>
                        <RichText text={question.prompt} />
                      </p>
                      <p className={styles.reviewAnswer}>
                        Tu respuesta: {answer ? <RichText text={answer.response} /> : 'sin responder'}
                      </p>
                      {!ok && (
                        <p className={styles.reviewAnswer}>
                          Respuesta correcta: <RichText text={answerText(question)} />
                        </p>
                      )}
                      {!ok && (
                        <p className={styles.reviewWhy}>
                          <RichText text={why} />
                        </p>
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>
          </section>
        )}

        <div className={styles.actions}>
          <Button variant="secondary" icon={<RotateCcw aria-hidden="true" />} onClick={onRepeat}>
            Repetir lección
          </Button>
          <ButtonLink variant="quiet" to="/aprender">
            Volver a Aprender
          </ButtonLink>
        </div>
      </div>
    </FocusFrame>
  )
}

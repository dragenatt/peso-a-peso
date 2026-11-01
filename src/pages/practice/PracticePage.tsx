import { CircleCheck } from 'lucide-react'
import { Link } from 'react-router'
import { pageTitle } from '../../config/app'
import { findLesson } from '../../content/curriculum'
import { challenges } from '../../content/practica/retos'
import { useProgress } from '../../features/progress/progressContext'
import { lessonStatus } from '../../features/progress/selectors'
import { ButtonLink } from '../../ui/Button'
import { PageHeader } from '../../ui/PageHeader'
import styles from './PracticePage.module.css'

export function PracticePage() {
  const { progress } = useProgress()

  return (
    <>
      <title>{pageTitle('Practicar')}</title>
      <PageHeader title="Practicar">
        <p>Retos con situaciones reales. Arma un plan con tu dinero y comprueba si cumple los objetivos.</p>
      </PageHeader>

      <ul className={styles.list}>
        {challenges.map((challenge) => {
          const saved = progress.practice[challenge.id]
          const lesson = findLesson(challenge.relatedLessonId)?.lesson
          const lessonDone = lesson ? lessonStatus(progress, lesson.id) === 'completed' : true
          const headingId = `reto-${challenge.id}`
          return (
            <li key={challenge.id} className={`${styles.card} grid-paper`} aria-labelledby={headingId}>
              <div className={styles.cardTop}>
                <p className={styles.practices}>{challenge.practices}</p>
                {saved?.completed && (
                  <span className={styles.done}>
                    <CircleCheck aria-hidden="true" /> Logrado
                  </span>
                )}
              </div>
              <h2 id={headingId} className={styles.title}>
                {challenge.title}
              </h2>
              <p className={styles.summary}>{challenge.summary}</p>
              {!lessonDone && lesson && (
                <p className={styles.tip}>
                  Te ayuda haber visto <Link to={`/aprender/${lesson.id}`}>{lesson.title}</Link>.
                </p>
              )}
              <ButtonLink
                to={`/practicar/${challenge.id}`}
                variant={saved?.completed ? 'secondary' : 'primary'}
                className={styles.button}
              >
                {saved?.completed ? 'Intentar con otro plan' : saved ? 'Volver a intentar' : 'Empezar reto'}
              </ButtonLink>
            </li>
          )
        })}
      </ul>
    </>
  )
}

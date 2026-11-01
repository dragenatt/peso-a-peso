import { Check, ChevronRight, Clock } from 'lucide-react'
import { Link } from 'react-router'
import { pageTitle } from '../../config/app'
import { nivel1, upcomingLevels } from '../../content/curriculum'
import type { Lesson, Unit } from '../../content/types'
import { lessonStepCount } from '../../features/lesson/steps'
import { useProgress } from '../../features/progress/progressContext'
import { getContinueTarget, lessonStatus, unitProgress } from '../../features/progress/selectors'
import type { ProgressState } from '../../features/progress/state'
import { PageHeader } from '../../ui/PageHeader'
import styles from './LearnPage.module.css'

export function LearnPage() {
  const { progress } = useProgress()
  const nextId = getContinueTarget(nivel1, progress)?.lesson.id

  return (
    <>
      <title>{pageTitle('Aprender')}</title>
      <PageHeader title="Aprender">
        <p>
          Nivel {nivel1.number}: {nivel1.title.toLowerCase()}, para {nivel1.audience.toLowerCase()}. Cada lección empieza
          con una situación real y termina con una actividad para comprobar lo que aprendiste.
        </p>
      </PageHeader>

      <div className={styles.units}>
        {nivel1.units.map((unit) => (
          <UnitSection key={unit.id} unit={unit} progress={progress} nextId={nextId} />
        ))}
      </div>

      <p className={styles.upcoming}>
        Después vienen el{' '}
        {upcomingLevels.map((level, i) => (
          <span key={level.number}>
            {i > 0 && ' y el '}
            <strong>
              Nivel {level.number}, {level.title.toLowerCase()}
            </strong>{' '}
            ({level.audience.toLowerCase()})
          </span>
        ))}
        . Están en preparación.
      </p>
    </>
  )
}

function UnitSection({ unit, progress, nextId }: { unit: Unit; progress: ProgressState; nextId?: string }) {
  const stats = unitProgress(unit, progress)
  const available = stats.available > 0
  const headingId = `unidad-${unit.number}`

  return (
    <section className={`${styles.unit} ${available ? '' : styles.planned}`} aria-labelledby={headingId}>
      <header className={styles.unitHeader}>
        <h2 id={headingId} className={styles.unitTitle}>
          Unidad {unit.number}: {unit.title}
        </h2>
        <p className={styles.unitSummary}>{unit.summary}</p>
        <p className={styles.unitStatus}>
          {available ? `${stats.completed} de ${stats.available} lecciones completadas` : 'En preparación'}
        </p>
      </header>

      <ol className={styles.path}>
        {unit.lessons.map((entry, index) =>
          entry.kind === 'lesson' ? (
            <LessonRow
              key={entry.id}
              lesson={entry}
              number={index + 1}
              progress={progress}
              isNext={entry.id === nextId}
            />
          ) : (
            <li key={entry.id} className={`${styles.step} ${styles.stepPlanned}`}>
              <span className={styles.node} aria-hidden="true">
                {index + 1}
              </span>
              <span className={styles.plannedTitle}>{entry.title}</span>
            </li>
          ),
        )}
      </ol>
    </section>
  )
}

function LessonRow({
  lesson,
  number,
  progress,
  isNext,
}: {
  lesson: Lesson
  number: number
  progress: ProgressState
  isNext: boolean
}) {
  const status = lessonStatus(progress, lesson.id)
  const saved = progress.lessons[lesson.id]
  const action = status === 'completed' ? 'Repasar' : status === 'in-progress' ? 'Continuar' : 'Empezar'

  return (
    <li className={`${styles.step} ${styles[status]}`}>
      <span className={styles.node} aria-hidden="true">
        {status === 'completed' ? <Check /> : number}
      </span>
      <Link to={`/aprender/${lesson.id}`} className={styles.lessonLink}>
        <span className={styles.lessonText}>
          <span className={styles.lessonTitle}>
            {lesson.title}
            {isNext && status === 'not-started' && <span className={styles.nextTag}>Siguiente</span>}
          </span>
          <span className={styles.lessonGoal}>{lesson.goal}</span>
          <span className={styles.lessonMeta}>
            <span>
              <Clock aria-hidden="true" /> {lesson.minutes} min
            </span>
            {status === 'completed' && saved?.bestScore && (
              <span>
                Completada, {saved.bestScore.correct} de {saved.bestScore.total} respuestas correctas
              </span>
            )}
            {status === 'in-progress' && saved && (
              <span>
                Vas en el paso {saved.stepIndex + 1} de {lessonStepCount(lesson)}
              </span>
            )}
          </span>
        </span>
        <span className={styles.action}>
          {action}
          <ChevronRight aria-hidden="true" />
        </span>
      </Link>
    </li>
  )
}

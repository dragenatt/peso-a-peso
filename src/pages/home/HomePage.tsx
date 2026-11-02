import { BookOpen, ChevronRight, Clock, Target } from 'lucide-react'
import { Link } from 'react-router'
import { pageTitle } from '../../config/app'
import { nivel1 } from '../../content/curriculum'
import { challenges } from '../../content/practica/retos'
import { lessonStepCount } from '../../features/lesson/steps'
import { useProgress } from '../../features/progress/progressContext'
import { getContinueTarget, isLesson, practiceProgress, unitProgress } from '../../features/progress/selectors'
import { ButtonLink } from '../../ui/Button'
import { LessonIcon } from '../../ui/LessonIcon'
import { ProgressSegments } from '../../ui/ProgressSegments'
import styles from './HomePage.module.css'

export function HomePage() {
  const { progress } = useProgress()
  const target = getContinueTarget(nivel1, progress)
  // Solo las unidades que ya tienen lecciones; las demás están en preparación.
  const units = nivel1.units.filter((unit) => unit.lessons.some(isLesson))
  const practice = practiceProgress(challenges, progress)
  const name = progress.profile.name
  const isNew = Object.keys(progress.lessons).length === 0 && Object.keys(progress.practice).length === 0

  const current = target && unitProgress(target.unit, progress)
  const subtitle = isNew
    ? 'Aquí aprendes a manejar tu dinero tomando decisiones, no memorizando definiciones.'
    : target && current
      ? `Llevas ${current.completed} de ${current.available} lecciones de «${target.unit.title}».`
      : 'Terminaste las lecciones disponibles.'

  return (
    <>
      <title>{pageTitle()}</title>
      <header className={styles.greeting}>
        <h1 className={styles.hello}>{name ? `Hola, ${name}` : 'Hola'}</h1>
        <p className={styles.subtitle}>{subtitle}</p>
      </header>

      <div className={styles.grid}>
        {target ? <ContinueCard target={target} isNew={isNew} /> : <UnitDoneCard />}

        <section className={styles.progress} aria-labelledby="avance">
          <h2 id="avance" className={styles.sectionTitle}>
            Tu avance
          </h2>
          {units.map((unit) => {
            const lessons = unitProgress(unit, progress)
            return (
              <div key={unit.id} className={styles.progressItem}>
                <p className={styles.progressLabel}>
                  <span>{unit.title}</span>
                  <span className={styles.progressCount}>
                    {lessons.completed} de {lessons.available} lecciones
                  </span>
                </p>
                <ProgressSegments
                  total={lessons.available}
                  done={lessons.completed}
                  label={`${unit.title}: ${lessons.completed} de ${lessons.available} lecciones completadas`}
                />
              </div>
            )
          })}
          <div className={styles.progressItem}>
            <p className={styles.progressLabel}>
              <span>Retos de práctica</span>
              <span className={styles.progressCount}>
                {practice.completed} de {practice.total} logrados
              </span>
            </p>
            <ProgressSegments
              total={practice.total}
              done={practice.completed}
              label={`Retos: ${practice.completed} de ${practice.total} logrados`}
            />
          </div>
        </section>
      </div>

      <nav className={styles.sections} aria-label="Ir a una sección">
        <Link to="/aprender" className={styles.section}>
          <span className={styles.sectionIcon}>
            <BookOpen aria-hidden="true" />
          </span>
          <span className={styles.sectionText}>
            <span className={styles.sectionName}>Aprender</span>
            <span className={styles.sectionHint}>Las lecciones del Nivel 1, en el orden recomendado.</span>
          </span>
          <ChevronRight className={styles.chevron} aria-hidden="true" />
        </Link>
        <Link to="/practicar" className={styles.section}>
          <span className={styles.sectionIcon}>
            <Target aria-hidden="true" />
          </span>
          <span className={styles.sectionText}>
            <span className={styles.sectionName}>Practicar</span>
            <span className={styles.sectionHint}>{challenges.length} retos para aplicar el presupuesto y el ahorro.</span>
          </span>
          <ChevronRight className={styles.chevron} aria-hidden="true" />
        </Link>
      </nav>
    </>
  )
}

function ContinueCard({ target, isNew }: { target: NonNullable<ReturnType<typeof getContinueTarget>>; isNew: boolean }) {
  const { lesson, unit, stepIndex, mode } = target
  const situation = lesson.steps.find((step) => step.kind === 'situation')
  const position = unit.lessons.findIndex((entry) => entry.id === lesson.id) + 1
  const total = lessonStepCount(lesson)
  const label = mode === 'continue' ? 'Continúa donde te quedaste' : isNew ? 'Empieza aquí' : 'Tu siguiente lección'

  return (
    <section className={styles.continue} aria-labelledby="continuar-titulo">
      <div className={styles.continueTop}>
        <p className={styles.continueLabel}>{label}</p>
        <span className={styles.continueIcon}>
          <LessonIcon name={lesson.icon} />
        </span>
      </div>
      <h2 id="continuar-titulo" className={styles.continueTitle}>
        {lesson.title}
      </h2>
      {situation?.kind === 'situation' && (
        <p className={styles.hook}>
          {situation.character ? `${situation.character.name}, ${situation.character.age} años: ` : ''}
          {situation.title}
        </p>
      )}
      <p className={styles.meta}>
        <span>
          <BookOpen aria-hidden="true" /> Lección {position} de {unit.lessons.length}
        </span>
        <span>
          <Clock aria-hidden="true" /> {lesson.minutes} min
        </span>
      </p>
      {mode === 'continue' && (
        <div className={styles.steps}>
          <ProgressSegments
            total={total}
            done={stepIndex}
            current={stepIndex}
            tone="inverse"
            size="sm"
            label={`Vas en el paso ${stepIndex + 1} de ${total}`}
          />
          <p className={styles.stepsText}>
            Paso {stepIndex + 1} de {total}
          </p>
        </div>
      )}
      <ButtonLink to={`/aprender/${lesson.id}`} variant="inverse" size="lg" className={styles.continueButton}>
        {mode === 'continue' ? 'Continuar lección' : 'Empezar lección'}
      </ButtonLink>
    </section>
  )
}

function UnitDoneCard() {
  const upcoming = nivel1.units.filter((unit) => !unit.lessons.some(isLesson))
  const numbers = upcoming.map((unit) => unit.number)
  const preparing =
    upcoming.length === 0
      ? ''
      : upcoming.length === 1
        ? `La Unidad ${upcoming[0].number}, «${upcoming[0].title}», está en preparación. `
        : `Las unidades ${numbers.slice(0, -1).join(', ')} y ${numbers[numbers.length - 1]} están en preparación. `

  return (
    <section className={styles.continue} aria-labelledby="unidad-terminada">
      <p className={styles.continueLabel}>Lecciones completas</p>
      <h2 id="unidad-terminada" className={styles.continueTitle}>
        Es momento de practicar
      </h2>
      <p className={styles.hook}>
        {preparing}
        {preparing ? 'Mientras, aplica' : 'Aplica'} lo que aprendiste con los retos o repasa una lección.
      </p>
      <div className={styles.doneActions}>
        <ButtonLink to="/practicar" variant="inverse" size="lg">
          Ir a Practicar
        </ButtonLink>
        <Link to="/aprender" className={styles.inverseLink}>
          Repasar lecciones
        </Link>
      </div>
    </section>
  )
}

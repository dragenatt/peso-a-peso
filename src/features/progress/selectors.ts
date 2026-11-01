import type { Challenge, Lesson, LessonEntry, Level, Unit } from '../../content/types'
import type { ProgressState } from './state'

export type LessonStatus = 'not-started' | 'in-progress' | 'completed'

export interface ContinueTarget {
  lesson: Lesson
  unit: Unit
  stepIndex: number
  /** `continue`: ya la empezó. `start`: es la siguiente recomendada. */
  mode: 'continue' | 'start'
}

export const isLesson = (entry: LessonEntry): entry is Lesson => entry.kind === 'lesson'

/** Lecciones disponibles del nivel, en el orden recomendado. */
export function lessonsOf(level: Level): { lesson: Lesson; unit: Unit }[] {
  return level.units.flatMap((unit) => unit.lessons.filter(isLesson).map((lesson) => ({ lesson, unit })))
}

export function lessonStatus(progress: ProgressState, lessonId: string): LessonStatus {
  return progress.lessons[lessonId]?.status ?? 'not-started'
}

/** Qué mostrar en «Continúa»: la lección en curso más reciente o, si no hay, la siguiente pendiente. */
export function getContinueTarget(level: Level, progress: ProgressState): ContinueTarget | null {
  const lessons = lessonsOf(level)

  const inProgress = lessons
    .filter(({ lesson }) => lessonStatus(progress, lesson.id) === 'in-progress')
    .sort((a, b) => progress.lessons[b.lesson.id].updatedAt.localeCompare(progress.lessons[a.lesson.id].updatedAt))
  if (inProgress.length > 0) {
    const { lesson, unit } = inProgress[0]
    return { lesson, unit, stepIndex: progress.lessons[lesson.id].stepIndex, mode: 'continue' }
  }

  const next = lessons.find(({ lesson }) => lessonStatus(progress, lesson.id) === 'not-started')
  return next ? { ...next, stepIndex: 0, mode: 'start' } : null
}

export function unitProgress(unit: Unit, progress: ProgressState) {
  const available = unit.lessons.filter(isLesson)
  return {
    completed: available.filter((lesson) => lessonStatus(progress, lesson.id) === 'completed').length,
    available: available.length,
    total: unit.lessons.length,
  }
}

export function nextLessonAfter(level: Level, lessonId: string): Lesson | null {
  const lessons = lessonsOf(level)
  const index = lessons.findIndex(({ lesson }) => lesson.id === lessonId)
  return index >= 0 && index < lessons.length - 1 ? lessons[index + 1].lesson : null
}

export function practiceProgress(challenges: Challenge[], progress: ProgressState) {
  return {
    completed: challenges.filter((c) => progress.practice[c.id]?.completed).length,
    total: challenges.length,
  }
}

import type { Lesson, StepKind } from '../../content/types'

export type PlayerStepKind = StepKind | 'closing'

/** Nombre de cada pantalla de la lección, como lo ve el estudiante. */
export const STEP_LABELS: Record<PlayerStepKind, string> = {
  situation: 'Situación',
  idea: 'La idea',
  example: 'En tu vida',
  activity: 'Pruébalo',
  quiz: 'Comprueba',
  closing: 'Lo que aprendiste',
}

/** Pantallas de una lección: sus pasos más el cierre. */
export const lessonStepCount = (lesson: Lesson) => lesson.steps.length + 1

export interface QuizAnswer {
  questionId: string
  correct: boolean
  /** Lo que respondió, tal como se le muestra. */
  response: string
}

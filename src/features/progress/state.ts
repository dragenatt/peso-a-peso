export const PROGRESS_VERSION = 1
export const MAX_NAME_LENGTH = 30

export interface Score {
  correct: number
  total: number
}

export interface LessonProgress {
  /** Una lección completada sigue completada aunque se repita. */
  status: 'in-progress' | 'completed'
  /** Paso donde se quedó, para retomar. */
  stepIndex: number
  /** Predicción elegida en la situación, para compararla después de la actividad. */
  prediction: string | null
  /** Veces que se ha completado. */
  attempts: number
  bestScore: Score | null
  lastScore: Score | null
  completedAt: string | null
  updatedAt: string
}

export interface PracticeProgress {
  /** Se logró el reto al menos una vez. */
  completed: boolean
  attempts: number
  completedAt: string | null
  updatedAt: string
}

export interface ProgressState {
  version: typeof PROGRESS_VERSION
  profile: { name: string | null }
  lessons: Record<string, LessonProgress>
  practice: Record<string, PracticeProgress>
}

export type ProgressAction =
  | { type: 'lessonStepReached'; lessonId: string; stepIndex: number; at: string }
  | { type: 'lessonPredicted'; lessonId: string; optionId: string; at: string }
  | { type: 'lessonCompleted'; lessonId: string; score: Score; at: string }
  | { type: 'practiceAttempted'; challengeId: string; success: boolean; at: string }
  | { type: 'profileUpdated'; name: string }
  | { type: 'progressReset' }
  /** Otra pestaña guardó progreso: se adopta tal cual para no pisarlo. */
  | { type: 'progressReplaced'; state: ProgressState }

export function createInitialProgress(): ProgressState {
  return { version: PROGRESS_VERSION, profile: { name: null }, lessons: {}, practice: {} }
}

const newLesson = (at: string): LessonProgress => ({
  status: 'in-progress',
  stepIndex: 0,
  prediction: null,
  attempts: 0,
  bestScore: null,
  lastScore: null,
  completedAt: null,
  updatedAt: at,
})

const ratio = (score: Score) => (score.total > 0 ? score.correct / score.total : 0)

export function cleanName(name: string): string | null {
  const trimmed = name.trim().slice(0, MAX_NAME_LENGTH)
  return trimmed === '' ? null : trimmed
}

export function progressReducer(state: ProgressState, action: ProgressAction): ProgressState {
  switch (action.type) {
    case 'lessonStepReached': {
      const current = state.lessons[action.lessonId] ?? newLesson(action.at)
      return {
        ...state,
        lessons: { ...state.lessons, [action.lessonId]: { ...current, stepIndex: action.stepIndex, updatedAt: action.at } },
      }
    }
    case 'lessonPredicted': {
      const current = state.lessons[action.lessonId] ?? newLesson(action.at)
      return {
        ...state,
        lessons: { ...state.lessons, [action.lessonId]: { ...current, prediction: action.optionId, updatedAt: action.at } },
      }
    }
    case 'lessonCompleted': {
      const current = state.lessons[action.lessonId] ?? newLesson(action.at)
      const bestScore =
        current.bestScore && ratio(current.bestScore) >= ratio(action.score) ? current.bestScore : action.score
      return {
        ...state,
        lessons: {
          ...state.lessons,
          [action.lessonId]: {
            status: 'completed',
            stepIndex: 0,
            prediction: null,
            attempts: current.attempts + 1,
            bestScore,
            lastScore: action.score,
            completedAt: current.completedAt ?? action.at,
            updatedAt: action.at,
          },
        },
      }
    }
    case 'practiceAttempted': {
      const current = state.practice[action.challengeId] ?? {
        completed: false,
        attempts: 0,
        completedAt: null,
        updatedAt: action.at,
      }
      return {
        ...state,
        practice: {
          ...state.practice,
          [action.challengeId]: {
            completed: current.completed || action.success,
            attempts: current.attempts + 1,
            completedAt: current.completedAt ?? (action.success ? action.at : null),
            updatedAt: action.at,
          },
        },
      }
    }
    case 'profileUpdated':
      return { ...state, profile: { name: cleanName(action.name) } }
    case 'progressReset':
      return createInitialProgress()
    case 'progressReplaced':
      return action.state
  }
}

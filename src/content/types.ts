/**
 * Modelo de contenido. Las lecciones son datos: para escribir una nueva basta
 * con armar sus pasos; la interfaz ya sabe mostrar cada tipo de paso y cada
 * actividad.
 *
 * Texto enriquecido mínimo en cualquier cadena de contenido:
 *   **texto**  → negritas (cantidades, nombres)
 *   ==texto==  → marcatextos (solo para el término clave que se está aprendiendo)
 */
import type { Trader } from '../lib/barter'
import type { Allocation, BudgetScenario, Criterion } from '../lib/budget'
import type { Movement } from '../lib/ledger'

export type LessonIcon = 'coins' | 'scale' | 'arrows' | 'piggy' | 'pie'

export interface Level {
  id: string
  number: number
  title: string
  audience: string
  units: Unit[]
}

export interface UpcomingLevel {
  number: number
  title: string
  audience: string
}

export interface Unit {
  id: string
  number: number
  title: string
  summary: string
  lessons: LessonEntry[]
}

export type LessonEntry = Lesson | PlannedLesson

/** Lección que todavía no existe: se muestra como «En preparación» y no se puede abrir. */
export interface PlannedLesson {
  kind: 'planned'
  id: string
  title: string
}

export interface Lesson {
  kind: 'lesson'
  id: string
  title: string
  minutes: number
  icon: LessonIcon
  /** Qué podrá hacer el estudiante al terminar. */
  goal: string
  steps: Step[]
  /** «Lo que aprendiste»: tres ideas. */
  summary: string[]
}

export type Step = SituationStep | IdeaStep | ExampleStep | ActivityStep | QuizStep
export type StepKind = Step['kind']

export interface Character {
  name: string
  age: number
}

/** Pregunta de predicción: no se califica, se compara con lo que pasa en la actividad. */
export interface Prediction {
  question: string
  options: { id: string; label: string }[]
  answerId: string
  /** Explicación que aparece después de la actividad. */
  reveal: string
}

export interface SituationStep {
  kind: 'situation'
  title: string
  body: string[]
  character?: Character
  prediction?: Prediction
}

export interface IdeaStep {
  kind: 'idea'
  title: string
  body: string[]
  /** Nombre del grupo de puntos, por ejemplo «Las tres funciones del dinero». */
  pointsTitle?: string
  points?: { title: string; text: string }[]
  /** true si los puntos son una secuencia (pasos); false si son partes de una idea. */
  ordered?: boolean
  formula?: string
  keyTerm?: { term: string; definition: string }
}

export interface ExampleRow {
  label: string
  amount: number
  /** `saving` es dinero apartado; `total` cierra la cuenta con doble línea, como en un libro contable. */
  kind?: 'income' | 'expense' | 'saving' | 'total'
  note?: string
}

export interface ExampleStep {
  kind: 'example'
  title: string
  intro: string
  rows?: ExampleRow[]
  cases?: { text: string; verdict: string }[]
  takeaway: string
}

export interface ActivityStep {
  kind: 'activity'
  title: string
  instructions: string
  activity: ActivityConfig
}

export type ActivityConfig =
  | BarterActivity
  | SortActivity
  | LedgerActivity
  | SavingsGoalActivity
  | BudgetActivity

export interface BarterActivity {
  type: 'barter'
  start: string
  goal: string
  /** Cómo se nombra cada objeto después de «tienes»: «tortas», «un balón». */
  items: Record<string, string>
  traders: Trader[]
  /** Precio de lo que se busca, para comparar con pagar con dinero. */
  price: number
  insight: string
}

export interface SortActivity {
  type: 'sort'
  /** Dinero disponible, para comparar con lo que suman las necesidades. */
  budget?: number
  categories: { id: string; label: string }[]
  items: { id: string; label: string; price: number; category: string; feedback: string }[]
  insight: string
}

export interface LedgerActivity {
  type: 'ledger'
  person: string
  days: string[]
  movements: Movement[]
  insight: string
}

export interface SavingsGoalActivity {
  type: 'savings-goal'
  person: string
  goal: { label: string; amount: number }
  /** Dinero que se recibe por semana. */
  income: number
  /** Lo indispensable por semana; ahorrar no debe tocarlo. */
  needs: number
  min: number
  max: number
  step: number
  initial: number
  insight: string
}

export interface BudgetActivity {
  type: 'budget'
  scenario: BudgetScenario
  initial: Allocation
  insight: string
}

export interface QuizStep {
  kind: 'quiz'
  title: string
  questions: Question[]
}

export type Question = ChoiceQuestion | NumberQuestion

export interface ChoiceQuestion {
  kind: 'choice'
  id: string
  prompt: string
  options: { id: string; label: string; correct: boolean; feedback: string }[]
}

export interface NumberQuestion {
  kind: 'number'
  id: string
  prompt: string
  answer: number
  unit: 'pesos' | 'semanas'
  tolerance?: number
  /** Se muestra siempre después de responder, acierte o no. */
  explanation: string
}

/** Reto de práctica: el simulador de presupuesto con objetivos verificables. */
export interface Challenge {
  id: string
  title: string
  summary: string
  practices: string
  situation: { title: string; body: string[] }
  scenario: BudgetScenario
  initial: Allocation
  criteria: Criterion[]
  /** Explicación cuando se cumplen todos los objetivos. */
  success: string
  relatedLessonId: string
}

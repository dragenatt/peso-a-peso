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
import type { InvestmentOption } from '../lib/investing'
import type { Movement } from '../lib/ledger'
import type { Offer } from '../lib/shopping'

export type LessonIcon =
  | 'coins'
  | 'scale'
  | 'arrows'
  | 'piggy'
  | 'pie'
  | 'bank'
  | 'percent'
  | 'trend'
  | 'basket'
  | 'updown'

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

/** Cifra real de México: siempre de una fuente oficial, con liga y fecha. */
export interface Source {
  /** Institución y documento: «INEGI, Índice Nacional de Precios al Consumidor, septiembre de 2026». */
  label: string
  url: string
  /** Fecha como se lee en la lección: «publicado el 8 de octubre de 2026». */
  date: string
}

/**
 * De dónde salen las cifras de un paso. Una tasa, una inflación o una comisión
 * reales llevan su fuente; si son de ejemplo, el paso lo dice.
 */
export interface DataNotes {
  sources?: Source[]
  /** Aviso de cifras inventadas: «La tasa de 10 % es de ejemplo». */
  fictional?: string
}

/** Pregunta de predicción: no se califica, se compara con lo que pasa en la actividad. */
export interface Prediction {
  question: string
  options: { id: string; label: string }[]
  answerId: string
  /** Explicación que aparece después de la actividad. */
  reveal: string
}

export interface SituationStep extends DataNotes {
  kind: 'situation'
  title: string
  body: string[]
  character?: Character
  prediction?: Prediction
}

export interface IdeaStep extends DataNotes {
  kind: 'idea'
  title: string
  body: string[]
  /** Gráfica o diagrama que explica la idea de un vistazo; va después del texto. */
  visual?: Visual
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

export interface ExampleStep extends DataNotes {
  kind: 'example'
  title: string
  intro: string
  rows?: ExampleRow[]
  cases?: { text: string; verdict: string }[]
  takeaway: string
}

export interface ActivityStep extends DataNotes {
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
  | BankActivity
  | InterestActivity
  | InflationActivity
  | CompareActivity
  | RiskActivity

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

/** Dirigir un banco pequeño: cuánto prestar de lo que le confiaron. */
export interface BankActivity {
  type: 'bank'
  /** Lo que guardaron los ahorradores. */
  deposits: number
  /** Lo que el banco paga a quienes ahorran, en porcentaje al año. */
  depositRate: number
  /** Lo que cobra por prestar, en porcentaje al año. */
  loanRate: number
  /** Lo que piden los ahorradores en un día de muchos retiros. */
  withdrawals: number
  step: number
  initial: number
  insight: string
}

/** Alcancía contra una cuenta con interés simple. */
export interface InterestActivity {
  type: 'interest'
  person: string
  principal: number
  /** Tasa de interés simple, en porcentaje al año. */
  rate: number
  years: { max: number; initial: number }
  insight: string
}

/** Cuánto compra el mismo dinero cuando suben los precios. */
export interface InflationActivity {
  type: 'inflation'
  /** Lo que cuesta hoy la canasta completa: debe ser la suma de sus productos. */
  money: number
  basket: { id: string; label: string; price: number }[]
  /** Inflaciones para elegir; las reales llevan su fuente en el paso. */
  rates: { id: string; rate: number; label: string; detail: string }[]
  initialRate: string
  years: { max: number; initial: number }
  insight: string
}

/** ¿Cuál conviene? Elegir entre dos presentaciones o una promoción, y ver el precio por unidad. */
export interface CompareActivity {
  type: 'compare'
  rounds: CompareRound[]
  insight: string
}

export interface CompareRound {
  id: string
  product: string
  /** Para qué se compra y cuánto se usa: decide si lo que sobra se aprovecha. */
  context: string
  /** Unidades que de verdad se usan. Si falta, se aprovecha todo lo que se compra. */
  uses?: number
  /** Cómo se compara: cada pieza (`per: 1`) o cada 100 g o 100 ml (`per: 100`). */
  unit: { per: number; label: string }
  options: CompareOption[]
  /** Por qué conviene la que conviene; se muestra al revisar. */
  feedback: string
}

export interface CompareOption extends Offer {
  id: string
  /** «Caja de 300 g», «Promoción 3×2». */
  label: string
}

/** Repartir un ahorro entre opciones con distinto riesgo y ver un año bueno, uno normal y uno malo. */
export interface RiskActivity {
  type: 'risk'
  person: string
  /** Lo que se reparte. */
  money: number
  step: number
  /** De menor a mayor riesgo. La primera es la segura: se queda con lo que no se invierte. */
  options: RiskOption[]
  insight: string
}

export interface RiskOption extends InvestmentOption {
  label: string
  /** Su color sale de la rampa de riesgo de tokens.css. */
  risk: 'bajo' | 'medio' | 'alto'
}

export interface QuizStep {
  kind: 'quiz'
  title: string
  questions: Question[]
}

export type Question =
  | ChoiceQuestion
  | NumberQuestion
  | TrueFalseQuestion
  | OrderQuestion
  | MatchQuestion
  | FillQuestion

export interface ChoiceQuestion {
  kind: 'choice'
  id: string
  prompt: string
  options: { id: string; label: string; correct: boolean; feedback: string }[]
  /** «Lee la gráfica»: se muestra arriba de las opciones. */
  visual?: Visual
}

/** Una afirmación: ¿verdadera o falsa? */
export interface TrueFalseQuestion {
  kind: 'truefalse'
  id: string
  prompt: string
  answer: boolean
  explanation: string
}

/** Pasos para tocar en orden: se escriben en el orden correcto y se muestran revueltos. */
export interface OrderQuestion {
  kind: 'order'
  id: string
  prompt: string
  items: { id: string; label: string }[]
  explanation: string
}

/** Parejas para unir: la columna de la derecha se muestra revuelta. */
export interface MatchQuestion {
  kind: 'match'
  id: string
  prompt: string
  pairs: { id: string; left: string; right: string }[]
  explanation: string
}

/** Una frase con huecos (___) que se completa con fichas. */
export interface FillQuestion {
  kind: 'fill'
  id: string
  prompt: string
  /** La frase, con `___` en cada hueco. */
  sentence: string
  /** La ficha de cada hueco, en orden. */
  answers: string[]
  /** Fichas que no van en ningún hueco. */
  distractors: string[]
  explanation: string
}

/** Íconos de las gráficas: una lista cerrada, como los de las lecciones. */
export type VisualIcon =
  | 'bus'
  | 'tag'
  | 'piggy'
  | 'sandwich'
  | 'book'
  | 'ball'
  | 'headphones'
  | 'banknote'
  | 'notebook'
  | 'copy'
  | 'gamepad'
  | 'icecream'
  | 'soda'
  | 'users'
  | 'landmark'
  | 'store'

export type Visual = GroupsVisual | FlowVisual | BarsVisual | BillVisual | RangeVisual

/** Categorías de dinero con color fijo en tokens.css, en su orden validado. */
export type CategoryId = 'comida' | 'transporte' | 'gustos' | 'imprevistos' | 'regalo' | 'ahorro'

/** Barras horizontales con su cifra. Si una se resalta, las demás van en gris. */
export interface BarsVisual {
  type: 'bars'
  title: string
  format: 'money' | 'price' | 'percent' | 'weeks'
  /** `highlight` es el texto que acompaña a la barra resaltada: «Le queda», «Rinde más». */
  bars: { label: string; value: number; highlight?: string }[]
  /** Raya punteada para comparar: la meta, lo que había en la alcancía. */
  reference?: { value: number; label: string }
}

/** El billete repartido por categoría, como en el simulador de presupuesto. */
export interface BillVisual {
  type: 'bill'
  title: string
  total: number
  parts: { category: CategoryId; label: string; amount: number }[]
}

/** Del peor al mejor caso de cada opción, con la raya del cero. */
export interface RangeVisual {
  type: 'range'
  title: string
  format: 'money' | 'percent'
  rows: { label: string; min: number; max: number }[]
}

/** Grupos de ejemplos con ícono: las funciones del dinero, necesidades y deseos. */
export interface GroupsVisual {
  type: 'groups'
  /** Qué muestran los grupos; también es su descripción para lectores de pantalla. */
  title: string
  groups: { label: string; items: { label: string; icon: VisualIcon }[] }[]
}

/** Una o más filas de pasos con flechas: de tortas a audífonos, del ahorrador al préstamo. */
export interface FlowVisual {
  type: 'flow'
  title: string
  rows: {
    label?: string
    /** `via` es el texto de la flecha que llega a ese paso, por ejemplo «con Sara». */
    steps: { label: string; icon: VisualIcon; via?: string }[]
  }[]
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

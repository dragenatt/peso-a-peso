import type {
  ChoiceQuestion,
  FillQuestion,
  MatchQuestion,
  NumberQuestion,
  OrderQuestion,
  Question,
  TrueFalseQuestion,
} from '../../content/types'
import type { Answer } from './answers'

export interface Grade {
  correct: boolean
  /** Explicación para el estudiante: por qué está bien o mal. */
  feedback: string
}

export function gradeChoice(question: ChoiceQuestion, optionId: string): Grade {
  const option = question.options.find((o) => o.id === optionId)
  if (!option) throw new Error(`La opción «${optionId}» no existe en la pregunta «${question.id}».`)
  return { correct: option.correct, feedback: option.feedback }
}

export function gradeNumber(question: NumberQuestion, value: number): Grade {
  const tolerance = question.tolerance ?? 0
  return { correct: Math.abs(value - question.answer) <= tolerance, feedback: question.explanation }
}

/** Lee cantidades como las escribe una persona: "70", "$1,200", "12.5". */
export function parseAmount(raw: string): number | null {
  const cleaned = raw.replace(/[\s$,]/g, '')
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null
  return Number(cleaned)
}

export function gradeTrueFalse(question: TrueFalseQuestion, value: boolean): Grade {
  return { correct: value === question.answer, feedback: question.explanation }
}

/** Solo acierta el orden exacto: un paso fuera de lugar cambia la historia. */
export function gradeOrder(question: OrderQuestion, ids: string[]): Grade {
  const correct = ids.length === question.items.length && question.items.every((item, i) => ids[i] === item.id)
  return { correct, feedback: question.explanation }
}

/** `pairs` une el id de cada pareja de la izquierda con el de la derecha que eligió el estudiante. */
export function gradeMatch(question: MatchQuestion, pairs: Record<string, string>): Grade {
  return { correct: question.pairs.every((pair) => pairs[pair.id] === pair.id), feedback: question.explanation }
}

/** `words` trae la ficha de cada hueco, en orden; `null` si está vacío. */
export function gradeFill(question: FillQuestion, words: (string | null)[]): Grade {
  return { correct: question.answers.every((answer, i) => words[i] === answer), feedback: question.explanation }
}

/**
 * Califica según el tipo de pregunta. Devuelve `null` si no hay qué calificar: una
 * cantidad que no se entiende, una opción sin elegir o una respuesta de otro tipo.
 */
export function gradeAnswer(question: Question, answer: Answer): Grade | null {
  if (question.kind === 'choice' && answer.kind === 'choice') {
    return answer.optionId ? gradeChoice(question, answer.optionId) : null
  }
  if (question.kind === 'number' && answer.kind === 'number') {
    const amount = parseAmount(answer.text)
    return amount === null ? null : gradeNumber(question, amount)
  }
  if (question.kind === 'truefalse' && answer.kind === 'truefalse') {
    return answer.value === null ? null : gradeTrueFalse(question, answer.value)
  }
  if (question.kind === 'order' && answer.kind === 'order') return gradeOrder(question, answer.ids)
  if (question.kind === 'match' && answer.kind === 'match') return gradeMatch(question, answer.pairs)
  if (question.kind === 'fill' && answer.kind === 'fill') return gradeFill(question, answer.words)
  return null
}

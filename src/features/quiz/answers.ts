import type { FillQuestion, Question } from '../../content/types'
import { formatMoney } from '../../lib/money'
import { parseAmount } from './grading'

/** Lo que el estudiante lleva respondido en una pregunta. */
export type Answer =
  | { kind: 'choice'; optionId: string | null }
  | { kind: 'number'; text: string }
  | { kind: 'truefalse'; value: boolean | null }
  /** Ids de los pasos en el orden en que los tocó. */
  | { kind: 'order'; ids: string[] }
  /** Id de cada pareja de la izquierda → id de la pareja de la derecha que eligió. */
  | { kind: 'match'; pairs: Record<string, string> }
  /** La ficha de cada hueco, en orden; `null` si está vacío. */
  | { kind: 'fill'; words: (string | null)[] }

export const BLANK = '___'

/** La respuesta antes de que el estudiante toque nada. */
export function emptyAnswer(question: Question): Answer {
  switch (question.kind) {
    case 'choice':
      return { kind: 'choice', optionId: null }
    case 'number':
      return { kind: 'number', text: '' }
    case 'truefalse':
      return { kind: 'truefalse', value: null }
    case 'order':
      return { kind: 'order', ids: [] }
    case 'match':
      return { kind: 'match', pairs: {} }
    case 'fill':
      return { kind: 'fill', words: question.answers.map(() => null) }
  }
}

/** Ya respondió todo lo que pide la pregunta (bien o mal): se puede comprobar. */
export function isComplete(question: Question, answer: Answer): boolean {
  if (question.kind === 'choice' && answer.kind === 'choice') return answer.optionId !== null
  if (question.kind === 'number' && answer.kind === 'number') return answer.text.trim() !== ''
  if (question.kind === 'truefalse' && answer.kind === 'truefalse') return answer.value !== null
  if (question.kind === 'order' && answer.kind === 'order') return answer.ids.length === question.items.length
  if (question.kind === 'match' && answer.kind === 'match') return question.pairs.every((pair) => pair.id in answer.pairs)
  if (question.kind === 'fill' && answer.kind === 'fill') return answer.words.every((word) => word !== null)
  return false
}

/** La frase con cada ficha en su hueco; los huecos vacíos se quedan como ___. */
export function fillSentence(question: FillQuestion, words: (string | null)[]): string {
  let blank = 0
  return question.sentence.replaceAll(BLANK, () => words[blank++] ?? BLANK)
}

/** La respuesta escrita como la lee el estudiante, para el repaso del cierre. */
export function describeAnswer(question: Question, answer: Answer): string {
  if (question.kind === 'choice' && answer.kind === 'choice') {
    return question.options.find((o) => o.id === answer.optionId)?.label ?? ''
  }
  if (question.kind === 'number' && answer.kind === 'number') {
    const amount = parseAmount(answer.text)
    if (amount === null) return answer.text
    return question.unit === 'pesos' ? formatMoney(amount) : `${amount} semanas`
  }
  if (question.kind === 'truefalse' && answer.kind === 'truefalse') {
    return answer.value === null ? '' : answer.value ? 'Verdadero' : 'Falso'
  }
  if (question.kind === 'order' && answer.kind === 'order') {
    return answer.ids.map((id, i) => `${i + 1}. ${question.items.find((item) => item.id === id)?.label ?? ''}`).join('; ')
  }
  if (question.kind === 'match' && answer.kind === 'match') {
    const rightOf = (id: string | undefined) => question.pairs.find((pair) => pair.id === id)?.right ?? 'sin pareja'
    return question.pairs.map((pair) => `${pair.left}: ${rightOf(answer.pairs[pair.id])}`).join('; ')
  }
  if (question.kind === 'fill' && answer.kind === 'fill') return fillSentence(question, answer.words)
  return ''
}

function correctAnswer(question: Question): Answer {
  switch (question.kind) {
    case 'choice':
      return { kind: 'choice', optionId: question.options.find((o) => o.correct)?.id ?? null }
    case 'number':
      return { kind: 'number', text: String(question.answer) }
    case 'truefalse':
      return { kind: 'truefalse', value: question.answer }
    case 'order':
      return { kind: 'order', ids: question.items.map((item) => item.id) }
    case 'match':
      return { kind: 'match', pairs: Object.fromEntries(question.pairs.map((pair) => [pair.id, pair.id])) }
    case 'fill':
      return { kind: 'fill', words: [...question.answers] }
  }
}

/** La respuesta correcta, escrita como se le muestra al estudiante. */
export const answerText = (question: Question) => describeAnswer(question, correctAnswer(question))

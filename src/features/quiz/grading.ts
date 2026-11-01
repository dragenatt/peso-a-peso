import type { ChoiceQuestion, NumberQuestion } from '../../content/types'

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

import type { Question } from '../../content/types'
import { formatMoney } from '../../lib/money'

/** La respuesta correcta, escrita como se le muestra al estudiante. */
export const answerText = (question: Question) =>
  question.kind === 'choice'
    ? (question.options.find((o) => o.correct)?.label ?? '')
    : question.unit === 'pesos'
      ? formatMoney(question.answer)
      : `${question.answer} semanas`

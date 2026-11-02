import type { Ref } from 'react'
import type { Question } from '../../../content/types'
import type { Answer } from '../answers'

/** Lo que recibe la entrada de cada tipo de pregunta. */
export interface InputProps<Q extends Question> {
  question: Q
  answer: Extract<Answer, { kind: Q['kind'] }>
  onChange: (answer: Extract<Answer, { kind: Q['kind'] }>) => void
  /** Ya se comprobó: no se puede cambiar y se marcan aciertos y errores. */
  locked: boolean
  headingRef?: Ref<HTMLLegendElement>
}

import { describe, expect, it } from 'vitest'
import type {
  ChoiceQuestion,
  FillQuestion,
  MatchQuestion,
  NumberQuestion,
  OrderQuestion,
  TrueFalseQuestion,
} from '../../content/types'
import {
  gradeAnswer,
  gradeChoice,
  gradeFill,
  gradeMatch,
  gradeNumber,
  gradeOrder,
  gradeTrueFalse,
  parseAmount,
} from './grading'

const choice: ChoiceQuestion = {
  kind: 'choice',
  id: 'q1',
  prompt: '¿Qué función del dinero usa Ana al guardar en su alcancía?',
  options: [
    { id: 'a', label: 'Medio de intercambio', correct: false, feedback: 'No está pagando nada.' },
    { id: 'b', label: 'Reserva de valor', correct: true, feedback: 'Guarda valor para después.' },
  ],
}

const number: NumberQuestion = {
  kind: 'number',
  id: 'q2',
  prompt: '¿Cuál es tu saldo?',
  answer: 70,
  unit: 'pesos',
  explanation: '$250 − $180 = $70.',
}

describe('gradeChoice', () => {
  it('devuelve si es correcta y la explicación de esa opción', () => {
    expect(gradeChoice(choice, 'b')).toEqual({ correct: true, feedback: 'Guarda valor para después.' })
    expect(gradeChoice(choice, 'a')).toEqual({ correct: false, feedback: 'No está pagando nada.' })
  })
})

describe('gradeNumber', () => {
  it('compara con la respuesta exacta', () => {
    expect(gradeNumber(number, 70).correct).toBe(true)
    expect(gradeNumber(number, 75).correct).toBe(false)
  })

  it('acepta un margen cuando la pregunta lo define', () => {
    expect(gradeNumber({ ...number, tolerance: 5 }, 74).correct).toBe(true)
  })

  it('siempre trae la explicación del cálculo', () => {
    expect(gradeNumber(number, 10).feedback).toBe('$250 − $180 = $70.')
  })
})

describe('parseAmount', () => {
  it('entiende cantidades como las escribe una persona', () => {
    expect(parseAmount('70')).toBe(70)
    expect(parseAmount(' $1,200 ')).toBe(1200)
    expect(parseAmount('12.5')).toBe(12.5)
  })

  it('rechaza lo que no es un número', () => {
    expect(parseAmount('')).toBeNull()
    expect(parseAmount('setenta')).toBeNull()
    expect(parseAmount('-')).toBeNull()
  })
})

const digital: TrueFalseQuestion = {
  kind: 'truefalse',
  id: 'digital',
  prompt: 'Una transferencia también es dinero.',
  answer: true,
  explanation: 'Es dinero digital.',
}

const cadena: OrderQuestion = {
  kind: 'order',
  id: 'cadena',
  prompt: 'Ordena los cambios.',
  items: [
    { id: 'sara', label: 'Tortas por libros' },
    { id: 'tono', label: 'Libros por un balón' },
    { id: 'lucia', label: 'Balón por audífonos' },
  ],
  explanation: 'Hicieron falta tres cambios.',
}

const funciones: MatchQuestion = {
  kind: 'match',
  id: 'funciones',
  prompt: 'Une cada situación con su función.',
  pairs: [
    { id: 'intercambio', left: 'Pagas el camión', right: 'Medio de intercambio' },
    { id: 'medida', left: 'Comparas dos precios', right: 'Unidad de medida' },
    { id: 'reserva', left: 'Guardas para diciembre', right: 'Reserva de valor' },
  ],
  explanation: 'Pagar, comparar y guardar.',
}

const formula: FillQuestion = {
  kind: 'fill',
  id: 'formula',
  prompt: 'Completa la fórmula.',
  sentence: 'Interés = ___ × ___ × tiempo',
  answers: ['capital', 'tasa'],
  distractors: ['precio'],
  explanation: 'Capital por tasa por tiempo.',
}

describe('gradeTrueFalse', () => {
  it('acierta si coincide con la afirmación y siempre explica', () => {
    expect(gradeTrueFalse(digital, true)).toEqual({ correct: true, feedback: 'Es dinero digital.' })
    expect(gradeTrueFalse(digital, false)).toEqual({ correct: false, feedback: 'Es dinero digital.' })
  })
})

describe('gradeOrder', () => {
  it('acierta solo con el orden exacto', () => {
    expect(gradeOrder(cadena, ['sara', 'tono', 'lucia'])).toEqual({ correct: true, feedback: 'Hicieron falta tres cambios.' })
    expect(gradeOrder(cadena, ['tono', 'sara', 'lucia']).correct).toBe(false)
  })

  it('un orden incompleto no es acierto', () => {
    expect(gradeOrder(cadena, ['sara', 'tono']).correct).toBe(false)
  })
})

describe('gradeMatch', () => {
  it('acierta cuando cada situación está con su pareja', () => {
    const right = { intercambio: 'intercambio', medida: 'medida', reserva: 'reserva' }
    expect(gradeMatch(funciones, right)).toEqual({ correct: true, feedback: 'Pagar, comparar y guardar.' })
  })

  it('con dos parejas cruzadas o una sin pareja no es acierto', () => {
    expect(gradeMatch(funciones, { intercambio: 'intercambio', medida: 'reserva', reserva: 'medida' }).correct).toBe(false)
    expect(gradeMatch(funciones, { intercambio: 'intercambio', medida: 'medida' }).correct).toBe(false)
  })
})

describe('gradeFill', () => {
  it('acierta con cada ficha en su hueco', () => {
    expect(gradeFill(formula, ['capital', 'tasa'])).toEqual({ correct: true, feedback: 'Capital por tasa por tiempo.' })
  })

  it('fichas al revés o un hueco vacío no son acierto', () => {
    expect(gradeFill(formula, ['tasa', 'capital']).correct).toBe(false)
    expect(gradeFill(formula, ['capital', null]).correct).toBe(false)
  })
})

describe('gradeAnswer', () => {
  it('califica según el tipo de pregunta', () => {
    expect(gradeAnswer(choice, { kind: 'choice', optionId: 'b' })?.correct).toBe(true)
    expect(gradeAnswer(number, { kind: 'number', text: '$70' })?.correct).toBe(true)
    expect(gradeAnswer(digital, { kind: 'truefalse', value: false })?.correct).toBe(false)
    expect(gradeAnswer(cadena, { kind: 'order', ids: ['sara', 'tono', 'lucia'] })?.correct).toBe(true)
    expect(gradeAnswer(funciones, { kind: 'match', pairs: { intercambio: 'medida' } })?.correct).toBe(false)
    expect(gradeAnswer(formula, { kind: 'fill', words: ['capital', 'tasa'] })?.correct).toBe(true)
  })

  it('no califica una cantidad que no se entiende ni una respuesta de otro tipo', () => {
    expect(gradeAnswer(number, { kind: 'number', text: 'setenta' })).toBeNull()
    expect(gradeAnswer(cadena, { kind: 'choice', optionId: 'b' })).toBeNull()
    expect(gradeAnswer(choice, { kind: 'choice', optionId: null })).toBeNull()
  })
})

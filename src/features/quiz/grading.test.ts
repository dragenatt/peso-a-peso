import { describe, expect, it } from 'vitest'
import type { ChoiceQuestion, NumberQuestion } from '../../content/types'
import { gradeChoice, gradeNumber, parseAmount } from './grading'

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

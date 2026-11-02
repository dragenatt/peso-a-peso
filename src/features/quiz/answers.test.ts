import { describe, expect, it } from 'vitest'
import type {
  ChoiceQuestion,
  FillQuestion,
  MatchQuestion,
  NumberQuestion,
  OrderQuestion,
  TrueFalseQuestion,
} from '../../content/types'
import { answerText, describeAnswer, emptyAnswer, isComplete } from './answers'

const choice: ChoiceQuestion = {
  kind: 'choice',
  id: 'alcancia',
  prompt: '¿Qué función usa Ana?',
  options: [
    { id: 'a', label: 'Medio de intercambio', correct: false, feedback: 'No está pagando nada.' },
    { id: 'b', label: 'Reserva de valor', correct: true, feedback: 'Guarda valor para después.' },
  ],
}

const number: NumberQuestion = {
  kind: 'number',
  id: 'saldo',
  prompt: '¿Cuál es tu saldo?',
  answer: 70,
  unit: 'pesos',
  explanation: '$250 − $180 = $70.',
}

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

describe('emptyAnswer', () => {
  it('empieza sin nada elegido', () => {
    expect(emptyAnswer(choice)).toEqual({ kind: 'choice', optionId: null })
    expect(emptyAnswer(number)).toEqual({ kind: 'number', text: '' })
    expect(emptyAnswer(digital)).toEqual({ kind: 'truefalse', value: null })
    expect(emptyAnswer(cadena)).toEqual({ kind: 'order', ids: [] })
    expect(emptyAnswer(funciones)).toEqual({ kind: 'match', pairs: {} })
    expect(emptyAnswer(formula)).toEqual({ kind: 'fill', words: [null, null] })
  })
})

describe('isComplete', () => {
  it('pide una opción, un número o verdadero o falso', () => {
    expect(isComplete(choice, { kind: 'choice', optionId: null })).toBe(false)
    expect(isComplete(choice, { kind: 'choice', optionId: 'a' })).toBe(true)
    expect(isComplete(number, { kind: 'number', text: '  ' })).toBe(false)
    expect(isComplete(number, { kind: 'number', text: '70' })).toBe(true)
    expect(isComplete(digital, { kind: 'truefalse', value: null })).toBe(false)
    expect(isComplete(digital, { kind: 'truefalse', value: false })).toBe(true)
  })

  it('pide todos los pasos, todas las parejas y todos los huecos, aunque estén mal', () => {
    expect(isComplete(cadena, { kind: 'order', ids: ['sara', 'tono'] })).toBe(false)
    expect(isComplete(cadena, { kind: 'order', ids: ['tono', 'sara', 'lucia'] })).toBe(true)
    expect(isComplete(funciones, { kind: 'match', pairs: { intercambio: 'medida', medida: 'intercambio' } })).toBe(false)
    expect(
      isComplete(funciones, { kind: 'match', pairs: { intercambio: 'medida', medida: 'intercambio', reserva: 'reserva' } }),
    ).toBe(true)
    expect(isComplete(formula, { kind: 'fill', words: ['capital', null] })).toBe(false)
    expect(isComplete(formula, { kind: 'fill', words: ['tasa', 'capital'] })).toBe(true)
  })

  it('una respuesta de otro tipo no está completa', () => {
    expect(isComplete(cadena, { kind: 'choice', optionId: 'a' })).toBe(false)
  })
})

describe('describeAnswer', () => {
  it('escribe la respuesta como la lee el estudiante', () => {
    expect(describeAnswer(choice, { kind: 'choice', optionId: 'b' })).toBe('Reserva de valor')
    expect(describeAnswer(number, { kind: 'number', text: '1200' })).toBe('$1,200')
    expect(describeAnswer(digital, { kind: 'truefalse', value: false })).toBe('Falso')
    expect(describeAnswer(cadena, { kind: 'order', ids: ['tono', 'sara', 'lucia'] })).toBe(
      '1. Libros por un balón; 2. Tortas por libros; 3. Balón por audífonos',
    )
    expect(
      describeAnswer(funciones, {
        kind: 'match',
        pairs: { intercambio: 'medida', medida: 'intercambio', reserva: 'reserva' },
      }),
    ).toBe('Pagas el camión: Unidad de medida; Comparas dos precios: Medio de intercambio; Guardas para diciembre: Reserva de valor')
    expect(describeAnswer(formula, { kind: 'fill', words: ['tasa', 'capital'] })).toBe('Interés = tasa × capital × tiempo')
  })
})

describe('answerText', () => {
  it('escribe la respuesta correcta de cada tipo', () => {
    expect(answerText(choice)).toBe('Reserva de valor')
    expect(answerText(number)).toBe('$70')
    expect(answerText({ ...number, unit: 'semanas', answer: 12 })).toBe('12 semanas')
    expect(answerText(digital)).toBe('Verdadero')
    expect(answerText(cadena)).toBe('1. Tortas por libros; 2. Libros por un balón; 3. Balón por audífonos')
    expect(answerText(funciones)).toBe(
      'Pagas el camión: Medio de intercambio; Comparas dos precios: Unidad de medida; Guardas para diciembre: Reserva de valor',
    )
    expect(answerText(formula)).toBe('Interés = capital × tasa × tiempo')
  })
})

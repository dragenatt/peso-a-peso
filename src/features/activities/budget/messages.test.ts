import { describe, expect, it } from 'vitest'
import { evaluateBudget, type BudgetScenario } from '../../../lib/budget'
import { budgetHeadline, describeFinding, weeksPhrase } from './messages'

const semana: BudgetScenario = {
  total: 200,
  categories: [
    { id: 'comida', label: 'Comida en la escuela', min: 75, dailyCost: 15, days: 5 },
    { id: 'transporte', label: 'Camión de regreso', min: 50 },
    { id: 'gustos', label: 'Salidas y gustos', target: { label: 'el cine con tus amigos', amount: 70 } },
    { id: 'ahorro', label: 'Ahorro', isSavings: true },
  ],
  goal: { label: 'los audífonos', amount: 600 },
}

const texts = (allocation: Record<string, number>) =>
  evaluateBudget(semana, allocation).findings.map((f) => describeFinding(f, semana))

describe('weeksPhrase', () => {
  it('traduce semanas a un plazo que se entiende', () => {
    expect(weeksPhrase(1)).toBe('1 semana')
    expect(weeksPhrase(6)).toBe('6 semanas')
    expect(weeksPhrase(12)).toBe('12 semanas (unos 3 meses)')
    expect(weeksPhrase(52)).toBe('52 semanas (casi un año)')
    expect(weeksPhrase(60)).toBe('60 semanas (más de un año)')
    expect(weeksPhrase(120)).toBe('120 semanas (más de 2 años)')
  })
})

describe('describeFinding', () => {
  it('explica cuántos días alcanza la comida', () => {
    expect(texts({ comida: 45, transporte: 50, gustos: 30, ahorro: 75 })[0]).toEqual({
      tone: 'warn',
      text: 'Comida en la escuela: con **$45** cubres 3 de 5 días. Te faltan **$30**.',
    })
  })

  it('muestra el costo de quedarse con casi nada de ahorro', () => {
    expect(texts({ comida: 75, transporte: 50, gustos: 70, ahorro: 5 })[0]).toEqual({
      tone: 'warn',
      text: 'Ahorras **$5** a la semana (3 % de tu dinero). A ese ritmo, llegas a los audífonos en 120 semanas (más de 2 años).',
    })
  })

  it('celebra un plan que llega pronto a la meta', () => {
    expect(texts({ comida: 75, transporte: 50, gustos: 0, ahorro: 75 })).toEqual([
      {
        tone: 'ok',
        text: 'Ahorras **$75** a la semana (38 % de tu dinero). A ese ritmo, llegas a los audífonos en 8 semanas (unos 2 meses).',
      },
      { tone: 'info', text: 'Te faltan **$70** para el cine con tus amigos.' },
      { tone: 'ok', text: 'Tu plan está completo: cubre lo necesario, ahorra y cada peso tiene destino.' },
    ])
  })
})

describe('budgetHeadline', () => {
  it('resume el estado del plan en una frase', () => {
    expect(budgetHeadline(semana, evaluateBudget(semana, { comida: 60, transporte: 50, gustos: 0, ahorro: 0 }))).toBe(
      'Tu plan todavía no cubre: comida en la escuela.',
    )
    expect(budgetHeadline(semana, evaluateBudget(semana, { comida: 75, transporte: 50, gustos: 0, ahorro: 0 }))).toBe(
      'Repartiste $125 de tus $200.',
    )
    expect(budgetHeadline(semana, evaluateBudget(semana, { comida: 75, transporte: 50, gustos: 25, ahorro: 50 }))).toBe(
      'Cada peso de tus $200 tiene destino.',
    )
  })
})

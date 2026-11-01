import { describe, expect, it } from 'vitest'
import {
  checkCriteria,
  clampAllocation,
  evaluateBudget,
  needShortfalls,
  totalAllocated,
  unassignedAmount,
  type BudgetScenario,
  type Criterion,
} from './budget'

// La semana de la lección «Tu primer presupuesto»: $200, comida y camión como necesidades.
const semana: BudgetScenario = {
  total: 200,
  categories: [
    { id: 'comida', label: 'Comida en la escuela', min: 75, dailyCost: 15, days: 5 },
    { id: 'transporte', label: 'Camión de regreso', min: 50, dailyCost: 10, days: 5 },
    { id: 'gustos', label: 'Salidas y gustos', target: { label: 'el cine con tus amigos', amount: 70 } },
    { id: 'ahorro', label: 'Ahorro', isSavings: true },
  ],
  goal: { label: 'audífonos', amount: 600 },
}

const codes = (scenario: BudgetScenario, allocation: Record<string, number>) =>
  evaluateBudget(scenario, allocation).findings.map((f) => f.code)

describe('totales', () => {
  it('suma lo asignado y calcula lo que queda sin destino', () => {
    const allocation = { comida: 75, transporte: 50, gustos: 30, ahorro: 20 }
    expect(totalAllocated(allocation)).toBe(175)
    expect(unassignedAmount(200, allocation)).toBe(25)
  })
})

describe('clampAllocation', () => {
  const lleno = { comida: 75, transporte: 50, gustos: 70, ahorro: 0 }

  it('no deja asignar más dinero del que queda', () => {
    expect(clampAllocation(200, lleno, 'ahorro', 20)).toBe(5)
    expect(clampAllocation(200, lleno, 'comida', 100)).toBe(80)
  })

  it('bajar una categoría siempre se permite', () => {
    expect(clampAllocation(200, lleno, 'gustos', 30)).toBe(30)
  })

  it('nunca baja de cero', () => {
    expect(clampAllocation(200, lleno, 'gustos', -10)).toBe(0)
  })
})

describe('needShortfalls', () => {
  it('dice cuánto falta y cuántos días alcanza', () => {
    const faltas = needShortfalls(semana.categories, { comida: 45, transporte: 50, gustos: 0, ahorro: 0 })
    expect(faltas).toEqual([
      { categoryId: 'comida', label: 'Comida en la escuela', missing: 30, daysCovered: 3, days: 5 },
    ])
  })

  it('sin faltantes cuando se cubren los mínimos', () => {
    expect(needShortfalls(semana.categories, { comida: 75, transporte: 50 })).toEqual([])
  })
})

describe('evaluateBudget', () => {
  it('plan equilibrado: necesidades cubiertas, ahorro y cada peso con destino', () => {
    const result = evaluateBudget(semana, { comida: 75, transporte: 50, gustos: 0, ahorro: 75 })
    expect(result.needsCovered).toBe(true)
    expect(result.unassigned).toBe(0)
    expect(result.saving).toBe(75)
    expect(result.savingRate).toBeCloseTo(0.375)
    expect(result.weeksToGoal).toBe(8)
    expect(result.findings.map((f) => f.code)).toEqual(['saving', 'target-missed', 'balanced'])
  })

  it('el cine cabe, pero el ahorro casi desaparece', () => {
    const result = evaluateBudget(semana, { comida: 75, transporte: 50, gustos: 70, ahorro: 5 })
    expect(result.weeksToGoal).toBe(120)
    expect(result.findings.map((f) => f.code)).toEqual(['saving', 'target-met', 'balanced'])
  })

  it('avisa primero lo que falta para las necesidades', () => {
    expect(codes(semana, { comida: 60, transporte: 50, gustos: 40, ahorro: 50 })).toEqual([
      'need-short',
      'saving',
      'target-missed',
    ])
  })

  it('señala el dinero sin destino y la falta de ahorro', () => {
    const result = evaluateBudget(semana, { comida: 75, transporte: 50, gustos: 55, ahorro: 0 })
    expect(result.findings[0]).toEqual({ code: 'unassigned', amount: 20 })
    expect(result.findings.map((f) => f.code)).toEqual(['unassigned', 'no-saving', 'target-missed'])
    expect(result.weeksToGoal).toBeNull()
  })

  it('sin categoría de ahorro no habla de ahorro', () => {
    const salida: BudgetScenario = {
      total: 100,
      categories: [
        { id: 'comida', label: 'Comida', min: 60 },
        { id: 'imprevistos', label: 'Imprevistos' },
      ],
    }
    expect(codes(salida, { comida: 60, imprevistos: 40 })).toEqual(['balanced'])
  })
})

describe('checkCriteria', () => {
  const criteria: Criterion[] = [
    { type: 'needs-covered', label: 'Cubre comida y camión' },
    { type: 'min', categoryId: 'ahorro', amount: 30, label: 'Ahorra al menos $30' },
    { type: 'no-unassigned', label: 'Cada peso tiene destino' },
    { type: 'goal-within', weeks: 8, label: 'Llega a tu meta en 8 semanas o menos' },
  ]

  it('marca cada objetivo cumplido o pendiente', () => {
    const met = checkCriteria(semana, criteria, { comida: 75, transporte: 50, gustos: 35, ahorro: 40 })
    expect(met.map((m) => m.met)).toEqual([true, true, true, false]) // 600 / 40 = 15 semanas
  })

  it('cumple todo con un plan de $75 de ahorro', () => {
    const met = checkCriteria(semana, criteria, { comida: 75, transporte: 50, gustos: 0, ahorro: 75 })
    expect(met.every((m) => m.met)).toBe(true)
  })
})

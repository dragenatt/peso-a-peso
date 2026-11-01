import { weeksToGoal } from './savings'

export interface BudgetCategory {
  id: string
  label: string
  /** Mínimo indispensable. Las categorías con mínimo son necesidades. */
  min?: number
  /** Costo por día y número de días, para decir cuántos días alcanza el dinero. */
  dailyCost?: number
  days?: number
  /** Algo concreto que se quiere pagar con esta categoría (por ejemplo, el cine). */
  target?: { label: string; amount: number }
  /** Es el ahorro hacia la meta del escenario. */
  isSavings?: boolean
  /** Pista breve para decidir, si el mínimo o la meta no lo dicen ya. */
  hint?: string
}

export interface BudgetScenario {
  /** Dinero disponible en el periodo (la semana, la salida…). */
  total: number
  categories: BudgetCategory[]
  /** Meta de ahorro, si el escenario tiene una. */
  goal?: { label: string; amount: number }
}

/** Pesos asignados a cada categoría, por id. */
export type Allocation = Record<string, number>

export interface Shortfall {
  categoryId: string
  label: string
  missing: number
  daysCovered?: number
  days?: number
}

export type BudgetFinding =
  | { code: 'need-short'; shortfall: Shortfall }
  | { code: 'unassigned'; amount: number }
  | { code: 'no-saving' }
  | { code: 'saving'; amount: number; rate: number; weeksToGoal: number | null }
  | { code: 'target-met'; categoryId: string; label: string; amount: number }
  | { code: 'target-missed'; categoryId: string; label: string; amount: number; missing: number }
  | { code: 'balanced' }

export interface BudgetEvaluation {
  allocated: number
  unassigned: number
  needsCovered: boolean
  shortfalls: Shortfall[]
  /** Pesos destinados al ahorro (0 si el escenario no tiene categoría de ahorro). */
  saving: number
  /** Proporción del total que se ahorra, de 0 a 1. */
  savingRate: number
  weeksToGoal: number | null
  /** Hallazgos en orden de importancia: primero lo que falta para las necesidades. */
  findings: BudgetFinding[]
}

export type Criterion =
  | { type: 'needs-covered'; label: string }
  | { type: 'min'; categoryId: string; amount: number; label: string }
  | { type: 'no-unassigned'; label: string }
  | { type: 'goal-within'; weeks: number; label: string }

const valueOf = (allocation: Allocation, id: string) => allocation[id] ?? 0

export function totalAllocated(allocation: Allocation): number {
  return Object.values(allocation).reduce((sum, value) => sum + value, 0)
}

export function unassignedAmount(total: number, allocation: Allocation): number {
  return total - totalAllocated(allocation)
}

/**
 * Valor permitido para una categoría: nunca más de lo que ya tiene más lo que
 * queda sin asignar, y nunca menos de cero. Para subir una categoría hay que
 * bajar otra: así se ve el costo de oportunidad.
 */
export function clampAllocation(
  total: number,
  allocation: Allocation,
  categoryId: string,
  requested: number,
): number {
  const available = valueOf(allocation, categoryId) + unassignedAmount(total, allocation)
  return Math.max(0, Math.min(requested, available))
}

export function needShortfalls(categories: BudgetCategory[], allocation: Allocation): Shortfall[] {
  const shortfalls: Shortfall[] = []
  for (const category of categories) {
    if (category.min === undefined) continue
    const value = valueOf(allocation, category.id)
    if (value >= category.min) continue
    const shortfall: Shortfall = {
      categoryId: category.id,
      label: category.label,
      missing: category.min - value,
    }
    if (category.dailyCost && category.days) {
      shortfall.daysCovered = Math.min(category.days, Math.floor(value / category.dailyCost))
      shortfall.days = category.days
    }
    shortfalls.push(shortfall)
  }
  return shortfalls
}

export function evaluateBudget(scenario: BudgetScenario, allocation: Allocation): BudgetEvaluation {
  const allocated = totalAllocated(allocation)
  const unassigned = scenario.total - allocated
  const shortfalls = needShortfalls(scenario.categories, allocation)
  const savingsCategory = scenario.categories.find((c) => c.isSavings)
  const saving = savingsCategory ? valueOf(allocation, savingsCategory.id) : 0
  const savingRate = scenario.total > 0 ? saving / scenario.total : 0
  const weeks = scenario.goal ? weeksToGoal(scenario.goal.amount, saving) : null

  const findings: BudgetFinding[] = shortfalls.map((shortfall) => ({ code: 'need-short', shortfall }))

  if (unassigned > 0) findings.push({ code: 'unassigned', amount: unassigned })

  if (savingsCategory) {
    findings.push(
      saving > 0 ? { code: 'saving', amount: saving, rate: savingRate, weeksToGoal: weeks } : { code: 'no-saving' },
    )
  }

  for (const category of scenario.categories) {
    if (!category.target) continue
    const value = valueOf(allocation, category.id)
    const { label, amount } = category.target
    findings.push(
      value >= amount
        ? { code: 'target-met', categoryId: category.id, label, amount }
        : { code: 'target-missed', categoryId: category.id, label, amount, missing: amount - value },
    )
  }

  const needsCovered = shortfalls.length === 0
  if (needsCovered && unassigned === 0 && (!savingsCategory || saving > 0)) {
    findings.push({ code: 'balanced' })
  }

  return {
    allocated,
    unassigned,
    needsCovered,
    shortfalls,
    saving,
    savingRate,
    weeksToGoal: weeks,
    findings,
  }
}

export function checkCriteria(
  scenario: BudgetScenario,
  criteria: Criterion[],
  allocation: Allocation,
): { criterion: Criterion; met: boolean }[] {
  const evaluation = evaluateBudget(scenario, allocation)
  return criteria.map((criterion) => {
    switch (criterion.type) {
      case 'needs-covered':
        return { criterion, met: evaluation.needsCovered }
      case 'min':
        return { criterion, met: valueOf(allocation, criterion.categoryId) >= criterion.amount }
      case 'no-unassigned':
        return { criterion, met: evaluation.unassigned === 0 }
      case 'goal-within':
        return {
          criterion,
          met: evaluation.weeksToGoal !== null && evaluation.weeksToGoal <= criterion.weeks,
        }
    }
  })
}

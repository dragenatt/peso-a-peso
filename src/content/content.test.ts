import { describe, expect, it } from 'vitest'
import { shortestTradePath } from '../lib/barter'
import { checkCriteria, totalAllocated, type Allocation, type BudgetScenario } from '../lib/budget'
import { balance } from '../lib/ledger'
import { weeksToGoal } from '../lib/savings'
import { findLesson, nivel1 } from './curriculum'
import { challenges } from './practica/retos'
import type { ActivityConfig, Challenge, Lesson, StepKind } from './types'

const lessons = nivel1.units.flatMap((unit) => unit.lessons).filter((entry): entry is Lesson => entry.kind === 'lesson')
const STEP_ORDER: StepKind[] = ['situation', 'idea', 'example', 'activity', 'quiz']

/** Orden de categorías validado para daltonismo (ver tokens.css). */
const CATEGORY_ORDER = ['comida', 'transporte', 'gustos', 'imprevistos', 'regalo', 'ahorro']

const activityOf = <T extends ActivityConfig['type']>(lessonId: string, type: T) => {
  const step = findLesson(lessonId)?.lesson.steps.find((s) => s.kind === 'activity')
  if (step?.kind !== 'activity' || step.activity.type !== type) throw new Error(`Falta la actividad ${type}`)
  return step.activity as Extract<ActivityConfig, { type: T }>
}

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out))
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => collectStrings(v, out))
  return out
}

function checkScenario(scenario: BudgetScenario, initial: Allocation) {
  const ids = scenario.categories.map((c) => c.id)
  expect(new Set(ids).size).toBe(ids.length)
  const positions = ids.map((id) => CATEGORY_ORDER.indexOf(id))
  expect(positions.every((p) => p >= 0)).toBe(true)
  expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  expect(Object.keys(initial).sort()).toEqual([...ids].sort())
  expect(totalAllocated(initial)).toBeLessThanOrEqual(scenario.total)
  const mins = scenario.categories.reduce((sum, c) => sum + (c.min ?? 0), 0)
  expect(mins).toBeLessThanOrEqual(scenario.total)
}

/** Construye el plan más austero que cumple los objetivos y reparte lo que sobre. */
function minimalPlan(challenge: Challenge): Allocation {
  const { scenario, criteria } = challenge
  const plan: Allocation = Object.fromEntries(scenario.categories.map((c) => [c.id, c.min ?? 0]))
  for (const criterion of criteria) {
    if (criterion.type === 'min') plan[criterion.categoryId] = Math.max(plan[criterion.categoryId], criterion.amount)
    if (criterion.type === 'goal-within' && scenario.goal) {
      const savings = scenario.categories.find((c) => c.isSavings)!
      plan[savings.id] = Math.max(plan[savings.id], Math.ceil(scenario.goal.amount / criterion.weeks))
    }
  }
  const last = scenario.categories[scenario.categories.length - 1].id
  plan[last] += scenario.total - totalAllocated(plan)
  return plan
}

describe('plan de estudios', () => {
  it('no repite identificadores', () => {
    const ids = nivel1.units.flatMap((unit) => unit.lessons.map((entry) => entry.id))
    expect(new Set(ids).size).toBe(ids.length)
    expect(new Set(challenges.map((c) => c.id)).size).toBe(challenges.length)
  })

  it('la Unidad 1 tiene sus cinco lecciones disponibles', () => {
    expect(lessons.map((l) => l.id)).toEqual([
      'que-es-el-dinero',
      'necesidades-y-deseos',
      'ingresos-y-gastos',
      'que-es-el-ahorro',
      'tu-primer-presupuesto',
    ])
  })
})

describe.each(lessons.map((lesson) => [lesson.title, lesson] as const))('%s', (_, lesson) => {
  it('sigue la secuencia situación → idea → ejemplo → actividad → comprobación', () => {
    expect(lesson.steps.map((s) => s.kind)).toEqual(STEP_ORDER)
  })

  it('tiene objetivo, duración razonable y un resumen de dos a cuatro ideas', () => {
    expect(lesson.goal.length).toBeGreaterThan(10)
    expect(lesson.minutes).toBeGreaterThanOrEqual(3)
    expect(lesson.minutes).toBeLessThanOrEqual(12)
    expect(lesson.summary.length).toBeGreaterThanOrEqual(2)
    expect(lesson.summary.length).toBeLessThanOrEqual(4)
  })

  it('cada pregunta tiene una sola respuesta correcta y explica todas las opciones', () => {
    const quiz = lesson.steps.find((s) => s.kind === 'quiz')!
    if (quiz.kind !== 'quiz') throw new Error('sin comprobación')
    expect(quiz.questions.length).toBeGreaterThanOrEqual(3)
    for (const question of quiz.questions) {
      if (question.kind === 'choice') {
        expect(question.options.length).toBeGreaterThanOrEqual(2)
        expect(question.options.filter((o) => o.correct)).toHaveLength(1)
        expect(new Set(question.options.map((o) => o.id)).size).toBe(question.options.length)
        expect(question.options.every((o) => o.feedback.length > 10)).toBe(true)
      } else {
        expect(Number.isFinite(question.answer) && question.answer >= 0).toBe(true)
        expect(question.explanation.length).toBeGreaterThan(5)
      }
    }
  })

  it('la predicción tiene una respuesta válida', () => {
    const situation = lesson.steps[0]
    if (situation.kind !== 'situation' || !situation.prediction) return
    const { options, answerId } = situation.prediction
    expect(options.map((o) => o.id)).toContain(answerId)
  })

  it('el texto enriquecido está bien cerrado', () => {
    for (const text of collectStrings(lesson)) {
      expect(text.split('**').length % 2, text).toBe(1)
      expect(text.split('==').length % 2, text).toBe(1)
    }
  })
})

describe('las cifras de las historias cuadran', () => {
  it('el trueque necesita exactamente tres intercambios', () => {
    const barter = activityOf('que-es-el-dinero', 'barter')
    expect(shortestTradePath(barter.start, barter.goal, barter.traders)).toHaveLength(3)
  })

  it('las necesidades de Diego suman $120 de sus $300', () => {
    const sort = activityOf('necesidades-y-deseos', 'sort')
    const needs = sort.items.filter((i) => i.category === 'necesidad').reduce((sum, i) => sum + i.price, 0)
    expect(needs).toBe(120)
    expect(sort.items.every((i) => sort.categories.some((c) => c.id === i.category))).toBe(true)
  })

  it('a Valeria le quedan $15 y sus gastos hormiga suman $125', () => {
    const ledger = activityOf('ingresos-y-gastos', 'ledger')
    expect(balance(ledger.movements)).toBe(15)
    const ants = ledger.movements.filter((m) => m.ant).reduce((sum, m) => sum + m.amount, 0)
    expect(ants).toBe(125)
    expect(ledger.movements.every((m) => ledger.days.includes(m.day))).toBe(true)
  })

  it('Sofía tarda 12 semanas con $50, como dice la predicción', () => {
    const savings = activityOf('que-es-el-ahorro', 'savings-goal')
    expect(weeksToGoal(savings.goal.amount, savings.initial)).toBe(12)
    expect(savings.initial).toBeGreaterThanOrEqual(savings.min)
    expect(savings.initial).toBeLessThanOrEqual(savings.max)
  })

  it('el presupuesto de la lección es válido', () => {
    const budget = activityOf('tu-primer-presupuesto', 'budget')
    checkScenario(budget.scenario, budget.initial)
  })
})

describe.each(challenges.map((c) => [c.title, c] as const))('Reto «%s»', (_, challenge) => {
  it('tiene un escenario válido y una lección relacionada que existe', () => {
    checkScenario(challenge.scenario, challenge.initial)
    expect(findLesson(challenge.relatedLessonId)).not.toBeNull()
  })

  it('se puede lograr', () => {
    const plan = minimalPlan(challenge)
    expect(totalAllocated(plan)).toBe(challenge.scenario.total)
    expect(checkCriteria(challenge.scenario, challenge.criteria, plan).every((c) => c.met)).toBe(true)
  })

  it('no se logra sin hacer nada', () => {
    expect(checkCriteria(challenge.scenario, challenge.criteria, challenge.initial).every((c) => c.met)).toBe(false)
  })
})

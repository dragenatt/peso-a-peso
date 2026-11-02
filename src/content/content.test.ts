import { describe, expect, it } from 'vitest'
import { bankYear } from '../lib/bank'
import { shortestTradePath } from '../lib/barter'
import { checkCriteria, totalAllocated, type Allocation, type BudgetScenario } from '../lib/budget'
import { priceAfter } from '../lib/inflation'
import { simpleInterest } from '../lib/interest'
import { balance } from '../lib/ledger'
import { roundCents } from '../lib/money'
import { weeksToGoal } from '../lib/savings'
import { findLesson, nivel1 } from './curriculum'
import { sources } from './fuentes'
import { challenges } from './practica/retos'
import type { ActivityConfig, Challenge, Lesson, Step, StepKind } from './types'

const lessons = nivel1.units.flatMap((unit) => unit.lessons).filter((entry): entry is Lesson => entry.kind === 'lesson')
const STEP_ORDER: StepKind[] = ['situation', 'idea', 'example', 'activity', 'quiz']

/** Orden de categorías validado para daltonismo (ver tokens.css). */
const CATEGORY_ORDER = ['comida', 'transporte', 'gustos', 'imprevistos', 'regalo', 'ahorro']

const activityOf = <T extends ActivityConfig['type']>(lessonId: string, type: T) => {
  const step = findLesson(lessonId)?.lesson.steps.find((s) => s.kind === 'activity')
  if (step?.kind !== 'activity' || step.activity.type !== type) throw new Error(`Falta la actividad ${type}`)
  return step.activity as Extract<ActivityConfig, { type: T }>
}

const stepOf = <K extends StepKind>(lessonId: string, kind: K) => {
  const step = findLesson(lessonId)?.lesson.steps.find((s) => s.kind === kind)
  if (!step) throw new Error(`Falta el paso ${kind} en ${lessonId}`)
  return step as Extract<Step, { kind: K }>
}

const numberAnswer = (lessonId: string, questionId: string) => {
  const question = stepOf(lessonId, 'quiz').questions.find((q) => q.id === questionId)
  if (question?.kind !== 'number') throw new Error(`Falta la pregunta numérica ${questionId}`)
  return question.answer
}

/** Las cifras reales de México solo vienen de INEGI, Banxico o CONDUSEF (o de otra página oficial gob.mx). */
const OFFICIAL_SITE = /^https:\/\/([a-z]+\.)?(inegi\.org\.mx|banxico\.org\.mx|condusef\.gob\.mx|gob\.mx)\//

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

  it('las unidades 1 y 2 tienen todas sus lecciones disponibles', () => {
    const available = (unitId: string) =>
      nivel1.units.find((unit) => unit.id === unitId)?.lessons.map((entry) => `${entry.kind}:${entry.id}`)
    expect(available('el-dinero-y-tu')).toEqual([
      'lesson:que-es-el-dinero',
      'lesson:necesidades-y-deseos',
      'lesson:ingresos-y-gastos',
      'lesson:que-es-el-ahorro',
      'lesson:tu-primer-presupuesto',
    ])
    expect(available('el-dinero-en-el-mundo')).toEqual([
      'lesson:que-son-los-bancos',
      'lesson:introduccion-a-los-intereses',
      'lesson:inflacion',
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

  it('la cifra y el % van con espacio duro, para que no se separen en dos renglones', () => {
    for (const text of collectStrings(lesson)) expect(text, text).not.toMatch(/\d ?%/)
  })

  it('cada porcentaje dice de dónde sale: fuente oficial o aviso de cifra de ejemplo', () => {
    // Las preguntas de «Comprueba» son ejercicios: sus cifras son hipotéticas por definición.
    for (const step of lesson.steps) {
      if (step.kind === 'quiz' || !collectStrings(step).some((text) => /\d %/.test(text))) continue
      expect(Boolean(step.sources?.length || step.fictional), `${lesson.id}, paso ${step.kind}`).toBe(true)
    }
  })

  it('sus fuentes son las registradas en fuentes.ts', () => {
    const registered = Object.values(sources)
    for (const step of lesson.steps) {
      if (step.kind === 'quiz') continue
      for (const source of step.sources ?? []) expect(registered).toContain(source)
    }
  })
})

describe('fuentes oficiales', () => {
  it.each(Object.entries(sources))('%s: es de un sitio oficial, con liga y fecha', (_, source) => {
    expect(source.url).toMatch(OFFICIAL_SITE)
    expect(source.date).toMatch(/(publicado|consultado) el \d{1,2} de [a-z]+ de 20\d\d/)
    expect(source.label.length).toBeGreaterThan(10)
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

  it('las cuentas del banco del ejemplo salen de la misma fórmula que la actividad', () => {
    const bank = activityOf('que-son-los-bancos', 'bank')
    const year = bankYear(bank.deposits, 6000, bank.depositRate, bank.loanRate)
    const rows = stepOf('que-son-los-bancos', 'example').rows ?? []
    expect(rows.map((row) => row.amount)).toEqual([year.earned, year.paid, year.margin])
    expect(year.cash).toBe(4000) // «le quedan $4,000 para quienes quieran retirar»
  })

  it('en el banco de la colonia no conviene prestar nada ni prestarlo todo', () => {
    const bank = activityOf('que-son-los-bancos', 'bank')
    const at = (lent: number) => bankYear(bank.deposits, lent, bank.depositRate, bank.loanRate)
    expect(at(bank.initial).margin).toBeLessThan(0)
    expect(at(bank.deposits).cash).toBeLessThan(bank.withdrawals)
    const choices = Array.from({ length: bank.deposits / bank.step + 1 }, (_, i) => i * bank.step)
    expect(choices.some((lent) => at(lent).margin > 0 && at(lent).cash >= bank.withdrawals)).toBe(true)
  })

  it('Ximena termina con $2,600 en 3 años, como dice la predicción', () => {
    const account = activityOf('introduccion-a-los-intereses', 'interest')
    expect(account.principal + simpleInterest(account.principal, account.rate, 3)).toBe(2600)
    expect(stepOf('introduccion-a-los-intereses', 'situation').prediction?.answerId).toBe('2600')
    // Empieza antes de los 3 años: para comprobar su predicción, el estudiante mueve el control.
    expect(account.years.initial).toBeLessThan(3)
  })

  it('los ejemplos y las preguntas de intereses están bien calculados', () => {
    expect(simpleInterest(1000, 10, 2)).toBe(200) // Andrés: «Gana $200»
    expect(simpleInterest(1000, 5, 6)).toBe(300) // su hermana: «Paga $300»
    expect(simpleInterest(100, 5, 12)).toBe(60) // «5 % al mes son $60 por cada $100 en un año»
    expect(numberAnswer('introduccion-a-los-intereses', 'deposito')).toBe(simpleInterest(1500, 8, 2))
    expect(numberAnswer('introduccion-a-los-intereses', 'prestamo')).toBe(simpleInterest(1000, 5, 12))
  })

  it('la canasta suma $100 y sus inflaciones son las que citan las fuentes', () => {
    const basket = activityOf('inflacion', 'inflation')
    expect(basket.basket.reduce((sum, item) => sum + item.price, 0)).toBe(basket.money)
    expect(basket.rates.map((r) => r.id)).toContain(basket.initialRate)
    expect(basket.rates.map((r) => [r.id, r.rate])).toEqual([
      ['meta', 3], // Banxico
      ['sep-2026', 3.45], // INEGI, septiembre de 2026
      ['ago-2022', 8.7], // INEGI, agosto de 2022
    ])
    expect(basket.rates.every((r) => Number.parseFloat(r.label) === r.rate)).toBe(true)
    expect(collectStrings(stepOf('inflacion', 'idea')).join(' ')).toContain('3.45 %')
  })

  it('el año de inflación del ejemplo y la pregunta del cine están bien calculados', () => {
    expect(priceAfter(100, 3.45, 1)).toBe(103.45) // $100 → $103.45: en la alcancía faltan $3.45
    expect(roundCents(106 - 103.45)).toBe(2.55) // con la cuenta de 6 %, «te sobran $2.55»
    expect(numberAnswer('inflacion', 'cine')).toBe(priceAfter(80, 10, 1))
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

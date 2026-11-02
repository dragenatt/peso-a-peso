import { describe, expect, it } from 'vitest'
import { bankYear } from '../lib/bank'
import { shortestTradePath } from '../lib/barter'
import { checkCriteria, totalAllocated, type Allocation, type BudgetScenario } from '../lib/budget'
import { priceAfter } from '../lib/inflation'
import { balancesByPeriod, simpleInterest } from '../lib/interest'
import { afterYear, portfolioAfterYear } from '../lib/investing'
import { balance, sumExpenses, sumIncome } from '../lib/ledger'
import { formatMoney, formatPrice, roundCents } from '../lib/money'
import { accumulate, weeksToGoal } from '../lib/savings'
import { bestOffer, buyFor, unitPrice } from '../lib/shopping'
import { BLANK } from '../features/quiz/answers'
import { findLesson, nivel1 } from './curriculum'
import { sources } from './fuentes'
import { challenges } from './practica/retos'
import type { ActivityConfig, Challenge, Lesson, Question, Step, StepKind, Visual } from './types'

const lessons = nivel1.units.flatMap((unit) => unit.lessons).filter((entry): entry is Lesson => entry.kind === 'lesson')
const STEP_ORDER: StepKind[] = ['situation', 'idea', 'example', 'activity', 'quiz']

/** Palabras que lee el estudiante; las marcas de negritas y marcatextos no cuentan. */
const words = (...texts: (string | undefined)[]) =>
  texts.reduce((sum, text) => sum + (text ?? '').replace(/\*\*|==/g, '').split(/\s+/).filter(Boolean).length, 0)

const unique = (values: string[]) => new Set(values).size === values.length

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

const questionOf = <K extends Question['kind']>(lessonId: string, questionId: string, kind: K) => {
  const question = stepOf(lessonId, 'quiz').questions.find((q) => q.id === questionId)
  if (question?.kind !== kind) throw new Error(`Falta la pregunta ${questionId} de tipo ${kind}`)
  return question as Extract<Question, { kind: K }>
}

const correctOption = (lessonId: string, questionId: string) =>
  questionOf(lessonId, questionId, 'choice').options.find((o) => o.correct)?.id

const visualOf = <T extends Visual['type']>(lessonId: string, type: T) => {
  const visual = stepOf(lessonId, 'idea').visual
  if (visual?.type !== type) throw new Error(`Falta la gráfica ${type} en «La idea» de ${lessonId}`)
  return visual as Extract<Visual, { type: T }>
}

const textOf = (lessonId: string, kind: StepKind) => collectStrings(stepOf(lessonId, kind)).join(' ')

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

  it('las tres unidades del Nivel 1 tienen todas sus lecciones disponibles', () => {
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
    expect(available('decidir-con-cabeza')).toEqual(['lesson:consumo-responsable', 'lesson:riesgo-e-inversiones'])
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

  it('cada pregunta está bien armada: una sola respuesta correcta y su explicación', () => {
    const quiz = lesson.steps.find((s) => s.kind === 'quiz')!
    if (quiz.kind !== 'quiz') throw new Error('sin comprobación')
    expect(quiz.questions.length).toBeGreaterThanOrEqual(3)
    expect(unique(quiz.questions.map((q) => q.id))).toBe(true)
    for (const question of quiz.questions) {
      switch (question.kind) {
        case 'choice':
          expect(question.options.length).toBeGreaterThanOrEqual(2)
          expect(question.options.filter((o) => o.correct)).toHaveLength(1)
          expect(unique(question.options.map((o) => o.id))).toBe(true)
          expect(question.options.every((o) => o.feedback.length > 10)).toBe(true)
          break
        case 'number':
          expect(Number.isFinite(question.answer) && question.answer >= 0).toBe(true)
          expect(question.explanation.length).toBeGreaterThan(5)
          break
        case 'truefalse':
          expect(question.explanation.length, question.id).toBeGreaterThan(10)
          break
        case 'order':
          // Con dos pasos, revolver solo los invierte: se adivina.
          expect(question.items.length, question.id).toBeGreaterThanOrEqual(3)
          expect(unique(question.items.map((i) => i.id)) && unique(question.items.map((i) => i.label))).toBe(true)
          expect(question.explanation.length, question.id).toBeGreaterThan(10)
          break
        case 'match':
          expect(question.pairs.length, question.id).toBeGreaterThanOrEqual(3)
          for (const side of ['id', 'left', 'right'] as const) {
            expect(unique(question.pairs.map((p) => p[side])), `${question.id}: ${side}`).toBe(true)
          }
          expect(question.explanation.length, question.id).toBeGreaterThan(10)
          break
        case 'fill':
          expect(question.sentence.split(BLANK).length - 1, question.id).toBe(question.answers.length)
          expect(unique([...question.answers, ...question.distractors]), question.id).toBe(true)
          expect(question.distractors.length, question.id).toBeGreaterThanOrEqual(1)
          expect(question.explanation.length, question.id).toBeGreaterThan(10)
          break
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

describe.each(lessons.map((lesson) => lesson.id))('Formato ligero: %s', (lessonId) => {
  const step = <K extends StepKind>(kind: K) => stepOf(lessonId, kind)

  it('cada pantalla de lectura se lee de un vistazo', () => {
    const situation = step('situation')
    const prediction = situation.prediction
    expect(words(...situation.body, prediction?.question, ...(prediction?.options.map((o) => o.label) ?? [])), 'Situación').toBeLessThanOrEqual(75)
    const idea = step('idea')
    const points = idea.points?.flatMap((p) => [p.title, p.text]) ?? []
    expect(words(...idea.body, idea.pointsTitle, ...points, idea.keyTerm?.term, idea.keyTerm?.definition), 'La idea').toBeLessThanOrEqual(70)
    const example = step('example')
    const cases = example.cases?.flatMap((c) => [c.text, c.verdict]) ?? []
    const rows = example.rows?.flatMap((r) => [r.label, r.note]) ?? []
    expect(words(example.intro, ...cases, ...rows, example.takeaway), 'En tu vida').toBeLessThanOrEqual(70)
    const activity = step('activity')
    expect(words(activity.instructions), 'Instrucciones').toBeLessThanOrEqual(35)
    expect(words(activity.activity.insight), 'Explicación de la actividad').toBeLessThanOrEqual(60)
  })

  it('las preguntas y sus explicaciones son cortas', () => {
    for (const question of step('quiz').questions) {
      expect(words(question.prompt), question.id).toBeLessThanOrEqual(35)
      const pieces =
        question.kind === 'choice'
          ? question.options.map((o) => o.label)
          : question.kind === 'order'
            ? question.items.map((i) => i.label)
            : question.kind === 'match'
              ? question.pairs.flatMap((p) => [p.left, p.right])
              : question.kind === 'fill'
                ? [...question.answers, ...question.distractors]
                : []
      for (const piece of pieces) expect(words(piece), `${question.id}: ${piece}`).toBeLessThanOrEqual(15)
      const explanations = question.kind === 'choice' ? question.options.map((o) => o.feedback) : [question.explanation]
      for (const text of explanations) expect(words(text), `${question.id}: ${text}`).toBeLessThanOrEqual(30)
    }
  })

  it('«La idea» tiene una gráfica y «Comprueba» mezcla tipos de pregunta', () => {
    expect(step('idea').visual).toBeDefined()
    expect(new Set(step('quiz').questions.map((q) => q.kind)).size).toBeGreaterThanOrEqual(2)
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

  it('la cadena de trueques de «Comprueba» es la que se resuelve en la actividad', () => {
    const barter = activityOf('que-es-el-dinero', 'barter')
    const path = shortestTradePath(barter.start, barter.goal, barter.traders) ?? []
    const nameOf = (id: string) => barter.traders.find((t) => t.id === id)?.name
    expect(questionOf('que-es-el-dinero', 'cadena', 'order').items.map((item) => item.id)).toEqual(path)
    const flow = questionOf('que-es-el-dinero', 'trueque', 'choice').visual
    if (flow?.type !== 'flow') throw new Error('Falta la gráfica de trueque contra dinero')
    const [trueque, dinero] = flow.rows
    expect(trueque.steps.slice(1).map((s) => s.via)).toEqual(path.map((id) => `con ${nameOf(id)}`))
    expect(dinero.steps.map((s) => s.label)).toEqual([formatMoney(barter.price), trueque.steps.at(-1)?.label])
    expect(dinero.steps[1].via).toBe(`con ${nameOf(path[path.length - 1])}`)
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

  it('la gráfica de Valeria suma lo que entró, lo que salió y lo que le queda', () => {
    const { movements } = activityOf('ingresos-y-gastos', 'ledger')
    const bars = visualOf('ingresos-y-gastos', 'bars')
    expect(bars.bars.map((bar) => bar.value)).toEqual([sumIncome(movements), sumExpenses(movements), balance(movements)])
  })

  it('en un mes, Paola junta más ahorrando primero que Andrés con lo que le sobra', () => {
    const bars = visualOf('que-es-el-ahorro', 'bars')
    expect(bars.bars.map((bar) => bar.value)).toEqual([30 * 2, accumulate(50, 4)[3]]) // $30 dos semanas; $50 cuatro semanas
    const verdicts = stepOf('que-es-el-ahorro', 'example').cases?.map((c) => c.verdict)
    expect(verdicts).toEqual([400 / 50, 900 / 100, 150 / 30].map((weeks) => `${weeks} semanas`))
    expect([weeksToGoal(400, 50), weeksToGoal(900, 100), weeksToGoal(150, 30)]).toEqual([8, 9, 5])
  })

  it('el billete de la idea del presupuesto reparte $200 y respeta los mínimos', () => {
    const bill = visualOf('tu-primer-presupuesto', 'bill')
    const scenario = activityOf('tu-primer-presupuesto', 'budget').scenario
    expect(bill.parts.reduce((sum, part) => sum + part.amount, 0)).toBe(bill.total)
    expect(bill.total).toBe(scenario.total)
    const positions = bill.parts.map((part) => CATEGORY_ORDER.indexOf(part.category))
    expect(positions.every((p) => p >= 0) && positions.every((p, i) => i === 0 || p > positions[i - 1])).toBe(true)
    for (const category of scenario.categories) {
      const part = bill.parts.find((p) => p.category === category.id)
      expect(part?.amount ?? 0, category.id).toBeGreaterThanOrEqual(category.min ?? 0)
    }
  })

  it('las respuestas numéricas de la Unidad 1 están bien calculadas', () => {
    expect(numberAnswer('ingresos-y-gastos', 'saldo-semana')).toBe(200 + 50 - 180)
    expect(numberAnswer('ingresos-y-gastos', 'refresco-mes')).toBe(20 * 5 * 4)
    expect(numberAnswer('que-es-el-ahorro', 'balon')).toBe(weeksToGoal(450, 75))
    expect(numberAnswer('que-es-el-ahorro', 'sofia-10-semanas')).toBe(accumulate(60, 10)[9])
    expect(numberAnswer('tu-primer-presupuesto', 'para-gustos')).toBe(250 - 100 - 60 - 50)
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

  it('la gráfica de intereses crece lo mismo cada año, como Andrés en el ejemplo', () => {
    const bars = visualOf('introduccion-a-los-intereses', 'bars')
    expect(bars.bars.map((bar) => bar.value)).toEqual([1000, ...balancesByPeriod(1000, 10, 2)])
    expect(bars.reference?.value).toBe(1000) // en la alcancía no crece
  })

  it('la gráfica de la leche compara el precio de cada litro', () => {
    const bars = visualOf('consumo-responsable', 'bars')
    expect(bars.bars.map((bar) => bar.value)).toEqual([unitPrice(28, 1), unitPrice(50, 2)])
    expect(bars.bars.filter((bar) => bar.highlight).map((bar) => bar.value)).toEqual([Math.min(...bars.bars.map((b) => b.value))])
  })

  it('los rangos de la idea de riesgo son el peor y el mejor año de cada opción de la actividad', () => {
    const { options } = activityOf('riesgo-e-inversiones', 'risk')
    const range = visualOf('riesgo-e-inversiones', 'range')
    expect(range.rows.map((row) => [row.min, row.max])).toEqual(options.map((o) => [o.returns.malo, o.returns.bueno]))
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
    // La gráfica de «La idea» usa las mismas inflaciones reales, con sus fuentes al pie.
    expect(visualOf('inflacion', 'bars').bars.map((bar) => bar.value)).toEqual(basket.rates.map((r) => r.rate))
    expect(stepOf('inflacion', 'idea').sources).toEqual([sources.inflationTarget, sources.inflationSep2026, sources.inflationAug2022])
  })

  it('el año de inflación del ejemplo y la pregunta del cine están bien calculados', () => {
    expect(priceAfter(100, 3.45, 1)).toBe(103.45) // $100 → $103.45: en la alcancía faltan $3.45
    expect(roundCents(106 - 103.45)).toBe(2.55) // con la cuenta de 6 %, «te sobran $2.55»
    expect(numberAnswer('inflacion', 'cine')).toBe(priceAfter(80, 10, 1))
  })

  it('las galletas del ejemplo salen en $6, $5 y $4 cada una', () => {
    expect(unitPrice(24, 4)).toBe(6) // paquete chico
    expect(unitPrice(50, 10)).toBe(5) // paquete grande
    expect(unitPrice(2 * 24, 3 * 4)).toBe(4) // 3×2 en paquetes chicos: 12 galletas por $48
    const verdicts = stepOf('consumo-responsable', 'example').cases?.map((c) => c.verdict)
    expect(verdicts).toEqual(['$6 cada una', '$5 cada una', '$4 cada una'])
  })

  it('el 3×2 de Fernanda: cada yogur sale en $10, pero el que se toma le cuesta $30', () => {
    const yogur = activityOf('consumo-responsable', 'compare').rounds.find((r) => r.id === 'yogur')
    const suelto = yogur?.options.find((o) => o.id === 'suelto')
    const promo = yogur?.options.find((o) => o.id === 'promo')
    if (!yogur?.uses || !suelto || !promo) throw new Error('Falta la compra del yogur')
    expect(suelto.price).toBe(15)
    expect(promo).toMatchObject({ price: 2 * suelto.price, quantity: 3 }) // te llevas 3 y pagas 2
    expect(unitPrice(promo.price, promo.quantity)).toBe(10)
    expect(buyFor(promo, yogur.uses)).toEqual({ paid: 30, leftover: 2, perUse: 30 })
    const situation = textOf('consumo-responsable', 'situation')
    for (const amount of ['$15', '$10', '$30']) expect(situation).toContain(`**${amount}**`)
    expect(stepOf('consumo-responsable', 'situation').prediction?.answerId).toBe('depende')
  })

  it('en las compras de Fernanda no basta «siempre lo grande» ni «siempre la promoción»', () => {
    const { rounds } = activityOf('consumo-responsable', 'compare')
    const best = Object.fromEntries(rounds.map((round) => [round.id, bestOffer(round.options, round.uses).id]))
    expect(best).toEqual({ cereal: 'grande', shampoo: 'chica', yogur: 'suelto', jugos: 'promo' })
  })

  it('cada explicación de las compras cita los precios que salen de la cuenta', () => {
    const { rounds } = activityOf('consumo-responsable', 'compare')
    const cost = (id: string) => {
      const round = rounds.find((r) => r.id === id)
      if (!round) throw new Error(`Falta la compra ${id}`)
      const figures = round.options.map((o) =>
        round.uses ? buyFor(o, round.uses).paid : unitPrice(o.price, o.quantity, round.unit.per),
      )
      for (const figure of figures) expect(round.feedback, id).toContain(`**${formatPrice(figure)}**`)
      return figures
    }
    expect(cost('cereal')).toEqual([15, 14]) // cada 100 g
    expect(cost('shampoo')).toEqual([9, 10]) // cada 100 ml
    expect(cost('yogur')).toEqual([15, 30]) // lo que paga para tomarse uno
    expect(cost('jugos')).toEqual([36, 24]) // lo que paga por los tres que necesita
  })

  it('las respuestas de consumo responsable están bien calculadas', () => {
    expect(numberAnswer('consumo-responsable', 'jabon')).toBe(unitPrice(40, 500, 100))
    const plumas = [
      { id: 'tres', price: 27, quantity: 3 },
      { id: 'cinco', price: 40, quantity: 5 },
    ]
    expect(correctOption('consumo-responsable', 'plumas')).toBe(bestOffer(plumas).id)
    const conchas = [
      { id: 'una', price: 12, quantity: 1 },
      { id: 'promo', price: 24, quantity: 3 }, // 3×2 de conchas de $12
    ]
    expect(correctOption('consumo-responsable', 'conchas')).toBe(bestOffer(conchas, 1).id)
  })

  it('las opciones de riesgo van de menor a mayor: más rendimiento esperado, más riesgo', () => {
    const { options } = activityOf('riesgo-e-inversiones', 'risk')
    expect(options.map((o) => o.risk)).toEqual(['bajo', 'medio', 'alto'])
    const increasing = (values: number[]) => values.every((v, i) => i === 0 || v > values[i - 1])
    expect(increasing(options.map((o) => o.returns.normal))).toBe(true) // un año normal rinde más
    expect(increasing(options.map((o) => o.returns.bueno - o.returns.malo))).toBe(true) // y varía más
    expect(increasing(options.map((o) => -o.returns.malo))).toBe(true) // y en uno malo pierde más
    const [safe] = options
    expect(new Set(Object.values(safe.returns)).size).toBe(1) // la segura gana lo mismo en cualquier año
  })

  it('el ejemplo de $1,000 usa los mismos rendimientos que la actividad', () => {
    const { options } = activityOf('riesgo-e-inversiones', 'risk')
    const amounts = options.map((o) => [afterYear(1000, o.returns.bueno), afterYear(1000, o.returns.malo)])
    expect(amounts).toEqual([
      [1030, 1030],
      [1120, 960],
      [1300, 800],
    ])
    const example = textOf('riesgo-e-inversiones', 'example')
    for (const amount of amounts.flat()) expect(example).toContain(formatMoney(amount))
  })

  it('con todo en riesgo alto, Iker tendría $6,500 en un año bueno y $4,000 en uno malo', () => {
    const risk = activityOf('riesgo-e-inversiones', 'risk')
    const allIn = { alto: risk.money }
    expect(portfolioAfterYear(risk.options, allIn, 'bueno')).toBe(6500) // lo que le promete su primo
    expect(portfolioAfterYear(risk.options, allIn, 'malo')).toBe(4000)
    expect(textOf('riesgo-e-inversiones', 'situation')).toContain('**$6,500**')
  })

  it('repartir puede ganar más que la cuenta sin perder en un año malo', () => {
    const risk = activityOf('riesgo-e-inversiones', 'risk')
    const [safe] = risk.options
    const mix = { [safe.id]: risk.money - risk.step, alto: risk.step }
    expect(portfolioAfterYear(risk.options, mix, 'malo')).toBeGreaterThanOrEqual(risk.money)
    expect(portfolioAfterYear(risk.options, mix, 'bueno')).toBeGreaterThan(afterYear(risk.money, safe.returns.bueno))
    expect(risk.money % risk.step).toBe(0)
  })

  it('la pregunta del año malo está bien calculada', () => {
    expect(numberAnswer('riesgo-e-inversiones', 'ano-malo')).toBe(afterYear(2000, -10))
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

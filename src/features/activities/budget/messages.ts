import type { BudgetEvaluation, BudgetFinding, BudgetScenario } from '../../../lib/budget'
import { formatMoney } from '../../../lib/money'
import { weeksToMonths } from '../../../lib/savings'
import type { Note } from '../types'

/** «12 semanas (unos 3 meses)», «120 semanas (más de 2 años)». */
export function weeksPhrase(weeks: number): string {
  const base = `${weeks} ${weeks === 1 ? 'semana' : 'semanas'}`
  if (weeks < 8) return base
  if (weeks < 52) return `${base} (unos ${weeksToMonths(weeks)} meses)`
  const years = Math.floor((weeks * 7) / 365)
  if (years < 1) return `${base} (casi un año)`
  return `${base} (más de ${years === 1 ? 'un año' : `${years} años`})`
}

const money = (amount: number) => `**${formatMoney(amount)}**`

export function describeFinding(finding: BudgetFinding, scenario: BudgetScenario): Note {
  const hasSavings = scenario.categories.some((c) => c.isSavings)
  switch (finding.code) {
    case 'need-short': {
      const { label, missing, daysCovered, days } = finding.shortfall
      const category = scenario.categories.find((c) => c.id === finding.shortfall.categoryId)
      const have = (category?.min ?? missing) - missing
      return {
        tone: 'warn',
        text:
          daysCovered !== undefined && days !== undefined
            ? `${label}: con ${money(have)} cubres ${daysCovered} de ${days} días. Te faltan ${money(missing)}.`
            : `${label}: te faltan ${money(missing)} para el mínimo.`,
      }
    }
    case 'unassigned':
      return {
        tone: 'warn',
        text: `Te quedan ${money(finding.amount)} sin destino. Un buen presupuesto asigna cada peso: ${
          hasSavings ? 'súmalos a tu ahorro o a un gusto.' : 'decide en qué categoría van.'
        }`,
      }
    case 'no-saving':
      return {
        tone: 'warn',
        text: scenario.goal
          ? `Esta semana no ahorras nada: así, ${scenario.goal.label} nunca llegan.`
          : 'Esta semana no ahorras nada.',
      }
    case 'saving': {
      const percent = Math.round(finding.rate * 100)
      // Espacio duro antes de %: la cifra y el símbolo nunca se separan en dos renglones.
      const base = `Ahorras ${money(finding.amount)} a la semana (${percent} % de tu dinero).`
      if (finding.weeksToGoal === null || !scenario.goal) return { tone: 'ok', text: base }
      const tone = finding.weeksToGoal <= 12 ? 'ok' : finding.weeksToGoal <= 26 ? 'info' : 'warn'
      return { tone, text: `${base} A ese ritmo, llegas a ${scenario.goal.label} en ${weeksPhrase(finding.weeksToGoal)}.` }
    }
    case 'target-met':
      return { tone: 'ok', text: `Te alcanza para ${finding.label}.` }
    case 'target-missed':
      return { tone: 'info', text: `Te faltan ${money(finding.missing)} para ${finding.label}.` }
    case 'balanced':
      return {
        tone: 'ok',
        text: `Tu plan está completo: cubre lo necesario, ${hasSavings ? 'ahorra y ' : ''}cada peso tiene destino.`,
      }
  }
}

export function budgetHeadline(scenario: BudgetScenario, evaluation: BudgetEvaluation): string {
  if (!evaluation.needsCovered) {
    const missing = evaluation.shortfalls.map((s) => s.label.toLowerCase()).join(' y ')
    return `Tu plan todavía no cubre: ${missing}.`
  }
  if (evaluation.unassigned > 0) {
    return `Repartiste ${formatMoney(evaluation.allocated)} de tus ${formatMoney(scenario.total)}.`
  }
  return `Cada peso de tus ${formatMoney(scenario.total)} tiene destino.`
}

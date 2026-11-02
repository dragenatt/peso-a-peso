import type { Allocation } from './budget'
import { roundCents } from './money'

/** Nadie sabe de antemano qué tipo de año tocará. */
export type YearKind = 'bueno' | 'normal' | 'malo'

/** Rendimiento de una opción en cada tipo de año, en porcentaje: 30 gana $30 por cada $100; −20 pierde $20. */
export interface InvestmentOption {
  id: string
  returns: Record<YearKind, number>
}

/** Lo que vale `amount` después de un año con un rendimiento de `rate` %. Si es negativo, vale menos de lo que pusiste. */
export function afterYear(amount: number, rate: number): number {
  return roundCents(amount * (1 + rate / 100))
}

/** Lo que vale todo el dinero repartido entre las opciones después de un año del tipo `kind`. */
export function portfolioAfterYear(options: InvestmentOption[], allocation: Allocation, kind: YearKind): number {
  const total = options.reduce((sum, option) => sum + afterYear(allocation[option.id] ?? 0, option.returns[kind]), 0)
  return roundCents(total)
}

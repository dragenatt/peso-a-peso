import { roundCents } from './money'

/**
 * Interés simple: capital × tasa × tiempo, calculado siempre sobre el capital inicial.
 * `rate` es el porcentaje por periodo (10 = 10 % al año) y `periods`, cuántos periodos pasan.
 * Sirve igual para lo que te paga una cuenta y para lo que cuesta un préstamo.
 */
export function simpleInterest(principal: number, rate: number, periods: number): number {
  return roundCents((principal * rate * periods) / 100)
}

/** Lo que hay al final de cada periodo: el capital más el interés acumulado. [2200, 2400, 2600] */
export function balancesByPeriod(principal: number, rate: number, periods: number): number[] {
  return Array.from({ length: Math.max(0, periods) }, (_, i) => principal + simpleInterest(principal, rate, i + 1))
}

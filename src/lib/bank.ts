import { simpleInterest } from './interest'
import { roundCents } from './money'

export interface BankYear {
  /** Intereses que cobra por lo que prestó. */
  earned: number
  /** Intereses que paga a quienes ahorran. */
  paid: number
  /** Lo que le queda para sueldos, sucursal y ganancia: cobra − paga. Puede ser negativo. */
  margin: number
  /** Lo que no prestó: con eso paga los retiros. */
  cash: number
}

/**
 * Un año de un banco sencillo: recibe `deposits`, presta `lent` y guarda el resto.
 * Las tasas son porcentajes al año (2 = $2 por cada $100). No puede prestar más de lo que recibió.
 */
export function bankYear(deposits: number, lent: number, depositRate: number, loanRate: number): BankYear {
  const loans = Math.max(0, Math.min(lent, deposits))
  const earned = simpleInterest(loans, loanRate, 1)
  const paid = simpleInterest(deposits, depositRate, 1)
  return { earned, paid, margin: roundCents(earned - paid), cash: deposits - loans }
}

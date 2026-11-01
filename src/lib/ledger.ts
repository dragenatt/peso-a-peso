export interface Movement {
  id: string
  /** Etiqueta del día; debe coincidir con una de la lista de días de la semana. */
  day: string
  label: string
  /** Siempre positivo; `kind` dice si entra o sale. */
  amount: number
  kind: 'income' | 'expense'
  /** Gasto indispensable (como la comida): quitarlo no es ahorrar. */
  essential?: boolean
  /** Gasto hormiga: pequeño, frecuente y prescindible. */
  ant?: boolean
  /** Explicación si se marca como evitable un gasto que no es ni hormiga ni indispensable. */
  skipNote?: string
}

const NONE: ReadonlySet<string> = new Set()

export function sumIncome(movements: Movement[]): number {
  return movements.filter((m) => m.kind === 'income').reduce((sum, m) => sum + m.amount, 0)
}

/** Suma de gastos, sin contar los que se marcan como evitados. */
export function sumExpenses(movements: Movement[], skipped: ReadonlySet<string> = NONE): number {
  return movements
    .filter((m) => m.kind === 'expense' && !skipped.has(m.id))
    .reduce((sum, m) => sum + m.amount, 0)
}

/** Saldo = ingresos − gastos. */
export function balance(movements: Movement[], skipped: ReadonlySet<string> = NONE): number {
  return sumIncome(movements) - sumExpenses(movements, skipped)
}

/** Saldo al cierre de cada día, en el orden de `days`. */
export function dailyBalances(
  movements: Movement[],
  days: string[],
  skipped: ReadonlySet<string> = NONE,
): { day: string; balance: number }[] {
  let running = 0
  return days.map((day) => {
    for (const m of movements) {
      if (m.day !== day || skipped.has(m.id)) continue
      running += m.kind === 'income' ? m.amount : -m.amount
    }
    return { day, balance: running }
  })
}

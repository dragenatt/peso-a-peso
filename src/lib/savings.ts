/**
 * Semanas necesarias para juntar `goal` ahorrando `perWeek` cada semana.
 * Redondea hacia arriba: si en la última semana sobra algo, esa semana igual cuenta.
 * Devuelve null cuando no se ahorra nada, porque la meta nunca llegaría.
 */
export function weeksToGoal(goal: number, perWeek: number): number | null {
  if (goal <= 0) return 0
  if (perWeek <= 0) return null
  return Math.ceil(goal / perWeek)
}

/** Ahorro acumulado al final de cada semana: [50, 100, 150, …]. */
export function accumulate(perWeek: number, weeks: number): number[] {
  return Array.from({ length: Math.max(0, weeks) }, (_, i) => perWeek * (i + 1))
}

/** Meses aproximados (un mes promedio tiene 30.44 días). */
export function weeksToMonths(weeks: number): number {
  return Math.round((weeks * 7) / 30.44)
}

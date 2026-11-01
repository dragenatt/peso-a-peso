import { describe, expect, it } from 'vitest'
import { accumulate, weeksToGoal, weeksToMonths } from './savings'

describe('weeksToGoal', () => {
  it('redondea hacia arriba: la última semana cuenta aunque sobre algo', () => {
    expect(weeksToGoal(600, 50)).toBe(12)
    expect(weeksToGoal(600, 75)).toBe(8)
    expect(weeksToGoal(450, 75)).toBe(6)
    expect(weeksToGoal(600, 70)).toBe(9) // 8.57 semanas
    expect(weeksToGoal(600, 5)).toBe(120)
  })

  it('sin ahorro no hay fecha de llegada', () => {
    expect(weeksToGoal(600, 0)).toBeNull()
    expect(weeksToGoal(600, -10)).toBeNull()
  })

  it('una meta en cero ya está cumplida', () => {
    expect(weeksToGoal(0, 50)).toBe(0)
  })
})

describe('accumulate', () => {
  it('suma el ahorro semana a semana', () => {
    expect(accumulate(50, 4)).toEqual([50, 100, 150, 200])
    expect(accumulate(50, 0)).toEqual([])
  })
})

describe('weeksToMonths', () => {
  it('convierte semanas a meses aproximados', () => {
    expect(weeksToMonths(12)).toBe(3) // 84 días
    expect(weeksToMonths(8)).toBe(2)
    expect(weeksToMonths(26)).toBe(6)
    expect(weeksToMonths(120)).toBe(28)
  })
})

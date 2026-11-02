import { describe, expect, it } from 'vitest'
import { balancesByPeriod, simpleInterest } from './interest'

describe('simpleInterest', () => {
  it('interés = capital × tasa × tiempo', () => {
    expect(simpleInterest(2000, 10, 1)).toBe(200) // 10 % de $2,000
    expect(simpleInterest(2000, 10, 3)).toBe(600) // $200 × 3 años
    expect(simpleInterest(1500, 8, 2)).toBe(240) // $120 × 2 años
  })

  it('sirve igual para un préstamo con tasa mensual', () => {
    expect(simpleInterest(1000, 5, 6)).toBe(300) // $50 × 6 meses
    expect(simpleInterest(100, 5, 12)).toBe(60) // 5 % al mes son 60 % al año
  })

  it('sin tasa o sin tiempo no hay interés, como en una alcancía', () => {
    expect(simpleInterest(2000, 0, 5)).toBe(0)
    expect(simpleInterest(2000, 10, 0)).toBe(0)
  })

  it('redondea al centavo', () => {
    expect(simpleInterest(1000, 3.45, 1)).toBe(34.5)
  })

  it('con 10 % al año, en 10 años los intereses igualan el capital', () => {
    expect(simpleInterest(2000, 10, 10)).toBe(2000)
  })
})

describe('balancesByPeriod', () => {
  it('suma el mismo interés cada periodo, siempre calculado sobre el capital inicial', () => {
    expect(balancesByPeriod(2000, 10, 3)).toEqual([2200, 2400, 2600])
    expect(balancesByPeriod(2000, 0, 2)).toEqual([2000, 2000])
  })

  it('sin periodos no hay saldos', () => {
    expect(balancesByPeriod(2000, 10, 0)).toEqual([])
  })
})

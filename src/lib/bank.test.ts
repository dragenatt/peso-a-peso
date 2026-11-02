import { describe, expect, it } from 'vitest'
import { bankYear } from './bank'

// Un banco que recibe $100,000, paga 2 % al año a quienes ahorran y cobra 10 % por prestar.
const year = (lent: number) => bankYear(100_000, lent, 2, 10)

describe('bankYear', () => {
  it('sin prestar, paga intereses que no cobra: pierde', () => {
    expect(year(0)).toEqual({ earned: 0, paid: 2000, margin: -2000, cash: 100_000 })
  })

  it('prestando $20,000 cobra justo lo que paga', () => {
    expect(year(20_000)).toEqual({ earned: 2000, paid: 2000, margin: 0, cash: 80_000 })
  })

  it('gana la diferencia entre lo que cobra y lo que paga, y guarda lo que no presta', () => {
    expect(year(60_000)).toEqual({ earned: 6000, paid: 2000, margin: 4000, cash: 40_000 })
  })

  it('si presta todo, gana más pero se queda sin efectivo', () => {
    expect(year(100_000)).toEqual({ earned: 10_000, paid: 2000, margin: 8000, cash: 0 })
  })

  it('no puede prestar más de lo que recibió ni menos de cero', () => {
    expect(year(150_000)).toEqual(year(100_000))
    expect(year(-5000)).toEqual(year(0))
  })
})

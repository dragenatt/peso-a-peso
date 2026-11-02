import { describe, expect, it } from 'vitest'
import { afterYear, portfolioAfterYear } from './investing'

describe('afterYear', () => {
  it('suma lo que gana en el año', () => {
    expect(afterYear(1000, 3)).toBe(1030)
    expect(afterYear(1000, 12)).toBe(1120)
    expect(afterYear(5000, 30)).toBe(6500)
  })

  it('resta lo que pierde en un año malo', () => {
    expect(afterYear(1000, -4)).toBe(960)
    expect(afterYear(5000, -20)).toBe(4000)
    expect(afterYear(2000, -10)).toBe(1800)
  })

  it('sin rendimiento o sin dinero, no cambia', () => {
    expect(afterYear(1000, 0)).toBe(1000)
    expect(afterYear(0, 30)).toBe(0)
  })

  it('redondea al centavo', () => {
    expect(afterYear(100, 3.456)).toBe(103.46)
  })
})

describe('portfolioAfterYear', () => {
  const options = [
    { id: 'cuenta', returns: { bueno: 3, normal: 3, malo: 3 } },
    { id: 'medio', returns: { bueno: 12, normal: 6, malo: -4 } },
    { id: 'alto', returns: { bueno: 30, normal: 9, malo: -20 } },
  ]

  it('suma lo que vale cada parte después del año', () => {
    const repartido = { cuenta: 2500, medio: 1500, alto: 1000 }
    expect(portfolioAfterYear(options, repartido, 'bueno')).toBe(5555) // 2,575 + 1,680 + 1,300
    expect(portfolioAfterYear(options, repartido, 'normal')).toBe(5255) // 2,575 + 1,590 + 1,090
    expect(portfolioAfterYear(options, repartido, 'malo')).toBe(4815) // 2,575 + 1,440 + 800
  })

  it('sin riesgo, el resultado es el mismo pase lo que pase', () => {
    const seguro = { cuenta: 5000, medio: 0, alto: 0 }
    expect(portfolioAfterYear(options, seguro, 'bueno')).toBe(5150)
    expect(portfolioAfterYear(options, seguro, 'malo')).toBe(5150)
  })

  it('con poco en riesgo alto, un año malo no se come lo que pusiste', () => {
    const poquito = { cuenta: 4500, alto: 500 } // lo que falta cuenta como $0
    expect(portfolioAfterYear(options, poquito, 'malo')).toBe(5035) // 4,635 + 400
    expect(portfolioAfterYear(options, poquito, 'bueno')).toBe(5285) // 4,635 + 650
  })
})

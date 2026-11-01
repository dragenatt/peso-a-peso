import { describe, expect, it } from 'vitest'
import { formatMoney, formatSignedMoney } from './money'

describe('formatMoney', () => {
  it('escribe pesos enteros sin centavos', () => {
    expect(formatMoney(200)).toBe('$200')
    expect(formatMoney(1200)).toBe('$1,200')
    expect(formatMoney(0)).toBe('$0')
  })

  it('redondea al peso', () => {
    expect(formatMoney(99.6)).toBe('$100')
    expect(formatMoney(-0.4)).toBe('$0')
  })

  it('usa el signo menos tipográfico en negativos', () => {
    expect(formatMoney(-30)).toBe('−$30')
  })
})

describe('formatSignedMoney', () => {
  it('muestra el signo de entradas y salidas', () => {
    expect(formatSignedMoney(250)).toBe('+$250')
    expect(formatSignedMoney(-35)).toBe('−$35')
    expect(formatSignedMoney(0)).toBe('$0')
  })
})

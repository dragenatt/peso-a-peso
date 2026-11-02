import { describe, expect, it } from 'vitest'
import { formatMoney, formatPercent, formatPrice, formatSignedMoney, formatSignedPercent, roundCents } from './money'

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

describe('roundCents', () => {
  it('redondea al centavo y corrige el error de los decimales en la computadora', () => {
    expect(roundCents(100 * 1.1 ** 2)).toBe(121) // la computadora da 121.00000000000001
    expect(roundCents(106 - 103.45)).toBe(2.55) // y aquí, 2.549999999999997
    expect(roundCents(103.45)).toBe(103.45)
    expect(roundCents(1.005)).toBe(1.01)
    expect(roundCents(51.7249)).toBe(51.72)
  })
})

describe('formatPrice', () => {
  it('muestra centavos solo cuando la cantidad los tiene', () => {
    expect(formatPrice(103.45)).toBe('$103.45')
    expect(formatPrice(41.6)).toBe('$41.60')
    expect(formatPrice(1034.5)).toBe('$1,034.50')
    expect(formatPrice(100)).toBe('$100')
  })

  it('usa el signo menos tipográfico en negativos', () => {
    expect(formatPrice(-3.45)).toBe('−$3.45')
  })
})

describe('formatPercent', () => {
  it('usa punto decimal y un espacio duro antes de %', () => {
    expect(formatPercent(3.45)).toBe('3.45 %')
    expect(formatPercent(10)).toBe('10 %')
  })

  it('limita los decimales cuando se le pide', () => {
    expect(formatPercent(40.381, 1)).toBe('40.4 %')
    expect(formatPercent(90.909, 0)).toBe('91 %')
  })
})

describe('formatSignedPercent', () => {
  it('dice si gana o pierde, con el signo menos tipográfico', () => {
    expect(formatSignedPercent(30)).toBe('+30\u00a0%')
    expect(formatSignedPercent(-20)).toBe('−20\u00a0%')
    expect(formatSignedPercent(3.45)).toBe('+3.45\u00a0%')
  })

  it('el cero no lleva signo', () => {
    expect(formatSignedPercent(0)).toBe('0\u00a0%')
  })
})

import { describe, expect, it } from 'vitest'
import { percentChange, priceAfter, purchasingPower } from './inflation'

describe('priceAfter', () => {
  it('sube el precio una vez por cada año', () => {
    expect(priceAfter(100, 3.45, 1)).toBe(103.45)
    expect(priceAfter(80, 10, 1)).toBe(88) // 10 % de $80 son $8
  })

  it('cada año sube sobre el precio del año anterior', () => {
    // $100 → $110 → $121 → $133.10 → $146.41 → $161.05
    expect(priceAfter(100, 10, 2)).toBe(121)
    expect(priceAfter(100, 10, 3)).toBe(133.1)
    expect(priceAfter(100, 10, 5)).toBe(161.05)
  })

  it('sin años o sin inflación, el precio no cambia', () => {
    expect(priceAfter(100, 8.7, 0)).toBe(100)
    expect(priceAfter(100, 0, 10)).toBe(100)
  })
})

describe('purchasingPower', () => {
  it('dice qué parte de lo que hoy compras alcanzarías a comprar', () => {
    expect(purchasingPower(10, 1)).toBeCloseTo(0.9091, 4) // $100 ÷ $110
    expect(purchasingPower(10, 2)).toBeCloseTo(0.8264, 4) // $100 ÷ $121
  })

  it('sin inflación, el dinero compra lo mismo', () => {
    expect(purchasingPower(0, 5)).toBe(1)
    expect(purchasingPower(3.45, 0)).toBe(1)
  })
})

describe('percentChange', () => {
  it('cuánto subió un precio, en porcentaje', () => {
    expect(percentChange(500, 540)).toBe(8) // $40 de $500
    expect(percentChange(100, 103.45)).toBe(3.45)
    expect(percentChange(100, 161.05)).toBe(61.05)
  })

  it('es negativo si el precio bajó', () => {
    expect(percentChange(50, 45)).toBe(-10)
  })
})

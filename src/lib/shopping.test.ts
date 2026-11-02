import { describe, expect, it } from 'vitest'
import { bestOffer, buyFor, unitPrice } from './shopping'

describe('unitPrice', () => {
  it('divide el precio entre la cantidad', () => {
    expect(unitPrice(24, 4)).toBe(6) // $24 por 4 galletas
    expect(unitPrice(30, 3)).toBe(10) // 3×2 de yogures de $15: 3 por $30
  })

  it('compara por cada 100 g o 100 ml', () => {
    expect(unitPrice(45, 300, 100)).toBe(15) // $45 ÷ 3
    expect(unitPrice(70, 500, 100)).toBe(14) // $70 ÷ 5
    expect(unitPrice(75, 750, 100)).toBe(10) // $75 ÷ 7.5
  })

  it('redondea al centavo', () => {
    expect(unitPrice(22, 4)).toBe(5.5)
    expect(unitPrice(10, 3)).toBe(3.33)
  })
})

describe('buyFor', () => {
  const suelto = { price: 15, quantity: 1 }
  const tresPorDos = { price: 30, quantity: 3 }

  it('si compras justo lo que usas, cada unidad cuesta su precio', () => {
    expect(buyFor(suelto, 1)).toEqual({ paid: 15, leftover: 0, perUse: 15 })
    expect(buyFor(tresPorDos, 3)).toEqual({ paid: 30, leftover: 0, perUse: 10 })
  })

  it('lo que sobra también se paga: con el 3×2 y un solo yogur, ese yogur cuesta $30', () => {
    expect(buyFor(tresPorDos, 1)).toEqual({ paid: 30, leftover: 2, perUse: 30 })
  })

  it('compra las veces necesarias para tener lo que vas a usar', () => {
    expect(buyFor({ price: 12, quantity: 1 }, 3)).toEqual({ paid: 36, leftover: 0, perUse: 12 })
    expect(buyFor(tresPorDos, 4)).toEqual({ paid: 60, leftover: 2, perUse: 15 }) // dos promociones
  })
})

describe('bestOffer', () => {
  it('sin decir cuánto se usa, gana el menor precio por unidad', () => {
    const chica = { id: 'chica', price: 45, quantity: 300 }
    const grande = { id: 'grande', price: 70, quantity: 500 }
    expect(bestOffer([chica, grande])).toBe(grande) // $14 contra $15 cada 100 g
  })

  it('más grande no siempre es más barato', () => {
    const chica = { id: 'chica', price: 36, quantity: 400 }
    const grande = { id: 'grande', price: 75, quantity: 750 }
    expect(bestOffer([chica, grande])).toBe(chica) // $9 contra $10 cada 100 ml
  })

  it('una promoción conviene solo si usas lo que compras', () => {
    const suelto = { id: 'suelto', price: 15, quantity: 1 }
    const promo = { id: 'promo', price: 30, quantity: 3 }
    expect(bestOffer([suelto, promo], 1)).toBe(suelto) // $15 contra $30
    expect(bestOffer([suelto, promo], 3)).toBe(promo) // $45 contra $30
  })

  it('si cuestan lo mismo, gana la que deja menos sobrante', () => {
    const suelto = { id: 'suelto', price: 15, quantity: 1 }
    const promo = { id: 'promo', price: 30, quantity: 3 }
    expect(bestOffer([promo, suelto], 2)).toBe(suelto) // $30 los dos, pero el 3×2 deja uno
  })
})

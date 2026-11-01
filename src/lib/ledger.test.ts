import { describe, expect, it } from 'vitest'
import { balance, dailyBalances, sumExpenses, sumIncome, type Movement } from './ledger'

const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes']

// La semana de Valeria (lección «Ingresos y gastos»): termina con $15.
const semana: Movement[] = [
  { id: 'domingo', day: 'Lunes', label: 'Domingo', amount: 250, kind: 'income' },
  { id: 'torta-lun', day: 'Lunes', label: 'Torta en el recreo', amount: 35, kind: 'expense', essential: true },
  { id: 'refresco', day: 'Lunes', label: 'Refresco a la salida', amount: 20, kind: 'expense' },
  { id: 'torta-mar', day: 'Martes', label: 'Torta en el recreo', amount: 35, kind: 'expense', essential: true },
  { id: 'recarga', day: 'Martes', label: 'Recarga de celular', amount: 50, kind: 'expense' },
  { id: 'papas', day: 'Miércoles', label: 'Papas y dulces', amount: 30, kind: 'expense' },
  { id: 'torta-mie', day: 'Miércoles', label: 'Torta en el recreo', amount: 35, kind: 'expense', essential: true },
  { id: 'primo', day: 'Jueves', label: 'Cuidar a su primo', amount: 80, kind: 'income' },
  { id: 'stickers', day: 'Jueves', label: 'Stickers para el cuaderno', amount: 25, kind: 'expense' },
  { id: 'torta-jue', day: 'Jueves', label: 'Torta en el recreo', amount: 35, kind: 'expense', essential: true },
  { id: 'frappe', day: 'Viernes', label: 'Frappé con sus amigas', amount: 50, kind: 'expense' },
]

describe('ledger', () => {
  it('suma ingresos y gastos', () => {
    expect(sumIncome(semana)).toBe(330)
    expect(sumExpenses(semana)).toBe(315)
  })

  it('saldo = ingresos − gastos', () => {
    expect(balance(semana)).toBe(15)
  })

  it('quitar gastos hormiga sube el saldo', () => {
    const evitados = new Set(['refresco', 'papas', 'stickers', 'frappe'])
    expect(sumExpenses(semana, evitados)).toBe(190)
    expect(balance(semana, evitados)).toBe(140)
  })

  it('calcula el saldo al cierre de cada día', () => {
    expect(dailyBalances(semana, days)).toEqual([
      { day: 'Lunes', balance: 195 },
      { day: 'Martes', balance: 110 },
      { day: 'Miércoles', balance: 45 },
      { day: 'Jueves', balance: 65 },
      { day: 'Viernes', balance: 15 },
    ])
  })
})

import { describe, expect, it } from 'vitest'
import { shortestTradePath, tryTrade, type Trader } from './barter'

const traders: Trader[] = [
  { id: 'lucia', name: 'Lucía', has: 'audifonos', wants: 'balon' },
  { id: 'toño', name: 'Toño', has: 'balon', wants: 'libros' },
  { id: 'beto', name: 'Beto', has: 'gorra', wants: 'videojuego' },
  { id: 'sara', name: 'Sara', has: 'libros', wants: 'tortas' },
]

describe('tryTrade', () => {
  it('solo hay trato si la otra persona quiere lo que tienes', () => {
    expect(tryTrade('tortas', traders[3])).toEqual({ ok: true, receive: 'libros' })
    expect(tryTrade('tortas', traders[0])).toEqual({ ok: false, wants: 'balon' })
  })
})

describe('shortestTradePath', () => {
  it('encuentra la cadena más corta de intercambios', () => {
    expect(shortestTradePath('tortas', 'audifonos', traders)).toEqual(['sara', 'toño', 'lucia'])
  })

  it('devuelve null si no hay forma de llegar', () => {
    expect(shortestTradePath('tortas', 'gorra', traders)).toBeNull()
  })

  it('sin intercambios si ya tienes lo que buscas', () => {
    expect(shortestTradePath('tortas', 'tortas', traders)).toEqual([])
  })
})

import { describe, expect, it } from 'vitest'
import { shuffled } from './shuffle'

const letters = ['a', 'b', 'c', 'd', 'e']

describe('shuffled', () => {
  it('con la misma semilla da siempre el mismo orden', () => {
    expect(shuffled(letters, 'cadena')).toEqual(shuffled(letters, 'cadena'))
  })

  it('no pierde ni repite elementos', () => {
    expect([...shuffled(letters, 'cadena')].sort()).toEqual(letters)
  })

  it('nunca deja el orden original: si no, la respuesta quedaría a la vista', () => {
    for (const seed of ['cadena', 'funciones', 'pasos', 'presupuesto', 'a', '']) {
      expect(shuffled(letters, seed), seed).not.toEqual(letters)
      expect(shuffled(['x', 'y', 'z'], seed), seed).not.toEqual(['x', 'y', 'z'])
    }
  })

  it('con dos elementos los invierte', () => {
    expect(shuffled(['x', 'y'], 'cadena')).toEqual(['y', 'x'])
  })

  it('con uno o ninguno no hay nada que revolver', () => {
    expect(shuffled(['x'], 'cadena')).toEqual(['x'])
    expect(shuffled([], 'cadena')).toEqual([])
  })

  it('no cambia la lista original', () => {
    const original = [...letters]
    shuffled(original, 'cadena')
    expect(original).toEqual(letters)
  })
})

/** Un número a partir de un texto (FNV-1a): la misma semilla da el mismo número. */
function hash(text: string): number {
  let value = 2166136261
  for (let i = 0; i < text.length; i++) {
    value ^= text.charCodeAt(i)
    value = Math.imul(value, 16777619)
  }
  return value >>> 0
}

/** Números entre 0 y 1 que se repiten igual para la misma semilla (mulberry32). */
function randomFrom(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Revuelve con un orden fijo para cada semilla (el id de la pregunta): no cambia entre
 * visitas y las pruebas lo pueden revisar. Nunca deja el orden original, porque así
 * mostraría la respuesta.
 */
export function shuffled<T>(items: readonly T[], seed: string): T[] {
  const result = [...items]
  const next = randomFrom(hash(seed))
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1))
    const swap = result[i]
    result[i] = result[j]
    result[j] = swap
  }
  if (result.length > 1 && result.every((item, i) => item === items[i])) result.push(result.shift() as T)
  return result
}

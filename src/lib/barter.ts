export interface Trader {
  id: string
  name: string
  /** Lo que esta persona tiene para cambiar. */
  has: string
  /** Lo único que acepta a cambio. */
  wants: string
}

export type TradeResult = { ok: true; receive: string } | { ok: false; wants: string }

/** En el trueque solo hay trato si la otra persona quiere exactamente lo que tienes. */
export function tryTrade(holding: string, trader: Trader): TradeResult {
  return trader.wants === holding ? { ok: true, receive: trader.has } : { ok: false, wants: trader.wants }
}

/**
 * Cadena más corta de intercambios para pasar de `start` a `goal`
 * (lista de ids de personas, en orden), o null si no existe.
 */
export function shortestTradePath(start: string, goal: string, traders: Trader[]): string[] | null {
  const queue: { item: string; path: string[] }[] = [{ item: start, path: [] }]
  const seen = new Set([start])
  while (queue.length > 0) {
    const { item, path } = queue.shift()!
    if (item === goal) return path
    for (const trader of traders) {
      if (trader.wants !== item || seen.has(trader.has)) continue
      seen.add(trader.has)
      queue.push({ item: trader.has, path: [...path, trader.id] })
    }
  }
  return null
}

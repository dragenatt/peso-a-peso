import { roundCents } from './money'

/** Una forma de comprar algo: lo que pagas y lo que te llevas (piezas, gramos o mililitros). */
export interface Offer {
  price: number
  quantity: number
}

/**
 * Precio por unidad: lo que cuesta cada pieza o, con `per`, cada 100 g o 100 ml.
 * $45 por 300 g de cereal son $15 por cada 100 g.
 */
export function unitPrice(price: number, quantity: number, per = 1): number {
  return roundCents((price / quantity) * per)
}

export interface Purchase {
  paid: number
  /** Lo que se compra de más: si se echa a perder, también se pagó. */
  leftover: number
  /** Lo que cuesta cada unidad que sí se aprovecha. */
  perUse: number
}

/** Lo que pagas si compras `offer` las veces necesarias para tener las `uses` unidades que vas a aprovechar. */
export function buyFor(offer: Offer, uses: number): Purchase {
  const times = Math.ceil(uses / offer.quantity)
  const paid = roundCents(times * offer.price)
  return { paid, leftover: times * offer.quantity - uses, perUse: unitPrice(paid, uses) }
}

/**
 * La opción que más rinde: la que cuesta menos por unidad aprovechada. Sin `uses`
 * se aprovecha todo lo que se compra y basta el precio por unidad. Si empatan,
 * gana la que deja menos sobrante.
 */
export function bestOffer<T extends Offer>(offers: T[], uses?: number): T {
  const cost = (offer: T) =>
    uses === undefined ? { perUse: offer.price / offer.quantity, leftover: 0 } : buyFor(offer, uses)
  return offers.reduce((best, offer) => {
    const candidate = cost(offer)
    const current = cost(best)
    const cheaper = candidate.perUse < current.perUse
    const sameButLessWaste = candidate.perUse === current.perUse && candidate.leftover < current.leftover
    return cheaper || sameButLessWaste ? offer : best
  })
}

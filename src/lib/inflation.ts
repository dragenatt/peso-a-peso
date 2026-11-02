import { roundCents } from './money'

/** Cuánto crecen los precios en `years` años si cada año suben `rate` % sobre el precio del año anterior. */
const growth = (rate: number, years: number) => (1 + rate / 100) ** years

/** Precio después de `years` años de inflación. Se redondea al centavo solo al final. */
export function priceAfter(price: number, rate: number, years: number): number {
  return roundCents(price * growth(rate, years))
}

/**
 * Qué parte de lo que hoy compras alcanzarías a comprar con el mismo dinero,
 * de 0 a 1: con 10 % de inflación, en un año tus $100 compran lo que hoy $90.91.
 */
export function purchasingPower(rate: number, years: number): number {
  return 1 / growth(rate, years)
}

/** Cuánto cambió un precio, en porcentaje: de $500 a $540 subió 8 %. */
export function percentChange(before: number, after: number): number {
  return roundCents(((after - before) / before) * 100)
}

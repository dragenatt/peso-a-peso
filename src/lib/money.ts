const pesos = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

/** "$1,200". Redondea al peso y usa el signo menos tipográfico (−) en negativos. */
export function formatMoney(amount: number): string {
  const rounded = Math.round(amount)
  const text = pesos.format(Math.abs(rounded))
  return rounded < 0 ? `−${text}` : text
}

/** "+$250" o "−$35": para movimientos de entrada y salida. */
export function formatSignedMoney(amount: number): string {
  const rounded = Math.round(amount)
  return rounded > 0 ? `+${formatMoney(rounded)}` : formatMoney(rounded)
}

/**
 * Redondea al centavo. Suma un épsilon porque la computadora guarda algunos
 * decimales con un error mínimo (106 − 103.45 da 2.549999999999997).
 */
export function roundCents(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100
}

const pesosWithCents = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/** "$103.45" o "$100": muestra centavos solo cuando la cantidad los tiene, como en una etiqueta de precio. */
export function formatPrice(amount: number): string {
  const cents = roundCents(amount)
  if (Number.isInteger(cents)) return formatMoney(cents)
  const text = pesosWithCents.format(Math.abs(cents))
  return cents < 0 ? `−${text}` : text
}

/** "3.45 %": con espacio duro, para que la cifra y el símbolo nunca queden en renglones distintos. */
export function formatPercent(value: number, maxDecimals = 2): string {
  const number = new Intl.NumberFormat('es-MX', { maximumFractionDigits: maxDecimals }).format(value)
  return `${number} %`
}

/** "+30 %" o "−20 %": para lo que gana o pierde una inversión. El cero va sin signo. */
export function formatSignedPercent(value: number): string {
  if (value > 0) return `+${formatPercent(value)}`
  if (value < 0) return `−${formatPercent(-value)}`
  return formatPercent(0)
}

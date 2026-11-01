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

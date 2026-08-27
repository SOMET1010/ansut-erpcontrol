export function formatMontant(value: number): string {
  if (Math.abs(value) >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(2)} Md`
  }
  if (Math.abs(value) >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(0)} M`
  }
  return new Intl.NumberFormat('fr-FR').format(value)
}

export function formatMontantXOF(value: number): string {
  return `${formatMontant(value)} XOF`
}

export function formatPct(value: number): string {
  return `${Math.round(value)} %`
}

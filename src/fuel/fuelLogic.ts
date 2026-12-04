import type { FuelStation } from './types'

/** Hinta euroina litralta, esim. 1859 -> "1,859". */
export function formatPrice(priceE95: number): string {
  return (priceE95 / 1000).toFixed(3).replace('.', ',')
}

/** Asemat halvimmasta kalleimpaan; saman hinnan sisällä nimen mukaan. Ei muuta alkuperäistä taulukkoa. */
export function sortByPrice(stations: readonly FuelStation[]): FuelStation[] {
  return [...stations]
    .filter((s) => Number.isFinite(s.priceE95) && s.priceE95 > 0)
    .sort((a, b) => a.priceE95 - b.priceE95 || a.name.localeCompare(b.name, 'fi'))
}

/** Halvin asema tai undefined, jos hintoja ei ole. */
export function findCheapest(stations: readonly FuelStation[]): FuelStation | undefined {
  return sortByPrice(stations)[0]
}

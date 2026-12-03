import type { Unit } from '@/content/types'

const thousands = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')

/** 2800000 -> "Rp2.800.000"; angka negatif -> "-Rp225.000". */
export function rupiah(n: number): string {
  return n < 0 ? `-Rp${thousands(-n)}` : `Rp${thousands(n)}`
}

const decimal = (n: number) => String(+n.toFixed(2)).replace('.', ',')

/** Format pendek sel kalender dan tab unit: 2800000 -> "2,8jt", 750000 -> "750rb". */
export function rupiahShort(n: number): string {
  return n >= 1_000_000 ? `${decimal(n / 1_000_000)}jt` : `${Math.round(n / 1000)}rb`
}

/** Format kartu dan strip harga: 2800000 -> "Rp2,8 jt", 750000 -> "Rp750 rb". */
export function rupiahCard(n: number): string {
  return n >= 1_000_000 ? `Rp${decimal(n / 1_000_000)} jt` : `Rp${Math.round(n / 1000)} rb`
}

/** "12 tamu, maks 15" */
export function capacityLabel(u: Unit): string {
  return `${u.capacity.normal} tamu, maks ${u.capacity.max}`
}

/** "Parkir 4 mobil" */
export function parkingLabel(u: Unit): string {
  return `Parkir ${u.parking} mobil`
}

/** Meta kartu Beranda: "Villa private pool · 12 tamu" atau "Homestay · 6 tamu". */
export function unitMeta(u: Unit): string {
  return `${u.typeShort ?? u.type} · ${u.capacity.normal} tamu`
}

/** Empat chip kapasitas halaman Unit: kapasitas, chip unit, parkir. */
export function unitChips(u: Unit): string[] {
  return [capacityLabel(u), ...u.chips, parkingLabel(u)]
}

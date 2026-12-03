/**
 * Tanggal kalender sebagai string 'YYYY-MM-DD' supaya bebas masalah zona waktu.
 * Asia/Jakarta = UTC+7 tetap, tanpa daylight saving.
 */

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000

export const HARI_PENDEK = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']
export const BULAN = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]
export const BULAN_PENDEK = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

/** Hari ini di zona Asia/Jakarta. */
export function todayJakarta(now: Date = new Date()): string {
  return new Date(now.getTime() + WIB_OFFSET_MS).toISOString().slice(0, 10)
}

function toUtc(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

function fromUtc(d: Date): string {
  return d.toISOString().slice(0, 10)
}

export function addDays(iso: string, n: number): string {
  const d = toUtc(iso)
  d.setUTCDate(d.getUTCDate() + n)
  return fromUtc(d)
}

/** Selisih hari b - a. */
export function diffDays(a: string, b: string): number {
  return Math.round((toUtc(b).getTime() - toUtc(a).getTime()) / 86_400_000)
}

/** 0 = Minggu ... 6 = Sabtu. */
export function dayOfWeek(iso: string): number {
  return toUtc(iso).getUTCDay()
}

/** Bulan sebagai 'YYYY-MM'. */
export const monthOf = (iso: string): string => iso.slice(0, 7)

export function addMonths(ym: string, n: number): string {
  const [y, m] = ym.split('-').map(Number)
  const d = new Date(Date.UTC(y, m - 1 + n, 1))
  return fromUtc(d).slice(0, 7)
}

export function lastDayOfMonth(ym: string): string {
  return addDays(`${addMonths(ym, 1)}-01`, -1)
}

/** Sel grid bulan dimulai Senin. `null` untuk sel kosong di awal dan akhir. */
export function monthGrid(ym: string): (string | null)[] {
  const first = `${ym}-01`
  const lead = (dayOfWeek(first) + 6) % 7
  const days = Number(lastDayOfMonth(ym).slice(8, 10))
  const cells: (string | null)[] = Array.from({ length: lead }, () => null)
  for (let d = 1; d <= days; d++) cells.push(`${ym}-${String(d).padStart(2, '0')}`)
  while (cells.length % 7) cells.push(null)
  return cells
}

/** '2026-12-10' -> "Kam, 10 Des" */
export function labelShort(iso: string): string {
  const d = toUtc(iso)
  return `${HARI_PENDEK[d.getUTCDay()]}, ${d.getUTCDate()} ${BULAN_PENDEK[d.getUTCMonth()]}`
}

/** '2026-12-10' -> "Kam, 10 Des 2026" (pesan WhatsApp). */
export function labelWithYear(iso: string): string {
  return `${labelShort(iso)} ${iso.slice(0, 4)}`
}

/** '2026-12-10' -> "10 Desember 2026" */
export function labelAria(iso: string): string {
  const d = toUtc(iso)
  return `${d.getUTCDate()} ${BULAN[d.getUTCMonth()]} ${d.getUTCFullYear()}`
}

/** '2026-12' -> "Desember 2026" */
export function labelMonth(ym: string): string {
  const [y, m] = ym.split('-').map(Number)
  return `${BULAN[m - 1]} ${y}`
}

/** Setiap tanggal dari `from` sampai sebelum `to`. */
export function nightsBetween(from: string, to: string): string[] {
  const out: string[] = []
  for (let d = from; d < to; d = addDays(d, 1)) out.push(d)
  return out
}

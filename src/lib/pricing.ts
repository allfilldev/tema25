import type { BookingConfig, Holiday, NightKind, Unit } from '@/content/types'
import { addDays, dayOfWeek, nightsBetween } from './dates'
import { rupiah } from './format'

export type PricingRules = Pick<
  BookingConfig,
  'weekendNights' | 'holidayEveIsWeekend' | 'peakRanges' | 'minNightsPeak' | 'extraGuestFee' | 'dpPercent' | 'longStay'
> & { holidays: Holiday[] }

export function holidayMap(holidays: Holiday[]): Map<string, string> {
  return new Map(holidays.map((h) => [h.date, h.name]))
}

/** Apakah malam `iso` masuk rentang musim ramai. */
export function isPeak(iso: string, rules: Pick<PricingRules, 'peakRanges'>): boolean {
  const md = iso.slice(5)
  return rules.peakRanges.some((r) => (r.recurring ? md >= r.from && md <= r.to : iso >= r.from && iso <= r.to))
}

/** Kategori malam: musim ramai > weekend (Jum/Sab, libur, malam sebelum libur) > weekday. */
export function nightKind(iso: string, rules: Omit<PricingRules, 'holidays'> & { holidays: Holiday[] | Map<string, string> }): NightKind {
  if (isPeak(iso, rules)) return 'peak'
  const hol = rules.holidays instanceof Map ? rules.holidays : holidayMap(rules.holidays)
  if (rules.weekendNights.includes(dayOfWeek(iso))) return 'weekend'
  if (hol.has(iso)) return 'weekend'
  if (rules.holidayEveIsWeekend && hol.has(addDays(iso, 1))) return 'weekend'
  return 'weekday'
}

export function nightPrice(unit: Unit, kind: NightKind): number {
  return unit.prices[kind]
}

export type Warning = 'overMax' | 'peakMin' | 'conflict'

export type Quote = {
  nights: number
  count: Record<NightKind, number>
  subtotal: Record<NightKind, number>
  guests: number
  extraGuests: number
  extraFee: number
  discount: number
  total: number
  dp: number
  warning: Warning | null
}

export type QuoteInput = {
  unit: Unit
  checkIn: string | null
  checkOut: string | null
  adults: number
  kids: number
  booked: Set<string>
  rules: PricingRules
}

/** Total, DP, dan peringatan untuk satu pilihan. Fungsi murni. */
export function quote({ unit, checkIn, checkOut, adults, kids, booked, rules }: QuoteInput): Quote {
  const count: Record<NightKind, number> = { weekday: 0, weekend: 0, peak: 0 }
  const subtotal: Record<NightKind, number> = { weekday: 0, weekend: 0, peak: 0 }
  const hol = holidayMap(rules.holidays)
  const list = checkIn && checkOut && checkOut > checkIn ? nightsBetween(checkIn, checkOut) : []
  let conflict = false
  for (const night of list) {
    const k = nightKind(night, { ...rules, holidays: hol })
    count[k]++
    subtotal[k] += nightPrice(unit, k)
    if (booked.has(night)) conflict = true
  }
  const nights = list.length
  const guests = adults + kids
  const extraGuests = Math.max(0, guests - unit.capacity.normal)
  const extraFee = extraGuests * rules.extraGuestFee * nights
  const discount =
    rules.longStay && count.weekday >= rules.longStay.minWeekdayNights
      ? Math.round((subtotal.weekday * rules.longStay.percent) / 100)
      : 0
  const total = subtotal.weekday + subtotal.weekend + subtotal.peak + extraFee - discount
  const dp = Math.round((total * rules.dpPercent) / 100)

  let warning: Warning | null = null
  if (guests > unit.capacity.max) warning = 'overMax'
  else if (count.peak > 0 && nights < rules.minNightsPeak) warning = 'peakMin'
  else if (conflict) warning = 'conflict'

  return { nights, count, subtotal, guests, extraGuests, extraFee, discount, total, dp, warning }
}

export type SummaryLine = { label: string; value: string }

const KIND_LABEL: Record<NightKind, string> = { weekday: 'weekday', weekend: 'weekend', peak: 'musim ramai' }

/** Baris rincian di kotak ringkasan (PRD 4.5). */
export function summaryLines(q: Quote, unit: Unit, rules: Pick<PricingRules, 'longStay'>): SummaryLine[] {
  const lines: SummaryLine[] = []
  for (const k of ['weekday', 'weekend', 'peak'] as NightKind[]) {
    if (q.count[k]) lines.push({ label: `${q.count[k]} malam ${KIND_LABEL[k]} × ${rupiah(unit.prices[k])}`, value: rupiah(q.subtotal[k]) })
  }
  if (q.extraFee) lines.push({ label: `${q.extraGuests} tamu tambahan × ${q.nights} malam`, value: rupiah(q.extraFee) })
  if (q.discount && rules.longStay) {
    lines.push({
      label: `Potongan ${q.count.weekday} malam hari kerja (${rules.longStay.percent}%)`,
      value: rupiah(-q.discount),
    })
  }
  return lines
}

export function warningText(w: Warning, unit: Unit, rules: Pick<PricingRules, 'minNightsPeak'>): string {
  if (w === 'overMax') return `Melebihi kapasitas maksimal ${unit.capacity.max} orang. Kurangi tamu atau tanya gabung unit lewat WhatsApp.`
  if (w === 'peakMin') return `Musim ramai minimal ${rules.minNightsPeak} malam.`
  return 'Ada tanggal penuh di rentang ini. Pilih ulang tanggal.'
}

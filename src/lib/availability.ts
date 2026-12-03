import type { BookingConfig, UnitId } from '@/content/types'
import { addDays, addMonths, diffDays, lastDayOfMonth, monthOf, nightsBetween } from './dates'

export type Horizon = { today: string; firstMonth: string; lastMonth: string; lastDay: string }

/** Rentang kalender: bulan berjalan sampai `horizonMonths` bulan (termasuk bulan ini). */
export function horizon(today: string, horizonMonths: number): Horizon {
  const firstMonth = monthOf(today)
  const lastMonth = addMonths(firstMonth, Math.max(1, horizonMonths) - 1)
  return { today, firstMonth, lastMonth, lastDay: lastDayOfMonth(lastMonth) }
}

/** Malam penuh satu unit: `booked` ditambah pola demo relatif hari ini bila demo aktif. */
export function bookedNights(
  unitId: UnitId,
  cfg: Pick<BookingConfig, 'booked' | 'demoBooked'>,
  opts: { isDemo: boolean; today: string; lastDay: string },
): Set<string> {
  const set = new Set(cfg.booked[unitId] ?? [])
  const demo = cfg.demoBooked
  if (opts.isDemo && demo && demo.repeatEveryDays > 0) {
    for (const off of demo.offsets[unitId] ?? []) {
      for (let k = 0; ; k++) {
        const d = addDays(opts.today, off + k * demo.repeatEveryDays)
        if (d > opts.lastDay) break
        set.add(d)
      }
    }
  }
  return set
}

/** Ada malam penuh di antara check-in dan malam sebelum check-out. */
export function rangeConflict(checkIn: string, checkOut: string, booked: Set<string>): boolean {
  return nightsBetween(checkIn, checkOut).some((n) => booked.has(n))
}

export function inHorizon(iso: string, h: Horizon): boolean {
  return iso >= h.today && iso <= h.lastDay
}

/** Bisa menjadi check-in: dalam rentang dan malam itu tidak penuh. */
export function canCheckIn(iso: string, h: Horizon, booked: Set<string>): boolean {
  return inHorizon(iso, h) && !booked.has(iso)
}

/** Bisa menjadi check-out untuk check-in tertentu (malam terakhir boleh sebelum tanggal penuh). */
export function canCheckOut(checkIn: string, iso: string, h: Horizon, booked: Set<string>, maxNights: number): boolean {
  if (iso <= checkIn || iso > h.lastDay) return false
  if (diffDays(checkIn, iso) > maxNights) return false
  return !rangeConflict(checkIn, iso, booked)
}

export type Selection = { checkIn: string | null; checkOut: string | null }

/** Sedang memilih check-out: ada check-in, belum ada check-out. */
export const choosingCheckOut = (s: Selection) => !!s.checkIn && !s.checkOut

/** Apakah sel bisa dipilih pada status sekarang. */
export function selectable(iso: string, s: Selection, h: Horizon, booked: Set<string>, maxNights: number): boolean {
  if (choosingCheckOut(s) && canCheckOut(s.checkIn as string, iso, h, booked, maxNights)) return true
  return canCheckIn(iso, h, booked)
}

/** Aturan memilih tanggal (PRD 4.2). Mengembalikan pilihan baru, atau pilihan lama bila tanggal tidak bisa dipilih. */
export function pickDate(s: Selection, iso: string, h: Horizon, booked: Set<string>, maxNights: number): Selection {
  if (choosingCheckOut(s) && iso > (s.checkIn as string) && canCheckOut(s.checkIn as string, iso, h, booked, maxNights)) {
    return { checkIn: s.checkIn, checkOut: iso }
  }
  if (canCheckIn(iso, h, booked)) return { checkIn: iso, checkOut: null }
  return s
}

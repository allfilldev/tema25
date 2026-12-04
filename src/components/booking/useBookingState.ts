'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import { booking } from '@/content/booking'
import { holidays } from '@/content/holidays'
import { site } from '@/content/site'
import type { UnitId } from '@/content/types'
import { unitById } from '@/content/units'
import { bookedNights, horizon, pickDate, type Selection } from '@/lib/availability'
import { todayJakarta } from '@/lib/dates'
import { type PricingRules, quote } from '@/lib/pricing'

export const rules: PricingRules = { ...booking, holidays }

/** Status kalender: unit, tanggal, dan tamu. Semua perhitungan di `src/lib`. */
export function useBookingState(initialUnit: UnitId) {
  const [today] = useState(() => todayJakarta())
  const h = useMemo(() => horizon(today, booking.horizonMonths), [today])
  const [unitId, setUnitId] = useState<UnitId>(initialUnit)
  const unit = unitById(unitId)
  const [sel, setSel] = useState<Selection>({ checkIn: null, checkOut: null })
  const [adults, setAdults] = useState(unit.defaultGuests.adults)
  const [kids, setKids] = useState(unit.defaultGuests.kids)

  const booked = useMemo(
    () => bookedNights(unitId, booking, { isDemo: site.showcase.isDemo, today, lastDay: h.lastDay }),
    [unitId, today, h.lastDay],
  )

  const unitRef = useRef<UnitId>(initialUnit)

  /** Ganti unit: tanggal dipertahankan, tamu kembali ke default unit itu, kecuali `guests` diisi (dewasa, anak 0). */
  const selectUnit = useCallback((id: UnitId, guests?: number | null) => {
    if (unitRef.current !== id) {
      unitRef.current = id
      setUnitId(id)
      const u = unitById(id)
      setAdults(u.defaultGuests.adults)
      setKids(u.defaultGuests.kids)
    }
    if (guests) {
      setAdults(guests)
      setKids(0)
    }
  }, [])

  const pick = useCallback(
    (iso: string) => setSel((s) => pickDate(s, iso, h, booked, booking.maxNights)),
    [h, booked],
  )

  const q = useMemo(
    () => quote({ unit, checkIn: sel.checkIn, checkOut: sel.checkOut, adults, kids, booked, rules }),
    [unit, sel, adults, kids, booked],
  )

  return { today, h, unit, unitId, selectUnit, sel, pick, adults, setAdults, kids, setKids, booked, q }
}

export type BookingState = ReturnType<typeof useBookingState>

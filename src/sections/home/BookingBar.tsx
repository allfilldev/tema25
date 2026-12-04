'use client'

import { useState } from 'react'
import { useBooking } from '@/components/booking/BookingProvider'
import { prefetchCalendar } from '@/components/booking/BookingLink'
import type { UnitId } from '@/content/types'
import { ui } from '@/content/ui'
import { unitById, units } from '@/content/units'

const cell = 'flex min-h-[72px] flex-col justify-center gap-1.5 border-white/15 px-5 text-left lg:min-h-[88px] lg:px-6'
const label = 'mono text-[11px] text-white/55'

/** Bar booking hitam di bawah hero: unit, tanggal, tamu. Tanggal dan total dipilih di kalender booking. */
export function BookingBar() {
  const { open } = useBooking()
  const [unitId, setUnitId] = useState<UnitId>(units[0].id)
  const unit = unitById(unitId)
  const [guests, setGuests] = useState(unit.capacity.normal)

  const go = (el: HTMLElement) => open(unitId, el, guests)

  return (
    <div className="bg-ink text-white" onMouseEnter={prefetchCalendar} onTouchStart={prefetchCalendar}>
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_auto]">
        <label className={`${cell} col-span-2 border-b lg:col-span-1 lg:border-r lg:border-b-0`}>
          <span className={label}>Unit</span>
          <span className="relative">
            <select
              value={unitId}
              onChange={(e) => {
                const id = e.target.value as UnitId
                setUnitId(id)
                setGuests(unitById(id).capacity.normal)
              }}
              className="w-full cursor-pointer appearance-none border-0 bg-transparent p-0 pr-6 text-[17px] text-white outline-none focus-visible:underline"
            >
              {units.map((u) => (
                <option key={u.id} value={u.id} className="text-ink">
                  {u.name}
                </option>
              ))}
            </select>
            <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 text-white/60">
              ↓
            </span>
          </span>
        </label>
        <button type="button" onClick={(e) => go(e.currentTarget)} className={`${cell} cursor-pointer border-0 border-r border-b bg-transparent text-white lg:border-b-0`}>
          <span className={label}>{ui.booking.checkIn}</span>
          <span className="text-[17px] text-white/80">{ui.booking.pickDate}</span>
        </button>
        <button type="button" onClick={(e) => go(e.currentTarget)} className={`${cell} cursor-pointer border-0 border-b bg-transparent text-white lg:border-r lg:border-b-0`}>
          <span className={label}>{ui.booking.checkOut}</span>
          <span className="text-[17px] text-white/80">{ui.booking.pickDate}</span>
        </button>
        <div className={`${cell} col-span-2 lg:col-span-1`} role="group" aria-label="Jumlah tamu">
          <span className={label}>Tamu</span>
          <span className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Kurangi tamu"
              disabled={guests <= 1}
              onClick={() => setGuests((n) => Math.max(1, n - 1))}
              className="grid size-8 cursor-pointer place-items-center border border-white/30 bg-transparent text-white hover:border-white disabled:cursor-default disabled:opacity-35"
            >
              −
            </button>
            <span aria-live="polite" className="min-w-[56px] text-[17px]">
              {guests} tamu
            </span>
            <button
              type="button"
              aria-label="Tambah tamu"
              disabled={guests >= unit.capacity.max}
              onClick={() => setGuests((n) => Math.min(unit.capacity.max, n + 1))}
              className="grid size-8 cursor-pointer place-items-center border border-white/30 bg-transparent text-white hover:border-white disabled:cursor-default disabled:opacity-35"
            >
              +
            </button>
          </span>
        </div>
        <button
          type="button"
          data-hero-cta=""
          onClick={(e) => go(e.currentTarget)}
          className="col-span-2 flex min-h-16 cursor-pointer items-center justify-center gap-3 border-0 bg-ac px-8 text-[16px] font-medium text-white transition-[filter] hover:brightness-125 lg:col-span-1 lg:min-h-0"
        >
          Cek ketersediaan <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  )
}

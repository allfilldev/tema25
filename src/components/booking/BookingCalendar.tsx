'use client'

import clsx from 'clsx'
import { useEffect } from 'react'
import { booking } from '@/content/booking'
import type { UnitId } from '@/content/types'
import { ui } from '@/content/ui'
import { units } from '@/content/units'
import { labelShort } from '@/lib/dates'
import { rupiahShort } from '@/lib/format'
import { GuestStepper } from './GuestStepper'
import { MonthGrid } from './MonthGrid'
import { PriceSummary } from './PriceSummary'
import { useBookingState } from './useBookingState'

type Props = {
  layout: 'wide' | 'stack'
  requestedUnit: UnitId | null
  requestedGuests?: number | null
  openSeq: number
}

/** Kalender booking: tab unit, tanggal, tamu, ringkasan biaya (PRD 4.2 sampai 4.5). */
export function BookingCalendar({ layout, requestedUnit, requestedGuests = null, openSeq }: Props) {
  const s = useBookingState(requestedUnit ?? booking.defaultUnit)
  const { selectUnit } = s

  // Modal dibuka dengan unit tertentu (#booking-kabut): pilih unit itu.
  useEffect(() => {
    if (requestedUnit) selectUnit(requestedUnit, requestedGuests)
  }, [openSeq, requestedUnit, requestedGuests, selectUnit])

  const wide = layout === 'wide'

  return (
    <section
      aria-label={ui.booking.title}
      className={clsx('font-sans text-ink', wide ? 'grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-start gap-8' : 'flex flex-col gap-3.5')}
    >
      <div className="flex min-w-0 flex-col gap-3.5">
        <div role="group" aria-label={ui.booking.unitGroup} className="grid grid-cols-3 gap-1 rounded-[14px] bg-lt2 p-1">
          {units.map((u) => {
            const on = u.id === s.unitId
            return (
              <button
                key={u.id}
                type="button"
                aria-pressed={on}
                onClick={() => selectUnit(u.id)}
                className={clsx(
                  'flex min-h-[52px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[10px] border-0 px-1 py-1.5 font-sans transition-colors duration-150',
                  on ? 'bg-ink text-white' : 'bg-transparent text-ink hover:bg-white/70',
                )}
              >
                <span className="text-sm font-bold">{u.name}</span>
                <span className={clsx('text-xs', on ? 'text-[#CBD5E1]' : 'text-meta')}>
                  {ui.booking.from} {rupiahShort(u.prices.weekday)}
                </span>
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-2 overflow-hidden rounded-[14px] border border-line">
          <div className="border-r border-line px-3.5 py-2.5">
            <div className="text-xs font-semibold text-meta">
              {ui.booking.checkIn} · {booking.checkInTime}
            </div>
            <div className="mt-[3px] text-base font-bold">{s.sel.checkIn ? labelShort(s.sel.checkIn) : ui.booking.pickDate}</div>
          </div>
          <div className="px-3.5 py-2.5">
            <div className="text-xs font-semibold text-meta">
              {ui.booking.checkOut} · {booking.checkOutTime}
            </div>
            <div className="mt-[3px] text-base font-bold">{s.sel.checkOut ? labelShort(s.sel.checkOut) : ui.booking.pickDate}</div>
          </div>
        </div>

        <MonthGrid s={s} />

        <ul className="m-0 flex list-none flex-wrap gap-x-3.5 gap-y-1.5 p-0 text-xs text-body">
          <Legend dot="bg-legend-weekday">{ui.booking.legend.weekday}</Legend>
          <Legend dot="bg-tint-ink">{ui.booking.legend.weekend}</Legend>
          <Legend dot="bg-tint-ink2">{ui.booking.legend.peak}</Legend>
          <Legend dot="bg-holiday">{ui.booking.legend.holiday}</Legend>
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2.5 w-3.5 rounded-[3px] bg-lt2" />
            {ui.booking.legend.full}
          </li>
        </ul>
      </div>

      <div className="flex min-w-0 flex-col gap-3.5">
        <GuestStepper s={s} wide={wide} />
        <PriceSummary s={s} />
      </div>
    </section>
  )
}

function Legend({ dot, children }: { dot: string; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-1.5">
      <span aria-hidden="true" className={clsx('size-2 rounded-full', dot)} />
      {children}
    </li>
  )
}

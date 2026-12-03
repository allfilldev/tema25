'use client'

import { booking } from '@/content/booking'
import { ui } from '@/content/ui'
import { rupiah } from '@/lib/format'
import type { BookingState } from './useBookingState'

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
  labelWidth,
}: {
  label: string
  value: number
  min: number
  max: number
  onChange: (n: number) => void
  labelWidth: number
}) {
  const lower = label.toLowerCase()
  const btn =
    'size-11 cursor-pointer rounded-full border border-line-strong bg-white font-sans text-xl text-ink transition-colors hover:border-ink disabled:cursor-default disabled:opacity-40'
  return (
    <div className="flex items-center gap-2.5" role="group" aria-label={label}>
      <span className="text-sm font-semibold" style={{ minWidth: labelWidth }}>
        {label}
      </span>
      <button type="button" className={btn} aria-label={`Kurangi ${lower}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
        −
      </button>
      <span aria-live="polite" className="min-w-[22px] text-center text-base font-bold">
        {value}
      </span>
      <button type="button" className={btn} aria-label={`Tambah ${lower}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
        +
      </button>
    </div>
  )
}

/** Stepper dewasa dan anak, plus teks kapasitas (PRD 4.4). */
export function GuestStepper({ s, wide }: { s: BookingState; wide: boolean }) {
  const { unit } = s
  return (
    <div className={wide ? 'flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 pt-0.5' : 'flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-t border-line pt-3.5'}>
      <Stepper label={ui.booking.adults} value={s.adults} min={1} max={booking.guestLimits.adultsMax} onChange={s.setAdults} labelWidth={52} />
      <Stepper label={ui.booking.kids} value={s.kids} min={0} max={booking.guestLimits.kidsMax} onChange={s.setKids} labelWidth={36} />
      <span className="w-full text-xs text-meta">
        {`${unit.name}: normal ${unit.capacity.normal} tamu, maksimal ${unit.capacity.max}. Tamu tambahan ${rupiah(booking.extraGuestFee)}/orang/malam.`}
        <span className="mt-0.5 block">{ui.booking.kidsHelp}</span>
      </span>
    </div>
  )
}

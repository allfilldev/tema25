'use client'

import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'
import { booking } from '@/content/booking'
import { ui } from '@/content/ui'
import { canCheckIn, canCheckOut, choosingCheckOut, selectable } from '@/lib/availability'
import { addDays, addMonths, dayOfWeek, labelAria, labelMonth, monthGrid, monthOf } from '@/lib/dates'
import { rupiah, rupiahShort } from '@/lib/format'
import { holidayMap, nightKind } from '@/lib/pricing'
import { Icon } from '../Icon'
import { type BookingState, rules } from './useBookingState'

const hol = holidayMap(rules.holidays)
const KIND_ARIA = { weekday: 'weekday', weekend: 'weekend', peak: 'musim ramai' } as const

/** Grid tanggal dengan roving tabindex dan navigasi keyboard pola WAI-ARIA date picker (PRD 4.2). */
export function MonthGrid({ s }: { s: BookingState }) {
  const { h, sel, booked, unit, pick } = s
  const [view, setView] = useState(() => monthOf(sel.checkIn ?? h.today))
  const [focusDate, setFocusDate] = useState<string | null>(null)
  const kbd = useRef(false)
  const grid = useRef<HTMLDivElement>(null)

  const clampMonth = (ym: string) => (ym < h.firstMonth ? h.firstMonth : ym > h.lastMonth ? h.lastMonth : ym)
  const clampDate = (iso: string) => {
    const first = `${h.firstMonth}-01`
    return iso < first ? first : iso > h.lastDay ? h.lastDay : iso
  }

  const cells = monthGrid(view)
  const isSel = (iso: string) => iso === sel.checkIn || iso === sel.checkOut
  const canPick = (iso: string) => selectable(iso, sel, h, booked, booking.maxNights)

  // Sel yang bisa di-Tab: tanggal terfokus, terpilih, hari ini, atau tanggal pertama yang bisa dipilih.
  const inView = (iso: string | null): iso is string => !!iso && monthOf(iso) === view
  const real = cells.filter((c): c is string => !!c)
  const tabbable =
    (inView(focusDate) && focusDate) ||
    (inView(sel.checkIn) && sel.checkIn) ||
    (inView(h.today) && h.today) ||
    real.find(canPick) ||
    real[0]

  useEffect(() => {
    if (!kbd.current || !focusDate) return
    kbd.current = false
    grid.current?.querySelector<HTMLButtonElement>(`[data-date="${focusDate}"]`)?.focus()
  }, [focusDate, view])

  const moveTo = (iso: string) => {
    const t = clampDate(iso)
    kbd.current = true
    setFocusDate(t)
    if (monthOf(t) !== view) setView(monthOf(t))
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, iso: string) => {
    const dow = (dayOfWeek(iso) + 6) % 7 // 0 = Senin
    const map: Record<string, () => string> = {
      ArrowLeft: () => addDays(iso, -1),
      ArrowRight: () => addDays(iso, 1),
      ArrowUp: () => addDays(iso, -7),
      ArrowDown: () => addDays(iso, 7),
      Home: () => addDays(iso, -dow),
      End: () => addDays(iso, 6 - dow),
      PageUp: () => shiftMonth(iso, -1),
      PageDown: () => shiftMonth(iso, 1),
    }
    const fn = map[e.key]
    if (fn) {
      e.preventDefault()
      moveTo(fn())
    }
  }

  const goMonth = (n: number) => {
    setView((v) => clampMonth(addMonths(v, n)))
    setFocusDate(null)
  }

  const choosingOut = choosingCheckOut(sel)

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <MonthButton label={ui.booking.prevMonth} icon="chevronLeft" disabled={view <= h.firstMonth} onClick={() => goMonth(-1)} />
        <span aria-live="polite" className="font-display text-base font-bold">
          {labelMonth(view)}
        </span>
        <MonthButton label={ui.booking.nextMonth} icon="chevronRight" disabled={view >= h.lastMonth} onClick={() => goMonth(1)} />
      </div>
      <div
        aria-hidden="true"
        className="mb-1 grid grid-cols-7 gap-1 text-center text-xs font-semibold text-meta"
      >
        {ui.booking.weekdays.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div ref={grid} role="group" aria-label={labelMonth(view)} className="grid grid-cols-7 gap-1">
        {cells.map((iso, i) => {
          if (!iso) return <span key={`b${i}`} aria-hidden="true" />
          const out = iso < h.today || iso > h.lastDay
          const bookedNight = booked.has(iso)
          const validOut = choosingOut && canCheckOut(sel.checkIn as string, iso, h, booked, booking.maxNights)
          const full = !out && bookedNight && !validOut
          const selected = isSel(iso)
          const inRange = !!sel.checkIn && !!sel.checkOut && iso > sel.checkIn && iso < sel.checkOut
          const pickable = !out && (validOut || canCheckIn(iso, h, booked))
          const kind = nightKind(iso, { ...rules, holidays: hol })
          const price = unit.prices[kind]
          const holiday = hol.get(iso)
          const day = Number(iso.slice(8))

          const parts: string[] = []
          if (iso === sel.checkIn) parts.push(ui.booking.checkIn)
          else if (iso === sel.checkOut) parts.push(ui.booking.checkOut)
          parts.push(labelAria(iso))
          if (out) parts.push('tidak tersedia')
          else if (full) parts.push('penuh')
          else parts.push(KIND_ARIA[kind], rupiah(price))
          if (holiday) parts.push(`libur ${holiday}`)

          return (
            <button
              key={iso}
              type="button"
              data-date={iso}
              tabIndex={iso === tabbable ? 0 : -1}
              aria-disabled={!pickable || undefined}
              aria-pressed={selected || undefined}
              aria-label={parts.join(', ')}
              onClick={() => {
                setFocusDate(iso)
                if (pickable) pick(iso)
              }}
              onKeyDown={(e) => onKeyDown(e, iso)}
              className={clsx(
                'relative flex h-12 min-w-0 flex-col items-center justify-center gap-px rounded-[10px] p-0 font-sans transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink',
                selected
                  ? 'cursor-pointer border-[1.5px] border-[var(--selbd)] bg-[var(--selbg)] text-[var(--selfg)]'
                  : inRange
                    ? 'cursor-pointer border border-transparent bg-[var(--tint)] text-ink'
                    : out
                      ? 'cursor-default border border-transparent bg-transparent text-past'
                      : full
                        ? 'cursor-not-allowed border border-transparent bg-lt2 text-full'
                        : 'cursor-pointer border border-cell-line bg-white text-ink hover:border-line-strong',
              )}
            >
              <span className={clsx('text-sm font-semibold', full && !selected && 'line-through')}>{day}</span>
              {!out && (
                <span
                  className={clsx(
                    'text-[10.5px] font-semibold whitespace-nowrap',
                    selected
                      ? 'text-[var(--selfg)]'
                      : full
                        ? 'text-full'
                        : kind === 'weekday'
                          ? 'text-meta'
                          : kind === 'weekend'
                            ? 'text-tint-ink'
                            : 'text-tint-ink2',
                  )}
                >
                  {full ? ui.booking.full : rupiahShort(price)}
                </span>
              )}
              {holiday && <span aria-hidden="true" className="absolute top-[5px] right-1.5 size-1.5 rounded-full bg-holiday" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function shiftMonth(iso: string, n: number): string {
  const ym = addMonths(monthOf(iso), n)
  const day = Math.min(Number(iso.slice(8)), Number(addDays(`${addMonths(ym, 1)}-01`, -1).slice(8)))
  return `${ym}-${String(day).padStart(2, '0')}`
}

function MonthButton({
  label,
  icon,
  disabled,
  onClick,
}: {
  label: string
  icon: 'chevronLeft' | 'chevronRight'
  disabled: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-white p-0 text-ink transition-colors hover:border-line-strong disabled:cursor-default disabled:opacity-35"
    >
      <Icon name={icon} />
    </button>
  )
}

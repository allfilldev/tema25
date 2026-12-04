'use client'

import { useMemo, useState } from 'react'
import { useBooking } from '@/components/booking/BookingProvider'
import { prefetchCalendar } from '@/components/booking/BookingLink'
import { home } from '@/content/home'
import { site } from '@/content/site'
import type { UnitId } from '@/content/types'
import { unitById, units } from '@/content/units'
import { addDays, labelWithYear, todayJakarta } from '@/lib/dates'
import { rupiahCard } from '@/lib/format'
import { buildWaUrl } from '@/lib/whatsapp'

const lbl = 'mono mb-2 block text-meta'

/** Section booking hijau pinus: harga singkat di kiri, form tanya tanggal ke WhatsApp di kanan. */
export function BookingRequest() {
  const t = home.cta
  const b = home.booking
  const { open } = useBooking()
  const today = useMemo(() => todayJakarta(), [])
  const [name, setName] = useState('')
  const [unitId, setUnitId] = useState<UnitId>(units[0].id)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(units[0].capacity.normal)
  const [error, setError] = useState('')
  const unit = unitById(unitId)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !checkIn || !checkOut) return setError('Isi nama dan kedua tanggal dulu.')
    if (checkOut <= checkIn) return setError('Tanggal check-out harus setelah check-in.')
    setError('')
    const text = [
      `Halo ${site.name}, saya ${name.trim()}.`,
      `Mau tanya ${unit.name}: ${labelWithYear(checkIn)} sampai ${labelWithYear(checkOut)}, ${guests} tamu.`,
      'Apakah tanggal ini masih kosong?',
    ].join('\n')
    window.open(buildWaUrl(site.contact.whatsapp, text), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="booking-form" data-tone="dark" aria-labelledby="booking-title" className="bg-ac text-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-20 lg:px-12 lg:py-[120px]">
        <div className="flex flex-col justify-between gap-10">
          <div className="flex flex-col gap-5">
            <h2 id="booking-title" className="h2 text-white!">
              {t.title.text}
            </h2>
            <p className="m-0 max-w-[380px] text-[16px] leading-[1.6] text-white/75 lg:text-[17px]">{t.lead}</p>
          </div>
          <dl className="m-0 border-t border-white/20">
            <div className="mono grid grid-cols-[1fr_auto_auto] gap-x-6 py-3 text-[11px] text-white/50">
              <dt>{b.unit}</dt>
              <dd className="m-0 w-20 text-right">{b.weekday}</dd>
              <dd className="m-0 w-20 text-right">{b.weekend}</dd>
            </div>
            {units.map((u) => (
              <div key={u.id} className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-6 border-t border-white/20 py-4">
                <dt className="text-[17px] font-medium tracking-[-0.01em]">{u.name}</dt>
                <dd className="mono m-0 w-20 text-right text-white/80">{rupiahCard(u.prices.weekday)}</dd>
                <dd className="mono m-0 w-20 text-right text-white/80">{rupiahCard(u.prices.weekend)}</dd>
              </div>
            ))}
            <p className="mono m-0 border-t border-white/20 pt-3 text-[11px] text-white/50">{b.perNight}</p>
          </dl>
        </div>

        <form onSubmit={submit} noValidate className="flex flex-col gap-6 bg-white p-6 text-ink sm:p-8 lg:p-10" aria-label={b.label}>
          <p className="mono m-0 text-meta">{b.label}</p>
          <label data-reveal="" className="block">
            <span className={lbl}>Nama</span>
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Nama kamu" className="field" />
          </label>
          <fieldset data-reveal="" style={{ transitionDelay: '80ms' }} className="m-0 border-0 p-0">
            <legend className={lbl}>{b.unit}</legend>
            <div className="grid grid-cols-3">
              {units.map((u, k) => (
                <label
                  key={u.id}
                  className={`flex min-h-12 cursor-pointer items-center justify-center border px-2 text-center text-[14px] transition-colors ${k > 0 ? '-ml-px' : ''} ${
                    unitId === u.id ? 'relative z-[1] border-ink bg-ink text-white' : 'border-line-strong text-ink hover:border-ink'
                  }`}
                >
                  <input
                    type="radio"
                    name="unit"
                    value={u.id}
                    checked={unitId === u.id}
                    onChange={() => {
                      setUnitId(u.id)
                      setGuests(u.capacity.normal)
                    }}
                    className="sr-only"
                  />
                  {u.name}
                </label>
              ))}
            </div>
          </fieldset>
          <div data-reveal="" style={{ transitionDelay: '160ms' }} className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className={lbl}>Check-in</span>
              <input
                type="date"
                min={today}
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value)
                  if (!checkOut || checkOut <= e.target.value) setCheckOut(addDays(e.target.value, 1))
                }}
                className="field"
              />
            </label>
            <label className="block">
              <span className={lbl}>Check-out</span>
              <input
                type="date"
                min={checkIn ? addDays(checkIn, 1) : addDays(today, 1)}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="field"
              />
            </label>
          </div>
          <div data-reveal="" style={{ transitionDelay: '240ms' }} role="group" aria-label="Jumlah tamu">
            <span className={lbl}>Tamu</span>
            <div className="flex min-h-[52px] items-center justify-between border border-line-strong px-2">
              <button
                type="button"
                aria-label="Kurangi tamu"
                disabled={guests <= 1}
                onClick={() => setGuests((n) => Math.max(1, n - 1))}
                className="grid size-10 cursor-pointer place-items-center border-0 bg-transparent text-xl text-ink disabled:cursor-default disabled:opacity-35"
              >
                −
              </button>
              <span aria-live="polite" className="text-[15px]">
                {guests} tamu <span className="text-meta">(maks {unit.capacity.max})</span>
              </span>
              <button
                type="button"
                aria-label="Tambah tamu"
                disabled={guests >= unit.capacity.max}
                onClick={() => setGuests((n) => Math.min(unit.capacity.max, n + 1))}
                className="grid size-10 cursor-pointer place-items-center border-0 bg-transparent text-xl text-ink disabled:cursor-default disabled:opacity-35"
              >
                +
              </button>
            </div>
          </div>
          {error && (
            <p role="alert" className="m-0 text-sm text-error">
              {error}
            </p>
          )}
          <div data-reveal="" style={{ transitionDelay: '320ms' }} className="flex flex-col gap-3">
            <button type="submit" className="btn btn-ink w-full cursor-pointer">
              Kirim ke WhatsApp <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              onMouseEnter={prefetchCalendar}
              onClick={(e) => open(unitId, e.currentTarget, guests)}
              className="cursor-pointer border-0 bg-transparent p-0 text-center text-[14px] text-body underline underline-offset-4 hover:text-ink"
            >
              {b.pick}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

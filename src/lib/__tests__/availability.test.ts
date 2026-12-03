import { describe, expect, it } from 'vitest'
import { booking } from '@/content/booking'
import { bookedNights, canCheckIn, canCheckOut, horizon, pickDate, selectable } from '@/lib/availability'
import { addDays } from '@/lib/dates'

const today = '2026-12-03'
const h = horizon(today, 6)

describe('horizon', () => {
  it('6 bulan termasuk bulan berjalan', () => {
    expect(h.firstMonth).toBe('2026-12')
    expect(h.lastMonth).toBe('2027-05')
    expect(h.lastDay).toBe('2027-05-31')
  })
})

describe('bookedNights', () => {
  it('demo: pola contoh selalu muncul dalam 30 hari ke depan dan berulang', () => {
    for (const id of ['pinus', 'teras', 'kabut'] as const) {
      const set = bookedNights(id, booking, { isDemo: true, today, lastDay: h.lastDay })
      const within30 = [...set].filter((d) => d > today && d <= addDays(today, 30))
      expect(within30.length).toBeGreaterThan(0)
      const first = booking.demoBooked!.offsets[id][0]
      expect(set.has(addDays(today, first + 28))).toBe(true)
      expect([...set].every((d) => d <= h.lastDay)).toBe(true)
    }
  })
  it('isDemo false: hanya booking.booked', () => {
    const cfg = { ...booking, booked: { ...booking.booked, pinus: ['2026-12-20'] } }
    const set = bookedNights('pinus', cfg, { isDemo: false, today, lastDay: h.lastDay })
    expect([...set]).toEqual(['2026-12-20'])
  })
})

describe('check-in dan check-out', () => {
  const booked = new Set(['2026-12-15'])
  it('tanggal lewat dan malam penuh tidak bisa check-in', () => {
    expect(canCheckIn('2026-12-02', h, booked)).toBe(false)
    expect(canCheckIn('2026-12-03', h, booked)).toBe(true)
    expect(canCheckIn('2026-12-15', h, booked)).toBe(false)
    expect(canCheckIn('2027-06-01', h, booked)).toBe(false)
  })
  it('malam penuh boleh menjadi check-out', () => {
    expect(canCheckOut('2026-12-13', '2026-12-15', h, booked, 30)).toBe(true)
    expect(canCheckOut('2026-12-13', '2026-12-16', h, booked, 30)).toBe(false)
    expect(selectable('2026-12-15', { checkIn: '2026-12-13', checkOut: null }, h, booked, 30)).toBe(true)
    expect(selectable('2026-12-15', { checkIn: null, checkOut: null }, h, booked, 30)).toBe(false)
  })
  it('lebih dari maxNights tidak bisa check-out', () => {
    expect(canCheckOut('2026-12-03', '2027-01-02', h, new Set(), 30)).toBe(true)
    expect(canCheckOut('2026-12-03', '2027-01-03', h, new Set(), 30)).toBe(false)
  })
})

describe('pickDate', () => {
  const booked = new Set(['2026-12-15'])
  const empty = { checkIn: null, checkOut: null }
  it('klik pertama check-in, klik berikutnya check-out', () => {
    const a = pickDate(empty, '2026-12-10', h, booked, 30)
    expect(a).toEqual({ checkIn: '2026-12-10', checkOut: null })
    expect(pickDate(a, '2026-12-13', h, booked, 30)).toEqual({ checkIn: '2026-12-10', checkOut: '2026-12-13' })
  })
  it('tanggal lebih kecil atau sama memulai ulang check-in', () => {
    const a = { checkIn: '2026-12-10', checkOut: null }
    expect(pickDate(a, '2026-12-08', h, booked, 30)).toEqual({ checkIn: '2026-12-08', checkOut: null })
  })
  it('rentang melewati malam penuh memulai ulang check-in', () => {
    const a = { checkIn: '2026-12-13', checkOut: null }
    expect(pickDate(a, '2026-12-18', h, booked, 30)).toEqual({ checkIn: '2026-12-18', checkOut: null })
  })
  it('sudah lengkap: klik baru memulai ulang', () => {
    const a = { checkIn: '2026-12-10', checkOut: '2026-12-13' }
    expect(pickDate(a, '2026-12-20', h, booked, 30)).toEqual({ checkIn: '2026-12-20', checkOut: null })
  })
  it('tanggal yang tidak bisa dipilih diabaikan', () => {
    expect(pickDate(empty, '2026-12-15', h, booked, 30)).toBe(empty)
    expect(pickDate(empty, '2026-12-01', h, booked, 30)).toBe(empty)
  })
})

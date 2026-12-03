import { describe, expect, it } from 'vitest'
import { unitById } from '@/content/units'
import { nightKind, quote, summaryLines, warningText } from '@/lib/pricing'
import { rules } from './helpers'

const none = new Set<string>()

describe('nightKind', () => {
  it('Jumat dan Sabtu weekend, Minggu sampai Kamis weekday', () => {
    expect(nightKind('2026-12-10', rules)).toBe('weekday') // Kamis
    expect(nightKind('2026-12-11', rules)).toBe('weekend') // Jumat
    expect(nightKind('2026-12-12', rules)).toBe('weekend') // Sabtu
    expect(nightKind('2026-12-13', rules)).toBe('weekday') // Minggu
  })
  it('malam libur dan malam sebelum libur ikut weekend', () => {
    expect(nightKind('2027-01-05', rules)).toBe('weekend') // Isra Mikraj, Selasa
    expect(nightKind('2027-01-04', rules)).toBe('weekend') // malam sebelumnya, Senin
    expect(nightKind('2027-01-06', rules)).toBe('weekday')
  })
  it('24 sampai 31 Desember musim ramai, 1 Januari tidak', () => {
    expect(nightKind('2026-12-23', rules)).toBe('weekday')
    expect(nightKind('2026-12-24', rules)).toBe('peak')
    expect(nightKind('2026-12-25', rules)).toBe('peak')
    expect(nightKind('2026-12-31', rules)).toBe('peak')
    expect(nightKind('2027-12-24', rules)).toBe('peak')
  })
  it('Lebaran 2027 musim ramai', () => {
    expect(nightKind('2027-03-10', rules)).toBe('peak')
  })
})

describe('quote: contoh PRD 4.3', () => {
  it('Villa Pinus, Kam 10 sampai Min 13 Des 2026, 10 dewasa 2 anak', () => {
    const unit = unitById('pinus')
    const q = quote({ unit, checkIn: '2026-12-10', checkOut: '2026-12-13', adults: 10, kids: 2, booked: none, rules })
    expect(q.count).toEqual({ weekday: 1, weekend: 2, peak: 0 })
    expect(q.total).toBe(10_400_000)
    expect(q.dp).toBe(5_200_000)
    expect(q.warning).toBeNull()
    expect(summaryLines(q, unit, rules)).toEqual([
      { label: '1 malam weekday × Rp2.800.000', value: 'Rp2.800.000' },
      { label: '2 malam weekend × Rp3.800.000', value: 'Rp7.600.000' },
    ])
  })

  it('Kabin Kabut, Sen 14 sampai Kam 17 Des 2026, potongan menginap lama', () => {
    const unit = unitById('kabut')
    const q = quote({ unit, checkIn: '2026-12-14', checkOut: '2026-12-17', adults: 2, kids: 0, booked: none, rules })
    expect(q.subtotal.weekday).toBe(2_250_000)
    expect(q.discount).toBe(225_000)
    expect(q.total).toBe(2_025_000)
    expect(q.dp).toBe(1_012_500)
    expect(summaryLines(q, unit, rules)).toContainEqual({ label: 'Potongan 3 malam hari kerja (10%)', value: '-Rp225.000' })
  })

  it('Rumah Teras, 7 dewasa 1 anak, 2 malam weekday', () => {
    const unit = unitById('teras')
    const q = quote({ unit, checkIn: '2026-12-14', checkOut: '2026-12-16', adults: 7, kids: 1, booked: none, rules })
    expect(q.extraGuests).toBe(2)
    expect(q.extraFee).toBe(400_000)
    expect(q.total).toBe(2_800_000)
    expect(q.dp).toBe(1_400_000)
    expect(summaryLines(q, unit, rules)).toContainEqual({ label: '2 tamu tambahan × 2 malam', value: 'Rp400.000' })
  })

  it('Rumah Teras, Kam 24 sampai Jum 25 Des 2026: musim ramai minimal 2 malam', () => {
    const unit = unitById('teras')
    const q = quote({ unit, checkIn: '2026-12-24', checkOut: '2026-12-25', adults: 4, kids: 2, booked: none, rules })
    expect(q.count.peak).toBe(1)
    expect(q.warning).toBe('peakMin')
    expect(warningText(q.warning!, unit, rules)).toBe('Musim ramai minimal 2 malam.')
  })
})

describe('quote: peringatan', () => {
  it('melebihi kapasitas maksimal diprioritaskan', () => {
    const unit = unitById('kabut')
    const q = quote({ unit, checkIn: '2026-12-24', checkOut: '2026-12-25', adults: 3, kids: 1, booked: none, rules })
    expect(q.warning).toBe('overMax')
  })
  it('tanggal penuh di rentang', () => {
    const unit = unitById('pinus')
    const q = quote({
      unit,
      checkIn: '2026-12-14',
      checkOut: '2026-12-17',
      adults: 2,
      kids: 0,
      booked: new Set(['2026-12-15']),
      rules,
    })
    expect(q.warning).toBe('conflict')
  })
  it('tanpa potongan bila longStay null', () => {
    const unit = unitById('kabut')
    const q = quote({ unit, checkIn: '2026-12-14', checkOut: '2026-12-17', adults: 2, kids: 0, booked: none, rules: { ...rules, longStay: null } })
    expect(q.total).toBe(2_250_000)
  })
})

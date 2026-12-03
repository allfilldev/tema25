import { describe, expect, it } from 'vitest'
import {
  addDays,
  addMonths,
  diffDays,
  labelAria,
  labelMonth,
  labelShort,
  labelWithYear,
  monthGrid,
  todayJakarta,
} from '@/lib/dates'
import { wib } from './helpers'

describe('todayJakarta', () => {
  it('memakai WIB, bukan UTC', () => {
    // 23.30 UTC tanggal 2 Desember = 06.30 WIB tanggal 3 Desember.
    expect(todayJakarta(new Date('2026-12-02T23:30:00Z'))).toBe('2026-12-03')
    expect(todayJakarta(new Date('2026-12-03T16:59:00Z'))).toBe('2026-12-03')
    expect(todayJakarta(new Date('2026-12-03T17:00:00Z'))).toBe('2026-12-04')
    expect(todayJakarta(wib('2026-12-31', '23:59'))).toBe('2026-12-31')
  })
})

describe('aritmetika tanggal', () => {
  it('addDays melewati akhir bulan dan tahun', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
    expect(addDays('2027-03-01', -1)).toBe('2027-02-28')
  })
  it('diffDays dan addMonths', () => {
    expect(diffDays('2026-12-10', '2026-12-13')).toBe(3)
    expect(addMonths('2026-12', 1)).toBe('2027-01')
    expect(addMonths('2026-12', 5)).toBe('2027-05')
  })
})

describe('monthGrid', () => {
  it('Desember 2026 dimulai Selasa (satu sel kosong di depan, minggu mulai Senin)', () => {
    const g = monthGrid('2026-12')
    expect(g[0]).toBeNull()
    expect(g[1]).toBe('2026-12-01')
    expect(g.length % 7).toBe(0)
    expect(g.filter(Boolean)).toHaveLength(31)
  })
})

describe('label', () => {
  it('format Indonesia', () => {
    expect(labelShort('2026-12-10')).toBe('Kam, 10 Des')
    expect(labelWithYear('2026-12-13')).toBe('Min, 13 Des 2026')
    expect(labelAria('2026-12-10')).toBe('10 Desember 2026')
    expect(labelMonth('2026-12')).toBe('Desember 2026')
  })
})

import { describe, expect, it } from 'vitest'
import { units } from '@/content/units'
import { rupiah, rupiahCard, rupiahShort, unitChips, unitMeta } from '@/lib/format'

describe('format rupiah', () => {
  it('lengkap', () => {
    expect(rupiah(10_400_000)).toBe('Rp10.400.000')
    expect(rupiah(-225_000)).toBe('-Rp225.000')
  })
  it('pendek kalender', () => {
    expect(rupiahShort(2_800_000)).toBe('2,8jt')
    expect(rupiahShort(1_250_000)).toBe('1,25jt')
    expect(rupiahShort(1_000_000)).toBe('1jt')
    expect(rupiahShort(750_000)).toBe('750rb')
  })
  it('kartu', () => {
    expect(rupiahCard(2_800_000)).toBe('Rp2,8 jt')
    expect(rupiahCard(750_000)).toBe('Rp750 rb')
    expect(rupiahCard(1_000_000)).toBe('Rp1 jt')
  })
})

describe('label unit dari data', () => {
  it('meta kartu dan chip', () => {
    expect(unitMeta(units[0])).toBe('Villa private pool · 12 tamu')
    expect(unitMeta(units[1])).toBe('Homestay · 6 tamu')
    expect(unitChips(units[0])).toEqual(['12 tamu, maks 15', '3 kamar tidur', '3 kamar mandi', 'Parkir 4 mobil'])
  })
})

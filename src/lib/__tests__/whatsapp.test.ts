import { describe, expect, it } from 'vitest'
import { site } from '@/content/site'
import { buildBookingMessage, buildGroupMessage, buildWaUrl, generalWaUrl } from '@/lib/whatsapp'

const decode = (url: string) => new URL(url).searchParams.get('text')

describe('pesan booking', () => {
  it('format sama persis dengan PRD 4.5', () => {
    const text = buildBookingMessage({
      siteName: site.name,
      unitName: 'Villa Pinus',
      checkIn: '2026-12-10',
      checkOut: '2026-12-13',
      nights: 3,
      adults: 10,
      kids: 2,
      total: 10_400_000,
    })
    const url = buildWaUrl(site.contact.whatsapp, text)
    expect(url.startsWith('https://wa.me/62895326422692?text=')).toBe(true)
    expect(decode(url)).toBe(
      [
        'Halo Singgah, saya mau booking Villa Pinus.',
        'Check-in: Kam, 10 Des 2026',
        'Check-out: Min, 13 Des 2026 (3 malam)',
        'Tamu: 10 dewasa, 2 anak',
        'Estimasi total: Rp10.400.000',
        'Apakah tanggal ini masih tersedia?',
      ].join('\n'),
    )
  })
})

describe('pesan gabung unit', () => {
  it('dengan tanggal lengkap', () => {
    expect(buildGroupMessage({ siteName: 'Singgah', guests: 17, checkIn: '2026-12-10', checkOut: '2026-12-13' })).toBe(
      'Halo Singgah, kami rombongan 17 orang dan mau tanya gabung unit.\nTanggal: Kam, 10 Des 2026 sampai Min, 13 Des 2026\nApakah bisa?',
    )
  })
  it('tanggal belum lengkap', () => {
    expect(buildGroupMessage({ siteName: 'Singgah', guests: 17, checkIn: '2026-12-10', checkOut: null })).toContain(
      'Tanggal: belum pasti',
    )
  })
})

describe('pesan umum', () => {
  it('memakai salam pembuka', () => {
    expect(decode(generalWaUrl(site))).toBe('Halo Singgah, saya mau tanya soal menginap.')
  })
})

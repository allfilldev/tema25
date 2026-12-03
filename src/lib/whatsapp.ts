import { labelWithYear } from './dates'
import { rupiah } from './format'

export type BookingMessageInput = {
  siteName: string
  unitName: string
  checkIn: string
  checkOut: string
  nights: number
  adults: number
  kids: number
  total: number
}

/** Pesan booking (PRD 4.5). Fungsi murni. */
export function buildBookingMessage(i: BookingMessageInput): string {
  return [
    `Halo ${i.siteName}, saya mau booking ${i.unitName}.`,
    `Check-in: ${labelWithYear(i.checkIn)}`,
    `Check-out: ${labelWithYear(i.checkOut)} (${i.nights} malam)`,
    `Tamu: ${i.adults} dewasa, ${i.kids} anak`,
    `Estimasi total: ${rupiah(i.total)}`,
    'Apakah tanggal ini masih tersedia?',
  ].join('\n')
}

export type GroupMessageInput = {
  siteName: string
  guests: number
  checkIn: string | null
  checkOut: string | null
}

/** Pesan tanya gabung unit saat tamu melebihi kapasitas maksimal. */
export function buildGroupMessage(i: GroupMessageInput): string {
  const dates =
    i.checkIn && i.checkOut ? `${labelWithYear(i.checkIn)} sampai ${labelWithYear(i.checkOut)}` : 'belum pasti'
  return [
    `Halo ${i.siteName}, kami rombongan ${i.guests} orang dan mau tanya gabung unit.`,
    `Tanggal: ${dates}`,
    'Apakah bisa?',
  ].join('\n')
}

/** Link wa.me. Nomor tanpa tanda plus. */
export function buildWaUrl(phone: string, text?: string): string {
  return text ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}` : `https://wa.me/${phone}`
}

/** Link "Tanya via WhatsApp" dengan pesan pembuka. */
export function generalWaUrl(s: { contact: { whatsapp: string }; waGreeting: string }): string {
  return buildWaUrl(s.contact.whatsapp, s.waGreeting)
}

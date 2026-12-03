import type { BookingConfig } from './types'

/** Aturan harga, ketersediaan, dan batas tamu untuk kalender booking (PRD 4.2 sampai 4.5). */
export const booking: BookingConfig = {
  checkInTime: '14.00',
  checkOutTime: '12.00',
  /** 0 = Minggu ... 5 = Jumat, 6 = Sabtu (malam). */
  weekendNights: [5, 6],
  /** Malam sebelum libur nasional ikut harga weekend. */
  holidayEveIsWeekend: true,
  /**
   * Musim ramai, minimal `minNightsPeak` malam. Tanggal = malam (check-in malam itu).
   * Lebaran perlu diperbarui tiap tahun dari SKB 3 Menteri.
   */
  peakRanges: [
    { from: '12-24', to: '12-31', label: 'Natal dan tahun baru', recurring: true },
    // SKB 3 Menteri 2027: Nyepi 8 Maret, Idulfitri 10-11 Maret, cuti bersama 9, 12, dan 15 Maret.
    { from: '2027-03-08', to: '2027-03-14', label: 'Lebaran 2027' },
  ],
  minNightsPeak: 2,
  /** Per orang per malam. */
  extraGuestFee: 100_000,
  dpPercent: 50,
  /** Potongan menginap lama untuk malam weekday. Isi `null` untuk mematikan. */
  longStay: { minWeekdayNights: 3, percent: 10 },
  horizonMonths: 6,
  maxNights: 30,
  guestLimits: { adultsMax: 30, kidsMax: 20 },
  /** Malam penuh per unit, format 'YYYY-MM-DD'. Diisi pemilik. */
  booked: { pinus: [], teras: [], kabut: [] },
  /** Pola tanggal penuh contoh relatif terhadap hari ini. Hanya dipakai saat `site.showcase.isDemo`. */
  demoBooked: {
    offsets: {
      pinus: [1, 2, 15, 16, 23],
      teras: [2, 3, 16, 17, 24],
      kabut: [2, 15, 16, 22, 23],
    },
    repeatEveryDays: 28,
  },
  defaultUnit: 'pinus',
}

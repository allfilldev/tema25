import { photos } from './photos'
import type { Unit, UnitId } from './types'

/**
 * Tiga unit. Harga dan kapasitas di sini dipakai di Beranda, halaman Unit, tabel harga,
 * kalender, bar bawah HP, dan pesan WhatsApp. Ganti satu kali di sini.
 */
export const units: Unit[] = [
  {
    id: 'pinus',
    slug: 'villa-pinus',
    name: 'Villa Pinus',
    type: 'Villa private pool',
    desc: 'Untuk rombongan keluarga atau kantor. Kolam pribadi tepat di depan ruang keluarga.',
    capacity: { normal: 12, max: 15 },
    defaultGuests: { adults: 10, kids: 2 },
    prices: { weekday: 2_800_000, weekend: 3_800_000, peak: 4_500_000 },
    chips: ['3 kamar tidur', '3 kamar mandi'],
    facilities: ['Kolam pribadi 3 × 8 m', 'Karaoke sampai 22.00', 'Set BBQ', 'Dapur lengkap', 'Smart TV', 'Air panas'],
    parking: 4,
    photos: { main: photos.unitPinus, second: photos.kamarUtama },
  },
  {
    id: 'teras',
    slug: 'rumah-teras',
    name: 'Rumah Teras',
    type: 'Homestay keluarga',
    typeShort: 'Homestay',
    desc: 'Rumah kayu dengan teras panjang menghadap lembah. Pas untuk satu keluarga.',
    capacity: { normal: 6, max: 8 },
    defaultGuests: { adults: 4, kids: 2 },
    prices: { weekday: 1_200_000, weekend: 1_600_000, peak: 1_900_000 },
    chips: ['2 kamar tidur', '1 kamar mandi'],
    facilities: ['Teras view lembah', 'Dapur lengkap', 'BBQ portable', 'Wi-Fi 50 Mbps', 'Air panas', 'Handuk dan sabun'],
    parking: 2,
    photos: { main: photos.unitTeras, second: photos.terasPagi },
  },
  {
    id: 'kabut',
    slug: 'kabin-kabut',
    name: 'Kabin Kabut',
    type: 'Kabin glamping',
    desc: 'Kabin kayu untuk berdua di pinggir hutan pinus. Sarapan sudah termasuk.',
    capacity: { normal: 2, max: 3 },
    defaultGuests: { adults: 2, kids: 0 },
    prices: { weekday: 750_000, weekend: 1_000_000, peak: 1_250_000 },
    chips: ['1 kamar', 'Kamar mandi dalam'],
    facilities: ['Dek kayu', 'Api unggun', 'Sarapan untuk 2', 'Air panas', 'Jendela ke hutan', 'Wi-Fi 50 Mbps'],
    parking: 1,
    photos: { main: photos.unitKabut, second: photos.kabinInterior },
  },
]

export const unitById = (id: UnitId): Unit => units.find((u) => u.id === id) ?? units[0]

/** Harga weekday termurah (bar bawah HP). */
export const cheapestWeekday = (): number => Math.min(...units.map((u) => u.prices.weekday))

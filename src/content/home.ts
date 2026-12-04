import { photos } from './photos'
import { site } from './site'
import type { Photo, Short } from './types'

/** Teks section Beranda. `short` = versi artboard HP bila berbeda. */
export const home = {
  hero: {
    eyebrow: 'Cikole, Lembang',
    title: 'Tiga rumah di hutan pinus.',
    /** Foto besar kanan dan foto kecil kiri (hero split). */
    main: photos.unitPinus,
    inset: photos.kabutPagi,
    climate: ['±17°C', 'udara pagi'],
    lead: {
      text: 'Villa, homestay, dan kabin di Cikole, Lembang. Booking langsung ke pemilik.',
      short: 'Villa, homestay, dan kabin di Cikole. Booking langsung ke pemilik.',
    } satisfies Short,
    cta: 'Cek Tanggal & Booking',
    secondary: 'Lihat unit',
    /** Latar hero: 'video' (video loop, poster = frame pertama) atau 'slideshow' (gambar berganti otomatis). */
    mode: 'video' as 'video' | 'slideshow',
    /**
     * Slideshow hero: gambar berganti otomatis tiap `intervalSeconds` detik dengan crossfade.
     * `desktop` = gambar lanskap (1024 px ke atas), `hp` = gambar potret. Slide pertama juga poster LCP dan OG image.
     */
    slideshow: {
      intervalSeconds: 6,
      fadeMs: 1400,
      desktop: [photos.heroPoster, photos.kolam, photos.cta, photos.kabinInterior],
      hp: [photos.heroPosterHp, photos.unitPinus, photos.unitTeras, photos.unitKabut],
    } satisfies { intervalSeconds: number; fadeMs: number; desktop: Photo[]; hp: Photo[] },
    /** Chip rating: desktop "dari 128 ulasan Google", HP "· 128 ulasan Google". */
    rating: {
      text: `dari ${site.rating.count} ulasan ${site.rating.source}`,
      short: `· ${site.rating.count} ulasan ${site.rating.source}`,
    } satisfies Short,
  },
  about: { eyebrow: 'Tentang Singgah' },
  units: {
    eyebrow: 'Unit',
    title: 'Pilih tempat singgah',
    lead: 'Satu lahan, tiga suasana. Semua unit dikelola langsung oleh pemilik.',
    detail: 'Detail unit',
    book: 'Cek tanggal',
    more: 'Detail dan harga lengkap',
    from: 'mulai',
  },
  statement: {
    lines: ['Pagi berkabut,', 'malam di depan api.'],
    link: 'Lihat galeri',
    photo: photos.cta,
  },
  gallery: {
    eyebrow: 'Galeri',
    heading: 'Galeri',
    title: 'Pagi berkabut, malam di depan api.',
    cta: 'Cek tanggal kosong',
    /** Kolase desktop: posisi dalam persen lebar dan piksel dari atas. `hp: true` tampil di grid HP. */
    items: [
      { photo: photos.kabutPagi, title: 'Kabut pagi', sub: 'kebun pinus', left: '0', top: 140, width: '26%', ratio: '3 / 4', hp: true },
      { photo: photos.ruangKeluarga, title: 'Ruang keluarga', sub: 'Villa Pinus', left: '31%', top: 0, width: '30%', ratio: '4 / 3', hp: true },
      { photo: photos.kamarUtama, title: 'Kamar utama', sub: 'Villa Pinus', left: '66%', top: 50, width: '18%', ratio: '3 / 4', hp: false },
      { photo: photos.terasPagi, title: 'Teras pagi', sub: 'Rumah Teras', left: '87%', top: 380, width: '13%', ratio: '3 / 4', hp: false },
      { photo: photos.kamarMandi, title: 'Kamar mandi air panas', sub: 'Villa Pinus', left: '5%', top: 700, width: '24%', ratio: '4 / 3', hp: true },
      { photo: photos.kabinInterior, title: 'Malam di kabin', sub: 'Kabin Kabut', left: '40%', top: 700, width: '34%', ratio: '4 / 3', hp: true },
    ] satisfies {
      photo: Photo
      title: string
      sub: string
      left: string
      top: number
      width: string
      ratio: string
      hp: boolean
    }[],
  },
  reviews: {
    heading: 'Kata tamu',
    eyebrow: 'Ulasan',
    title: { text: 'Kata mereka yang sudah singgah.', short: 'Kata tamu.' } satisfies Short,
    ratingSuffix: { text: `dari ${site.rating.count} ulasan ${site.rating.source}`, short: `${site.rating.count} ulasan` } satisfies Short,
  },
  info: {
    eyebrow: 'Sebelum datang',
    title: 'Info penting, singkat.',
    more: 'Semua info menginap',
    cards: [
      { title: 'Fasilitas', desc: { text: 'Kolam, karaoke, BBQ, dapur lengkap.' }, href: '/info#fasilitas' },
      {
        title: 'Lokasi dan akses',
        desc: { text: '10 menit dari Orchid Forest. Hi-Ace bisa masuk.', short: '10 menit dari Orchid Forest.' },
        href: '/info#lokasi',
      },
      { title: 'Cara booking', desc: { text: '4 langkah, kurang dari 5 menit.' }, href: '/info#cara-booking' },
      { title: 'Aturan dan FAQ', desc: { text: 'Check-in 14.00, DP 50%, jam tenang 22.00.' }, href: '/info#aturan' },
    ] satisfies { title: string; desc: Short; href: string }[],
  },
  faqHome: { heading: 'Sebelum datang', lead: 'Pertanyaan lain langsung ke WhatsApp.', more: 'Semua info menginap' },
  booking: {
    label: 'Permintaan booking',
    unit: 'Unit',
    weekday: 'Weekday',
    weekend: 'Weekend',
    perNight: 'per malam',
    pick: 'Pilih tanggal & lihat total',
  },
  cta: {
    title: { text: 'Akhir pekan cepat penuh.', short: 'Akhir pekan cepat penuh.' } satisfies Short,
    lead: 'Cek tanggal, lihat totalnya, bayar DP. Selesai.',
    photo: photos.cta,
  },
}

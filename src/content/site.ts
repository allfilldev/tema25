import type { ThemeInput } from '@/lib/theme'

/** Brand, tema, kontak, dan teks global. Semua teks yang tampil di situs berasal dari folder `content`. */
export const site = {
  name: 'Singgah',
  /** Diisi saat deploy (nomor tema dan subdomain). */
  url: 'https://temaN.allfilldev.com',
  locale: 'id-ID',
  timeZone: 'Asia/Jakarta',
  description: 'Villa, homestay, dan kabin di Cikole, Lembang. Booking langsung ke pemilik, tanpa biaya aplikasi.',
  /** Ganti warna di sini, lalu build ulang. Warna turunan dihitung otomatis (src/lib/theme.ts). */
  theme: {
    aksen: '#1E3A2F',
    utama: '#141414',
    latar: '#F2F2F2',
    gaya: 'solid',
    teks: 'putih',
  } satisfies ThemeInput as ThemeInput,
  location: { label: 'Cikole, Lembang', region: 'Jawa Barat' },
  contact: {
    whatsapp: '62895326422692',
    whatsappDisplay: '+62 895-3264-22692',
    email: 'info@allfilldev.com',
    instagram: { url: 'https://www.instagram.com/allfilldev', handle: '@allfilldev' },
    address: 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang',
    mapsUrl: 'https://maps.app.goo.gl/rhZBkKp7CNydwZQh7',
    hoursLabel: 'Senin sampai Sabtu, 07.00 sampai 22.00 WIB',
  },
  rating: { value: '4,9', count: 128, source: 'Google' },
  intro:
    'Tiga unit kecil di Cikole, Lembang. Jauh dari ramai, dekat ke Tangkuban Parahu, dan bisa di-booking langsung ke pemilik.',
  stats: [
    { value: '3', unit: 'unit', label: 'Villa, homestay, dan kabin di satu lahan.' },
    { value: '12', unit: 'tamu', label: 'Kapasitas normal Villa Pinus, maksimal 15.' },
    { value: '±17', unit: '°C', label: 'Udara pagi di Cikole.' },
  ],
  /** Pita marquee hero. Item dengan `hp: false` tidak tampil di HP (sesuai artboard HP). */
  marquee: [
    { text: 'Kolam renang pribadi' },
    { text: 'Karaoke' },
    { text: 'BBQ dan api unggun' },
    { text: 'Air panas' },
    { text: 'Hi-Ace bisa masuk' },
    { text: 'Wi-Fi 50 Mbps', hp: false },
  ],
  waGreeting: 'Halo Singgah, saya mau tanya soal menginap.',
  showcase: {
    isDemo: true,
    credit: 'Tema oleh All Fill Dev',
    note: 'Nama dan unit adalah contoh untuk tema showcase.',
    /** CTA "pesan tema" All Fill Dev (sama dengan allfilldev.com). */
    studio: {
      whatsapp: '62895326422692',
      label: 'Chat WhatsApp Sekarang',
      message:
        'Halo All Fill Dev, saya sudah melihat katalog tema dan ingin konsultasi memilih tema yang cocok untuk usaha saya.',
    },
  },
  seo: { indexable: true, structuredData: false },
  copyrightYear: 2026,
}

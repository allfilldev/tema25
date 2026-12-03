import type { Short } from './types'

/** Teks pembuka, CTA, dan catatan harga halaman Unit dan Info. */
export const unitPage = {
  intro: {
    eyebrow: 'Unit dan harga',
    title: 'Tiga unit, satu lahan.',
    lead: 'Pilih sesuai jumlah rombongan. Mau gabung dua unit? Bisa, semuanya bersebelahan.',
    jumpLabel: 'Lompat ke bagian',
    priceChip: 'Harga',
  },
  /** Label harga per unit. */
  priceLabels: { weekday: 'Weekday', weekend: 'Weekend', peak: 'Musim ramai' },
  cta: 'Cek tanggal',
  pricing: {
    eyebrow: 'Harga',
    title: 'Cara harga dihitung.',
    columns: {
      unit: 'Unit',
      weekday: { label: 'Weekday', sub: 'Minggu sampai Kamis' },
      weekend: { label: 'Weekend', sub: 'Jumat dan Sabtu' },
      peak: { label: 'Musim ramai', sub: 'min. 2 malam' },
    },
    detailsTitle: 'Cara harga dihitung',
    /** `strong` ditebalkan di depan kalimat. `longStay: true` hanya tampil bila potongan aktif. */
    notes: [
      { strong: 'Libur nasional', text: ' dan malam sebelumnya ikut harga weekend. Tanggalnya ditandai merah di kalender.' },
      { strong: 'Musim ramai', text: ': Lebaran dan 24 Desember sampai 1 Januari, minimal 2 malam.' },
      { strong: 'Tamu tambahan', text: ' di atas kapasitas normal Rp100.000 per orang per malam, sudah termasuk kasur tambahan.' },
      { strong: 'DP 50%', text: ' untuk mengunci tanggal. Pelunasan paling lambat H-1.' },
      {
        strong: 'Menginap lama',
        text: ': 3 malam atau lebih di hari kerja dapat potongan 10%, langsung terhitung di kalender.',
        longStay: true,
      },
    ] satisfies { strong: string; text: string; longStay?: boolean }[],
  },
  ctaSection: {
    title: 'Sudah ketemu unitnya?',
    lead: 'Cek tanggal kosong dan totalnya langsung dari sini.',
  },
}

export const infoPage = {
  intro: {
    eyebrow: 'Info menginap',
    title: 'Semua yang perlu kamu tahu.',
    lead: {
      text: 'Fasilitas, lokasi, cara booking, aturan, dan jawaban untuk pertanyaan yang sering masuk.',
      short: 'Fasilitas, lokasi, cara booking, aturan, dan FAQ.',
    } satisfies Short,
    jumpLabel: 'Lompat ke bagian',
    chips: [
      { label: 'Fasilitas', href: '#fasilitas' },
      { label: 'Lokasi', href: '#lokasi' },
      { label: 'Cara booking', href: '#cara-booking' },
      { label: 'Aturan', href: '#aturan' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  ctaSection: {
    title: 'Siap berangkat?',
    lead: 'Cek tanggal kosong dan totalnya langsung dari sini.',
  },
}

/** Label UI umum, menu, footer, kalender, dan SEO. */
export const ui = {
  cta: 'Cek Tanggal & Booking',
  ctaShort: 'Cek tanggal',
  askWa: 'Tanya via WhatsApp',
  homeAria: 'Singgah, ke beranda',
  logoAria: 'Logo All Fill Dev',
  skip: 'Lewati ke konten',
  showcaseLabel: 'Pesan tema website',

  menu: {
    open: 'Buka menu',
    close: 'Tutup menu',
    label: 'Menu',
    follow: 'Ikuti kami',
    instagram: 'Instagram',
    whatsapp: 'WhatsApp',
    top: [
      { label: 'Unit', href: '/unit' },
      { label: 'Galeri', href: '/#galeri' },
      { label: 'Ulasan', href: '/#ulasan' },
      { label: 'Info', href: '/info' },
    ],
    main: [
      { label: 'Unit', href: '/unit', countUnits: true },
      { label: 'Harga', href: '/unit#harga' },
      { label: 'Galeri', href: '/#galeri' },
      { label: 'Fasilitas', href: '/info#fasilitas' },
      { label: 'Lokasi', href: '/info#lokasi' },
    ],
    sub: [
      { label: 'Ulasan tamu', href: '/#ulasan' },
      { label: 'Cara booking', href: '/info#cara-booking' },
      { label: 'Aturan dan FAQ', href: '/info#aturan' },
    ],
  },

  footer: {
    unit: 'Unit',
    info: 'Info',
    contact: 'Kontak',
    infoLinks: [
      { label: 'Harga', href: '/unit#harga' },
      { label: 'Aturan menginap', href: '/info#aturan' },
      { label: 'Lokasi dan akses', href: '/info#lokasi' },
      { label: 'FAQ', href: '/info#faq' },
    ],
    whatsappPrefix: 'WhatsApp',
    instagramPrefix: 'Instagram',
  },

  bottomBar: { from: 'mulai', perNight: '/malam' },

  booking: {
    title: 'Cek tanggal & booking',
    titleHp: 'Pilih tanggal dan tamu',
    subtitle: 'Tanpa biaya aplikasi. Pesan ke pemilik terisi otomatis.',
    close: 'Tutup',
    loading: 'Memuat kalender',
    unitGroup: 'Pilih unit',
    from: 'mulai',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    pickDate: 'Pilih tanggal',
    prevMonth: 'Bulan sebelumnya',
    nextMonth: 'Bulan berikutnya',
    weekdays: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    full: 'Penuh',
    legend: {
      weekday: 'Weekday',
      weekend: 'Weekend',
      peak: 'Musim ramai, min. 2 malam',
      holiday: 'Libur nasional',
      full: 'Penuh',
    },
    adults: 'Dewasa',
    kids: 'Anak',
    kidsHelp: 'Anak di bawah 5 tahun tidak perlu dihitung.',
    emptyCheckIn: 'Pilih tanggal check-in.',
    emptyCheckOut: 'Pilih tanggal check-out untuk melihat total.',
    total: 'Total',
    dp: 'DP 50% untuk mengunci tanggal',
    book: 'Booking via WhatsApp',
    incomplete: 'Lengkapi tanggal dan tamu dulu',
    groupLink: 'Tanya gabung unit lewat WhatsApp',
    note: 'Unit, tanggal, tamu, dan total terisi otomatis di pesan. Tanggal penuh diperbarui pemilik setiap hari, konfirmasi akhir lewat WhatsApp.',
  },

  notFound: {
    title: 'Halaman tidak ditemukan.',
    lead: 'Mungkin link-nya sudah berubah. Kembali ke beranda atau langsung cek tanggal.',
    home: 'Ke beranda',
  },
}

/** Metadata per halaman (PRD 7.2). */
export const seo = {
  home: {
    title: 'Singgah · Villa, Homestay, dan Kabin di Cikole, Lembang',
    description:
      'Villa private pool, homestay keluarga, dan kabin glamping di Cikole, Lembang. Cek tanggal kosong dan total harga, booking langsung ke pemilik lewat WhatsApp.',
  },
  unit: {
    title: 'Unit dan Harga · Singgah Lembang',
    description:
      'Villa Pinus untuk 12 tamu, Rumah Teras untuk 6, Kabin Kabut untuk berdua. Harga weekday, weekend, dan musim ramai tertulis jelas.',
  },
  info: {
    title: 'Info Menginap · Singgah Lembang',
    description: 'Fasilitas, lokasi dan akses kendaraan, cara booking, aturan menginap, dan FAQ Singgah di Cikole, Lembang.',
  },
  ogAlt: 'Singgah, villa, homestay, dan kabin di Cikole, Lembang',
}

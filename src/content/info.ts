import { photos } from './photos'
import type { Photo, Short } from './types'

export type FacilityIcon = 'drop' | 'wifi' | 'tv' | 'check' | 'car' | 'flame'

/** Fasilitas, lokasi, langkah booking, dan aturan (halaman Info). */
export const info = {
  facilities: {
    eyebrow: 'Fasilitas',
    title: 'Datang bawa baju saja.',
    hero: { photo: photos.kolam, label: 'Kolam renang pribadi 3 × 8 m' },
    tiles: [
      { photo: photos.karaoke, label: 'Karaoke' },
      { photo: photos.bbq, label: 'BBQ' },
      { photo: photos.apiUnggun, label: 'Api unggun' },
      { photo: photos.dapur, label: 'Dapur' },
    ] satisfies { photo: Photo; label: string }[],
    list: [
      { icon: 'drop', text: 'Air panas semua kamar mandi' },
      { icon: 'wifi', text: 'Wi-Fi 50 Mbps' },
      { icon: 'tv', text: 'Smart TV di ruang keluarga' },
      { icon: 'check', text: 'Handuk dan perlengkapan mandi' },
      { icon: 'car', text: 'Parkir di dalam lahan' },
      { icon: 'flame', text: 'Arang dan kayu bakar bisa dipesan' },
    ] satisfies { icon: FacilityIcon; text: string }[],
    /** Daftar ringkas versi HP. */
    listShort: [
      'Kolam pribadi',
      'Karaoke sampai 22.00',
      'BBQ dan api unggun',
      'Dapur lengkap',
      'Air panas',
      'Wi-Fi 50 Mbps',
      'Parkir 7 mobil',
      'Handuk dan sabun',
    ],
  },
  location: {
    eyebrow: 'Lokasi dan akses',
    title: { text: 'Di Cikole, 10 menit dari hutan pinus Orchid Forest.', short: 'Di Cikole, 10 menit dari Orchid Forest.' } satisfies Short,
    /** `short: null` = tidak tampil di HP. `labelShort` = label versi HP. */
    rows: [
      {
        label: 'Jarak',
        labelShort: 'Tol Pasteur',
        text: 'Pintu tol Pasteur ±24 km, 60 sampai 90 menit tergantung lalu lintas.',
        short: '±24 km, 60 sampai 90 menit.',
      },
      {
        label: 'Kendaraan',
        text: 'Mobil, Hi-Ace, dan elf bisa masuk sampai halaman. Bus besar parkir di jalan utama, 300 m dari gerbang.',
        short: 'Mobil, Hi-Ace, elf masuk. Bus besar parkir 300 m.',
      },
      {
        label: 'Parkir',
        text: 'Villa Pinus 4 mobil, Rumah Teras 2 mobil, Kabin Kabut 1 mobil.',
        short: 'Pinus 4, Teras 2, Kabut 1 mobil.',
      },
      { label: 'Jalan masuk', text: '200 m terakhir menanjak dan sudah dicor, aman untuk city car.', short: null },
      {
        label: 'Akhir pekan',
        text: 'Kami kirim rute alternatif lewat WhatsApp untuk menghindari macet di Jalan Raya Lembang.',
        short: null,
      },
    ] satisfies { label: string; labelShort?: string; text: string; short: string | null }[],
    nearby: {
      title: 'Wisata terdekat',
      note: '· estimasi berkendara tanpa macet',
      labelShort: 'Wisata',
      items: [
        { name: 'Orchid Forest Cikole', time: '10 mnt' },
        { name: 'Tangkuban Parahu', time: '20 mnt', hp: true },
        { name: 'Farmhouse Lembang', nameShort: 'Farmhouse', time: '20 mnt', hp: true },
        { name: 'Floating Market', time: '20 mnt', hp: true },
        { name: 'Dusun Bambu', time: '40 mnt' },
        { name: 'Alun-alun Lembang', time: '20 mnt' },
      ] satisfies { name: string; nameShort?: string; time: string; hp?: boolean }[],
    },
    /**
     * Google Maps. `query` = nama tempat, alamat, atau koordinat "lat,lng" yang dicari Google Maps.
     * Untuk klien asli, isi dengan nama bisnis di Google Maps atau alamat lengkap supaya pin tepat.
     */
    map: {
      query: 'Cikole, Lembang, Kabupaten Bandung Barat, Jawa Barat',
      zoom: 13,
      title: 'Peta Google Maps area Cikole, Lembang',
      openLabel: 'Buka di Google Maps',
    },
  },
  steps: {
    eyebrow: 'Cara booking',
    title: 'Kurang dari 5 menit.',
    items: [
      { title: 'Pilih unit dan tanggal', text: 'Tanggal penuh sudah diblok di kalender.', short: 'Tanggal penuh sudah diblok.' },
      { title: 'Isi jumlah tamu', text: 'Total dan DP langsung terhitung.' },
      { title: 'Kirim ke WhatsApp', text: 'Pesan berisi unit, tanggal, dan total terisi otomatis.', short: 'Pesan terisi otomatis.' },
      { title: 'Bayar DP, tanggal terkunci', text: 'Pemilik mengonfirmasi dan mengirim detail check-in.', short: 'Pemilik kirim detail check-in.' },
    ] satisfies { title: string; text: string; short?: string }[],
  },
  rules: {
    eyebrow: { text: 'Aturan menginap', short: 'Aturan' } satisfies Short,
    title: 'Biar sama-sama nyaman.',
    /** Teks lengkap di semua ukuran layar karena berisi syarat uang dan pembatalan. */
    items: [
      {
        title: 'Check-in 14.00, check-out 12.00',
        text: 'Datang lebih awal atau pulang lebih siang bisa diminta, tergantung jadwal tamu lain.',
      },
      { title: 'DP 50%, lunas H-1', text: 'DP mengunci tanggal. Pelunasan lewat transfer atau QRIS paling lambat sehari sebelum check-in.' },
      {
        title: 'Pembatalan',
        text: 'H-7 atau lebih awal: DP kembali 50%. Kurang dari H-7: DP tidak kembali, tapi bisa pindah tanggal satu kali.',
      },
      { title: 'Kapasitas', text: 'Di atas kapasitas normal kena biaya tamu tambahan. Melebihi kapasitas maksimal tidak diizinkan.' },
      { title: 'Karaoke sampai 22.00', text: 'Jam tenang 22.00 sampai 07.00, menghormati tetangga sekitar.' },
      { title: 'Tidak merokok di dalam ruangan', text: 'Silakan merokok di teras atau halaman.' },
      { title: 'Hewan peliharaan', text: 'Belum bisa dibawa ke semua unit.' },
      { title: 'Deposit Rp500.000', text: 'Dibayar saat check-in, dikembalikan utuh setelah unit dicek saat check-out.' },
    ],
  },
}

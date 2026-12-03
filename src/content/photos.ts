import { heroVideoFiles } from './heroVideo.generated'
import type { Photo } from './types'

const p = (src: string, alt: string, width: number, height: number): Photo => ({ src, alt, width, height })

/** Semua foto situs. Ganti file di `public/images/...` dengan nama yang sama, atau ubah path di sini. */
export const photos = {
  heroPoster: p('/images/hero/hero-imersif-kabut.webp', '', 1376, 768),
  heroPosterHp: p('/images/hero/hero-imersif-kabut-hp.webp', '', 768, 1376),
  /** Poster video hero = frame pertama video (dibuat scripts/make-hero-video.sh). */
  videoPoster: p(heroVideoFiles.poster, '', 1920, 1080),
  videoPosterHp: p(heroVideoFiles.posterHp, '', 720, 1280),
  cta: p('/images/hero/cta-kabut-pagi.webp', 'Kabin Kabut di antara pohon pinus berkabut', 1376, 768),

  unitPinus: p('/images/unit/unit-villa-pinus.webp', 'Villa Pinus tampak depan dengan kolam pribadi', 896, 1200),
  unitTeras: p('/images/unit/unit-rumah-teras.webp', 'Teras kayu Rumah Teras menghadap lembah berkabut', 896, 1200),
  unitKabut: p('/images/unit/unit-kabin-kabut.webp', 'Kabin Kabut saat senja, api unggun menyala di dek', 896, 1200),

  kabutPagi: p('/images/galeri/galeri-kabut-pagi.webp', 'Kabut pagi di kebun pinus, Kabin Kabut di kejauhan', 896, 1200),
  ruangKeluarga: p('/images/galeri/galeri-ruang-keluarga.webp', 'Tamu bermain kartu di ruang keluarga Villa Pinus', 1024, 1024),
  kamarUtama: p('/images/galeri/galeri-kamar-utama.webp', 'Kamar utama Villa Pinus dengan jendela ke pohon pinus', 896, 1200),
  terasPagi: p('/images/galeri/galeri-teras-pagi.webp', 'Tamu minum kopi di teras Rumah Teras saat matahari terbit', 896, 1200),
  kamarMandi: p('/images/galeri/galeri-kamar-mandi.webp', 'Kamar mandi batu dengan shower air panas', 1024, 1024),
  kabinInterior: p('/images/galeri/galeri-kabin-interior.webp', 'Interior Kabin Kabut malam hari dengan lampu hangat', 1024, 1024),

  kolam: p('/images/fasilitas/fasilitas-kolam.webp', 'Kolam renang pribadi Villa Pinus, dua tamu duduk di tepi kolam', 1376, 768),
  karaoke: p('/images/fasilitas/fasilitas-karaoke.webp', 'Sudut karaoke di ruang keluarga', 800, 800),
  bbq: p('/images/fasilitas/fasilitas-bbq.webp', 'Sate dipanggang di set BBQ halaman, malam hari', 800, 800),
  apiUnggun: p('/images/fasilitas/fasilitas-api-unggun.webp', 'Api unggun di dek kayu Kabin Kabut', 800, 800),
  dapur: p('/images/fasilitas/fasilitas-dapur.webp', 'Dapur lengkap dengan kabinet kayu', 800, 800),

  ulasanRina: p('/images/ulasan/ulasan-rina.webp', 'Foto tamu: bersantai di tepi kolam Villa Pinus', 896, 1200),
  ulasanDimas: p('/images/ulasan/ulasan-dimas.webp', 'Foto tamu: kopi di pagar dek saat kabut pagi', 896, 1200),
  ulasanRatna: p('/images/ulasan/ulasan-ratna.webp', 'Foto tamu: masakan rumahan di meja makan', 896, 1200),
  ulasanFajar: p('/images/ulasan/ulasan-fajar.webp', 'Foto tamu: minibus parkir di halaman villa', 896, 1200),
} satisfies Record<string, Photo>

/** Video loop hero (montase hasil Google Flow, tanpa suara). */
export const heroVideo = { desktop: heroVideoFiles.desktop, hp: heroVideoFiles.hp }

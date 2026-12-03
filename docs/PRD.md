# PRD: Tema Landing Page Villa "Singgah"

|                     |                                                                                                                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Versi               | 1.0 · 3 Desember 2026                                                                                                                                                                 |
| Pemilik             | Alan (All Fill Dev)                                                                                                                                                                   |
| Kategori            | Landing Page, allfilldev.com/tema (showcase dan portofolio)                                                                                                                           |
| Sumber desain utama | Canvas "Singgah" https://claude.ai/artifact/PfUnQMtt8crcJv82jGyDcg (versi 1796285739-5754)                                                                                            |
| Artboard acuan      | Header, Footer, Kalender, BookingModal, Beranda (Main), Beranda · HP (Opsi1HP), Unit dan harga + HP, Info menginap + HP, Menu terbuka + HP, Modal booking, Kalender HP (bottom sheet) |
| Dokumen pendukung   | Prompt aset https://claude.ai/artifact/49XUycKJz58EU77a3jmH5j · Referensi gaya Arco https://claude.ai/artifact/SwcZJKWq2tp2QDJWTCD9t6                                                 |
| Stack               | Next.js 15.5 App Router, React 19, TypeScript ~5.9, Tailwind CSS 4, pnpm 10                                                                                                           |
| Deploy              | aaPanel + pm2 (`next start` di belakang Nginx)                                                                                                                                        |

Aturan baca: jika PRD ini dan canvas berbeda, canvas yang diikuti, kecuali butir di bagian 0.2. Tweaks "Tema" di canvas hanya alat desain; di build nilainya menjadi konfigurasi `site.theme` (bagian 5.1).

---

## 0. Keputusan yang sudah dikunci

### 0.1 Keputusan Alan selama review canvas (3 Desember 2026)

| Topik                        | Keputusan                                                                                                                                                                                                                                                 |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand dan lokasi             | Singgah (fiktif), Cikole, Lembang. Tiga unit campuran: Villa Pinus (villa private pool), Rumah Teras (homestay), Kabin Kabut (kabin glamping)                                                                                                             |
| Target pembeli tema          | Pemilik villa, homestay, atau glamping 1 sampai 5 unit (Puncak, Lembang, Batu, Jogja, Bali) yang ingin booking langsung tanpa komisi OTA                                                                                                                  |
| CTA utama                    | "Cek Tanggal & Booking" membuka popup kalender (bottom sheet di HP). Tidak ada section booking di dalam halaman                                                                                                                                           |
| Struktur                     | Beranda minimalis untuk Gen Z. Info yang padat dipindah ke `/unit` (Unit dan harga) dan `/info` (Info menginap)                                                                                                                                           |
| Hero                         | Video loop tanpa suara, awal dan akhir menyambung, ada tombol jeda                                                                                                                                                                                        |
| Header                       | Gaya Arco: pill kaca mengambang berisi wordmark "Singgah" dan tombol menu (justify-between). Nav hanya tampil di panel kaca setelah tombol diklik. Logo mark dihapus dari header oleh Alan; logo All Fill Dev tetap di footer                             |
| Warna                        | Aksen #00AEEF solid dengan teks putih di atas aksen (pilihan Alan walau kontrasnya 2,53:1, lihat 7.3 dan Lampiran no. 1). Warna utama #0E2A22 (hijau pinus), latar #F3F5F7. Semua bisa diganti dari satu tempat                                           |
| Font                         | Plus Jakarta Sans untuk heading, Inter untuk body, angka tabular                                                                                                                                                                                          |
| Gaya Arco yang diambil       | Header pill kaca, word fill sekali di kalimat pembuka, angka besar di kartu putih tanpa gradien, kolase galeri yang membesar saat scroll (desktop) dan grid biasa di HP. Semua animasi menghormati `prefers-reduced-motion`. Performa mobile tetap tinggi |
| Gaya Arco yang tidak diambil | Header tersembunyi, CTA hanya ikon, latar krem, video hitam putih                                                                                                                                                                                         |
| Lokasi                       | Peta ilustrasi tanpa alamat jalan. Tetap ada jarak ke tol, wisata terdekat, akses kendaraan, dan parkir                                                                                                                                                   |
| Kontak                       | Data All Fill Dev (WhatsApp, email, alamat Semarang, Instagram)                                                                                                                                                                                           |

### 0.2 Penyesuaian terhadap canvas

Daftar ini adalah semua tempat PRD menambah atau mengubah canvas. Selain ini, ikuti canvas apa adanya.

1. **Kalender memakai tanggal nyata.** Canvas terkunci di Desember 2026 dengan "hari ini" tanggal 3. Build menghitung hari ini dalam zona Asia/Jakarta, navigasi bulan aktif, rentang 6 bulan ke depan (4.2).
2. **Modal dibuka tanpa tanggal terpilih.** Canvas memilih 10 sampai 13 Desember sebagai contoh supaya total terlihat. Build mulai kosong dengan petunjuk "Pilih tanggal check-in".
3. **Tanggal penuh dari file konten.** Canvas memakai daftar hari tetap. Build memakai daftar malam penuh per unit (`booking.booked`) dan, selama `showcase.isDemo` aktif, pola contoh relatif terhadap hari ini supaya demo tidak pernah terlihat kosong atau kedaluwarsa (4.3).
4. **Libur nasional dihitung.** Canvas hanya memberi titik merah di 25 Desember. Build membaca `holidays.ts` dan menerapkan aturan harga yang tertulis di halaman Unit: libur nasional dan malam sebelumnya ikut harga weekend (4.3).
5. **Potongan menginap lama dihitung otomatis** (default, menunggu konfirmasi Lampiran no. 2). FAQ menyebut potongan 10% untuk 3 malam hari kerja, tetapi kalender canvas tidak menghitungnya, sehingga total di kalender bisa lebih besar dari tagihan. Build menambah baris potongan di ringkasan dan jawaban FAQ menjadi "Potongan langsung terhitung di kalender."
6. **Anak di bawah 5 tahun.** FAQ menyebut anak di bawah 5 tahun tidak dihitung kapasitas, tetapi kalender menghitung semua anak. Build menambah teks bantu di bawah stepper: "Anak di bawah 5 tahun tidak perlu dihitung."
7. **Melebihi kapasitas maksimal.** Canvas menyuruh "tambah unit lain di pesan WhatsApp" tetapi tombol WhatsApp nonaktif. Build tetap menonaktifkan tombol booking, lalu menampilkan link teks "Tanya gabung unit lewat WhatsApp" dengan pesan terisi (4.5).
8. **Satu komponen modal untuk desktop dan HP.** Canvas memakai artboard terpisah untuk bottom sheet HP. Build memakai satu `BookingModal`: modal tengah mulai 1024 px, bottom sheet di bawah 1024 px (canvas memakai 860 px). Tombol "Cek tanggal {unit}" di halaman Unit HP ikut memilih unitnya, sama seperti desktop.
9. **Teks syarat selalu versi lengkap.** HP mengikuti artboard HP, termasuk teks ringkasnya (field `short`), kecuali aturan menginap dan FAQ. Keduanya memakai teks desktop di semua ukuran karena berisi syarat uang dan pembatalan. Contoh: aturan pembatalan di HP canvas tidak menyebut "DP tidak kembali", dan deposit di HP tidak menyebut "setelah unit dicek". Akibatnya Info HP berisi 8 aturan dan 6 FAQ (canvas HP: 6 dan 5).
10. **Strategi muat video.** Canvas langsung autoplay. Build memakai poster sebagai elemen LCP, memuat video setelah halaman selesai dimuat, dan tidak memuat video untuk Save-Data, koneksi lambat, atau reduced motion (4.7).
11. **Panel menu punya focus trap.** Canvas memindah fokus ke link pertama dan menutup dengan Escape. Build menambah focus trap selama panel terbuka.
12. **Link "Tanya via WhatsApp" diberi pesan pembuka.** Canvas memakai `wa.me` tanpa teks. Build memakai "Halo Singgah, saya mau tanya soal menginap."
13. **Tanpa pengganti tema di situs.** Tweaks Tema hanya ada di canvas. Situs membaca `site.theme` saat build; tidak ada panel ganti warna untuk pengunjung (lihat Lampiran no. 4).
14. **Video HP sementara.** File video HP dari Flow berubah dari rumput menjadi kolam di detik 0,5 sampai 5,3. Yang terpasang sekarang potongan rumput saja yang diputar maju lalu mundur. Video HP akan diganti setelah Alan generate ulang (8.2).

---

## 1. Ringkasan dan tujuan

**Singgah** adalah tema landing page untuk pemilik villa, homestay, atau glamping kecil yang ingin menerima booking langsung. Brand, unit, harga, ulasan, dan angka rating adalah fiktif untuk showcase. Kontak memakai data All Fill Dev.

Positioning visual: tempat menginap kecil yang tampil semodern brand hospitality besar. Putih dan abu dingin, hijau pinus untuk section gelap, aksen #00AEEF yang terang, foto kabut dan kayu, sudut membulat besar, header kaca mengambang.

| Tujuan                                                             | Ukuran berhasil                                                                                                                     |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Menjadi contoh tema Landing Page yang bisa dijual ke pemilik villa | Calon pembeli bisa mencoba alur lengkap: pilih unit, tanggal, tamu, lihat total dan DP, sampai WhatsApp terbuka dengan pesan terisi |
| Memperlihatkan booking yang lebih baik dari tombol WA biasa        | Kalender dengan harga per malam, tanggal penuh, aturan musim ramai, tamu tambahan, dan total yang transparan                        |
| Mudah diganti untuk klien                                          | Semua konten di `src/content`. Ganti harga satu kali, berubah di Beranda, halaman Unit, tabel harga, kalender, dan pesan WA         |
| Ringan di HP walau ada video                                       | Lighthouse mobile Performance minimal 90, tanpa backend dan database                                                                |

---

## 2. Target pengguna

### 2.1 Pembeli tema: pemilik penginapan kecil

- Punya 1 sampai 5 unit di daerah wisata, sering mengelola sendiri bersama keluarga.
- Saat ini menerima booking lewat chat WhatsApp dan DM Instagram, plus listing di OTA yang memotong komisi.
- Capek menjawab pertanyaan yang sama: tanggal kosong, harga weekend, kapasitas, parkir bus, aturan anak dan hewan.
- Butuh: halaman yang menjawab semua itu, kalender harga yang jelas, dan booking yang tetap berakhir di WhatsApp.
- Tidak butuh: payment gateway, akun tamu, dashboard admin.

### 2.2 Pengunjung: tamu yang merencanakan menginap

- Keluarga, rombongan kantor, pasangan muda. Usia 22 sampai 45. Mayoritas datang dari Instagram, TikTok, atau link di grup WhatsApp, membuka di HP.
- Pertanyaan utama: tanggal ini kosong tidak, totalnya berapa, muat berapa orang, Hi-Ace atau bus bisa masuk tidak, ada kolam dan BBQ tidak, seberapa jauh dari tol.
- Perilaku: membandingkan beberapa tempat dengan cepat, keputusan sering dibuat bersama di grup chat, nyaman menyelesaikan transaksi di WhatsApp.

---

## 3. Sitemap dan isi section

```
/                         Beranda (anchor: #top #unit #galeri #ulasan #info)
/unit                     Unit dan harga (anchor: #top #villa-pinus #rumah-teras #kabin-kabut #harga)
/info                     Info menginap (anchor: #top #fasilitas #lokasi #cara-booking #aturan #faq)
<halaman>#booking         Membuka modal kalender, unit default Villa Pinus
<halaman>#booking-pinus   Membuka modal dengan unit terpilih (juga -teras, -kabut)
```

Breakpoint layout: di bawah 1024 px memakai layout artboard HP 390, mulai 1024 px memakai layout desktop 1440. Detail di 7.4.

### 3.1 Elemen global

| Elemen        | Desktop (1024 px ke atas)                                                                                                                                                                                                                                                                                               | Mobile (di bawah 1024 px)                                                                                                                                                       |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header        | Pill kaca `fixed`, top 32, lebar maks 536 (lebar penuh minus 48), tinggi 70, radius 36, padding 0 13 0 32. Kiri: wordmark "Singgah" (Plus Jakarta Sans 800, 21, ls -0.03em), link ke `/`. Kanan: tombol menu 44×44 (ikon menu berganti silang). Tone `dark` di atas section gelap, `light` di atas section terang (4.6) | Sama, top 24, padding kiri 24                                                                                                                                                   |
| Panel menu    | Panel kaca gelap di bawah pill (top 104, lebar maks 536, radius 36, padding 60 60 40). Dua kolom: menu utama (uppercase 24) dan menu kedua (18). Tombol "Cek Tanggal & Booking" lebar penuh. Baris "Ikuti kami" dengan chip Instagram dan WhatsApp. Latar halaman diredupkan rgba(0,0,0,.55)                            | Satu kolom, top 96, padding 32 32 40                                                                                                                                            |
| Footer        | Latar `--u2`, kontainer 1280. Empat kolom: brand (logo AFD mask 62×44 warna aksen + "Singgah" 26, deskripsi, tombol CTA), Unit, Info, Kontak. Wordmark "Singgah" besar dekoratif (`aria-hidden`). Baris copyright                                                                                                       | Kolom membungkus, padding 48 20 24, padding bawah ekstra untuk bar bawah                                                                                                        |
| Modal booking | Modal tengah lebar min(1000, 100vw - 48), kalender layout `wide` (4.1)                                                                                                                                                                                                                                                  | Bottom sheet tinggi maks 92vh, kalender layout `stack`                                                                                                                          |
| Bar bawah     | Tidak ada                                                                                                                                                                                                                                                                                                               | Menempel di bawah: "mulai Rp750 rb/malam" + tombol "Cek Tanggal & Booking". Di Beranda baru muncul setelah tombol CTA hero tidak terlihat. Di Unit dan Info selalu tampil (4.9) |
| ShowcaseCTA   | Tombol WA melayang "pesan tema" All Fill Dev setelah Footer (pola skill)                                                                                                                                                                                                                                                | Sama, diposisikan di atas bar bawah. Disembunyikan saat modal atau panel menu terbuka                                                                                           |

Isi menu (urutan dari canvas):

| Menu               | Link                         | Catatan                               |
| ------------------ | ---------------------------- | ------------------------------------- |
| Unit (3)           | `/unit`                      | Angka "(3)" dihitung dari jumlah unit |
| Harga              | `/unit#harga`                |                                       |
| Galeri             | `/#galeri`                   |                                       |
| Fasilitas          | `/info#fasilitas`            |                                       |
| Lokasi             | `/info#lokasi`               |                                       |
| Ulasan tamu        | `/#ulasan`                   | Menu kedua                            |
| Cara booking       | `/info#cara-booking`         | Menu kedua                            |
| Aturan dan FAQ     | `/info#aturan`               | Menu kedua                            |
| Tanya via WhatsApp | `wa.me` dengan pesan pembuka | Menu kedua, tab baru                  |

Isi Footer:

- Brand: "Villa, homestay, dan kabin di Cikole, Lembang. Booking langsung ke pemilik, tanpa biaya aplikasi." + tombol "Cek Tanggal & Booking" (`#booking`).
- Unit: Villa Pinus, Rumah Teras, Kabin Kabut (`/unit#<slug>`).
- Info: Harga (`/unit#harga`), Aturan menginap (`/info#aturan`), Lokasi dan akses (`/info#lokasi`), FAQ (`/info#faq`).
- Kontak: "WhatsApp +62 895-3264-22692", info@allfilldev.com, alamat (link Google Maps), "Senin sampai Sabtu, 07.00 sampai 22.00 WIB", "Instagram @allfilldev".
- Bawah: "© 2026 Singgah. Nama dan unit adalah contoh untuk tema showcase." dan "Tema oleh All Fill Dev".

### 3.2 Beranda (/)

| No  | Section (id)                   | Isi desktop                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Perbedaan mobile                                                                                                                                                                                                                                                                              |
| --- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Hero (`#top`, tone gelap)      | Tinggi 760. Video full-bleed (4.7) + overlay `rgba(var(--ovr), .48)`. Kiri bawah (padding bawah 136): eyebrow "Cikole, Lembang" (14, 600, uppercase, ls .06em, `--soft`), H1 "Bangun di atas kabut Lembang." (80), lead "Villa, homestay, dan kabin di satu lahan. Booking langsung ke pemilik." (19, `--uh`), tombol "Cek Tanggal & Booking" (54) + tombol kaca "Lihat unit" (`#unit`). Kanan bawah: tombol jeda kaca 48 + chip kaca "★ 4,9 dari 128 ulasan Google". Pita marquee aksen menempel di bawah hero | Tinggi 640, overlay gradien (.18 di atas, .32 di 42%, .84 di bawah). Chip rating "★ 4,9 · 128 ulasan Google" di atas H1. H1 44. Lead "Villa, homestay, dan kabin di Cikole. Booking langsung ke pemilik." Tombol CTA lebar penuh. Baris bawah: link "Lihat unit" + tombol jeda 44. Marquee 14 |
| 2   | Tentang Singgah (`aria-label`) | Padding 120 atas, 112 bawah. Kalimat pembuka 46 (PJS 700) dengan eyebrow "Tentang Singgah" sebaris di depannya, efek word fill (4.8). Grid 3 kartu statistik (putih, border #E2E6EA, radius 24, padding 28, tinggi min 190): angka 80 + satuan 26 warna `--hi`, label 15                                                                                                                                                                                                                                        | Padding 52 20 44. Eyebrow di atas, kalimat 26. Grid 3 kartu kecil (radius 18, padding 14 12): angka 34, satuan 19 di bawahnya, tanpa label                                                                                                                                                    |
| 3   | Unit (`#unit`)                 | Eyebrow "Unit", H2 "Pilih tempat singgahmu.", tombol bulat "Detail dan harga lengkap" (label melebar saat hover, 4.8) ke `/unit`. Grid 3 kartu (gap 20): foto 4:5 radius 24, meta "Villa private pool · 12 tamu" (13), nama 26, "mulai Rp2,8 jt". Kartu ke `/unit#<slug>`                                                                                                                                                                                                                                       | Kartu digeser horizontal (scroll-snap, lebar 272, gap 12), foto radius 20, nama 22. Tombol gelap lebar penuh "Detail dan harga lengkap" di bawah                                                                                                                                              |
| 4   | Galeri (`#galeri`)             | Padding 120 atas, 104 bawah. Eyebrow kiri, H2 kanan "Pagi berkabut, malam di depan api." (maks 760, rata kanan). Kolase tinggi 1080 berisi 6 foto berposisi absolut (tabel di bawah), caption di bawah tiap foto. Link teks besar "Cek tanggal kosong →" (40, `--hi`) di tengah kolase ke `#booking`                                                                                                                                                                                                            | Garis pemisah atas. Grid 2 kolom (gap 16 10), 4 foto 1:1 radius 16, caption 13                                                                                                                                                                                                                |
| 5   | Ulasan (`#ulasan`)             | Padding 112. Eyebrow, H2 "Kata mereka yang sudah singgah.", kanan "4,9" (56) + "dari 128 ulasan Google". Grid 4: foto 4:5 radius 20, kutipan 16, nama + unit                                                                                                                                                                                                                                                                                                                                                    | H2 "Kata tamu.", kanan "4,9" (28) + "128 ulasan". Kartu digeser (lebar 240), radius 18, kutipan 15                                                                                                                                                                                            |
| 6   | Info penting (`#info`)         | Eyebrow "Sebelum datang", H2 "Info penting, singkat.", tombol bulat "Semua info menginap" ke `/info`. Grid 4 kartu (`--lt`, radius 24, padding 24, tinggi min 200): nomor 01 sampai 04 (`--ink`), ikon panah, judul 22, deskripsi 15                                                                                                                                                                                                                                                                            | Latar section `--lt`. Daftar baris bergaris: nomor, judul 16, deskripsi 13 (versi `short`), ikon panah                                                                                                                                                                                        |
| 7   | CTA (tone gelap)               | Latar `--u`, padding 88. H2 putih "Akhir pekan cepat penuh. Kunci tanggalmu.", lead "Cek tanggal, lihat totalnya, bayar DP. Selesai." (`--um`), tombol CTA + tombol outline "Tanya via WhatsApp" (border `--uo`). Foto 4:3 radius 24 di kanan                                                                                                                                                                                                                                                                   | Padding 44 20. H2 "Akhir pekan cepat penuh." Dua tombol lebar penuh. Tanpa foto                                                                                                                                                                                                               |
| 8   | Footer                         | Lihat 3.1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Footer HP + bar bawah                                                                                                                                                                                                                                                                         |

Posisi kolase galeri desktop (persen dari lebar kontainer, piksel dari atas kolase):

| Foto                  | Caption                                 | left | top | width | Rasio |
| --------------------- | --------------------------------------- | ---- | --- | ----- | ----- |
| galeri-kabut-pagi     | **Kabut pagi** · kebun pinus            | 0    | 140 | 26%   | 3:4   |
| galeri-ruang-keluarga | **Ruang keluarga** · Villa Pinus        | 31%  | 0   | 30%   | 4:3   |
| galeri-kamar-utama    | **Kamar utama** · Villa Pinus           | 66%  | 50  | 18%   | 3:4   |
| galeri-teras-pagi     | **Teras pagi** · Rumah Teras            | 87%  | 380 | 13%   | 3:4   |
| galeri-kamar-mandi    | **Kamar mandi air panas** · Villa Pinus | 5%   | 700 | 24%   | 4:3   |
| galeri-kabin-interior | **Malam di kabin** · Kabin Kabut        | 40%  | 700 | 34%   | 4:3   |

Galeri HP memakai: kabut pagi, ruang keluarga, kamar mandi air panas, malam di kabin.

Isi kartu Info penting (desktop / `short` HP):

| No  | Judul            | Deskripsi                                                                      | Link                 |
| --- | ---------------- | ------------------------------------------------------------------------------ | -------------------- |
| 01  | Fasilitas        | Kolam, karaoke, BBQ, dapur lengkap.                                            | `/info#fasilitas`    |
| 02  | Lokasi dan akses | 10 menit dari Orchid Forest. Hi-Ace bisa masuk. / 10 menit dari Orchid Forest. | `/info#lokasi`       |
| 03  | Cara booking     | 4 langkah, kurang dari 5 menit.                                                | `/info#cara-booking` |
| 04  | Aturan dan FAQ   | Check-in 14.00, DP 50%, jam tenang 22.00.                                      | `/info#aturan`       |

### 3.3 Unit dan harga (/unit)

| No  | Section (id)                                             | Isi desktop                                                                                                                                                                                                                                                                                                                                                                                    | Perbedaan mobile                                                                                                                       |
| --- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Pembuka (`#top`)                                         | Padding 184 atas, 64 bawah. Eyebrow "Unit dan harga", H1 "Tiga unit, satu lahan." (72), lead "Pilih sesuai jumlah rombongan. Mau gabung dua unit? Bisa, semuanya bersebelahan.", chip lompat (tinggi min 44, latar `--lt`): Villa Pinus, Rumah Teras, Kabin Kabut, Harga                                                                                                                       | H1 40. Chip satu baris, digeser bila perlu                                                                                             |
| 2   | Tiga unit (`#villa-pinus` `#rumah-teras` `#kabin-kabut`) | Padding 56. Dua kolom (foto 1.1, teks 1), arah selang-seling. Foto: grid 3fr 2fr, keduanya 3:4 radius 24, foto kedua turun 96. Teks: tipe (14), H2 nama (52), deskripsi, 4 chip kapasitas (pill `--lt`), 6 fasilitas dua kolom dengan ikon centang, strip 3 harga (border, radius 20: label 12 + harga 20 untuk Weekday, Weekend, Musim ramai), tombol "Cek tanggal {nama}" ke `#booking-{id}` | Bertumpuk. Foto dua kolom radius 18, foto kedua turun 48. Tombol lebar penuh, membuka bottom sheet dengan unit terpilih                |
| 3   | Harga (`#harga`)                                         | Latar `--lt`, padding 104. Eyebrow "Harga", H2 "Cara harga dihitung.", tabel: Unit (+ kapasitas), Weekday "Minggu sampai Kamis", Weekend "Jumat dan Sabtu", Musim ramai "min. 2 malam". Empat catatan (di bawah tabel)                                                                                                                                                                         | Tabel ringkas 3 kolom (Unit, Weekday, Weekend, harga format pendek). Di bawahnya `<details open>` "Cara harga dihitung" berisi 4 butir |
| 4   | CTA (tone gelap)                                         | H2 "Sudah ketemu unitnya?", lead "Cek tanggal kosong dan totalnya langsung dari sini.", tombol CTA + "Tanya via WhatsApp"                                                                                                                                                                                                                                                                      | Tombol lebar penuh                                                                                                                     |
| 5   | Footer                                                   | Footer                                                                                                                                                                                                                                                                                                                                                                                         | Footer HP + bar bawah                                                                                                                  |

Catatan harga (desktop, sumber yang sama untuk butir HP):

1. **Libur nasional** dan malam sebelumnya ikut harga weekend. Tanggalnya ditandai merah di kalender.
2. **Musim ramai**: Lebaran dan 24 Desember sampai 1 Januari, minimal 2 malam.
3. **Tamu tambahan** di atas kapasitas normal Rp100.000 per orang per malam, sudah termasuk kasur tambahan.
4. **DP 50%** untuk mengunci tanggal. Pelunasan paling lambat H-1.
5. (Jika Lampiran no. 2 disetujui) **Menginap lama**: 3 malam atau lebih di hari kerja dapat potongan 10%, langsung terhitung di kalender.

### 3.4 Info menginap (/info)

| No  | Section (id)                   | Isi desktop                                                                                                                                                                                                                                                                                                                                                                                                       | Perbedaan mobile                                                                                                                                                                        |
| --- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Pembuka (`#top`)               | Eyebrow "Info menginap", H1 "Semua yang perlu kamu tahu." (72), lead "Fasilitas, lokasi, cara booking, aturan, dan jawaban untuk pertanyaan yang sering masuk.", chip lompat: Fasilitas, Lokasi, Cara booking, Aturan, FAQ                                                                                                                                                                                        | H1 40, lead "Fasilitas, lokasi, cara booking, aturan, dan FAQ."                                                                                                                         |
| 2   | Fasilitas (`#fasilitas`)       | H2 "Datang bawa baju saja." Tile besar kolam (flex 2, tinggi min 460, radius 24, label putih "Kolam renang pribadi 3 × 8 m") + grid 2×2 tile (tinggi min 220, radius 20, label: Karaoke, BBQ, Api unggun, Dapur). Daftar 6 fasilitas dengan ikon: Air panas semua kamar mandi, Wi-Fi 50 Mbps, Smart TV di ruang keluarga, Handuk dan perlengkapan mandi, Parkir di dalam lahan, Arang dan kayu bakar bisa dipesan | Foto kolam 16:10 radius 18 + daftar ringkas 8 butir: Kolam pribadi, Karaoke sampai 22.00, BBQ dan api unggun, Dapur lengkap, Air panas, Wi-Fi 50 Mbps, Parkir 7 mobil, Handuk dan sabun |
| 3   | Lokasi (`#lokasi`)             | Kiri: peta ilustrasi SVG (4.11). Kanan: eyebrow "Lokasi dan akses", H2 "Di Cikole, 10 menit dari hutan pinus Orchid Forest.", daftar `<dl>` 5 baris, lalu "Wisata terdekat · estimasi berkendara tanpa macet" dengan 6 tempat                                                                                                                                                                                     | H2 "Di Cikole, 10 menit dari Orchid Forest.", peta di bawah heading, `<dl>` ringkas 4 baris (versi `short`)                                                                             |
| 4   | Cara booking (`#cara-booking`) | H2 "Kurang dari 5 menit." 4 langkah bernomor                                                                                                                                                                                                                                                                                                                                                                      | Deskripsi langkah versi `short`                                                                                                                                                         |
| 5   | Aturan (`#aturan`)             | Latar `--lt`, padding 104. H2 "Biar sama-sama nyaman." 8 aturan dalam grid `auto-fit minmax(300px, 1fr)`, garis atas #D5DBE1                                                                                                                                                                                                                                                                                      | 8 aturan, teks lengkap (0.2 no. 9)                                                                                                                                                      |
| 6   | FAQ (`#faq`)                   | Kiri: eyebrow, H2 "Pertanyaan yang sering masuk.", lead "Belum terjawab? Tanya langsung lewat WhatsApp." Kanan: 6 accordion, item pertama terbuka                                                                                                                                                                                                                                                                 | Bertumpuk, 6 item teks lengkap                                                                                                                                                          |
| 7   | CTA (tone gelap)               | H2 "Siap berangkat?", lead "Cek tanggal kosong dan totalnya langsung dari sini.", tombol CTA + "Tanya via WhatsApp"                                                                                                                                                                                                                                                                                               | Tombol lebar penuh                                                                                                                                                                      |
| 8   | Footer                         | Footer                                                                                                                                                                                                                                                                                                                                                                                                            | Footer HP + bar bawah                                                                                                                                                                   |

Isi Lokasi (desktop / `short` HP):

| Label               | Desktop                                                                                                                                                               | HP                                                                 |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Jarak / Tol Pasteur | Pintu tol Pasteur ±24 km, 60 sampai 90 menit tergantung lalu lintas.                                                                                                  | ±24 km, 60 sampai 90 menit.                                        |
| Kendaraan           | Mobil, Hi-Ace, dan elf bisa masuk sampai halaman. Bus besar parkir di jalan utama, 300 m dari gerbang.                                                                | Mobil, Hi-Ace, elf masuk. Bus besar parkir 300 m.                  |
| Parkir              | Villa Pinus 4 mobil, Rumah Teras 2 mobil, Kabin Kabut 1 mobil.                                                                                                        | Pinus 4, Teras 2, Kabut 1 mobil.                                   |
| Jalan masuk         | 200 m terakhir menanjak dan sudah dicor, aman untuk city car.                                                                                                         | (tidak tampil)                                                     |
| Akhir pekan         | Kami kirim rute alternatif lewat WhatsApp untuk menghindari macet di Jalan Raya Lembang.                                                                              | (tidak tampil)                                                     |
| Wisata              | Daftar 6 tempat: Orchid Forest Cikole 10 mnt, Tangkuban Parahu 20 mnt, Farmhouse Lembang 20 mnt, Floating Market 20 mnt, Dusun Bambu 40 mnt, Alun-alun Lembang 20 mnt | Tangkuban Parahu 20 mnt, Farmhouse 20 mnt, Floating Market 20 mnt. |

Cara booking: (1) **Pilih unit dan tanggal**: Tanggal penuh sudah diblok di kalender. (2) **Isi jumlah tamu**: Total dan DP langsung terhitung. (3) **Kirim ke WhatsApp**: Pesan berisi unit, tanggal, dan total terisi otomatis. (4) **Bayar DP, tanggal terkunci**: Pemilik mengonfirmasi dan mengirim detail check-in. HP memakai versi `short` dari canvas.

Aturan (8, teks lengkap di semua ukuran):

| Judul                           | Isi                                                                                                         |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Check-in 14.00, check-out 12.00 | Datang lebih awal atau pulang lebih siang bisa diminta, tergantung jadwal tamu lain.                        |
| DP 50%, lunas H-1               | DP mengunci tanggal. Pelunasan lewat transfer atau QRIS paling lambat sehari sebelum check-in.              |
| Pembatalan                      | H-7 atau lebih awal: DP kembali 50%. Kurang dari H-7: DP tidak kembali, tapi bisa pindah tanggal satu kali. |
| Kapasitas                       | Di atas kapasitas normal kena biaya tamu tambahan. Melebihi kapasitas maksimal tidak diizinkan.             |
| Karaoke sampai 22.00            | Jam tenang 22.00 sampai 07.00, menghormati tetangga sekitar.                                                |
| Tidak merokok di dalam ruangan  | Silakan merokok di teras atau halaman.                                                                      |
| Hewan peliharaan                | Belum bisa dibawa ke semua unit.                                                                            |
| Deposit Rp500.000               | Dibayar saat check-in, dikembalikan utuh setelah unit dicek saat check-out.                                 |

FAQ (6, teks lengkap di semua ukuran):

1. Apakah tanggal di kalender sudah pasti tersedia? Kalender diperbarui pemilik setiap hari. Konfirmasi akhir tetap lewat WhatsApp sebelum kamu transfer DP.
2. Bisa booking lebih dari satu unit? Bisa. Sebutkan unitnya di pesan WhatsApp, misalnya Villa Pinus dan Kabin Kabut untuk rombongan 17 orang.
3. Apakah termasuk sarapan? Kabin Kabut termasuk sarapan untuk 2 orang. Villa Pinus dan Rumah Teras bisa pesan paket sarapan Rp35.000 per orang.
4. Boleh bawa anak kecil? Boleh. Anak di bawah 5 tahun tidak dihitung dalam kapasitas. Kolam tidak dijaga, jadi anak wajib didampingi.
5. Bagaimana cara bayar DP? Transfer bank atau QRIS. Nomor rekening dikirim lewat WhatsApp setelah tanggal dikonfirmasi.
6. Ada potongan untuk menginap lama? Menginap 3 malam atau lebih di hari kerja dapat potongan 10%. Potongan langsung terhitung di kalender. (Jika Lampiran no. 2 ditolak: "Sebutkan saat booking." seperti canvas.)

---

## 4. Spesifikasi fitur

### 4.1 Modal booking

Satu komponen `BookingModal` (client) di root layout, jadi tersedia di semua halaman. Semua tombol "Cek Tanggal & Booking" cukup menjadi link ke hash.

**Membuka**

- Komponen `BookingLink` merender `<a href="#booking">` (atau `#booking-pinus`, `#booking-teras`, `#booking-kabut`). Saat diklik: `preventDefault`, `history.pushState` ke hash tersebut, lalu modal terbuka dengan unit yang sesuai.
- Halaman dibuka langsung dengan hash booking (misal `/unit#booking-kabut`) juga membuka modal saat mount.
- Event `popstate` dan `hashchange` menyinkronkan status: hash booking berarti terbuka, hash lain atau kosong berarti tertutup. Tombol Back di HP menutup bottom sheet.
- Hash yang tidak dikenal (`#booking-xyz`) membuka modal dengan unit default (Villa Pinus).

**Menutup** (tombol X `aria-label="Tutup"`, klik latar, Escape)

- Jika modal dibuka lewat `pushState`, tutup memakai `history.back()`. Jika dibuka dari URL langsung, tutup memakai `history.replaceState` untuk membuang hash.
- Fokus kembali ke elemen yang membuka modal. Isian kalender tetap tersimpan selama halaman belum dimuat ulang.

**Saat terbuka**

- `role="dialog"`, `aria-modal="true"`, `aria-labelledby` ke judul. Fokus awal ke tombol tutup. Focus trap. Scroll halaman dikunci (`overflow: hidden` di `html`, plus kompensasi lebar scrollbar agar layout tidak bergeser).
- Kode kalender dimuat saat modal pertama kali dibuka (`next/dynamic`, `ssr: false`) dengan kerangka setinggi kalender selama memuat. Hover atau fokus pada `BookingLink` memicu prefetch chunk tersebut.

**Layout**

|          | Desktop (1024 px ke atas)                                                                                                                                              | Mobile (di bawah 1024 px)                                                                                                |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Wadah    | Tengah layar, lebar min(1000px, 100vw - 48px), tinggi maks 100vh - 48px (scroll di dalam), radius 28, padding 28 32 32, bayangan `0 40px 80px -40px rgba(15,23,42,.6)` | Bottom sheet lebar penuh, tinggi maks 92vh, radius 24 24 0 0, padding 20 16 24 + `env(safe-area-inset-bottom)`           |
| Kepala   | Judul "Cek tanggal & booking" (PJS 800, 26) + "Tanpa biaya aplikasi. Pesan ke pemilik terisi otomatis." (14, #475569), garis bawah #E2E6EA                             | Grabber 40×5 (#CBD2D9) di tengah atas, judul "Pilih tanggal dan tamu" (PJS 800, 18), tombol tutup 44 bulat latar `--lt2` |
| Kalender | Layout `wide`: grid 2 kolom (1.15fr 1fr, gap 32)                                                                                                                       | Layout `stack`: satu kolom, area konten scroll                                                                           |
| Latar    | rgba(0,0,0,.55) + blur 4px                                                                                                                                             | Sama                                                                                                                     |
| Animasi  | Masuk: opacity 0 ke 1, translateY 18px ke 0, scale .98 ke 1, 240 ms. Latar fade 300 ms                                                                                 | Sheet naik dari bawah (translateY 100% ke 0), 300 ms cubic-bezier(.22,1,.36,1)                                           |

### 4.2 Kalender

Komponen `BookingCalendar` (client). Semua perhitungan tanggal dalam zona Asia/Jakarta (UTC+7 tetap, tanpa daylight saving). Tanggal disimpan sebagai string `YYYY-MM-DD` agar bebas masalah zona waktu.

**Bagian kiri (atau atas di HP)**

| Elemen            | Spesifikasi                                                                                                                                                                                                                                                                                        |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tab unit          | `role="group"` `aria-label="Pilih unit"`, grid 3, latar `--lt2`, padding 4, radius 14. Tombol tinggi min 52, radius 10, `aria-pressed`. Aktif: latar #0F172A, teks putih, sub #CBD5E1. Tidak aktif: transparan, sub #64748B. Isi: nama (14, 700) + "mulai 750rb" (12, harga weekday format pendek) |
| Ringkasan tanggal | Kotak 2 kolom, border #E2E6EA, radius 14. "Check-in · 14.00" dan "Check-out · 12.00" (12, 600, #64748B), nilai 16 700: "Kam, 10 Des" atau "Pilih tanggal". Jam check-in dan check-out dari `booking.checkInTime` dan `checkOutTime`                                                                |
| Navigasi bulan    | Tombol sebelumnya dan berikutnya 40 bulat, border #E2E6EA, label bulan "Desember 2026" (PJS 700, 16). Sebelumnya nonaktif di bulan berjalan. Berikutnya nonaktif di bulan terakhir rentang (`booking.horizonMonths`, default 6)                                                                    |
| Header hari       | Sen sampai Min (12, 600, #64748B). Minggu dimulai Senin                                                                                                                                                                                                                                            |
| Sel tanggal       | Grid 7, gap 4. Tombol tinggi 48, radius 10: angka (14, 600) + harga malam itu format pendek (10,5, 600, "2,8jt", "750rb"). Warna harga: weekday #64748B, weekend `--ink`, musim ramai `--ink2`. Libur nasional: titik 6 px #DC2626 di pojok kanan atas                                             |
| Legenda           | Weekday, Weekend, "Musim ramai, min. 2 malam", Libur nasional, Penuh (12, #475569)                                                                                                                                                                                                                 |

**Status sel**

| Status                   | Tampilan                                                           | Bisa dipilih                                         |
| ------------------------ | ------------------------------------------------------------------ | ---------------------------------------------------- |
| Normal                   | Border #E8EBEE, latar putih                                        | Ya                                                   |
| Lewat (sebelum hari ini) | Transparan, angka #A3ACB8, tanpa harga                             | Tidak                                                |
| Penuh                    | Latar `--lt2`, angka dicoret, teks "Penuh" #8A96A3                 | Tidak, kecuali sebagai tanggal check-out (lihat 4.3) |
| Di luar rentang          | Sama seperti lewat                                                 | Tidak                                                |
| Dalam rentang terpilih   | Latar `--tint`                                                     | Ya                                                   |
| Check-in atau check-out  | Latar `--selbg`, border 1,5 px `--selbd`, teks dan harga `--selfg` | Ya                                                   |

**Cara memilih** (sama dengan logika canvas)

1. Belum ada check-in, atau check-in dan check-out sudah terisi, atau tanggal diklik tidak lebih besar dari check-in: tanggal itu menjadi check-in baru, check-out dikosongkan.
2. Ada check-in, belum ada check-out, tanggal diklik lebih besar: jika ada malam penuh di antara check-in dan malam sebelum tanggal itu, tanggal itu menjadi check-in baru. Jika tidak, tanggal itu menjadi check-out.
3. Saat memilih check-out, tanggal penuh yang sah sebagai check-out tampil normal (tamu pulang pagi hari itu).
4. Tanggal lebih dari `booking.maxNights` (default 30) malam setelah check-in tidak bisa menjadi check-out. Untuk menginap lebih lama tamu tanya lewat WhatsApp.
5. Mengganti tab unit mempertahankan tanggal dan mengembalikan jumlah tamu ke default unit itu. Jika rentang bentrok dengan malam penuh unit baru, muncul peringatan (4.5).

**Keyboard** (pola WAI-ARIA date picker)

- Grid sel memakai roving tabindex: hanya satu sel bisa di-Tab (tanggal terpilih, atau hari ini, atau tanggal pertama yang bisa dipilih).
- Panah kiri/kanan pindah satu hari, atas/bawah satu minggu, Home/End ke awal/akhir minggu, PageUp/PageDown ganti bulan. Pindah ke bulan lain otomatis mengganti tampilan bulan.
- Enter atau Spasi memilih. Sel nonaktif bisa difokus tapi tidak bisa dipilih (`aria-disabled="true"`).
- `aria-label` sel: "10 Desember 2026, weekend, Rp3.800.000", "25 Desember 2026, penuh, libur Natal", "Check-in, 10 Desember 2026". Label bulan memakai `aria-live="polite"`.

### 4.3 Aturan harga dan ketersediaan

Satu "malam" diberi nama sesuai tanggal check-in malam itu. Menginap 10 sampai 13 Desember berarti malam 10, 11, dan 12.

**Kategori malam** (urutan prioritas)

1. **Musim ramai** (`peak`): malam yang masuk `booking.peakRanges`. Default: malam 24 sampai 31 Desember setiap tahun (check-out paling lambat 1 Januari) dan rentang Lebaran 2027 (diisi dari SKB, lihat Lampiran no. 5).
2. **Weekend** (`weekend`): malam Jumat dan Sabtu (`booking.weekendNights: [5, 6]`), malam libur nasional, dan malam sebelum libur nasional (`holidays.ts`).
3. **Weekday** (`weekday`): malam Minggu sampai Kamis selain di atas.

Harga malam = `unit.prices[kategori]`.

**Ketersediaan**

- `booking.booked[unitId]`: daftar malam penuh (`YYYY-MM-DD`). Diisi pemilik untuk klien asli.
- Selama `showcase.isDemo` bernilai true dan `booking.demoBooked` terisi, malam penuh ditambah pola contoh relatif terhadap hari ini (WIB), diulang tiap `repeatEveryDays` hari sampai akhir rentang kalender. Default dari canvas: Villa Pinus +1, +2, +15, +16, +23; Rumah Teras +2, +3, +16, +17, +24; Kabin Kabut +2, +15, +16, +22, +23; ulang tiap 28 hari.
- Check-in tidak boleh di malam penuh. Rentang tidak boleh berisi malam penuh. Tanggal check-out boleh di malam penuh.
- Hari ini boleh menjadi check-in. Konfirmasi akhir tetap lewat WhatsApp.

**Minimal malam**: jika rentang berisi minimal satu malam musim ramai, jumlah malam minimal `booking.minNightsPeak` (2).

**Potongan menginap lama** (jika Lampiran no. 2 disetujui): jika rentang berisi minimal `booking.longStay.minWeekdayNights` (3) malam weekday, subtotal malam weekday dipotong `booking.longStay.percent` (10%). Malam weekend, musim ramai, dan biaya tamu tambahan tidak ikut dipotong.

**Contoh perhitungan** (dipakai sebagai uji unit)

| Kasus                                                            | Rincian                                                           | Total                                     | DP 50%          |
| ---------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------- | --------------- |
| Villa Pinus, Kam 10 sampai Min 13 Des 2026, 10 dewasa 2 anak     | 1 malam weekday × Rp2.800.000 + 2 malam weekend × Rp3.800.000     | Rp10.400.000                              | Rp5.200.000     |
| Kabin Kabut, Sen 14 sampai Kam 17 Des 2026, 2 dewasa             | 3 malam weekday × Rp750.000 = Rp2.250.000, potongan 10% Rp225.000 | Rp2.025.000                               | Rp1.012.500     |
| Rumah Teras, 7 dewasa 1 anak (normal 6, maks 8), 2 malam weekday | 2 × Rp1.200.000 + 2 tamu tambahan × 2 malam × Rp100.000           | Rp2.800.000                               | Rp1.400.000     |
| Rumah Teras, Kam 24 sampai Jum 25 Des 2026                       | 1 malam musim ramai                                               | Peringatan "Musim ramai minimal 2 malam." | Tombol nonaktif |

### 4.4 Tamu dan kapasitas

| Elemen          | Spesifikasi                                                                                                                                                 |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stepper Dewasa  | Tombol − dan + 44 bulat (border #CBD2D9), angka 16 700. Min 1, maks `booking.guestLimits.adultsMax` (30). `aria-label` "Kurangi dewasa" dan "Tambah dewasa" |
| Stepper Anak    | Min 0, maks `kidsMax` (20)                                                                                                                                  |
| Default         | Dari unit: Villa Pinus 10 dewasa 2 anak, Rumah Teras 4 dewasa 2 anak, Kabin Kabut 2 dewasa 0 anak                                                           |
| Teks kapasitas  | "{Unit}: normal {cap} tamu, maksimal {max}. Tamu tambahan Rp100.000/orang/malam." (12, #64748B)                                                             |
| Teks bantu anak | "Anak di bawah 5 tahun tidak perlu dihitung." (12, #64748B)                                                                                                 |
| Perhitungan     | Tamu = dewasa + anak. Tamu tambahan = maks(0, tamu - cap). Biaya = tamu tambahan × `booking.extraGuestFee` × jumlah malam                                   |

Nilai stepper diumumkan lewat `aria-live="polite"` pada angka.

### 4.5 Ringkasan biaya dan WhatsApp

**Kotak ringkasan** (latar #F5F6F8, radius 14, padding 14 16, teks 14)

- Baris rincian: "1 malam weekday × Rp2.800.000 · Rp2.800.000", "2 malam weekend × Rp3.800.000", "N malam musim ramai × ...", "2 tamu tambahan × 2 malam", "Potongan 3 malam hari kerja (10%) · -Rp225.000".
- Kosong: "Pilih tanggal check-in." lalu "Pilih tanggal check-out untuk melihat total." (#475569).
- Peringatan (`role="alert"`, #B91C1C, 600), satu saja dengan prioritas:
  1. Melebihi maksimal: "Melebihi kapasitas maksimal {max} orang. Kurangi tamu atau tanya gabung unit lewat WhatsApp." + link teks "Tanya gabung unit lewat WhatsApp" (pesan di bawah).
  2. "Musim ramai minimal 2 malam."
  3. "Ada tanggal penuh di rentang ini. Pilih ulang tanggal."
- Total: "Total 3 malam" (700) + angka (PJS 800, 24). DP: "DP 50% untuk mengunci tanggal" + angka (13).

**Tombol**

- Aktif (ada check-out dan tidak ada peringatan): `<a href={waUrl} target="_blank" rel="noopener noreferrer">` "Booking via WhatsApp" dengan ikon chat, tinggi 54, latar `--bb`, teks `--bf`.
- Nonaktif: elemen dengan `aria-disabled="true"` bertuliskan "Lengkapi tanggal dan tamu dulu".
- Catatan di bawah: "Unit, tanggal, tamu, dan total terisi otomatis di pesan. Tanggal penuh diperbarui pemilik setiap hari, konfirmasi akhir lewat WhatsApp."
- Situs tidak pernah menyatakan booking berhasil. Booking baru terjadi setelah pemilik membalas.

**Format pesan booking** (dari canvas)

```text
Halo Singgah, saya mau booking {nama unit}.
Check-in: {Kam, 10 Des 2026}
Check-out: {Min, 13 Des 2026} ({n} malam)
Tamu: {d} dewasa, {a} anak
Estimasi total: {Rp10.400.000}
Apakah tanggal ini masih tersedia?
```

**Pesan gabung unit**

```text
Halo Singgah, kami rombongan {n} orang dan mau tanya gabung unit.
Tanggal: {Kam, 10 Des 2026} sampai {Min, 13 Des 2026}      <- "belum pasti" bila tanggal belum lengkap
Apakah bisa?
```

**Pesan umum** ("Tanya via WhatsApp"): `Halo Singgah, saya mau tanya soal menginap.`

- URL: `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(pesan)}`, nomor `62895326422692`.
- "Singgah" di salam diambil dari `site.name`. Format tanggal: `Intl.DateTimeFormat('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta' })` lalu dirapikan menjadi "Kam, 10 Des 2026".
- `buildBookingMessage()`, `buildGroupMessage()`, `buildWaUrl()` di `src/lib/whatsapp.ts` murni dan diuji unit.

### 4.6 Header pill dan panel menu

Komponen `Header` (client).

**Tone**

| Token      | light                  | dark                                                                               |
| ---------- | ---------------------- | ---------------------------------------------------------------------------------- |
| Latar pill | rgba(0,0,0,.05)        | `linear-gradient(rgba(255,255,255,.14), rgba(255,255,255,.14)), rgba(15,23,42,.3)` |
| Teks       | #0F172A                | #FFFFFF                                                                            |
| Border     | 1px rgba(15,23,42,.06) | 1px rgba(255,255,255,.1)                                                           |
| Blur       | 30px                   | 30px                                                                               |

- Tone ditentukan oleh section bertanda `data-tone="dark"` (hero, CTA, footer) yang sedang berada di garis y = 67 px (desktop) atau 59 px (HP). Implementasi: IntersectionObserver dengan `rootMargin` yang menyisakan garis 1 px di posisi itu. Selain itu tone `light`.
- Saat panel menu terbuka, pill selalu tone `dark`.
- Transisi latar, warna, dan border 300 ms cubic-bezier(.4,0,.2,1).

**Panel menu**

- Tombol: `aria-expanded`, `aria-controls="menu-singgah"`, label "Buka menu" atau "Tutup menu". Ikon menu berputar -90° dan mengecil saat berganti ke ikon silang (opacity 200 ms, transform 300 ms).
- Panel `<nav aria-label="Menu">`, masuk dengan opacity 0 ke 1 dan translateY -12px ke 0 (scale .98 ke 1), 220 ms. Latar redup fade 300 ms.
- Saat terbuka: scroll halaman dikunci, fokus ke link pertama, focus trap, Escape atau klik latar menutup dan mengembalikan fokus ke tombol menu. Klik link menutup panel lalu menuju tujuan.
- Link menu utama: PJS 800, 24, uppercase, ls -0.01em, angka "(3)" 13. Menu kedua: PJS 700, 18. Saat hover atau fokus, titik 8 px warna aksen muncul di kiri link.
- Link ke halaman aktif diberi `aria-current="page"`.

### 4.7 Video hero

Komponen `HeroVideo` (client) di dalam hero Beranda.

| Aturan             | Detail                                                                                                                                                                                                                                                                                                                      |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Poster             | Gambar diam hero dirender server sebagai elemen LCP: `<picture>` dengan art direction lewat `getImageProps` dari `next/image` (desktop `hero-imersif-kabut`, di bawah 1024 px `hero-imersif-kabut-hp`), `priority`, `fetchPriority="high"`, `sizes="100vw"`                                                                 |
| Kapan video dimuat | Setelah event `load` window, lalu `requestIdleCallback` (fallback `setTimeout` 1 detik). Tidak dimuat jika `navigator.connection.saveData` true, `effectiveType` termasuk `slow-2g`, `2g`, atau `3g`, atau `prefers-reduced-motion: reduce`                                                                                 |
| Pilih sumber       | Desktop (`min-width: 1024px`): `hero-loop.webm` lalu `hero-loop.mp4`. Di bawahnya: `hero-loop-hp.webm` lalu `hero-loop-hp.mp4`. Dipilih sekali saat dimuat                                                                                                                                                                  |
| Atribut            | `muted`, `loop`, `playsInline`, `preload="none"` sebelum dipilih, `aria-hidden="true"`, `tabIndex={-1}`, `disablePictureInPicture`. Properti `muted` juga di-set lewat JS sebelum `play()`                                                                                                                                  |
| Transisi           | Video tampil di atas poster dengan fade 600 ms setelah event `playing`, supaya tidak ada frame hitam                                                                                                                                                                                                                        |
| Tombol jeda        | Kaca bulat 48 (HP 44), `aria-pressed`, label "Jeda video latar" atau "Putar video latar", ikon jeda atau putar. Pilihan disimpan di `localStorage` (`singgah:video`) dan dihormati di kunjungan berikutnya. Saat video tidak dimuat (Save-Data dan seterusnya) tombol tetap tampil dan menekannya memuat lalu memutar video |
| Tab tidak aktif    | Video dijeda saat `document.hidden`, diputar lagi saat kembali (kecuali tamu menjeda)                                                                                                                                                                                                                                       |
| Di luar layar      | Video dijeda saat hero tidak terlihat (IntersectionObserver), hemat baterai                                                                                                                                                                                                                                                 |
| Reduced motion     | Hanya poster. Tombol jeda menampilkan status "Putar video latar"                                                                                                                                                                                                                                                            |

Ini memenuhi WCAG 2.2.2 (gerak otomatis lebih dari 5 detik punya cara untuk dihentikan).

### 4.8 Efek scroll dan mikrointeraksi

Satu pengendali scroll bersama (`useScrollFrame`, satu listener `scroll` pasif + `requestAnimationFrame`) untuk word fill dan kolase. Hanya mengubah `opacity` dan `transform`.

| Efek                           | Spesifikasi                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Word fill (kalimat pembuka)    | Teks utuh di `.sr-only` untuk pembaca layar, versi visual `aria-hidden` dipecah per kata: kata abu rgba(15,23,42,.22) dengan salinan #0F172A di atasnya yang opacity-nya naik. Progres p = clamp((vh × 0.82 - top) / (tinggi + vh × 0.48)) di desktop, (vh × 0.85 - top) / (tinggi + vh × 0.4) di HP. Lebar jendela per kata = clamp(8 / n, 0.075, 0.22). Reduced motion atau tanpa JS: langsung terisi penuh |
| Kolase galeri (desktop)        | Tiap foto punya progres t = clamp((vh - top) / (vh + 50)) yang dikunci (tidak pernah turun). e = 1 - (1 - t)³. Bingkai: `scale(0.08 + 0.92e, 0.14 + 0.86e)` dari pojok kiri atas. Gambar di dalam: `scale(2 - e)`. Caption: opacity (e - 0.6) / 0.4. Reduced motion atau tanpa JS: semua tampil utuh                                                                                                          |
| Reveal                         | Heading section, lead, dan elemen bertanda `data-reveal`: desktop translateY 105% ke 0 dengan `clip-path` yang membuka, 850 ms cubic-bezier(.22,1,.36,1), opacity 420 ms ease-out. HP translateY 40px ke 0. Elemen kedua dalam satu grup jeda 120 ms. Sekali saja (IntersectionObserver threshold 0.15). Kelas awal dipasang oleh JS, jadi konten tetap terlihat tanpa JS                                     |
| Marquee hero                   | Dua salinan isi (salinan kedua `aria-hidden`), `translate3d(-50%) ke 0`, linear tak berujung, 40 detik desktop dan 36 detik HP. Berhenti saat reduced motion                                                                                                                                                                                                                                                  |
| Tombol bulat berlabel (`xbtn`) | Desktop: lingkaran gelap 48 dengan ikon panah; label ("Detail dan harga lengkap", "Semua info menginap") melebar dari 0 saat hover atau fokus (grid-template-columns 0fr ke 1fr, 340 ms). Di perangkat tanpa hover dan di bawah 768 px label selalu tampil                                                                                                                                                    |
| Hover foto                     | Tidak ada zoom tambahan (kolase sudah bergerak)                                                                                                                                                                                                                                                                                                                                                               |

### 4.9 Bar bawah HP

- `position: fixed` di bawah layar (canvas memakai sticky di dalam artboard), latar putih, border atas #E2E6EA, bayangan `0 -12px 24px -18px rgba(15,23,42,.4)`, padding 10 16 + `env(safe-area-inset-bottom)`.
- Kiri: "mulai" (12) / harga weekday termurah dihitung dari data (16, 700, saat ini Rp750 rb) / "/malam". Kanan: `BookingLink` "Cek Tanggal & Booking" (tinggi 50).
- Beranda: tersembunyi (translateY 110%, `inert`) selama tombol CTA hero masih terlihat. Unit dan Info: selalu tampil.
- Juga tersembunyi saat modal atau panel menu terbuka. Transisi 350 ms cubic-bezier(.22,1,.36,1), tanpa transisi saat reduced motion.
- Halaman memberi padding bawah setinggi bar supaya footer tidak tertutup.

### 4.10 FAQ accordion

- `<details>`/`<summary>` bawaan (server component). Item pertama `open`. Beberapa item boleh terbuka bersamaan.
- Ikon "+" berganti "−" saat terbuka. Tinggi konten beranimasi lewat `::details-content` + `interpolate-size: allow-keywords` di browser yang mendukung; browser lain langsung terbuka.
- Summary tinggi minimal 44, fokus terlihat.
- Tidak memakai schema FAQPage (rich result FAQ dibatasi Google untuk situs pemerintah dan kesehatan sejak 2023).

### 4.11 Peta ilustrasi

- SVG dari canvas (viewBox 560×480) dijadikan komponen server `AreaMap`: area hijau, jalan, titik wisata berlabel (Tangkuban Parahu, Orchid Forest Cikole, Farmhouse, Floating Market, Lembang kota), petunjuk "ke Tol Pasteur, ±24 km", dan penanda Singgah warna aksen.
- `role="img"` dengan `aria-label="Peta ilustrasi area Cikole, Lembang, dengan posisi Singgah dan wisata terdekat"`.
- Warna penanda membaca `--ac`, jadi ikut berubah bila tema diganti. Tidak ada embed Google Maps dan tidak ada alamat jalan untuk unit.

### 4.12 Navigasi dan anchor

| Asal                                                                                              | Tujuan                                                   |
| ------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Semua tombol "Cek Tanggal & Booking", "Cek tanggal kosong", bar bawah, CTA footer, CTA panel menu | `#booking` di halaman yang sedang dibuka                 |
| "Cek tanggal {unit}" di halaman Unit                                                              | `#booking-{id}`                                          |
| Kartu unit Beranda                                                                                | `/unit#villa-pinus` dan seterusnya                       |
| "Lihat unit" di hero                                                                              | `#unit`                                                  |
| Kartu Info penting                                                                                | `/info#fasilitas`, `#lokasi`, `#cara-booking`, `#aturan` |
| Menu dan footer                                                                                   | Tabel 3.1                                                |

- Link antarhalaman memakai `next/link`. Link hash booking memakai `BookingLink` (4.1), bukan `next/link`.
- `scroll-margin-top`: 120 px di desktop (pill 32 + 70 + jarak), 104 px di HP.
- `html { scroll-behavior: smooth }`, dimatikan saat reduced motion.

---

## 5. Design system

Nilai diambil dari artboard canvas. Token didefinisikan di blok `@theme` pada `globals.css` (Tailwind 4) dan membaca CSS variable dari tema.

### 5.1 Warna

**Tema dasar** (`site.theme`, sama dengan Tweaks canvas):

| Kunci                       | Default | Pilihan contoh di canvas  |
| --------------------------- | ------- | ------------------------- |
| `aksen`                     | #00AEEF | #14C2AD, #FF5B1F, #FFB703 |
| `utama`                     | #0E2A22 | #13233F, #1F2023, #123D3A |
| `latar`                     | #F3F5F7 | #F1F5F4, #F4F4F5, #EEF3F8 |
| `gaya`                      | `solid` | `kaca`                    |
| `teks` (teks di atas aksen) | `putih` | `gelap`, `otomatis`       |

**Token turunan.** `src/lib/theme.ts` adalah salinan fungsi `themeVars` di canvas (perhitungan kontras WCAG: `lum`, `ratio`, `deepen`, `mix`). Dipanggil di server saat render `layout.tsx`, hasilnya menjadi atribut `style` di `<html>`. Tidak ada JavaScript tema di client. Nilai default:

| Variable                           | Nilai default                                                              | Dipakai untuk                                                             |
| ---------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `--ac`                             | #00AEEF                                                                    | Titik eyebrow, bintang rating, penanda peta, logo footer                  |
| `--on`                             | #FFFFFF                                                                    | Teks di atas aksen (mengikuti `teks`)                                     |
| `--hi`                             | #0096CE                                                                    | Satuan statistik, link "Cek tanggal kosong" (teks besar, 3,36:1 di putih) |
| `--ink`                            | #0076A3                                                                    | Nomor kartu info, harga weekend di kalender (4,66:1 di `--lt`)            |
| `--ink2`                           | #005777                                                                    | Harga musim ramai di kalender                                             |
| `--tint`                           | rgba(0,174,239,.18)                                                        | Rentang tanggal terpilih                                                  |
| `--soft`                           | #B3E7FA                                                                    | Eyebrow lokasi di hero                                                    |
| `--u`                              | #0E2A22                                                                    | Latar section CTA                                                         |
| `--u2`                             | #0B221B                                                                    | Latar footer                                                              |
| `--ovr`                            | 11,34,27                                                                   | Overlay hero (dipakai di `rgba(var(--ovr), a)`)                           |
| `--um`                             | #D4D9D7                                                                    | Lead di section gelap                                                     |
| `--us`                             | #DDE1E0                                                                    | Teks footer                                                               |
| `--uo`                             | #566A64                                                                    | Border tombol outline di section gelap                                    |
| `--uh`                             | #E7EAE9                                                                    | Lead di atas foto hero                                                    |
| `--lt`                             | #F3F5F7                                                                    | Latar section abu, chip, kartu info                                       |
| `--lt2`                            | #F0F2F5                                                                    | Latar tab unit, sel penuh, tombol tutup                                   |
| `--bb` / `--bf`                    | #00AEEF / #FFFFFF                                                          | Latar dan teks tombol utama, marquee                                      |
| `--bd`, `--bs`, `--bblur`, `--bts` | border transparan, tanpa bayangan, tanpa blur, `0 1px 2px rgba(0,0,0,.28)` | Gaya tombol utama. Gaya `kaca` mengganti keempatnya                       |
| `--selbg` / `--selfg` / `--selbd`  | #00AEEF / #FFFFFF / #00AEEF                                                | Tanggal check-in dan check-out                                            |

Uji unit memastikan `themeVars(default)` di build menghasilkan nilai yang sama persis dengan tabel ini.

**Netral tetap**:

| Token                    | Nilai   | Dipakai untuk                                           |
| ------------------------ | ------- | ------------------------------------------------------- |
| `--color-ink`            | #0F172A | Teks utama, tombol gelap, tab aktif (15,3:1 di putih)   |
| `--color-body`           | #475569 | Teks sekunder, lead (7,58:1 di putih, 6,93:1 di `--lt`) |
| `--color-meta`           | #64748B | Label kecil, header hari kalender (4,76:1 di putih)     |
| `--color-line`           | #E2E6EA | Border kartu dan pemisah                                |
| `--color-line-strong`    | #CBD2D9 | Border stepper dan tombol outline terang                |
| `--color-rule`           | #D5DBE1 | Garis daftar aturan                                     |
| `--color-cell-line`      | #E8EBEE | Border sel kalender                                     |
| `--color-calc`           | #F5F6F8 | Latar kotak ringkasan biaya                             |
| `--color-error`          | #B91C1C | Peringatan kalender (5,98:1 di #F5F6F8)                 |
| `--color-holiday`        | #DC2626 | Titik libur nasional                                    |
| `--color-legend-weekday` | #94A3B8 | Titik legenda weekday (bukan teks)                      |
| `--color-photo`          | #DCE1E6 | Latar foto sebelum termuat                              |
| `--color-hero`           | #A9B3BC | Latar hero sebelum poster termuat                       |

**Resep kaca** (pill gelap, tombol "Lihat unit", chip rating, tombol jeda, panel menu): `linear-gradient(rgba(255,255,255,.14), rgba(255,255,255,.14)), rgba(15,23,42,.3)`, border 1px rgba(255,255,255,.1 sampai .28), `backdrop-filter: blur(16px sampai 30px)`. Browser tanpa `backdrop-filter` mendapat latar rgba(15,23,42,.72) agar teks tetap terbaca.

### 5.2 Tipografi

Font self-host di `src/fonts` lewat `next/font/local`, subset latin, `display: swap`, fallback disesuaikan:

- Plus Jakarta Sans variable 500 sampai 800 (`--font-display`), fallback system-ui.
- Inter variable 400 sampai 700 (`--font-sans`), fallback system-ui.
- Seluruh situs memakai `font-variant-numeric: tabular-nums`.

| Gaya              | Desktop                                                                                      | HP                               | Detail                                |
| ----------------- | -------------------------------------------------------------------------------------------- | -------------------------------- | ------------------------------------- |
| H1 hero           | 80, lh 1, ls -0.04em                                                                         | 44, lh 1.02                      | PJS 800                               |
| H1 halaman        | 72, lh 1, ls -0.04em, maks 920                                                               | 40, lh 1.04                      | PJS 800                               |
| H2 section        | 44, lh 1.08, ls -0.025em                                                                     | 28, lh 1.12                      | PJS 800. Nama unit di halaman Unit 52 |
| Kalimat pembuka   | 46, lh 1.2, ls -0.03em                                                                       | 26, lh 1.26                      | PJS 700, word fill                    |
| Angka statistik   | 80, lh .95, ls -0.045em + satuan 26                                                          | 34 + satuan 19                   | PJS 800                               |
| Angka rating      | 56                                                                                           | 28                               | PJS 800                               |
| Judul kartu       | 26 (unit), 22 (info)                                                                         | 22 (unit), 16 (baris info)       | PJS 800, ls -0.02em                   |
| Link besar galeri | 40, ls -0.03em                                                                               | (tidak ada)                      | PJS 800, `--hi`                       |
| Menu panel        | 24 uppercase (utama), 18 (kedua)                                                             | sama                             | PJS 800 / 700                         |
| Wordmark header   | 21, ls -0.03em                                                                               | sama                             | PJS 800                               |
| Lead              | 17, lh 1.6                                                                                   | 15 sampai 16, lh 1.55            | Inter, #475569. Lead hero 19          |
| Body              | 15 sampai 16, lh 1.5                                                                         | 15                               | Inter                                 |
| Kecil             | 13 sampai 14                                                                                 | 12 sampai 13                     | Meta, caption                         |
| Eyebrow pill      | Inter 600 12, ls .1em, uppercase, border 1px #0F172A, padding 8 14, titik 7 px `--ac`, gap 8 | 11, padding 7 12, titik 6, gap 7 |                                       |
| Tombol            | Inter 700 15 sampai 16                                                                       | 15 sampai 16                     |                                       |
| Marquee           | PJS 700 17                                                                                   | 14                               |                                       |
| Total kalender    | PJS 800 24                                                                                   | sama                             |                                       |

### 5.3 Spacing dan layout

| Token                         | Nilai                                                                  |
| ----------------------------- | ---------------------------------------------------------------------- |
| Kontainer                     | maks 1280, padding samping 32 (desktop), 20 (HP)                       |
| Padding section               | 104 sampai 120 vertikal desktop, 40 sampai 52 HP. CTA gelap 88 (HP 44) |
| Pembuka halaman Unit dan Info | padding 184 atas, 64 bawah (ruang untuk header pill)                   |
| Jarak heading ke konten       | 36 sampai 56 desktop, 16 sampai 20 HP                                  |
| Gap grid kartu                | 20 (unit, ulasan), 16 (statistik, info)                                |
| Gap slider HP                 | 12                                                                     |
| Target sentuh minimal         | 44×44                                                                  |

### 5.4 Radius, bayangan, garis

| Token             | Nilai | Dipakai untuk                                          |
| ----------------- | ----- | ------------------------------------------------------ |
| `--radius-pill`   | 999px | Tombol, chip, eyebrow, stepper                         |
| `--radius-header` | 36px  | Pill header, panel menu                                |
| `--radius-modal`  | 28px  | Modal desktop (bottom sheet 24 di atas)                |
| `--radius-xl`     | 24px  | Kartu dan foto desktop                                 |
| `--radius-lg`     | 20px  | Foto ulasan, strip harga, tile fasilitas, foto unit HP |
| `--radius-md`     | 18px  | Kartu statistik HP, foto ulasan HP                     |
| `--radius-sm`     | 14px  | Grup kalender, kotak ringkasan                         |
| `--radius-xs`     | 10px  | Sel kalender, tab unit                                 |

Bayangan hanya tiga: modal `0 40px 80px -40px rgba(15,23,42,.6)`, kartu kalender bila tidak di dalam modal `0 30px 60px -36px rgba(15,23,42,.45)`, bar bawah HP `0 -12px 24px -18px rgba(15,23,42,.4)`.

### 5.5 Komponen dasar

| Komponen                   | Spesifikasi                                                                                                                                                 |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button` primary           | Tinggi min 48 (hero 54, HP 52), padding 0 22, pill, latar `--bb`, teks `--bf`, border `--bd`, `text-shadow: var(--bts)`, ikon kalender 18 di kiri label CTA |
| `Button` outline terang    | Latar putih, border 1,5 px #CBD2D9, teks #0F172A                                                                                                            |
| `Button` outline gelap     | Transparan, border `--uo`, teks putih                                                                                                                       |
| `Button` kaca              | Resep kaca 5.1, teks putih                                                                                                                                  |
| `RoundLinkButton` (`xbtn`) | Lingkaran #0F172A 48 dengan panah putih, label melebar (4.8)                                                                                                |
| `Eyebrow`                  | Pill bergaris dengan titik aksen (5.2)                                                                                                                      |
| `SectionHeading`           | Eyebrow + H2 (+ tombol kanan opsional), `justify-between`, rata bawah                                                                                       |
| `Photo`                    | Pembungkus `next/image` `fill`, `object-fit: cover`, latar #DCE1E6, radius dari prop                                                                        |
| `Chip`                     | Tinggi min 44, padding 0 18, pill, latar `--lt`, 15 600 (chip lompat); chip kapasitas padding 9 14, 14 600                                                  |
| `Stepper`                  | Dua tombol bulat 44 + angka (4.4)                                                                                                                           |
| `Fokus`                    | `outline: 2px solid currentColor; outline-offset: 2px` lewat `:focus-visible`. Di atas aksen dan kaca memakai warna teks elemen itu                         |

Ikon: SVG garis inline dari canvas (kalender, panah, centang, jeda, putar, silang, menu, chevron, gelembung chat), `stroke="currentColor"`, `aria-hidden`.

### 5.6 Animasi dan transisi

| Elemen                | Properti                              | Durasi dan easing                                |
| --------------------- | ------------------------------------- | ------------------------------------------------ |
| Hover link dan tombol | color, background-color, border-color | 150 ms ease                                      |
| Header ganti tone     | background, color, border-color       | 300 ms cubic-bezier(.4,0,.2,1)                   |
| Panel menu            | opacity, transform                    | 220 ms ease. Latar redup 300 ms                  |
| Modal desktop         | opacity, transform                    | 240 ms ease. Latar 300 ms                        |
| Bottom sheet          | transform                             | 300 ms cubic-bezier(.22,1,.36,1)                 |
| Bar bawah HP          | transform                             | 350 ms cubic-bezier(.22,1,.36,1)                 |
| Reveal                | transform, clip-path, opacity         | 850 ms cubic-bezier(.22,1,.36,1), opacity 420 ms |
| Word fill, kolase     | opacity, transform (terikat scroll)   | Tanpa durasi, mengikuti scroll                   |
| Marquee               | transform                             | 40 s (HP 36 s) linear                            |
| Video muncul          | opacity                               | 600 ms ease                                      |
| FAQ                   | ikon, tinggi konten                   | 200 ms, 250 ms ease                              |

`prefers-reduced-motion: reduce`: marquee berhenti, reveal langsung tampil, word fill penuh, kolase statis, video tidak dimuat, smooth scroll mati, semua transisi panel menjadi instan.

---

## 6. Arsitektur teknis

### 6.1 Stack dan library

| Paket                             | Versi            | Alasan                                                        |
| --------------------------------- | ---------------- | ------------------------------------------------------------- |
| next                              | 15.5.x           | App Router, SSG, `next/image`, `next/font`, metadata API      |
| react, react-dom                  | 19.x             |                                                               |
| typescript                        | ~5.9             | TypeScript 7 belum kompatibel dengan toolchain                |
| tailwindcss, @tailwindcss/postcss | 4.x              | Token di `@theme`                                             |
| eslint, eslint-config-next        | sesuai Next 15.5 |                                                               |
| vitest (dev)                      | terbaru          | Uji unit `lib` (harga, ketersediaan, tanggal, pesan WA, tema) |
| clsx                              | terbaru          | Opsional                                                      |

Sengaja tidak dipakai: library kalender atau date picker (kebutuhannya spesifik dan kecil), date-fns atau dayjs (cukup `Intl` dan string tanggal, WIB tanpa DST), library animasi (CSS + IntersectionObserver + satu rAF), library slider (scroll-snap), library modal (dialog sendiri dengan focus trap kecil), video player, CMS, database, analytics.

Rendering: ketiga halaman prerender statis saat build. Kalender, header, video, dan efek scroll adalah client component kecil. `next start` lewat pm2 hanya menyajikan hasil build. Tidak ada API route.

`next.config.ts`:

- `images.formats: ['image/avif', 'image/webp']`.
- `headers()`: `/video/:path*` dan `/images/:path*` dengan `Cache-Control: public, max-age=604800, stale-while-revalidate=86400` (nama file tidak di-hash, jadi tidak memakai `immutable`).

### 6.2 Struktur folder

```
singgah/
├─ public/
│  ├─ brand/allfilldev-logo.png
│  ├─ images/
│  │  ├─ hero/       hero-imersif-kabut.webp, hero-imersif-kabut-hp.webp, cta-kabut-pagi.webp
│  │  ├─ unit/       unit-villa-pinus.webp, unit-rumah-teras.webp, unit-kabin-kabut.webp
│  │  ├─ galeri/     galeri-kabut-pagi.webp, galeri-kamar-utama.webp, galeri-teras-pagi.webp,
│  │  │              galeri-ruang-keluarga.webp, galeri-kamar-mandi.webp, galeri-kabin-interior.webp
│  │  ├─ fasilitas/  fasilitas-kolam.webp, fasilitas-karaoke.webp, fasilitas-bbq.webp,
│  │  │              fasilitas-api-unggun.webp, fasilitas-dapur.webp
│  │  └─ ulasan/     ulasan-rina.webp, ulasan-dimas.webp, ulasan-ratna.webp, ulasan-fajar.webp
│  └─ video/         hero-loop.mp4, hero-loop.webm, hero-loop-hp.mp4, hero-loop-hp.webm
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx            font, tema (style di <html>), Header, Footer, BookingModal, BottomBar, ShowcaseCTA, JSON-LD
│  │  ├─ page.tsx              Beranda
│  │  ├─ unit/page.tsx
│  │  ├─ info/page.tsx
│  │  ├─ globals.css           @theme, .afd-logo-mark, keyframes mq dan wa-ring, utilitas reveal
│  │  ├─ opengraph-image.tsx   OG 1200×630 dari poster hero + wordmark
│  │  ├─ icon.png, apple-icon.png
│  │  ├─ sitemap.ts, robots.ts, not-found.tsx
│  ├─ fonts/                   PlusJakartaSans-Variable.woff2, InterVariable.woff2
│  ├─ content/
│  │  ├─ types.ts
│  │  ├─ site.ts               brand, tema, kontak, rating, statistik, kalimat pembuka, marquee, SEO, showcase
│  │  ├─ units.ts              tiga unit
│  │  ├─ booking.ts            aturan harga, ketersediaan, batas tamu, demo
│  │  ├─ holidays.ts           libur nasional
│  │  ├─ home.ts               teks section Beranda, galeri, kartu info
│  │  ├─ reviews.ts
│  │  ├─ info.ts               fasilitas, lokasi, wisata, langkah, aturan
│  │  ├─ faq.ts
│  │  └─ pages.ts              teks pembuka dan CTA halaman Unit dan Info, catatan harga
│  ├─ components/
│  │  ├─ Logo.tsx              salinan kirana-parfum (mask currentColor)
│  │  ├─ Button.tsx, RoundLinkButton.tsx, Eyebrow.tsx, SectionHeading.tsx, Photo.tsx, Chip.tsx, Icon.tsx
│  │  ├─ Reveal.tsx, useScrollFrame.ts
│  │  ├─ Header.tsx, MenuPanel.tsx, useHeaderTone.ts
│  │  ├─ Footer.tsx, BottomBar.tsx
│  │  ├─ booking/BookingProvider.tsx, BookingLink.tsx, BookingModal.tsx,
│  │  │          BookingCalendar.tsx, MonthGrid.tsx, GuestStepper.tsx, PriceSummary.tsx, useBookingState.ts
│  │  ├─ ShowcaseCTA.tsx       salinan bingkis-hampers
│  │  └─ JsonLd.tsx
│  ├─ sections/
│  │  ├─ home/  Hero.tsx, HeroVideo.tsx, Marquee.tsx, Tentang.tsx, WordFill.tsx, UnitCards.tsx,
│  │  │         Galeri.tsx, GalleryCollage.tsx, Ulasan.tsx, InfoPenting.tsx, CtaPinus.tsx
│  │  ├─ unit/  UnitIntro.tsx, UnitDetail.tsx, Harga.tsx, UnitCta.tsx
│  │  └─ info/  InfoIntro.tsx, Fasilitas.tsx, Lokasi.tsx, AreaMap.tsx, CaraBooking.tsx, Aturan.tsx, Faq.tsx, InfoCta.tsx
│  └─ lib/
│     ├─ dates.ts              todayJakarta(), addDays(), monthGrid(), labelShort(), labelAria()
│     ├─ pricing.ts            nightKind(), nightPrice(), quote()
│     ├─ availability.ts       bookedNights(), canCheckIn(), canCheckOut(), rangeConflict(), pickDate()
│     ├─ format.ts             rupiah(), rupiahShort(), unitMeta()
│     ├─ whatsapp.ts           buildBookingMessage(), buildGroupMessage(), buildWaUrl(), generalWaUrl()
│     ├─ theme.ts              themeVars() (salinan canvas), contrast helpers
│     ├─ schema.ts             lodgingJsonLd(), breadcrumbJsonLd()
│     └─ __tests__/            pricing, availability, dates, whatsapp, theme, format
├─ README.md
├─ next.config.ts, tsconfig.json, postcss.config.mjs, eslint.config.mjs, vitest.config.ts
└─ package.json, pnpm-lock.yaml
```

Alur data:

```
content/units.ts ───┬─> UnitCards (Beranda), UnitDetail (/unit), Harga (tabel), BottomBar (harga termurah)
                    └─> BookingCalendar (tab, harga, kapasitas, default tamu)
content/booking.ts + holidays.ts ─> lib/pricing + lib/availability ─> MonthGrid, PriceSummary
useBookingState (unit, check-in, check-out, tamu) ─> PriceSummary ─> lib/whatsapp ─> https://wa.me/62895326422692?text=...
content/site.ts (theme) ─> lib/theme.themeVars() ─> <html style="--ac: ...">  (server, saat build)
BookingLink ─> BookingProvider (open, unit, history) ─> BookingModal
```

### 6.3 Skema file konten

Semua teks yang tampil berasal dari `src/content`. Komponen section tidak boleh berisi teks konten tertulis langsung (kecuali label UI umum seperti "Tutup").

```ts
// src/content/types.ts
export type Photo = { src: string; alt: string; width: number; height: number };
export type UnitId = "pinus" | "teras" | "kabut";

export type Unit = {
  id: UnitId;
  slug: string; // 'villa-pinus' (anchor halaman Unit)
  name: string; // 'Villa Pinus'
  type: string; // 'Villa private pool' (halaman Unit)
  typeShort?: string; // 'Homestay' (kartu Beranda bila beda)
  desc: string;
  capacity: { normal: number; max: number };
  defaultGuests: { adults: number; kids: number };
  prices: { weekday: number; weekend: number; peak: number };
  chips: string[]; // 4 chip kapasitas
  facilities: string[]; // 6 fasilitas
  parking: number;
  photos: { main: Photo; second: Photo }; // main juga dipakai kartu Beranda (4:5)
};

export type DateRange = {
  from: string;
  to: string;
  label: string;
  recurring?: boolean;
}; // recurring: pakai MM-DD
export type Holiday = { date: string; name: string };

export type Short<T = string> = { text: T; short?: T }; // short: versi artboard HP
```

`site.ts`:

```ts
export const site = {
  name: "Singgah",
  url: "https://temaN.allfilldev.com", // diisi saat deploy (tahap F)
  locale: "id-ID",
  timeZone: "Asia/Jakarta",
  description:
    "Villa, homestay, dan kabin di Cikole, Lembang. Booking langsung ke pemilik, tanpa biaya aplikasi.",
  theme: {
    aksen: "#00AEEF",
    utama: "#0E2A22",
    latar: "#F3F5F7",
    gaya: "solid",
    teks: "putih",
  },
  location: { label: "Cikole, Lembang", region: "Jawa Barat" },
  contact: {
    whatsapp: "62895326422692",
    whatsappDisplay: "+62 895-3264-22692",
    email: "info@allfilldev.com",
    instagram: {
      url: "https://www.instagram.com/allfilldev",
      handle: "@allfilldev",
    },
    address: "Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang",
    mapsUrl: "https://maps.app.goo.gl/rhZBkKp7CNydwZQh7",
    hoursLabel: "Senin sampai Sabtu, 07.00 sampai 22.00 WIB",
  },
  rating: { value: "4,9", count: 128, source: "Google" },
  intro:
    "Tiga unit kecil di Cikole, Lembang. Jauh dari ramai, dekat ke Tangkuban Parahu, dan bisa di-booking langsung ke pemilik.",
  stats: [
    {
      value: "3",
      unit: "unit",
      label: "Villa, homestay, dan kabin di satu lahan.",
    },
    { value: "15", unit: "tamu", label: "Kapasitas terbesar, di Villa Pinus." },
    { value: "±17", unit: "°C", label: "Udara pagi di Cikole." },
  ],
  marquee: [
    "Kolam renang pribadi",
    "Karaoke",
    "BBQ dan api unggun",
    "Air panas",
    "Hi-Ace bisa masuk",
    "Wi-Fi 50 Mbps",
  ],
  waGreeting: "Halo Singgah, saya mau tanya soal menginap.",
  showcase: {
    isDemo: true,
    credit: "Tema oleh All Fill Dev",
    note: "Nama dan unit adalah contoh untuk tema showcase.",
  },
  seo: { indexable: true, structuredData: false }, // lihat Lampiran no. 3
};
```

`units.ts` (dari canvas):

| id    | slug        | name        | type / typeShort             | normal / maks | default tamu      | weekday / weekend / musim ramai   | parkir |
| ----- | ----------- | ----------- | ---------------------------- | ------------- | ----------------- | --------------------------------- | ------ |
| pinus | villa-pinus | Villa Pinus | Villa private pool / sama    | 12 / 15       | 10 dewasa, 2 anak | 2.800.000 / 3.800.000 / 4.500.000 | 4      |
| teras | rumah-teras | Rumah Teras | Homestay keluarga / Homestay | 6 / 8         | 4 dewasa, 2 anak  | 1.200.000 / 1.600.000 / 1.900.000 | 2      |
| kabut | kabin-kabut | Kabin Kabut | Kabin glamping / sama        | 2 / 3         | 2 dewasa, 0 anak  | 750.000 / 1.000.000 / 1.250.000   | 1      |

- Villa Pinus. desc: "Untuk rombongan keluarga atau kantor. Kolam pribadi tepat di depan ruang keluarga." chips: 12 tamu, maks 15 · 3 kamar tidur · 3 kamar mandi · Parkir 4 mobil. facilities: Kolam pribadi 3 × 8 m, Karaoke sampai 22.00, Set BBQ, Dapur lengkap, Smart TV, Air panas. Foto: unit-villa-pinus, galeri-kamar-utama.
- Rumah Teras. desc: "Rumah kayu dengan teras panjang menghadap lembah. Pas untuk satu keluarga." chips: 6 tamu, maks 8 · 2 kamar tidur · 1 kamar mandi · Parkir 2 mobil. facilities: Teras view lembah, Dapur lengkap, BBQ portable, Wi-Fi 50 Mbps, Air panas, Handuk dan sabun. Foto: unit-rumah-teras, galeri-teras-pagi.
- Kabin Kabut. desc: "Kabin kayu untuk berdua di pinggir hutan pinus. Sarapan sudah termasuk." chips: 2 tamu, maks 3 · 1 kamar · Kamar mandi dalam · Parkir 1 mobil. facilities: Dek kayu, Api unggun, Sarapan untuk 2, Air panas, Jendela ke hutan, Wi-Fi 50 Mbps. Foto: unit-kabin-kabut, galeri-kabin-interior.

Kapasitas di chip, kartu Beranda ("12 tamu"), teks kalender, dan tabel harga dibangkitkan dari `capacity`, bukan diketik ulang.

`booking.ts`:

```ts
export const booking = {
  checkInTime: "14.00",
  checkOutTime: "12.00",
  weekendNights: [5, 6], // 0 = Minggu ... 5 = Jumat, 6 = Sabtu (malam)
  holidayEveIsWeekend: true, // malam sebelum libur nasional ikut harga weekend
  peakRanges: [
    {
      from: "12-24",
      to: "12-31",
      label: "Natal dan tahun baru",
      recurring: true,
    },
    // { from: '2027-MM-DD', to: '2027-MM-DD', label: 'Lebaran 2027' },   // diisi dari SKB (Lampiran no. 5)
  ] as DateRange[],
  minNightsPeak: 2,
  extraGuestFee: 100000, // per orang per malam
  dpPercent: 50,
  longStay: { minWeekdayNights: 3, percent: 10 } as {
    minWeekdayNights: number;
    percent: number;
  } | null,
  horizonMonths: 6,
  maxNights: 30,
  guestLimits: { adultsMax: 30, kidsMax: 20 },
  booked: { pinus: [], teras: [], kabut: [] } as Record<UnitId, string[]>, // malam penuh, 'YYYY-MM-DD'
  demoBooked: {
    // hanya dipakai saat site.showcase.isDemo
    offsets: {
      pinus: [1, 2, 15, 16, 23],
      teras: [2, 3, 16, 17, 24],
      kabut: [2, 15, 16, 22, 23],
    },
    repeatEveryDays: 28,
  } as { offsets: Record<UnitId, number[]>; repeatEveryDays: number } | null,
  defaultUnit: "pinus" as UnitId,
};
```

`holidays.ts`: daftar `{ date, name }` libur nasional (dan cuti bersama bila pemilik ingin ikut harga weekend) yang menutup seluruh rentang kalender. Untuk Desember 2026 sampai Juni 2027 diisi dari SKB 3 Menteri resmi saat tahap B. README menjelaskan bahwa daftar ini perlu diperbarui tiap tahun.

`home.ts`, `info.ts`, `pages.ts`, `reviews.ts`, `faq.ts`: teks di bagian 3, persis dari canvas, dengan field `short` untuk versi HP yang berbeda (heading Ulasan "Kata tamu.", heading CTA "Akhir pekan cepat penuh.", lead hero HP, lead Info HP, deskripsi Lokasi, langkah booking, daftar fasilitas ringkas, deskripsi kartu info 02).

### 6.4 Daftar komponen

| Komponen                                                            | Jenis  | Props utama                        | Catatan                                                                        |
| ------------------------------------------------------------------- | ------ | ---------------------------------- | ------------------------------------------------------------------------------ |
| Logo                                                                | Server | `className`                        | Mask `/brand/allfilldev-logo.png`, warna `currentColor` (footer, warna `--ac`) |
| Button, RoundLinkButton, Eyebrow, SectionHeading, Photo, Chip, Icon | Server | variant, href                      |                                                                                |
| Reveal                                                              | Client | `children`, `delay`                | Hormati reduced motion                                                         |
| Header + MenuPanel                                                  | Client | `page: 'home' \| 'unit' \| 'info'` | Tone, focus trap, scroll lock                                                  |
| Footer                                                              | Server | `page`                             |                                                                                |
| BottomBar                                                           | Client | `page`                             | Sembunyi di Beranda selama CTA hero terlihat                                   |
| BookingProvider                                                     | Client |                                    | Context: `open(unit?)`, `close()`, status, sinkron history                     |
| BookingLink                                                         | Client | `unit?`, `children`, className     | `<a href="#booking...">`                                                       |
| BookingModal                                                        | Client |                                    | Dialog, layout responsif, memuat BookingCalendar secara dinamis                |
| BookingCalendar, MonthGrid, GuestStepper, PriceSummary              | Client | state booking                      | Logika di `lib`                                                                |
| HeroVideo                                                           | Client | sumber dan poster                  | 4.7                                                                            |
| WordFill, GalleryCollage                                            | Client | teks, item                         | Memakai `useScrollFrame`                                                       |
| Marquee                                                             | Server | item                               | CSS saja                                                                       |
| AreaMap                                                             | Server |                                    | SVG inline                                                                     |
| ShowcaseCTA                                                         | Client |                                    | Offset di atas BottomBar, sembunyi saat dialog terbuka                         |
| JsonLd                                                              | Server | `data`                             | Hanya dirender bila `seo.structuredData` true                                  |

### 6.5 README

Mengikuti pola skill: Stack, Jalankan (`pnpm i`, `pnpm dev`, `pnpm build`, `pnpm test`), Halaman, Ubah konten (tabel file konten dan apa yang diatur, termasuk cara mengganti warna di `site.theme`, mengisi `booking.booked`, memperbarui `holidays.ts` dan `peakRanges` tiap tahun, mematikan `showcase.isDemo` dan pola tanggal penuh contoh untuk klien asli), Gambar dan video (tabel folder, file, ukuran, cara mengganti video loop), Deploy.

---

## 7. Kebutuhan non-fungsional

### 7.1 Performa

Diukur dengan Lighthouse di Chrome (preset mobile dan desktop) pada build produksi (`pnpm build && pnpm start`), median 3 kali jalan, untuk `/`, `/unit`, dan `/info`.

| Metrik                  | Mobile                                                                   | Desktop         |
| ----------------------- | ------------------------------------------------------------------------ | --------------- |
| Performance             | minimal 90                                                               | minimal 95      |
| Accessibility           | minimal 95, dengan pengecualian Lampiran no. 1                           | sama            |
| Best Practices          | minimal 95                                                               | minimal 95      |
| SEO                     | 100 (dengan `seo.indexable: true`)                                       | 100             |
| LCP                     | maksimal 2,5 s                                                           | maksimal 1,5 s  |
| CLS                     | maksimal 0,05                                                            | maksimal 0,05   |
| TBT                     | maksimal 200 ms                                                          | maksimal 100 ms |
| JS first load route `/` | maksimal 130 KB gzip (kalender tidak termasuk, dimuat saat modal dibuka) | sama            |
| Video                   | Tidak ikut dalam LCP dan tidak dimuat sebelum `load`                     | sama            |

Cara mencapainya:

- Poster hero `priority`, art direction lewat `<picture>`, foto lain lazy dengan `sizes` sesuai slot (misal kartu unit `(min-width:1024px) 400px, 272px`).
- Font self-host, subset latin.
- Section statis berupa server component.
- Satu listener scroll bersama untuk efek; IntersectionObserver untuk reveal, tone header, dan bar bawah.
- Video desktop sekitar 1,5 MB (MP4) dan 0,8 MB (WebM), HP sekitar 1,0 MB dan 0,5 MB, dimuat setelah halaman selesai.

### 7.2 SEO

- `lang="id"`, `metadataBase` dari `site.url`, canonical per halaman.

| Halaman | Title                                                   | Description                                                                                                                                                   |
| ------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| /       | Singgah · Villa, Homestay, dan Kabin di Cikole, Lembang | Villa private pool, homestay keluarga, dan kabin glamping di Cikole, Lembang. Cek tanggal kosong dan total harga, booking langsung ke pemilik lewat WhatsApp. |
| /unit   | Unit dan Harga · Singgah Lembang                        | Villa Pinus untuk 12 tamu, Rumah Teras untuk 6, Kabin Kabut untuk berdua. Harga weekday, weekend, dan musim ramai tertulis jelas.                             |
| /info   | Info Menginap · Singgah Lembang                         | Fasilitas, lokasi dan akses kendaraan, cara booking, aturan menginap, dan FAQ Singgah di Cikole, Lembang.                                                     |

- Open Graph (title, description, image 1200×630, `locale: id_ID`, `type: website`) dan Twitter `summary_large_image`.
- `sitemap.xml` (/, /unit, /info) dan `robots.txt`. Jika `seo.indexable` false, robots `noindex, follow`.
- JSON-LD `LodgingBusiness` dibangkitkan dari `site.ts` dan `units.ts` (nama, deskripsi, `url`, `image`, `telephone`, `email`, `address` dengan `addressLocality` "Cikole, Lembang" dan `addressRegion` "Jawa Barat" tanpa alamat jalan, `checkinTime` "14:00", `checkoutTime` "12:00", `petsAllowed` false, `amenityFeature`, `priceRange` dari harga terendah dan tertinggi, `containsPlace` berisi tiga unit dengan `occupancy`), ditambah `BreadcrumbList` di /unit dan /info. Default **tidak dirender** selama demo (`seo.structuredData: false`), karena penginapannya fiktif dan kontaknya milik All Fill Dev (Lampiran no. 3). Untuk klien asli diaktifkan.
- `aggregateRating` dan `review` tidak dimasukkan: rating dan ulasan di tema ini fiktif, dan Google tidak menampilkan ulasan yang ditulis bisnis tentang dirinya sendiri.

### 7.3 Aksesibilitas

Target WCAG 2.1 AA, dengan satu pengecualian yang disadari:

- **Teks putih di atas #00AEEF kontrasnya 2,53:1.** Ini di bawah 4,5:1 (teks normal) dan 3:1 (teks besar). Terkena: semua tombol utama, pita marquee, tanggal terpilih di kalender, tombol di panel menu dan footer. Audit `color-contrast` di Lighthouse dan axe akan gagal untuk elemen ini, sehingga skor Accessibility 95 tidak bisa dijamin. Teks gelap #0F172A di atas aksen memberi 7,06:1. Keputusan di Lampiran no. 1; sampai diputuskan, build mengikuti pilihan Alan (putih).
- Pasangan teks lain di 5.1 memenuhi 4,5:1 (teks kecil) atau 3:1 (teks besar). Teks di atas video selalu di atas overlay.
- Semua kontrol bisa dipakai dengan keyboard: menu, modal, tab unit, grid tanggal (4.2), stepper, link WhatsApp, FAQ, slider HP (scroll asli, bisa difokus dengan `tabIndex=0` dan `aria-label`).
- Modal dan panel menu: fokus pindah masuk, focus trap, Escape, fokus kembali ke pemicu.
- Peringatan kalender memakai `role="alert"`; perubahan bulan dan jumlah tamu diumumkan lewat `aria-live="polite"`.
- Video dekoratif `aria-hidden`, ada tombol jeda, tidak dimuat saat reduced motion.
- Word fill: teks utuh di `.sr-only`, versi visual `aria-hidden`.
- Gambar: `alt` deskriptif yang sudah dipasang di canvas (8.1). Logo footer `aria-label="Logo All Fill Dev"`. Link wordmark header "Singgah, ke beranda".
- Bintang rating `aria-hidden`, angkanya tertulis sebagai teks.
- Target sentuh minimal 44×44.
- Satu H1 per halaman, H2 per section, H3 untuk item.
- Pemeriksaan: axe DevTools tanpa temuan serious atau critical selain kontras aksen (bila Lampiran no. 1 tetap putih), uji keyboard penuh alur booking, uji cepat VoiceOver iOS atau TalkBack.

### 7.4 Responsive (mobile-first)

| Rentang             | Layout                                                                                                                                             |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| di bawah 640 px     | Layout HP 390 persis: padding 20, satu kolom, slider kartu, galeri 2 kolom, bottom sheet                                                           |
| 640 sampai 1023 px  | Layout HP diperlebar: padding 32, kartu unit dan ulasan grid 2 kolom (tanpa slider), galeri 2 kolom, bottom sheet dengan konten maks 640 di tengah |
| 1024 sampai 1279 px | Layout desktop: kolase galeri tetap persen, H1 hero `clamp(56px, 6vw, 80px)`, modal tengah                                                         |
| 1280 px ke atas     | Layout desktop 1440 persis, kontainer 1280                                                                                                         |

- Tidak ada scroll horizontal di 320 sampai 1920 px (kecuali slider dan chip yang memang digeser).
- Diuji di 320, 360, 390, 768, 1024, 1280, 1440, 1920.
- Browser: Chrome, Safari, Firefox, Edge versi dua tahun terakhir; Safari iOS 16 ke atas; Chrome Android.

### 7.5 Lain-lain

- Tidak ada cookie, tracking, atau analytics. `localStorage` hanya menyimpan pilihan jeda video.
- Tidak ada data tamu yang disimpan atau dikirim ke server. Data booking dirakit di browser lalu diteruskan ke WhatsApp.
- `pnpm build` tanpa warning TypeScript atau ESLint.

---

## 8. Daftar aset

### 8.1 Aset yang sudah ada

Sumber: `singgah-assets.zip` (webp dan video sudah diproses dan diberi nama slot). File mentah Flow disimpan di `Landing-Page\_assets\singgah\`. Semua sudah terpasang di canvas.

| File                                                                                        | Ukuran sumber                 | Dipakai di                                              | Slot terbesar (desktop)     |
| ------------------------------------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------- | --------------------------- |
| hero-imersif-kabut.webp                                                                     | 1376×768                      | Poster hero desktop, OG image                           | full-bleed 1440×760         |
| hero-imersif-kabut-hp.webp                                                                  | 768×1376                      | Poster hero HP                                          | 390×640 (1x), 780×1280 (2x) |
| cta-kabut-pagi.webp                                                                         | 1376×768                      | Foto CTA Beranda (dipotong 4:3)                         | sekitar 600×450             |
| fasilitas-kolam.webp                                                                        | 1376×768                      | Tile besar Fasilitas (desktop), foto Fasilitas HP 16:10 | sekitar 760×460             |
| unit-villa-pinus.webp, unit-rumah-teras.webp, unit-kabin-kabut.webp                         | 896×1200                      | Kartu unit Beranda (4:5), foto utama halaman Unit (3:4) | sekitar 410×547             |
| galeri-kabut-pagi.webp                                                                      | 896×1200                      | Kolase (3:4), galeri HP (1:1)                           | sekitar 320×427             |
| galeri-kamar-utama.webp, galeri-teras-pagi.webp                                             | 896×1200                      | Kolase, foto kedua halaman Unit                         | sekitar 270×360             |
| galeri-ruang-keluarga.webp, galeri-kamar-mandi.webp                                         | 1024×1024                     | Kolase (4:3), galeri HP (1:1)                           | sekitar 370×278             |
| galeri-kabin-interior.webp                                                                  | 1024×1024                     | Kolase (4:3), galeri HP, foto kedua Kabin Kabut (3:4)   | sekitar 420×315             |
| fasilitas-karaoke.webp, fasilitas-bbq.webp, fasilitas-api-unggun.webp, fasilitas-dapur.webp | 800×800                       | Tile Fasilitas 2×2                                      | sekitar 300×220             |
| ulasan-rina.webp, ulasan-dimas.webp, ulasan-ratna.webp, ulasan-fajar.webp                   | 896×1200                      | Kartu ulasan (4:5)                                      | sekitar 300×375             |
| hero-loop.mp4 / .webm                                                                       | 1280×720, 6,4 s, tanpa suara  | Video hero desktop                                      | full-bleed 1440×760         |
| hero-loop-hp.mp4 / .webm                                                                    | 720×1280, 4,75 s, tanpa suara | Video hero HP (sementara)                               | 390×640                     |

Catatan jujur soal resolusi:

- Poster dan video desktop diperbesar sedikit di 1440 px dan sekitar 2 kali di layar retina, jadi terlihat lebih lembut. Disarankan upscale 2x `hero-imersif-kabut` (target 2752×1536) dan, bila Flow menyediakan, video 1080p sebelum tahap E.
- Foto unit, galeri, dan ulasan cukup untuk 2x di HP dan 1x sampai 1,5x di desktop.
- Video desktop sudah disambung dengan crossfade 1,5 detik di ujungnya sehingga loop tidak patah.

### 8.2 Aset yang masih harus dibuat

| Aset                                   | Cara                                                                                                                                                                                                                          | Kapan           |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| Video HP pengganti                     | Generate ulang Video 2 di Flow (frame awal dan akhir sama, tambahan "the lawn stays grass the whole time, no water or pond in the foreground"), lalu diproses: cari titik loop, crossfade bila perlu, buang audio, MP4 + WebM | Sebelum tahap E |
| Upscale poster hero desktop (opsional) | Upscale 2x di Flow                                                                                                                                                                                                            | Sebelum tahap E |
| OG image 1200×630                      | Dibangkitkan kode (`opengraph-image.tsx`): poster hero + overlay + wordmark "Singgah" dan "Cikole, Lembang" (Plus Jakarta Sans)                                                                                               | Tahap D         |
| Favicon dan apple-icon                 | Logo All Fill Dev satu warna (#0E2A22 di latar putih), 512×512 dan 180×180                                                                                                                                                    | Tahap A         |
| Logo                                   | Salin `allfilldev-logo.png` dari tema kirana-parfum ke `public/brand`                                                                                                                                                         | Tahap A         |
| Font                                   | Plus Jakarta Sans dan Inter variable, woff2 subset latin, lisensi OFL                                                                                                                                                         | Tahap A         |
| Peta                                   | Tidak perlu aset, SVG dari canvas                                                                                                                                                                                             | Tahap B         |

Tidak perlu di-generate lagi: foto unit, galeri, fasilitas, ulasan, CTA (sudah lengkap), ikon (SVG inline dari canvas).

---

## 9. Tahapan pengerjaan dan acceptance criteria

Tahap A sampai D adalah tahap 5 (build) di alur showcase, E adalah tahap 6, F adalah tahap 7. Setiap tahap selesai bila semua checklist-nya terpenuhi.

### Tahap A · Setup dan design token

- [ ] Project Next.js 15.5 + React 19 + TypeScript ~5.9 + Tailwind 4 + pnpm 10 di folder kerja `local-theme\Landing-Page\singgah`.
- [ ] `lib/theme.ts` menghasilkan token default yang sama persis dengan tabel 5.1 (uji unit), dan mengganti `site.theme.aksen` mengubah semua aksen di situs setelah build ulang.
- [ ] Token netral, radius, bayangan, dan font di 5.1 sampai 5.4 ada di blok `@theme`.
- [ ] Font self-host; tab Network tidak memuat apa pun dari fonts.googleapis.com.
- [ ] Logo AFD tampil sebagai mask warna `--ac` di footer.
- [ ] Komponen dasar 5.5 selesai dengan state hover dan fokus.
- [ ] `pnpm lint` dan `pnpm build` lolos.

### Tahap B · Konten dan layout statis

- [ ] Semua file konten di 6.3 terisi sesuai canvas (dengan penyesuaian 0.2), termasuk `holidays.ts` dari SKB resmi untuk rentang kalender.
- [ ] Beranda, Unit, dan Info lengkap dengan semua section di bagian 3, urutan sama dengan canvas.
- [ ] Screenshot 1440 dan 390 dibandingkan berdampingan dengan artboard; perbedaan hanya yang tercantum di 0.2.
- [ ] Tidak ada teks konten yang ditulis langsung di file section (cek grep).
- [ ] Mengubah harga weekday Kabin Kabut di `units.ts` mengubah kartu Beranda, halaman Unit, tabel harga, tab kalender, dan bar bawah HP sekaligus.
- [ ] Aturan pembatalan dan deposit di HP memakai teks lengkap.
- [ ] Tidak ada scroll horizontal di 320 sampai 1920 px.

### Tahap C · Interaksi

Modal dan kalender:

- [ ] Semua tombol "Cek Tanggal & Booking" di ketiga halaman membuka modal; `#booking-kabut` memilih Kabin Kabut; `/unit#booking-teras` dibuka langsung membuka modal dengan Rumah Teras.
- [ ] X, klik latar, Escape, dan tombol Back HP menutup modal; fokus kembali ke pemicu; scroll halaman terkunci selama terbuka.
- [ ] Desktop menampilkan modal tengah 2 kolom; di bawah 1024 px menjadi bottom sheet.
- [ ] Hari ini dihitung dalam WIB (uji unit dengan waktu dipalsukan, termasuk pukul 23.30 UTC).
- [ ] Tanggal lewat nonaktif; bulan sebelumnya nonaktif di bulan berjalan; rentang berhenti di 6 bulan.
- [ ] Malam penuh tidak bisa menjadi check-in, tetapi bisa menjadi check-out; rentang yang melewati malam penuh memulai ulang check-in.
- [ ] Kategori malam benar: Jumat dan Sabtu weekend, malam libur dan malam sebelum libur weekend, 24 sampai 31 Desember musim ramai.
- [ ] Semua contoh di tabel 4.3 menghasilkan rincian, total, DP, dan peringatan yang sama (uji unit).
- [ ] Mengganti tab unit mempertahankan tanggal, mengembalikan tamu ke default unit, dan memunculkan peringatan bila bentrok.
- [ ] Melebihi kapasitas maksimal menonaktifkan tombol booking dan menampilkan link gabung unit dengan pesan yang benar.
- [ ] Teks pesan WhatsApp sama persis dengan format 4.5 (uji unit decode parameter `text`).
- [ ] Grid tanggal bisa dipakai penuh dengan keyboard (panah, Home, End, PageUp, PageDown, Enter).
- [ ] Mode demo: tanggal penuh contoh selalu muncul dalam 30 hari ke depan; dengan `isDemo: false` hanya `booking.booked` yang dipakai.

Komponen lain:

- [ ] Header berganti tone di atas hero, CTA, dan footer; panel menu dengan focus trap, Escape, kunci scroll, dan link yang menutup panel.
- [ ] Video hero: poster tampil lebih dulu, video baru dimuat setelah `load`; tidak dimuat dengan Save-Data, koneksi 3g ke bawah, atau reduced motion; tombol jeda bekerja dan diingat; video berhenti saat tab tersembunyi atau hero di luar layar; loop tanpa patahan.
- [ ] Word fill, kolase, reveal, dan marquee sesuai 4.8; dengan reduced motion semua statis dan utuh.
- [ ] Bar bawah HP tersembunyi selama CTA hero terlihat di Beranda dan saat modal atau menu terbuka.
- [ ] FAQ: item pertama terbuka, semua bisa dibuka dengan keyboard.
- [ ] `pnpm test` lolos.

### Tahap D · SEO, aksesibilitas, performa

- [ ] Target Lighthouse di 7.1 tercapai di /, /unit, dan /info (mobile dan desktop), dengan catatan Lampiran no. 1 untuk Accessibility.
- [ ] Metadata, OG image, sitemap, robots, canonical, dan favicon benar.
- [ ] JSON-LD tidak dirender saat `structuredData: false`; saat diaktifkan, lolos Rich Results Test dan validator.schema.org tanpa error.
- [ ] axe DevTools: 0 temuan serious atau critical di luar kontras aksen.
- [ ] Alur booking bisa diselesaikan hanya dengan keyboard sampai link WhatsApp.
- [ ] Screenshot desktop dan mobile ketiga halaman (pola verifikasi skill).

### Tahap E · Implement aset

- [ ] File mentah tetap di `Landing-Page\_assets\singgah\` (di luar repo).
- [ ] 21 foto dan 4 video di 8.1 berada di `public/images/...` dan `public/video/` sesuai nama file, plus video HP pengganti dan upscale bila sudah dibuat.
- [ ] Tabel Gambar dan video di README terisi.
- [ ] Folder `.next` dihapus setelah mengganti gambar, lalu build ulang.

### Tahap F · ShowcaseCTA, URL, deploy

- [ ] `ShowcaseCTA` dari bingkis-hampers terpasang setelah Footer, keyframes `wa-ring` di `globals.css`, pesan prefill sama dengan allfilldev.com, tidak menutupi bar bawah HP, tersembunyi saat modal atau menu terbuka.
- [ ] Nomor tema dan subdomain ditentukan, `site.url` diisi.
- [ ] Deploy mengikuti langkah aaPanel pm2 di skill: port kosong (pola 30NN), `pnpm install --frozen-lockfile && pnpm build`, `pm2 start ... --name temaN-allfilldev`, `pm2 save`, `curl -I` 200.
- [ ] Blok `location /` proxy di conf Nginx domain (bukan tab Reverse proxy), blok cache statis aaPanel dikomentari, `nginx -t && nginx -s reload`, header `x-powered-by: Next.js` muncul.
- [ ] Video bisa di-seek di Safari: `curl -I -H "Range: bytes=0-1" https://<domain>/video/hero-loop.mp4` mengembalikan `206 Partial Content`.
- [ ] SSL Let's Encrypt aktif.
- [ ] Tidak ada app lain di VPS yang di-restart atau diubah (tanpa `pm2 update`).
- [ ] Memory status tema diperbarui (nomor tema, port, URL).

---

## 10. Di luar scope

- Backend, database, API route, dan ketersediaan real-time. Tanggal penuh diisi manual di file konten (demo: pola contoh).
- Sinkronisasi kalender dengan Airbnb, Traveloka, Tiket.com, atau Google Sheets (iCal). Calon fitur tambahan untuk klien asli.
- Pembayaran DP online dan payment gateway. Rekening dikirim pemilik lewat WhatsApp.
- Pengiriman WhatsApp otomatis (WhatsApp Business API). Tamu sendiri yang menekan kirim.
- Booking beberapa unit sekaligus di kalender (cukup lewat pesan WhatsApp).
- Akun tamu, kupon, membership, dashboard admin, dan CMS.
- Integrasi ulasan Google asli.
- Lightbox galeri, tur 360, halaman detail per unit, blog, multi-bahasa, mode gelap.
- Panel ganti tema untuk pengunjung (Lampiran no. 4).
- Embed Google Maps dan alamat jalan unit.
- Analytics, pixel iklan, dan banner cookie.
- Generate foto baru di luar 8.2.

---

## Lampiran: hal yang masih terbuka

| No  | Hal                                                                                                                                                    | Default di PRD                                                                                                                                                                                                     | Diputuskan            |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- |
| 1   | Teks putih di atas aksen #00AEEF (2,53:1) gagal WCAG AA, dan audit kontras Lighthouse serta axe akan gagal untuk tombol, marquee, dan tanggal terpilih | Ikut pilihan Alan: putih. Opsi lain: `teks: 'gelap'` (7,06:1) tanpa mengubah warna aksen, atau aksen digelapkan khusus latar tombol ke #007BB0 (4,7:1 dengan putih)                                                | Alan, sebelum tahap C |
| 2   | Potongan menginap lama 10% untuk 3 malam hari kerja                                                                                                    | Dihitung otomatis di kalender, FAQ dan catatan harga disesuaikan                                                                                                                                                   | Alan, sebelum tahap B |
| 3   | Structured data `LodgingBusiness` untuk penginapan fiktif yang memakai kontak All Fill Dev                                                             | `structuredData: false` di demo, aktif untuk klien asli. Halaman tetap `indexable: true` supaya skor SEO 100. Catatan: PRD Garis menetapkan schema HairSalon tetap dirender di demo, jadi dua tema perlu disamakan | Alan, sebelum tahap D |
| 4   | Panel ganti warna untuk calon pembeli di situs demo                                                                                                    | Tidak ada; warna dari `site.theme`                                                                                                                                                                                 | Alan, opsional        |
| 5   | Rentang Lebaran 2027 untuk musim ramai dan daftar libur nasional 2027                                                                                  | Diisi dari SKB 3 Menteri resmi saat tahap B. Bila belum terbit, rentang Lebaran dikosongkan dan README mencatatnya                                                                                                 | Saat tahap B          |
| 6   | Video HP pengganti (versi sekarang diputar maju lalu mundur)                                                                                           | Pakai versi sekarang sampai file baru dari Flow masuk                                                                                                                                                              | Alan, sebelum tahap E |
| 7   | Nomor tema, subdomain, dan port                                                                                                                        | `temaN.allfilldev.com`, port pola 30NN                                                                                                                                                                             | Saat tahap F          |

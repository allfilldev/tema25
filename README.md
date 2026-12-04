# Singgah

Tema landing page villa, homestay, dan glamping untuk showcase All Fill Dev. Booking lewat kalender harga per malam yang berakhir di WhatsApp dengan pesan terisi. Tanpa backend dan database.

## Stack

Next.js 15.5 (App Router, SSG), React 19, TypeScript 5.9, Tailwind CSS 4, pnpm 10, Vitest. Font self-host DM Sans dan DM Mono (`src/fonts`).

Gaya: tajam tanpa sudut membulat (aturan global di `globals.css`), putih, tinta #141414, aksen hijau pinus #1E3A2F, label mono uppercase. Animasi CSS ringan: clip reveal hero, baris unit melebar, band foto zoom saat scroll, slider galeri.

## Jalankan

```bash
pnpm i
pnpm dev        # http://localhost:3000
pnpm test       # uji unit src/lib (harga, ketersediaan, tanggal, pesan WA, tema, format)
pnpm lint
pnpm build && pnpm start
pnpm icons      # bangkitkan ulang src/app/icon.png dan apple-icon.png dari logo
```

## Halaman

| Route   | Isi                                                                     |
| ------- | ----------------------------------------------------------------------- |
| `/`     | Beranda (versi Ruang): hero split + bar booking, unit bernomor, band foto, slider galeri, ulasan, FAQ, form tanya tanggal ke WhatsApp |
| `/unit` | Unit dan harga: tiga unit, tabel harga, CTA                             |
| `/info` | Info menginap: fasilitas, lokasi, cara booking, aturan, FAQ, CTA        |
| `#booking`, `#booking-pinus`, `#booking-teras`, `#booking-kabut` | Membuka modal kalender di halaman mana pun |

## Ubah konten

Semua teks yang tampil ada di `src/content`. Komponen section tidak berisi teks konten.

| File          | Isi                                                                                                  |
| ------------- | ---------------------------------------------------------------------------------------------------- |
| `site.ts`     | Nama, warna tema, kontak, rating, statistik, kalimat pembuka, marquee, mode demo, SEO                |
| `units.ts`    | Tiga unit: nama, tipe, deskripsi, kapasitas, default tamu, harga, fasilitas, parkir, foto            |
| `booking.ts`  | Jam check-in/out, malam weekend, musim ramai, minimal malam, tamu tambahan, DP, potongan, tanggal penuh |
| `holidays.ts` | Libur nasional (harga weekend + titik merah di kalender)                                             |
| `home.ts`     | Teks section Beranda: foto hero (`hero.main`, `hero.inset`), band (`statement`), urutan foto galeri (`gallery.items`), FAQ Beranda, form booking |
| `info.ts`     | Fasilitas, lokasi, wisata terdekat, Google Maps (`location.map.query`: nama tempat, alamat, atau "lat,lng"), langkah booking, aturan menginap |
| `faq.ts`      | Pertanyaan dan jawaban                                                                               |
| `pages.ts`    | Pembuka, catatan harga, dan CTA halaman Unit dan Info                                                |
| `reviews.ts`  | Ulasan tamu                                                                                          |
| `photos.ts`   | Path dan alt semua foto                                                           |
| `ui.ts`       | Label UI (menu, footer, kalender) dan title/description SEO                                          |

Harga ditulis satu kali di `units.ts` dan dipakai di kartu Beranda, halaman Unit, tabel harga, kalender, bar bawah HP, dan pesan WhatsApp.

### Ganti warna

Ubah `site.theme` lalu build ulang. `aksen`, `utama`, dan `latar` berupa hex; `gaya` `solid` atau `kaca`; `teks` (teks di atas aksen) `putih`, `gelap`, atau `otomatis`. Warna turunan (hover, harga weekend di kalender, latar footer, dan lain-lain) dihitung otomatis di `src/lib/theme.ts` dengan pengecekan kontras WCAG.

Aksen saat ini #1E3A2F dengan teks putih (kontras di atas 11:1).

### Klien asli (mematikan mode demo)

1. `site.showcase.isDemo: false`. Pola tanggal penuh contoh (`booking.demoBooked`) tidak dipakai lagi.
2. Isi malam penuh per unit di `booking.booked`, format `'YYYY-MM-DD'` (tanggal = malam check-in).
3. Isi `site.url`, kontak, dan rating dengan data klien. Hapus `showcase.note` dari footer bila perlu.
4. `site.seo.structuredData: true` untuk merender JSON-LD `LodgingBusiness` dan `BreadcrumbList`.

### Perbarui tiap tahun

- `holidays.ts`: libur nasional dari SKB 3 Menteri. Saat ini terisi Natal 2026 dan seluruh 2027 (SKB No. 1205/2026, 3/2026, 2/2026). Cuti bersama belum dimasukkan; tambahkan bila pemilik ingin ikut harga weekend.
- `booking.peakRanges`: rentang Lebaran. Saat ini 8 sampai 14 Maret 2027 (malam), mengikuti Nyepi, Idulfitri 10 dan 11 Maret, dan cuti bersama 9, 12, 15 Maret. Natal dan tahun baru (24 sampai 31 Desember) berulang otomatis.

## Gambar dan video

| Folder                    | File                                                                                      | Ukuran sumber |
| ------------------------- | ----------------------------------------------------------------------------------------- | ------------- |
| `public/images/hero`      | `hero-imersif-kabut.webp` (slide pertama desktop, OG)                                     | 1376×768      |
|                           | `hero-imersif-kabut-hp.webp` (slide pertama HP)                                           | 768×1376      |
|                           | `cta-kabut-pagi.webp` (foto CTA Beranda)                                                  | 1376×768      |
| `public/images/unit`      | `unit-villa-pinus.webp`, `unit-rumah-teras.webp`, `unit-kabin-kabut.webp`                 | 896×1200      |
| `public/images/galeri`    | `galeri-kabut-pagi.webp`, `galeri-kamar-utama.webp`, `galeri-teras-pagi.webp`             | 896×1200      |
|                           | `galeri-ruang-keluarga.webp`, `galeri-kamar-mandi.webp`, `galeri-kabin-interior.webp`     | 1024×1024     |
| `public/images/fasilitas` | `fasilitas-kolam.webp`                                                                    | 1376×768      |
|                           | `fasilitas-karaoke.webp`, `fasilitas-bbq.webp`, `fasilitas-api-unggun.webp`, `fasilitas-dapur.webp` | 800×800 |
| `public/images/ulasan`    | `ulasan-rina.webp`, `ulasan-dimas.webp`, `ulasan-ratna.webp`, `ulasan-fajar.webp`         | 896×1200      |

Mengganti gambar: timpa file dengan nama yang sama, hapus folder `.next`, lalu build ulang. Bila rasio atau ukuran berubah, perbarui `width` dan `height` di `src/content/photos.ts`.

Latar hero diatur lewat `home.hero.mode`:

- `'video'` (default): video loop di `public/video` (`hero-loop.<hash>.{mp4,webm}` 1920×1080 untuk desktop, `hero-loop-hp.<hash>.{mp4,webm}` 720×1280 untuk HP). Poster `public/images/hero/hero-poster[-hp].<hash>.webp` = frame pertama video, dipakai sebagai elemen LCP. Video dimuat setelah halaman selesai dimuat, tidak dimuat untuk Save-Data, koneksi 3G ke bawah, atau reduced motion, dan berhenti saat hero di luar layar. Tanpa tombol jeda.
- `'slideshow'`: gambar `home.hero.slideshow.desktop` dan `.hp` berganti otomatis tiap `intervalSeconds` detik dengan crossfade dan zoom pelan, tanpa kontrol manual.

Video saat ini: montase 2 klip Google Flow (Veo 3.1 Quality, unduhan 1080p): kamera mendekati villa, lalu menyusuri hutan pinus ke Kabin Kabut. Mengganti video: siapkan klip 16:9, lalu

```bash
scripts/make-hero-video.sh klip-1.mp4:0.62 klip-2.mp4:0.42   # angka = posisi fokus horizontal untuk crop HP
```

Skrip memotong tiap klip (`START` 0,8 detik, `SEG` 4,6 detik), menyambung dengan crossfade, menutup loop ke awal klip pertama, membuang suara, menulis video desktop dan HP ke `public/video`, membuat poster dari frame pertama, lalu memberi nama file kode versi (hash isi) dan menulis path-nya ke `src/content/heroVideo.generated.ts`. Karena nama file selalu baru, browser tidak akan memutar video lama dari cache. Hapus `.next` lalu build ulang.

## Deploy (aaPanel + pm2)

1. Upload project ke server, lalu `pnpm install --frozen-lockfile && pnpm build`.
2. Pilih port kosong (pola 30NN): `pm2 start "pnpm start -p 30NN" --name temaN-allfilldev && pm2 save`. Cek `curl -I http://127.0.0.1:30NN` mengembalikan 200.
3. Di conf Nginx domain (bukan tab Reverse proxy), tambahkan blok `location /` yang mem-proxy ke `127.0.0.1:30NN`, komentari blok cache statis bawaan aaPanel, lalu `nginx -t && nginx -s reload`.
4. Aktifkan SSL Let's Encrypt. Cek header `x-powered-by: Next.js` dan `curl -I -H "Range: bytes=0-1" https://<domain>/video/hero-loop.mp4` mengembalikan `206 Partial Content`.
5. Jangan restart atau ubah app lain di VPS (tanpa `pm2 update`).

import type { Holiday } from './types'

/**
 * Libur nasional (SKB 3 Menteri). Malam libur dan malam sebelumnya ikut harga weekend,
 * tanggalnya diberi titik merah di kalender. Perbarui setiap tahun.
 * Cuti bersama boleh ditambahkan bila pemilik ingin ikut harga weekend.
 *
 * Sumber 2027: SKB Menteri Agama, Menaker, dan MenPANRB Nomor 1205/2026, 3/2026, 2/2026.
 */
export const holidays: Holiday[] = [
  { date: '2026-12-25', name: 'Natal' },

  { date: '2027-01-01', name: 'Tahun Baru 2027' },
  { date: '2027-01-05', name: 'Isra Mikraj' },
  { date: '2027-02-06', name: 'Tahun Baru Imlek' },
  { date: '2027-03-08', name: 'Hari Suci Nyepi' },
  { date: '2027-03-10', name: 'Idulfitri' },
  { date: '2027-03-11', name: 'Idulfitri' },
  { date: '2027-03-26', name: 'Wafat Yesus Kristus' },
  { date: '2027-03-28', name: 'Paskah' },
  { date: '2027-05-01', name: 'Hari Buruh' },
  { date: '2027-05-06', name: 'Kenaikan Yesus Kristus' },
  { date: '2027-05-17', name: 'Iduladha' },
  { date: '2027-05-20', name: 'Waisak' },
  { date: '2027-06-01', name: 'Hari Lahir Pancasila' },
  { date: '2027-06-06', name: 'Tahun Baru Islam' },
  { date: '2027-08-15', name: 'Maulid Nabi' },
  { date: '2027-08-17', name: 'Hari Kemerdekaan' },
  { date: '2027-12-25', name: 'Natal' },
  { date: '2027-12-26', name: 'Isra Mikraj' },
]

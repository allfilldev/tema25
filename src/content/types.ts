export type Photo = { src: string; alt: string; width: number; height: number }
export type UnitId = 'pinus' | 'teras' | 'kabut'

export type Unit = {
  id: UnitId
  /** Anchor halaman Unit, misal 'villa-pinus'. */
  slug: string
  name: string
  /** Tipe lengkap (halaman Unit), misal 'Villa private pool'. */
  type: string
  /** Tipe ringkas untuk kartu Beranda bila berbeda. */
  typeShort?: string
  desc: string
  capacity: { normal: number; max: number }
  defaultGuests: { adults: number; kids: number }
  prices: { weekday: number; weekend: number; peak: number }
  /** Tiga chip setelah chip kapasitas (chip kapasitas dibangkitkan dari `capacity`). */
  chips: string[]
  facilities: string[]
  parking: number
  /** `main` juga dipakai kartu Beranda (4:5). */
  photos: { main: Photo; second: Photo }
}

/** Rentang malam. `recurring: true` memakai format 'MM-DD'. */
export type DateRange = { from: string; to: string; label: string; recurring?: boolean }
export type Holiday = { date: string; name: string }

/** `short`: versi artboard HP bila berbeda. */
export type Short<T = string> = { text: T; short?: T }

export type NightKind = 'weekday' | 'weekend' | 'peak'

export type BookingConfig = {
  checkInTime: string
  checkOutTime: string
  weekendNights: number[]
  holidayEveIsWeekend: boolean
  peakRanges: DateRange[]
  minNightsPeak: number
  extraGuestFee: number
  dpPercent: number
  longStay: { minWeekdayNights: number; percent: number } | null
  horizonMonths: number
  maxNights: number
  guestLimits: { adultsMax: number; kidsMax: number }
  booked: Record<UnitId, string[]>
  demoBooked: { offsets: Record<UnitId, number[]>; repeatEveryDays: number } | null
  defaultUnit: UnitId
}

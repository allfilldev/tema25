'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { UnitId } from '@/content/types'
import { units } from '@/content/units'

const UNIT_IDS = units.map((u) => u.id)

/** '#booking' -> { unit: null }, '#booking-kabut' -> { unit: 'kabut' }, hash lain -> null. Hash tidak dikenal memakai unit default. */
export function parseBookingHash(hash: string): { unit: UnitId | null } | null {
  const m = /^#booking(?:-([a-z0-9-]+))?$/i.exec(hash)
  if (!m) return null
  const id = m[1] as UnitId | undefined
  if (!id) return { unit: null }
  return { unit: UNIT_IDS.includes(id) ? id : units[0].id }
}

type Ctx = {
  isOpen: boolean
  /** Unit yang diminta saat membuka; null = pertahankan pilihan sebelumnya. */
  requestedUnit: UnitId | null
  /** Jumlah tamu dari bar booking Beranda; null = pakai default unit. */
  requestedGuests: number | null
  /** Bertambah setiap kali modal dibuka, supaya kalender bisa menerapkan `requestedUnit`. */
  openSeq: number
  open: (unit: UnitId | null, opener?: HTMLElement | null, guests?: number) => void
  close: () => void
  menuOpen: boolean
  setMenuOpen: (v: boolean) => void
}

const BookingContext = createContext<Ctx | null>(null)

export function useBooking(): Ctx {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking harus di dalam BookingProvider')
  return ctx
}

/** Status modal booking dan panel menu, disinkronkan dengan hash URL dan riwayat browser (PRD 4.1). */
export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  const [requestedUnit, setRequestedUnit] = useState<UnitId | null>(null)
  const [requestedGuests, setRequestedGuests] = useState<number | null>(null)
  const [openSeq, setOpenSeq] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  /** Dibuka lewat pushState (tutup memakai history.back) atau dari URL langsung (tutup memakai replaceState). */
  const viaPush = useRef(false)
  const opener = useRef<HTMLElement | null>(null)

  const show = useCallback((unit: UnitId | null, guests: number | null = null) => {
    setRequestedUnit(unit)
    setRequestedGuests(guests)
    setOpenSeq((n) => n + 1)
    setOpen(true)
  }, [])

  const restoreFocus = useCallback(() => {
    const el = opener.current
    opener.current = null
    if (el && document.contains(el)) window.setTimeout(() => el.focus({ preventScroll: true }), 0)
  }, [])

  const open = useCallback(
    (unit: UnitId | null, el?: HTMLElement | null, guests?: number) => {
      opener.current = el ?? (document.activeElement as HTMLElement | null)
      const hash = unit ? `#booking-${unit}` : '#booking'
      if (window.location.hash !== hash) {
        window.history.pushState({ singgahBooking: true }, '', hash)
        viaPush.current = true
      }
      show(unit, guests ?? null)
    },
    [show],
  )

  const close = useCallback(() => {
    setOpen(false)
    if (parseBookingHash(window.location.hash)) {
      if (viaPush.current) {
        viaPush.current = false
        window.history.back()
      } else {
        window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search)
      }
    }
    restoreFocus()
  }, [restoreFocus])

  // Hash booking saat halaman dimuat, Back/Forward, dan perubahan hash manual.
  useEffect(() => {
    const sync = () => {
      const parsed = parseBookingHash(window.location.hash)
      if (parsed) {
        show(parsed.unit)
      } else {
        viaPush.current = false
        setOpen((was) => {
          if (was) restoreFocus()
          return false
        })
      }
    }
    sync()
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [show, restoreFocus])

  const value = useMemo(
    () => ({ isOpen, requestedUnit, requestedGuests, openSeq, open, close, menuOpen, setMenuOpen }),
    [isOpen, requestedUnit, requestedGuests, openSeq, open, close, menuOpen],
  )
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

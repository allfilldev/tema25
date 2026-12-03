'use client'

import type { AnchorHTMLAttributes } from 'react'
import type { UnitId } from '@/content/types'
import { useBooking } from './BookingProvider'

/**
 * Memuat kode kalender lebih awal saat link disentuh, supaya modal langsung siap.
 * Kegagalan diabaikan: ini hanya prefetch, modal memuat ulang chunk saat benar-benar dibuka.
 */
export const prefetchCalendar = () => {
  import('./BookingCalendar').catch(() => {})
}

type Props = { unit?: UnitId } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>

/** `<a href="#booking...">` yang membuka modal booking tanpa memuat ulang halaman. */
export function BookingLink({ unit, onClick, onMouseEnter, onFocus, onTouchStart, children, ...rest }: Props) {
  const { open } = useBooking()
  return (
    <a
      {...rest}
      href={unit ? `#booking-${unit}` : '#booking'}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        open(unit ?? null, e.currentTarget)
      }}
      onMouseEnter={(e) => {
        onMouseEnter?.(e)
        prefetchCalendar()
      }}
      onFocus={(e) => {
        onFocus?.(e)
        prefetchCalendar()
      }}
      onTouchStart={(e) => {
        onTouchStart?.(e)
        prefetchCalendar()
      }}
    >
      {children}
    </a>
  )
}

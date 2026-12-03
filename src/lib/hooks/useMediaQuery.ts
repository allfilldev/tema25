'use client'

import { useSyncExternalStore } from 'react'

/** Status media query yang ikut berubah. Di server mengembalikan `serverValue`. */
export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', cb)
      return () => mq.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  )
}

export const DESKTOP = '(min-width: 1024px)'
export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

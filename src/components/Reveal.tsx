'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { useScrollFrame } from './useScrollFrame'

type Item = { el: HTMLElement; top: number }

/**
 * Reveal sekali saat masuk layar untuk `.h2`, `.lead`, dan `[data-reveal]` (PRD 4.8).
 * Kelas awal dipasang oleh JS hanya untuk elemen di bawah layar, jadi konten tetap terlihat tanpa JS
 * dan elemen di layar pertama tidak berkedip.
 *
 * Posisi asli dicatat sebelum kelas awal dipasang, lalu dicek di pengendali scroll bersama.
 * IntersectionObserver tidak bisa dipakai karena `clip-path` awal memotong seluruh elemen.
 */
export function Reveal() {
  const pathname = usePathname()
  const items = useRef<Item[]>([])

  useEffect(() => {
    items.current = []
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const vh = window.innerHeight
    const y = window.scrollY
    const els = Array.from(document.querySelectorAll<HTMLElement>('main .h2, main .lead, main [data-reveal]'))
    const pending: Item[] = []
    for (const el of els) {
      if (el.classList.contains('rv-in') || el.offsetParent === null) continue
      const r = el.getBoundingClientRect()
      if (r.top > vh * 0.92) pending.push({ el, top: r.top + y })
    }
    pending.forEach((it) => it.el.classList.add('rv-init'))
    items.current = pending
    return () => {
      pending.forEach((it) => it.el.classList.remove('rv-init'))
    }
  }, [pathname])

  useScrollFrame(() => {
    if (!items.current.length) return
    const line = window.scrollY + window.innerHeight * 0.92
    items.current = items.current.filter((it) => {
      if (it.top > line) return true
      it.el.classList.add('rv-in')
      return false
    })
  })

  return null
}

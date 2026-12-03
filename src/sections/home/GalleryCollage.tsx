'use client'

import { useRef } from 'react'
import { useScrollFrame } from '@/components/useScrollFrame'

/**
 * Kolase desktop: tiap foto membesar dari pojok kiri atas mengikuti scroll, nilainya dikunci (PRD 4.8).
 * Anak-anaknya berisi `[data-sc]` dengan `.sc-f` (bingkai), `.sc-i` (gambar), `.sc-c` (caption).
 */
export function GalleryCollage({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const progress = useRef<number[]>([])

  useScrollFrame(() => {
    const root = ref.current
    if (!root || root.offsetParent === null) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const vh = window.innerHeight || 1
    root.querySelectorAll<HTMLElement>('[data-sc]').forEach((el, k) => {
      let e = 1
      if (!reduce) {
        const r = el.getBoundingClientRect()
        const t = Math.max(progress.current[k] ?? 0, Math.min(1, Math.max(0, (vh - r.top) / (vh + 50))))
        progress.current[k] = t
        e = 1 - Math.pow(1 - t, 3)
      }
      const f = el.querySelector<HTMLElement>('.sc-f')
      const i = el.querySelector<HTMLElement>('.sc-i')
      const c = el.querySelector<HTMLElement>('.sc-c')
      if (f) {
        f.style.transform = e >= 1 ? 'none' : `scale(${(0.08 + 0.92 * e).toFixed(4)}, ${(0.14 + 0.86 * e).toFixed(4)})`
        f.classList.toggle('is-anim', e < 1)
      }
      if (i) i.style.transform = e >= 1 ? 'none' : `scale(${(2 - e).toFixed(4)})`
      if (c) c.style.opacity = String(Math.min(1, Math.max(0, (e - 0.6) / 0.4)))
    })
  })

  return (
    <div ref={ref} className="relative hidden h-[1080px] lg:block">
      {children}
    </div>
  )
}

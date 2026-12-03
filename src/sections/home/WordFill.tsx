'use client'

import { useRef } from 'react'
import { useScrollFrame } from '@/components/useScrollFrame'

/**
 * Kalimat pembuka yang terisi per kata mengikuti scroll (PRD 4.8).
 * Teks utuh di `.sr-only-text`, versi visual `aria-hidden`. Tanpa JS atau reduced motion: terisi penuh.
 */
export function WordFill({ text, children, className }: { text: string; children?: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const words = text.split(' ')

  useScrollFrame(() => {
    const el = ref.current
    if (!el) return
    const fills = el.querySelectorAll<HTMLElement>('.wf')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const vh = window.innerHeight || 1
    const r = el.getBoundingClientRect()
    const desktop = window.matchMedia('(min-width: 1024px)').matches
    const p = reduce
      ? 1
      : desktop
        ? (vh * 0.82 - r.top) / (r.height + vh * 0.48)
        : (vh * 0.85 - r.top) / (r.height + vh * 0.4)
    const prog = Math.min(1, Math.max(0, p))
    const n = fills.length
    const span = Math.min(Math.max(8 / n, 0.075), 0.22)
    fills.forEach((f, k) => {
      const s = n > 1 ? (k / (n - 1)) * (1 - span) : 0
      f.style.opacity = String(Math.min(1, Math.max(0, (prog - s) / span)))
    })
  })

  return (
    <p ref={ref} className={className}>
      {children}
      <span className="sr-only-text">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="wd">
            {w + ' '}
            <span className="wf">{w + ' '}</span>
          </span>
        ))}
      </span>
    </p>
  )
}

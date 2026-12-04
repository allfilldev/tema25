'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/Icon'
import { Photo } from '@/components/Photo'
import { home } from '@/content/home'

const pad = (n: number) => String(n).padStart(2, '0')
/** Sama dengan durasi transisi `.gs-track` (850 ms) plus jeda kecil. */
const SETTLE_MS = 900
/** Jumlah salinan daftar foto; salinan tengah yang dibaca screen reader. */
const COPIES = 5

/**
 * Slider galeri tanpa ujung: daftar foto dirender lima kali, posisi selalu dikembalikan ke salinan tengah
 * setelah geseran selesai (tanpa animasi), jadi tombol, drag, dan swipe bisa terus berputar.
 */
export function GallerySlider() {
  const t = home.gallery
  const items = t.items
  const n = items.length
  const loop = Array.from({ length: COPIES }, () => items).flat()
  const mid0 = n * Math.floor(COPIES / 2)
  const [pos, setPos] = useState(mid0)
  const [jump, setJump] = useState(false)
  const drag = useRef<{ x: number; id: number } | null>(null)
  /** Klik setelah drag diabaikan supaya tidak membatalkan geseran. */
  const dragged = useRef(false)
  const settle = useRef<number | undefined>(undefined)
  const posRef = useRef(mid0)

  useEffect(() => () => window.clearTimeout(settle.current), [])

  // Lepas mode lompat satu frame setelah posisi dinormalkan, supaya transisi berikutnya berjalan lagi.
  useEffect(() => {
    if (!jump) return
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setJump(false)))
    return () => cancelAnimationFrame(id)
  }, [jump])

  const go = (next: number) => {
    const p = Math.max(0, Math.min(COPIES * n - 1, next))
    posRef.current = p
    setPos(p)
    window.clearTimeout(settle.current)
    settle.current = window.setTimeout(() => {
      const cur = posRef.current
      if (cur >= mid0 && cur < mid0 + n) return
      const mid = (cur % n) + mid0
      posRef.current = mid
      setJump(true)
      setPos(mid)
    }, SETTLE_MS)
  }

  const current = pos % n
  const navBtn =
    'grid size-12 cursor-pointer place-items-center border border-ink bg-transparent text-ink transition-colors hover:bg-ink hover:text-white'

  return (
    <section id="galeri" aria-labelledby="galeri-title" className="overflow-hidden bg-lt py-16 lg:py-[120px]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8 flex items-end justify-between gap-6 lg:mb-12">
          <h2 id="galeri-title" className="h2">
            {t.heading}
          </h2>
          <div className="flex items-center gap-4">
            <span className="mono text-meta" aria-live="polite">
              {pad(current + 1)} / {pad(n)}
            </span>
            <div className="flex">
              <button type="button" aria-label="Foto sebelumnya" onClick={() => go(pos - 1)} className={navBtn}>
                <Icon name="chevronLeft" />
              </button>
              <button type="button" aria-label="Foto berikutnya" onClick={() => go(pos + 1)} className={`-ml-px ${navBtn}`}>
                <Icon name="chevronRight" />
              </button>
            </div>
          </div>
        </div>

        <div className={jump ? 'gs gs-jump' : 'gs'}>
          <ul
            className="gs-track m-0 list-none p-0"
            style={{ '--i': pos } as React.CSSProperties}
            onPointerDown={(e) => {
              drag.current = { x: e.clientX, id: e.pointerId }
            }}
            onPointerUp={(e) => {
              const d = drag.current
              drag.current = null
              if (!d || d.id !== e.pointerId) return
              const dx = e.clientX - d.x
              dragged.current = Math.abs(dx) > 50
              if (dragged.current) go(pos + (dx < 0 ? 1 : -1))
            }}
            onPointerCancel={() => {
              drag.current = null
            }}
            onClickCapture={(e) => {
              if (!dragged.current) return
              dragged.current = false
              e.preventDefault()
              e.stopPropagation()
            }}
          >
            {loop.map((it, k) => {
              const clone = k < mid0 || k >= mid0 + n
              return (
                <li key={k} data-active={k === pos} aria-hidden={clone || undefined} className="gs-item flex flex-col gap-3">
                  <button
                    type="button"
                    tabIndex={clone ? -1 : undefined}
                    onClick={() => go(k)}
                    aria-label={`${it.title}, ${it.sub}`}
                    aria-current={k === pos || undefined}
                    className="relative block min-h-0 flex-1 cursor-pointer border-0 bg-transparent p-0"
                  >
                    <Photo photo={it.photo} sizes="(min-width: 1024px) 760px, 80vw" className="zoom-hover absolute! inset-0" />
                  </button>
                  <span className="mono flex justify-between gap-3 text-meta">
                    <span className="text-ink">{it.title}</span>
                    <span>{it.sub}</span>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

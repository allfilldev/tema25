'use client'

import { useEffect, useRef, useState } from 'react'

export type SlidePicture = {
  desktopSrcSet: string
  mobileSrcSet: string
  src: string
  width: number
  height: number
}

type Props = { slides: SlidePicture[]; intervalSeconds: number; fadeMs: number }

/**
 * Slideshow hero: gambar berganti otomatis dengan crossfade dan zoom pelan, tanpa kontrol manual.
 * Slide pertama dirender server sebagai elemen LCP; slide lain dipasang setelah halaman selesai dimuat.
 * Berhenti saat tab tersembunyi atau hero di luar layar. Reduced motion: hanya slide pertama, tanpa zoom.
 */
export function HeroSlideshow({ slides, intervalSeconds, fadeMs }: Props) {
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(0)
  const [leaving, setLeaving] = useState<number | null>(null)
  const loaded = useRef<Set<number>>(new Set([0]))
  const root = useRef<HTMLDivElement>(null)

  // Pasang slide lain setelah `load` + idle supaya tidak bersaing dengan LCP.
  useEffect(() => {
    if (slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let idle = 0
    const start = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback
      idle = ric ? ric(() => setReady(true)) : window.setTimeout(() => setReady(true), 800)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      window.clearTimeout(idle)
    }
  }, [slides.length])

  // Putaran otomatis: hanya saat tab terlihat dan hero ada di layar.
  useEffect(() => {
    if (!ready) return
    let timer = 0
    let inView = true
    const schedule = () => {
      window.clearTimeout(timer)
      if (document.hidden || !inView) return
      timer = window.setTimeout(() => {
        const next = (active + 1) % slides.length
        // Gambar berikutnya belum selesai dimuat: tunggu satu putaran lagi.
        if (!loaded.current.has(next)) return schedule()
        setLeaving(active)
        setActive(next)
      }, intervalSeconds * 1000)
    }
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting
      schedule()
    })
    if (root.current) io.observe(root.current)
    const onVis = () => schedule()
    document.addEventListener('visibilitychange', onVis)
    schedule()
    return () => {
      window.clearTimeout(timer)
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [ready, active, intervalSeconds, slides.length])

  // Lepas status "keluar" setelah crossfade selesai, supaya zoom-nya diulang dari awal di putaran berikutnya.
  useEffect(() => {
    if (leaving === null) return
    const t = window.setTimeout(() => setLeaving(null), fadeMs + 50)
    return () => window.clearTimeout(t)
  }, [leaving, fadeMs])

  const kbDur = `${intervalSeconds + fadeMs / 1000 * 2}s`

  return (
    <div ref={root} aria-hidden="true" className="absolute inset-0" style={{ ['--kb-dur' as string]: kbDur }}>
      {slides.map((s, i) => {
        if (i > 0 && !ready) return null
        const state = i === active ? 'is-active' : i === leaving ? 'is-leaving' : ''
        return (
          <div
            key={s.src}
            className={`hero-slide absolute inset-0 overflow-hidden ${state}`}
            style={{ opacity: i === active || i === leaving ? 1 : 0, zIndex: i === active ? 2 : i === leaving ? 1 : 0, transitionDuration: `${fadeMs}ms` }}
          >
            <picture>
              <source media="(min-width: 1024px)" srcSet={s.desktopSrcSet} sizes="100vw" />
              <source media="(max-width: 1023.98px)" srcSet={s.mobileSrcSet} sizes="100vw" />
              <img
                src={s.src}
                width={s.width}
                height={s.height}
                alt=""
                decoding="async"
                loading="eager"
                fetchPriority={i === 0 ? 'high' : 'low'}
                ref={(el) => {
                  if (el?.complete && el.naturalWidth) loaded.current.add(i)
                }}
                onLoad={() => loaded.current.add(i)}
                className="absolute inset-0 block size-full bg-hero object-cover"
              />
            </picture>
          </div>
        )
      })}
    </div>
  )
}

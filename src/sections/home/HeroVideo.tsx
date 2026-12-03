'use client'

import { useEffect, useRef } from 'react'
import { heroVideo } from '@/content/photos'

type NetInfo = { saveData?: boolean; effectiveType?: string }

/**
 * Video loop hero di atas poster (poster dirender server sebagai elemen LCP).
 * Dimuat setelah `load` + idle; tidak dimuat untuk Save-Data, koneksi lambat, atau reduced motion.
 * Berhenti saat tab tersembunyi atau hero di luar layar. Tanpa tombol jeda.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const conn = (navigator as Navigator & { connection?: NetInfo }).connection
    const slow = !!conn && (conn.saveData === true || /(^|-)(slow-2g|2g|3g)$/.test(conn.effectiveType ?? ''))
    if (reduce || slow) return

    let loaded = false
    let inView = true
    const load = () => {
      if (loaded) return
      loaded = true
      const src = window.matchMedia('(min-width: 1024px)').matches ? heroVideo.desktop : heroVideo.hp
      v.src = v.canPlayType('video/webm; codecs="vp9"') || v.canPlayType('video/webm') ? src.webm : src.mp4
      v.preload = 'auto'
    }
    const play = () => {
      if (!inView || document.hidden) return
      load()
      v.muted = true
      const p = v.play()
      if (p && p.catch) p.catch(() => {})
    }
    const onPlaying = () => {
      v.style.opacity = '1'
    }
    v.addEventListener('playing', onPlaying)
    const onVisibility = () => (document.hidden ? v.pause() : play())
    document.addEventListener('visibilitychange', onVisibility)
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting
      if (inView) play()
      else v.pause()
    })
    const hero = v.closest('section')
    if (hero) io.observe(hero)

    let idle = 0
    const start = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback
      idle = ric ? ric(play) : window.setTimeout(play, 1000)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })

    return () => {
      v.removeEventListener('playing', onPlaying)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('load', start)
      window.clearTimeout(idle)
      io.disconnect()
    }
  }, [])

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
      className="absolute inset-0 z-[1] block size-full object-cover opacity-0 transition-opacity duration-[600ms] ease-[ease]"
    />
  )
}

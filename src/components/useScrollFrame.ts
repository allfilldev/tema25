'use client'

import { useEffect, useRef } from 'react'

type Cb = () => void
const subs = new Set<Cb>()
let raf = 0
let bound = false

const tick = () => {
  raf = 0
  subs.forEach((cb) => cb())
}
const schedule = () => {
  if (!raf) raf = window.requestAnimationFrame(tick)
}

/** Satu listener `scroll` pasif + requestAnimationFrame bersama untuk semua efek terikat scroll. */
export function useScrollFrame(cb: Cb, enabled = true): void {
  const ref = useRef(cb)
  useEffect(() => {
    ref.current = cb
  })
  useEffect(() => {
    if (!enabled) return
    const fn = () => ref.current()
    subs.add(fn)
    if (!bound) {
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', schedule, { passive: true })
      bound = true
    }
    fn()
    return () => {
      subs.delete(fn)
      if (!subs.size && bound) {
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', schedule)
        bound = false
      }
    }
  }, [enabled])
}

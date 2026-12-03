'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

/**
 * Tone header: 'dark' bila section bertanda `data-tone="dark"` sedang berada di garis y = 67 px
 * (desktop) atau 59 px (HP). IntersectionObserver dengan rootMargin yang menyisakan garis 1 px.
 */
export function useHeaderTone(): 'dark' | 'light' {
  const pathname = usePathname()
  const [tone, setTone] = useState<'dark' | 'light'>('light')

  useEffect(() => {
    let io: IntersectionObserver | null = null
    const active = new Set<Element>()
    const setup = () => {
      io?.disconnect()
      active.clear()
      const line = window.matchMedia('(min-width: 1024px)').matches ? 67 : 59
      const vh = window.innerHeight
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) active.add(e.target)
            else active.delete(e.target)
          }
          setTone(active.size ? 'dark' : 'light')
        },
        { rootMargin: `-${line}px 0px -${Math.max(0, vh - line - 1)}px 0px`, threshold: 0 },
      )
      document.querySelectorAll('[data-tone="dark"]').forEach((el) => io!.observe(el))
    }
    setup()
    let t = 0
    const onResize = () => {
      window.clearTimeout(t)
      t = window.setTimeout(setup, 150)
    }
    window.addEventListener('resize', onResize)
    return () => {
      io?.disconnect()
      window.clearTimeout(t)
      window.removeEventListener('resize', onResize)
    }
  }, [pathname])

  return tone
}

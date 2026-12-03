'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ui } from '@/content/ui'
import { cheapestWeekday } from '@/content/units'
import { rupiahCard } from '@/lib/format'
import { BookingLink } from './booking/BookingLink'
import { useBooking } from './booking/BookingProvider'

/** Bar bawah HP: harga termurah + tombol booking (PRD 4.9). Di Beranda muncul setelah CTA hero tidak terlihat. */
export function BottomBar() {
  const pathname = usePathname()
  const { isOpen, menuOpen } = useBooking()
  const [heroCtaVisible, setHeroCtaVisible] = useState(pathname === '/')

  useEffect(() => {
    const cta = document.querySelector('[data-hero-cta]')
    if (!cta) {
      setHeroCtaVisible(false)
      return
    }
    setHeroCtaVisible(true)
    const io = new IntersectionObserver(([e]) => setHeroCtaVisible(e.isIntersecting), { threshold: 0 })
    io.observe(cta)
    return () => io.disconnect()
  }, [pathname])

  const hidden = heroCtaVisible || isOpen || menuOpen

  return (
    <div
      inert={hidden}
      aria-hidden={hidden || undefined}
      data-bottom-bar=""
      className="motion-instant fixed inset-x-0 bottom-0 z-50 flex items-center justify-between gap-3 border-t border-line bg-white px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] shadow-bar lg:hidden"
      style={{
        transform: hidden ? 'translateY(110%)' : 'none',
        transition: 'transform .35s cubic-bezier(.22,1,.36,1)',
      }}
    >
      <span className="text-xs leading-[1.3] text-body">
        {ui.bottomBar.from}
        <br />
        <strong className="text-base text-ink">{rupiahCard(cheapestWeekday())}</strong>
        {ui.bottomBar.perNight}
      </span>
      <BookingLink className="btn min-h-[50px] px-[22px] text-[15px]">{ui.cta}</BookingLink>
    </div>
  )
}

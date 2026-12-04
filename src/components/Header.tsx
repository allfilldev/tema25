'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef } from 'react'
import { site } from '@/content/site'
import { ui } from '@/content/ui'
import { units } from '@/content/units'
import { lockScroll } from '@/lib/hooks/scrollLock'
import { useFocusTrap } from '@/lib/hooks/useFocusTrap'
import { generalWaUrl } from '@/lib/whatsapp'
import { useBooking } from './booking/BookingProvider'
import { prefetchCalendar } from './booking/BookingLink'
import { Icon } from './Icon'
import { Logo } from './Logo'

const EASE = 'cubic-bezier(.22,1,.36,1)'

/** Halaman aktif dari href menu ('/unit#harga' -> '/unit'). */
const pageOf = (href: string) => href.split('#')[0] || '/'

/** Header putih tajam: logo, nav mono, tombol "Cek tanggal". Di HP, menu membuka panel penuh. */
export function Header() {
  const pathname = usePathname()
  const { menuOpen: open, setMenuOpen, open: openBooking } = useBooking()
  const wrap = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const firstLink = useRef<HTMLAnchorElement>(null)

  const close = useCallback(
    (refocus: boolean) => {
      setMenuOpen(false)
      if (refocus) btn.current?.focus({ preventScroll: true })
    },
    [setMenuOpen],
  )

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    const t = window.setTimeout(() => firstLink.current?.focus({ preventScroll: true }), 60)
    return () => {
      window.clearTimeout(t)
      lockScroll(false)
    }
  }, [open])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname, setMenuOpen])

  const onEscape = useCallback(() => close(true), [close])
  useFocusTrap(wrap, open, onEscape)

  const current = (href: string) => (pageOf(href) === pathname && !href.includes('#') ? ('page' as const) : undefined)

  const book = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    setMenuOpen(false)
    openBooking(null, e.currentTarget)
  }

  return (
    <div ref={wrap} className="motion-instant">
      <header className="fixed inset-x-0 top-0 z-[60] border-b border-line bg-white text-ink">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-12">
          <Link href="/" aria-label={ui.homeAria} className="flex items-center gap-3 text-inherit no-underline">
            <Logo decorative className="h-7 w-10 text-ac lg:h-8 lg:w-11" />
            <span className="text-[20px] leading-none font-medium tracking-[-0.03em] lg:text-[22px]">{site.name}</span>
          </Link>

          <nav aria-label={ui.menu.label} className="hidden items-center gap-9 lg:flex">
            {ui.menu.top.map((m) => (
              <Link key={m.href} href={m.href} aria-current={current(m.href)} className="nav-link mono">
                {m.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#booking"
              onClick={book}
              onMouseEnter={prefetchCalendar}
              onFocus={prefetchCalendar}
              className="btn btn-ink hidden min-h-11 px-5 text-sm sm:inline-flex"
            >
              {ui.ctaShort}
            </a>
            <button
              ref={btn}
              type="button"
              onClick={() => (open ? close(false) : setMenuOpen(true))}
              aria-expanded={open}
              aria-controls="menu-singgah"
              aria-label={open ? ui.menu.close : ui.menu.open}
              className="relative size-11 cursor-pointer border border-line bg-white p-0 text-ink lg:hidden"
            >
              <Icon
                name="menu"
                size={22}
                className="absolute top-[10px] left-[10px]"
                style={{ opacity: open ? 0 : 1, transition: `opacity .2s ${EASE}` }}
              />
              <Icon
                name="close"
                size={22}
                strokeWidth={2}
                className="absolute top-[10px] left-[10px]"
                style={{ opacity: open ? 1 : 0, transition: `opacity .2s ${EASE}` }}
              />
            </button>
          </div>
        </div>
      </header>

      <nav
        id="menu-singgah"
        aria-label={ui.menu.label}
        inert={!open}
        className="fixed inset-x-0 top-16 bottom-0 z-[59] overflow-auto bg-white px-5 pt-6 pb-10 text-ink sm:px-8 lg:hidden"
        style={{
          clipPath: open ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
          visibility: open ? 'visible' : 'hidden',
          transition: open ? `clip-path .5s ${EASE}` : `clip-path .4s ${EASE}, visibility 0s linear .4s`,
        }}
      >
        <ul className="m-0 flex list-none flex-col p-0">
          {ui.menu.main.map((m, i) => (
            <li key={m.href} className="border-b border-line">
              <Link
                ref={i === 0 ? firstLink : undefined}
                href={m.href}
                onClick={() => close(false)}
                aria-current={current(m.href)}
                className="flex items-baseline justify-between py-4 text-[28px] leading-none font-medium tracking-[-0.03em] text-ink no-underline"
              >
                {m.label}
                <span className="mono text-meta">
                  {m.countUnits ? `(${units.length})` : String(i + 1).padStart(2, '0')}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="m-0 mt-6 flex list-none flex-col gap-3 p-0">
          {ui.menu.sub.map((m) => (
            <li key={m.href}>
              <Link href={m.href} onClick={() => close(false)} className="text-[17px] text-body no-underline">
                {m.label}
              </Link>
            </li>
          ))}
        </ul>
        <a href="#booking" onClick={book} onFocus={prefetchCalendar} className="btn mt-8 flex w-full">
          <Icon name="calendar" />
          {ui.cta}
        </a>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <span className="mono text-meta">{ui.menu.follow}</span>
          <span className="flex gap-2">
            <a
              href={site.contact.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center border border-line px-3.5 text-[13px] font-medium text-ink no-underline hover:border-ink"
            >
              {ui.menu.instagram}
            </a>
            <a
              href={generalWaUrl(site)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center border border-line px-3.5 text-[13px] font-medium text-ink no-underline hover:border-ink"
            >
              {ui.menu.whatsapp}
            </a>
          </span>
        </div>
      </nav>
    </div>
  )
}

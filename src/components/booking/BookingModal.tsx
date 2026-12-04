'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ui } from '@/content/ui'
import { DESKTOP, useMediaQuery } from '@/lib/hooks/useMediaQuery'
import { lockScroll } from '@/lib/hooks/scrollLock'
import { useFocusTrap } from '@/lib/hooks/useFocusTrap'
import { Icon } from '../Icon'
import { useBooking } from './BookingProvider'

function CalendarSkeleton() {
  return (
    <div aria-busy="true" aria-label={ui.booking.loading} className="grid min-h-[560px] gap-4 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
      <div className="flex flex-col gap-3.5">
        <div className="h-[60px] rounded-[14px] bg-lt2" />
        <div className="h-[64px] rounded-[14px] bg-lt2" />
        <div className="h-[340px] rounded-[14px] bg-lt2" />
      </div>
      <div className="flex flex-col gap-3.5">
        <div className="h-[110px] rounded-[14px] bg-lt2" />
        <div className="h-[180px] rounded-[14px] bg-calc" />
      </div>
    </div>
  )
}

const BookingCalendar = dynamic(() => import('./BookingCalendar').then((m) => m.BookingCalendar), {
  ssr: false,
  loading: CalendarSkeleton,
})

/**
 * Satu modal untuk semua halaman: tengah layar mulai 1024 px, bottom sheet di bawahnya.
 * Tetap terpasang setelah pertama dibuka supaya isian kalender tersimpan.
 */
export function BookingModal() {
  const { isOpen, close, requestedUnit, requestedGuests, openSeq } = useBooking()
  const desktop = useMediaQuery(DESKTOP, true)
  const [mounted, setMounted] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (isOpen) setMounted(true)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    lockScroll(true)
    const t = window.setTimeout(() => closeBtn.current?.focus({ preventScroll: true }), 30)
    return () => {
      window.clearTimeout(t)
      lockScroll(false)
    }
  }, [isOpen])

  const onEscape = useCallback(() => close(), [close])
  useFocusTrap(panel, isOpen, onEscape)

  if (!mounted && !isOpen) return null

  return (
    <div className="motion-instant" data-booking-root="">
      <div
        aria-hidden="true"
        onClick={close}
        className="fixed inset-0 z-[70] bg-black/55 backdrop-blur-[4px]"
        style={{
          opacity: isOpen ? 1 : 0,
          visibility: isOpen ? 'visible' : 'hidden',
          transition: isOpen
            ? 'opacity .3s cubic-bezier(.4,0,.2,1)'
            : 'opacity .3s cubic-bezier(.4,0,.2,1), visibility 0s linear .3s',
        }}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bm-title"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={
          desktop
            ? 'fixed top-1/2 left-1/2 z-[71] flex max-h-[calc(100vh-48px)] w-[min(1000px,calc(100vw-48px))] flex-col overflow-auto rounded-[28px] bg-white px-8 pt-7 pb-8 text-ink shadow-modal'
            : 'fixed inset-x-0 bottom-0 z-[71] flex max-h-[92vh] w-full flex-col rounded-t-[24px] bg-white text-ink'
        }
        style={
          desktop
            ? {
                opacity: isOpen ? 1 : 0,
                visibility: isOpen ? 'visible' : 'hidden',
                transform: isOpen ? 'translate(-50%, -50%)' : 'translate(-50%, calc(-50% + 18px)) scale(0.98)',
                transition: isOpen
                  ? 'opacity .24s ease, transform .24s ease'
                  : 'opacity .24s ease, transform .24s ease, visibility 0s linear .24s',
              }
            : {
                visibility: isOpen ? 'visible' : 'hidden',
                transform: isOpen ? 'translateY(0)' : 'translateY(100%)',
                transition: isOpen
                  ? 'transform .3s cubic-bezier(.22,1,.36,1)'
                  : 'transform .3s cubic-bezier(.22,1,.36,1), visibility 0s linear .3s',
              }
        }
      >
        {desktop ? (
          <div className="mb-[22px] flex items-start justify-between gap-4 border-b border-line pb-5">
            <div className="flex flex-col gap-1.5">
              <h2 id="bm-title" className="m-0 font-display text-[26px] leading-[1.1] font-extrabold tracking-[-0.025em]">
                {ui.booking.title}
              </h2>
              <p className="m-0 text-sm text-body">{ui.booking.subtitle}</p>
            </div>
            <CloseButton ref={closeBtn} onClick={close} />
          </div>
        ) : (
          <div className="flex flex-col items-center px-4 pt-2">
            <span aria-hidden="true" className="h-[5px] w-10 rounded-[3px] bg-line-strong" />
            <div className="flex w-full items-center justify-between pt-1.5 pb-2.5">
              <h2 id="bm-title" className="m-0 font-display text-lg font-extrabold">
                {ui.booking.titleHp}
              </h2>
              <CloseButton ref={closeBtn} onClick={close} />
            </div>
          </div>
        )}
        <div
          className={
            desktop
              ? ''
              : 'flex-1 overflow-y-auto overscroll-contain border-t border-line px-4 pt-3.5 pb-[calc(24px+env(safe-area-inset-bottom))]'
          }
        >
          <div className={desktop ? '' : 'mx-auto max-w-[640px]'}>
            <BookingCalendar layout={desktop ? 'wide' : 'stack'} requestedUnit={requestedUnit} requestedGuests={requestedGuests} openSeq={openSeq} />
          </div>
        </div>
      </div>
    </div>
  )
}

function CloseButton({ onClick, ref }: { onClick: () => void; ref: React.Ref<HTMLButtonElement> }) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={ui.booking.close}
      className="grid size-11 flex-none cursor-pointer place-items-center rounded-full border-0 bg-lt2 text-ink transition-colors hover:bg-line focus-visible:outline-ink"
    >
      <Icon name="close" size={20} />
    </button>
  )
}

'use client'

import { site } from '@/content/site'
import { ui } from '@/content/ui'
import { buildWaUrl } from '@/lib/whatsapp'
import { useBooking } from './booking/BookingProvider'

/** CTA pesan tema All Fill Dev (disalin dari tema showcase lain). Di HP berada di atas bar bawah. */
export function ShowcaseCTA() {
  const { isOpen, menuOpen } = useBooking()
  const hidden = isOpen || menuOpen
  const s = site.showcase.studio
  return (
    <aside
      aria-label={ui.showcaseLabel}
      inert={hidden}
      className="fixed bottom-[calc(84px+env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2 transition-opacity duration-200 lg:bottom-6"
      style={{ opacity: hidden ? 0 : 1, visibility: hidden ? 'hidden' : 'visible' }}
    >
      <a
        href={buildWaUrl(s.whatsapp, s.message)}
        target="_blank"
        rel="noopener noreferrer"
        className="keep-round relative flex items-center gap-2.5 rounded-full bg-[#25d366] py-3.5 pr-6 pl-5 text-base font-extrabold whitespace-nowrap text-[#052404] no-underline transition-transform hover:scale-105 lg:text-lg"
      >
        <span aria-hidden="true" className="keep-round wa-ring pointer-events-none absolute inset-0 rounded-full border-4 border-[#25d366]" />
        <svg viewBox="0 0 24 24" className="size-7 shrink-0" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
          <path
            fillRule="evenodd"
            d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.2h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Z"
            clipRule="evenodd"
          />
        </svg>
        {s.label}
      </a>
    </aside>
  )
}

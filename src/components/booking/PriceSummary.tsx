'use client'

import { site } from '@/content/site'
import { ui } from '@/content/ui'
import { rupiah } from '@/lib/format'
import { summaryLines, warningText } from '@/lib/pricing'
import { buildBookingMessage, buildGroupMessage, buildWaUrl } from '@/lib/whatsapp'
import { Icon } from '../Icon'
import { type BookingState, rules } from './useBookingState'

/** Rincian biaya, peringatan, total, DP, dan tombol WhatsApp (PRD 4.5). */
export function PriceSummary({ s }: { s: BookingState }) {
  const { q, unit, sel, adults, kids } = s
  const lines = summaryLines(q, unit, rules)
  const ok = q.nights > 0 && !q.warning
  const waHref = ok
    ? buildWaUrl(
        site.contact.whatsapp,
        buildBookingMessage({
          siteName: site.name,
          unitName: unit.name,
          checkIn: sel.checkIn as string,
          checkOut: sel.checkOut as string,
          nights: q.nights,
          adults,
          kids,
          total: q.total,
        }),
      )
    : null
  const groupHref = buildWaUrl(
    site.contact.whatsapp,
    buildGroupMessage({ siteName: site.name, guests: q.guests, checkIn: sel.checkIn, checkOut: sel.checkOut }),
  )

  return (
    <>
      <div className="flex flex-col gap-2 rounded-[14px] bg-calc px-4 py-3.5 text-sm">
        {lines.map((l) => (
          <div key={l.label} className="flex justify-between gap-3 text-slate">
            <span>{l.label}</span>
            <span className="font-semibold whitespace-nowrap text-ink">{l.value}</span>
          </div>
        ))}
        {!lines.length && (
          <div className="text-body">{sel.checkIn ? ui.booking.emptyCheckOut : ui.booking.emptyCheckIn}</div>
        )}
        {q.warning && (
          <div role="alert" className="font-semibold text-error">
            {warningText(q.warning, unit, rules)}
            {q.warning === 'overMax' && (
              <>
                {' '}
                <a href={groupHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  {ui.booking.groupLink}
                </a>
              </>
            )}
          </div>
        )}
        <div className="flex items-baseline justify-between gap-3 border-t border-line pt-2.5">
          <span className="font-bold">
            {ui.booking.total}
            {q.nights ? ` ${q.nights} malam` : ''}
          </span>
          <span className="font-display text-2xl font-extrabold tracking-[-0.01em]">{rupiah(q.total)}</span>
        </div>
        <div className="flex justify-between gap-3 text-[13px] text-body">
          <span>{ui.booking.dp}</span>
          <span className="font-semibold text-ink">{rupiah(q.dp)}</span>
        </div>
      </div>
      {waHref ? (
        <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn min-h-[54px] w-full text-base">
          <Icon name="chat" size={20} />
          {ui.booking.book}
        </a>
      ) : (
        <span
          role="link"
          aria-disabled="true"
          className="flex min-h-[54px] items-center justify-center rounded-full bg-disabled px-4 text-center text-base font-bold text-meta"
        >
          {ui.booking.incomplete}
        </span>
      )}
      <p className="m-0 text-center text-xs leading-normal text-meta">{ui.booking.note}</p>
    </>
  )
}

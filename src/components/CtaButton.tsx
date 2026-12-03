import clsx from 'clsx'
import type { UnitId } from '@/content/types'
import { ui } from '@/content/ui'
import { BookingLink } from './booking/BookingLink'
import { Icon } from './Icon'

/** Tombol utama "Cek Tanggal & Booking" dengan ikon kalender, membuka modal booking. */
export function CtaButton({
  unit,
  children = ui.cta,
  className,
  ...rest
}: { unit?: UnitId; children?: React.ReactNode; className?: string } & Record<`data-${string}`, string>) {
  return (
    <BookingLink unit={unit} className={clsx('btn', className)} {...rest}>
      <Icon name="calendar" />
      {children}
    </BookingLink>
  )
}

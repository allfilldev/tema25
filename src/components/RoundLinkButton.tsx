import Link from 'next/link'
import clsx from 'clsx'
import { Icon } from './Icon'

/** Lingkaran gelap 48 dengan panah; label melebar saat hover atau fokus (PRD 4.8). */
export function RoundLinkButton({ href, label, className }: { href: string; label: string; className?: string }) {
  return (
    <Link href={href} className={clsx('xbtn', className)}>
      <span className="xl">
        <span>{label}</span>
      </span>
      <Icon name="arrow" />
    </Link>
  )
}

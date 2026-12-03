import clsx from 'clsx'

/** Chip lompat (link anchor), tinggi min 44. */
export function Chip({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={clsx('chip', className)}>
      {children}
    </a>
  )
}

/** Baris chip lompat: satu baris digeser di HP, membungkus di desktop. */
export function ChipNav({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <nav
      aria-label={label}
      className="slider -mx-5 mt-1 px-5 pb-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-2 lg:flex-wrap lg:overflow-visible lg:px-0"
      style={{ gap: 8, scrollSnapType: 'none' }}
    >
      {children}
    </nav>
  )
}

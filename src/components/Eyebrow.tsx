import clsx from 'clsx'

/** Pill bergaris dengan titik aksen. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={clsx('eb', className)}>{children}</p>
}

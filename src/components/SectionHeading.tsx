import clsx from 'clsx'
import { Eyebrow } from './Eyebrow'

type Props = {
  eyebrow: string
  title: React.ReactNode
  /** Tombol atau elemen di kanan (rata bawah). */
  action?: React.ReactNode
  className?: string
  titleClassName?: string
  id?: string
}

/** Eyebrow + H2 (+ tombol kanan opsional), `justify-between`, rata bawah. */
export function SectionHeading({ eyebrow, title, action, className, titleClassName, id }: Props) {
  return (
    <div className={clsx('flex flex-wrap items-end justify-between gap-x-12 gap-y-5', className)}>
      <div className="flex flex-col gap-3 lg:gap-3.5">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={id} className={clsx('h2', titleClassName)} data-reveal="">
          {title}
        </h2>
      </div>
      {action}
    </div>
  )
}

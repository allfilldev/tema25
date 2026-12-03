import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { RoundLinkButton } from '@/components/RoundLinkButton'
import { SectionHeading } from '@/components/SectionHeading'
import { home } from '@/content/home'

const num = (i: number) => String(i + 1).padStart(2, '0')

/** Info penting: daftar bergaris di HP, grid 4 kartu di desktop (PRD 3.2 no. 6). */
export function InfoPenting() {
  const t = home.info
  return (
    <section id="info" className="bg-lt py-10 lg:bg-transparent lg:pt-0 lg:pb-28">
      <div className="wrap flex flex-col gap-4 lg:gap-9">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} action={<RoundLinkButton href="/info" label={t.more} className="hidden lg:inline-flex" />} />
        <div className="flex flex-col lg:grid lg:grid-cols-4 lg:gap-4">
          {t.cards.map((c, i) => (
            <Link
              key={c.href}
              href={c.href}
              data-reveal={i % 2 ? '2' : ''}
              className="grid grid-cols-[34px_minmax(0,1fr)_20px] items-center gap-3 border-t border-line py-4 text-inherit no-underline last:border-b lg:flex lg:min-h-[200px] lg:flex-col lg:items-stretch lg:justify-between lg:gap-7 lg:rounded-[24px] lg:border-0 lg:bg-lt lg:p-6 lg:last:border-0"
            >
              <span className="font-display text-[13px] font-extrabold text-tint-ink lg:flex lg:items-center lg:justify-between lg:text-sm">
                {num(i)}
                <Icon name="arrowUpRight" size={20} className="hidden text-ink lg:block" />
              </span>
              <span className="flex flex-col gap-0.5 lg:gap-2">
                <strong className="text-base lg:font-display lg:text-[22px] lg:font-extrabold lg:tracking-[-0.02em]">{c.title}</strong>
                <span className="text-[13px] text-body lg:text-[15px] lg:leading-normal">
                  {c.desc.short ? (
                    <>
                      <span className="lg:hidden">{c.desc.short}</span>
                      <span className="hidden lg:inline">{c.desc.text}</span>
                    </>
                  ) : (
                    c.desc.text
                  )}
                </span>
              </span>
              <Icon name="arrowUpRight" className="lg:hidden" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

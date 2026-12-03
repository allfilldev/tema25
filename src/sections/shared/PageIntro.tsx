import { Chip, ChipNav } from '@/components/Chip'
import { Eyebrow } from '@/components/Eyebrow'
import type { Short } from '@/content/types'

type Props = { eyebrow: string; title: string; lead: Short; jumpLabel: string; chips: { label: string; href: string }[] }

/** Pembuka halaman Unit dan Info: eyebrow, H1, lead, chip lompat. */
export function PageIntro({ eyebrow, title, lead, jumpLabel, chips }: Props) {
  return (
    <section className="pt-[120px] pb-7 lg:pt-[184px] lg:pb-16">
      <div className="wrap flex flex-col gap-4 lg:gap-[22px]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="m-0 max-w-[920px] font-display text-[40px] leading-[1.04] font-extrabold tracking-[-0.04em] lg:text-[72px] lg:leading-none">
          {title}
        </h1>
        <p className="m-0 max-w-[560px] text-[15px] leading-[1.55] text-body lg:text-[17px] lg:leading-[1.6]">
          {lead.short ? (
            <>
              <span className="lg:hidden">{lead.short}</span>
              <span className="hidden lg:inline">{lead.text}</span>
            </>
          ) : (
            lead.text
          )}
        </p>
        <ChipNav label={jumpLabel}>
          {chips.map((c) => (
            <Chip key={c.href} href={c.href}>
              {c.label}
            </Chip>
          ))}
        </ChipNav>
      </div>
    </section>
  )
}

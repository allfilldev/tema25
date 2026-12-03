import Image from 'next/image'
import { BookingLink } from '@/components/booking/BookingLink'
import { Icon } from '@/components/Icon'
import { Photo } from '@/components/Photo'
import { home } from '@/content/home'
import { GalleryCollage } from './GalleryCollage'

function Caption({ title, sub, className }: { title: string; sub: string; className?: string }) {
  return (
    <figcaption className={className}>
      <strong className="font-semibold text-ink">{title}</strong> · {sub}
    </figcaption>
  )
}

/** Galeri: kolase membesar saat scroll di desktop, grid 2 kolom di HP (PRD 3.2 no. 4). */
export function Galeri() {
  const g = home.gallery
  return (
    <section id="galeri" className="pt-2 pb-11 lg:pt-[120px] lg:pb-[104px]">
      <div className="wrap flex flex-col lg:gap-14">
        <div className="flex flex-col gap-3 border-t border-line pt-10 lg:flex-row lg:flex-wrap lg:items-start lg:justify-between lg:gap-x-12 lg:gap-y-5 lg:border-0 lg:pt-0">
          <p className="eb">{g.eyebrow}</p>
          <h2 className="h2 lg:max-w-[760px] lg:text-right">{g.title}</h2>
        </div>

        <GalleryCollage>
          {g.items.map((it) => (
            <figure key={it.title} data-sc="" className="absolute m-0" style={{ left: it.left, top: it.top, width: it.width }}>
              <div className="sc-f overflow-hidden rounded-[20px]" style={{ aspectRatio: it.ratio }}>
                <div className="sc-i photo size-full">
                  <Image src={it.photo.src} alt={it.photo.alt} fill sizes={`${parseFloat(it.width) * 12.8 + 40}px`} className="object-cover" />
                </div>
              </div>
              <Caption title={it.title} sub={it.sub} className="sc-c mt-3 text-sm text-body" />
            </figure>
          ))}
          <BookingLink className="absolute top-[470px] left-1/2 inline-flex -translate-x-1/2 items-center gap-3 font-display text-[40px] font-extrabold tracking-[-0.03em] whitespace-nowrap text-hi no-underline hover:underline">
            {g.cta}
            <Icon name="arrow" size={34} />
          </BookingLink>
        </GalleryCollage>

        <div className="mt-5 grid grid-cols-2 gap-x-2.5 gap-y-4 lg:hidden">
          {g.items
            .filter((it) => it.hp)
            .map((it, i) => (
              <figure key={it.title} data-reveal={i % 2 ? '2' : ''} className="m-0">
                <Photo photo={it.photo} sizes="(min-width: 640px) 45vw, 50vw" className="aspect-square rounded-2xl" />
                <Caption title={it.title} sub={it.sub} className="mt-2 text-[13px] leading-[1.35] text-body" />
              </figure>
            ))}
        </div>
      </div>
    </section>
  )
}

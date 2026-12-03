import { getImageProps } from 'next/image'
import { CtaButton } from '@/components/CtaButton'
import { home } from '@/content/home'
import { site } from '@/content/site'
import { photos } from '@/content/photos'
import type { Photo } from '@/content/types'
import { HeroSlideshow, type SlidePicture } from './HeroSlideshow'
import { HeroVideo } from './HeroVideo'
import { Marquee } from './Marquee'

/** Props <picture> (desktop dan HP) dihitung di server lewat getImageProps. */
function picture(d: Photo, m: Photo, i: number): SlidePicture {
  const dp = getImageProps({ ...d, alt: '', sizes: '100vw', quality: 75, priority: i === 0 }).props
  const mp = getImageProps({ ...m, alt: '', sizes: '100vw', quality: 70, priority: i === 0 }).props
  return {
    desktopSrcSet: dp.srcSet ?? '',
    mobileSrcSet: mp.srcSet ?? '',
    src: mp.src,
    width: m.width,
    height: m.height,
  }
}

const slidePictures = (): SlidePicture[] =>
  home.hero.slideshow.desktop.map((d, i) => picture(d, home.hero.slideshow.hp[i] ?? home.hero.slideshow.hp[0], i))

/** Poster video (frame pertama video) sebagai elemen LCP. */
function VideoPoster() {
  const p = picture(photos.videoPoster, photos.videoPosterHp, 0)
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={p.desktopSrcSet} sizes="100vw" />
      <source media="(max-width: 1023.98px)" srcSet={p.mobileSrcSet} sizes="100vw" />
      <img
        src={p.src}
        width={p.width}
        height={p.height}
        alt=""
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 block size-full bg-hero object-cover"
      />
    </picture>
  )
}

const ratingChip = 'inline-flex items-center gap-2.5 rounded-full border border-white/12 whitespace-nowrap'

/** Hero Beranda (`#top`, tone gelap): video loop atau slideshow, overlay hitam, H1, CTA, rating, marquee (PRD 3.2 no. 1). */
export function Hero() {
  const { hero } = home
  const r = site.rating
  return (
    <section id="top" data-tone="dark" className="relative h-[640px] overflow-hidden bg-hero text-white lg:h-[760px]">
      {hero.mode === 'video' ? (
        <>
          <VideoPoster />
          <HeroVideo />
        </>
      ) : (
        <HeroSlideshow slides={slidePictures()} intervalSeconds={hero.slideshow.intervalSeconds} fadeMs={hero.slideshow.fadeMs} />
      )}
      {/* Overlay hitam tipis yang menebal ke bawah (fade), supaya teks terbaca tanpa membuat foto terasa dingin. */}
      <div className="hero-fade absolute inset-0 z-[3]" />

      <div className="wrap absolute inset-x-0 bottom-0 z-[4] flex flex-col gap-3.5 pb-[72px] lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:pb-[136px]">
        <div className="flex flex-col gap-3.5 lg:gap-0">
          <span className={`glass ${ratingChip} self-start px-3.5 py-2 text-[13px] lg:hidden`}>
            <span aria-hidden="true" className="text-ac">
              ★
            </span>
            <span>
              <strong>{r.value}</strong> {hero.rating.short}
            </span>
          </span>
          <span className="hidden text-sm font-semibold tracking-[0.06em] text-soft uppercase lg:block">{hero.eyebrow}</span>
          <h1 className="m-0 max-w-[820px] font-display text-[44px] leading-[1.02] font-extrabold tracking-[-0.04em] lg:mt-3.5 lg:mb-4 lg:text-[clamp(56px,6vw,80px)] lg:leading-none">
            {hero.title}
          </h1>
          <p className="m-0 max-w-[520px] text-base leading-[1.55] text-uh lg:text-[19px] lg:leading-normal">
            <span className="lg:hidden">{hero.lead.short}</span>
            <span className="hidden lg:inline">{hero.lead.text}</span>
          </p>
          <div className="mt-1.5 flex flex-wrap gap-3 lg:mt-7">
            <CtaButton data-hero-cta="" className="w-full lg:min-h-[54px] lg:w-auto lg:px-[26px] lg:text-base">
              {hero.cta}
            </CtaButton>
            <a
              href="#unit"
              className="glass hidden min-h-[54px] items-center justify-center rounded-full border-white/28 px-[26px] text-base font-semibold text-white no-underline backdrop-blur-[16px] lg:inline-flex"
            >
              {hero.secondary}
            </a>
          </div>
          <a href="#unit" className="inline-flex min-h-11 items-center self-start text-[15px] font-semibold text-white lg:hidden">
            {hero.secondary}
          </a>
        </div>
        <div className="hidden lg:flex">
          <div className={`glass ${ratingChip} px-[18px] py-3 text-sm`}>
            <span aria-hidden="true" className="text-ac">
              ★
            </span>
            <strong>{r.value}</strong>
            <span className="text-uh">{hero.rating.text}</span>
          </div>
        </div>
      </div>
      <Marquee />
    </section>
  )
}

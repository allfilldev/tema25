import { CtaButton } from '@/components/CtaButton'
import { Photo } from '@/components/Photo'
import type { Photo as PhotoData, Short } from '@/content/types'
import { site } from '@/content/site'
import { ui } from '@/content/ui'
import { generalWaUrl } from '@/lib/whatsapp'

type Props = { title: Short; lead: string; photo?: PhotoData }

/** Section CTA gelap (`--u`): H2, lead, tombol booking + "Tanya via WhatsApp", foto opsional (desktop). */
export function CtaSection({ title, lead, photo }: Props) {
  return (
    <section data-tone="dark" className="bg-ac py-14 text-white lg:py-[104px]">
      <div className={`wrap flex flex-col gap-3.5 lg:flex-row lg:flex-wrap lg:gap-x-14 lg:gap-y-10 ${photo ? 'lg:items-center' : 'lg:items-end lg:justify-between'}`}>
        <div className={`flex flex-col gap-3.5 lg:gap-5 ${photo ? 'lg:flex-[1_1_480px]' : 'lg:max-w-[640px] lg:gap-4'}`}>
          <h2 className="h2 text-white!">
            {title.short ? (
              <>
                <span className="lg:hidden">{title.short}</span>
                <span className="hidden lg:inline">{title.text}</span>
              </>
            ) : (
              title.text
            )}
          </h2>
          <p className="lead text-white/75!">{lead}</p>
          {photo && <Buttons />}
        </div>
        {!photo && <Buttons />}
        {photo && <Photo photo={photo} sizes="(min-width: 1024px) 600px, 100vw" className="hidden aspect-[4/3] rounded-[24px] lg:block lg:flex-[1_1_440px]" />}
      </div>
    </section>
  )
}

function Buttons() {
  return (
    <div className="mt-1 flex flex-col gap-3.5 lg:mt-0 lg:flex-row lg:flex-wrap lg:gap-3">
      <CtaButton className="w-full bg-white! text-ink! lg:w-auto" />
      <a href={generalWaUrl(site)} target="_blank" rel="noopener noreferrer" className="btn-outline w-full border-white/40! bg-transparent! text-white! hover:border-white! lg:w-auto">
        {ui.askWa}
      </a>
    </div>
  )
}

import type { Metadata, Viewport } from 'next'
import { BookingModal } from '@/components/booking/BookingModal'
import { BookingProvider } from '@/components/booking/BookingProvider'
import { BottomBar } from '@/components/BottomBar'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { JsonLd } from '@/components/JsonLd'
import { Reveal } from '@/components/Reveal'
import { ShowcaseCTA } from '@/components/ShowcaseCTA'
import { site } from '@/content/site'
import { seo } from '@/content/ui'
import { dmMono, dmSans } from '@/fonts'
import { lodgingJsonLd } from '@/lib/schema'
import { themeStyle } from '@/lib/theme'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: seo.home.title,
  description: seo.home.description,
  applicationName: site.name,
  robots: site.seo.indexable ? { index: true, follow: true } : { index: false, follow: true },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: site.theme.utama,
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${dmSans.variable} ${dmMono.variable}`}
      style={themeStyle(site.theme) as React.CSSProperties}
      suppressHydrationWarning
    >
      <head>
        {/* Menandai JS aktif supaya efek awal (word fill) hanya berlaku bila JavaScript jalan. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <BookingProvider>
          <Header />
          <main id="konten" className="pt-16 lg:pt-20">{children}</main>
          <Footer />
          <BottomBar />
          <ShowcaseCTA />
          <BookingModal />
          <Reveal />
        </BookingProvider>
        {site.seo.structuredData && <JsonLd data={lodgingJsonLd()} />}
      </body>
    </html>
  )
}

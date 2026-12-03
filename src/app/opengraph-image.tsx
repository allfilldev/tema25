import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import sharp from 'sharp'
import { photos } from '@/content/photos'
import { site } from '@/content/site'
import { seo } from '@/content/ui'
import { themeVars } from '@/lib/theme'

export const alt = seo.ogAlt
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** OG 1200×630: poster hero + overlay + wordmark "Singgah" dan "Cikole, Lembang" (PRD 8.2). Dibangkitkan saat build. */
export default async function OpengraphImage() {
  const root = process.cwd()
  const v = themeVars(site.theme)
  const [photo, display, sans] = await Promise.all([
    sharp(path.join(root, 'public', photos.heroPoster.src)).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82 }).toBuffer(),
    readFile(path.join(root, 'src/fonts/og/PlusJakartaSans-800.woff')),
    readFile(path.join(root, 'src/fonts/og/Inter-600.woff')),
  ])

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#A9B3BC' }}>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={`data:image/jpeg;base64,${photo.toString('base64')}`} width={1200} height={630} style={{ position: 'absolute', inset: 0 }} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.75) 100%)',
          }}
        />
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '72px 80px',
            color: '#FFFFFF',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', fontFamily: 'Inter', fontSize: 24, letterSpacing: 2, textTransform: 'uppercase', color: v.soft }}>
            {site.location.label}
          </div>
          <div style={{ display: 'flex', fontFamily: 'Plus Jakarta Sans', fontSize: 160, lineHeight: 1, letterSpacing: -6, marginTop: 12 }}>
            {site.name}
          </div>
          <div style={{ display: 'flex', width: 120, height: 8, borderRadius: 8, background: v.ac, marginTop: 28 }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Plus Jakarta Sans', data: display, weight: 800, style: 'normal' },
        { name: 'Inter', data: sans, weight: 600, style: 'normal' },
      ],
    },
  )
}

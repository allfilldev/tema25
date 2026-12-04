import localFont from 'next/font/local'

/** DM Sans variable self-host (subset latin), heading dan body. */
export const dmSans = localFont({
  src: [{ path: './DMSans-Variable.woff2', weight: '100 1000', style: 'normal' }],
  variable: '--font-dms',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

/** DM Mono self-host (subset latin), label kecil dan angka. */
export const dmMono = localFont({
  src: [
    { path: './DMMono-400.woff2', weight: '400', style: 'normal' },
    { path: './DMMono-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-dmm',
  display: 'swap',
  fallback: ['ui-monospace', 'monospace'],
})

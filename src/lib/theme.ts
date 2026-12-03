/**
 * Token warna turunan dari tiga warna dasar (salinan fungsi `themeVars` di canvas Singgah).
 * Dipanggil di server saat render layout; hasilnya menjadi atribut `style` di <html>.
 */

export type ThemeInput = {
  aksen: string
  utama: string
  latar: string
  gaya: 'solid' | 'kaca'
  teks: 'putih' | 'gelap' | 'otomatis'
}

type Rgb = [number, number, number]

export const THEME_DEFAULT: ThemeInput = {
  aksen: '#00AEEF',
  utama: '#0E2A22',
  latar: '#F3F5F7',
  gaya: 'solid',
  teks: 'putih',
}

const BLACK: Rgb = [0, 0, 0]
const WHITE: Rgb = [255, 255, 255]
const INK: Rgb = [15, 23, 42]

export function toRgb(h: string): Rgb | null {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(h || '').trim())
  if (!m) return null
  const n = parseInt(m[1], 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export function toHex(c: readonly number[]): string {
  return (
    '#' +
    c
      .map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  )
}

const lin = (v: number) => {
  v /= 255
  return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
}

/** Luminans relatif WCAG. */
export function lum(c: readonly number[]): number {
  return 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2])
}

/** Rasio kontras WCAG antara dua warna. */
export function ratio(a: readonly number[], b: readonly number[]): number {
  const x = lum(a)
  const y = lum(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

export function mix(a: readonly number[], b: readonly number[], t: number): Rgb {
  return a.map((v, i) => v + (b[i] - v) * t) as Rgb
}

/** Menggelapkan warna sampai kontrasnya terhadap `bg` mencapai `target`. */
export function deepen(c: Rgb, bg: Rgb, target: number): Rgb {
  let out = c
  for (let t = 0.02; ratio(out, bg) < target && t <= 1; t += 0.02) out = mix(c, BLACK, t)
  return out
}

export type ThemeVars = Record<string, string>

/** Semua CSS variable tema, tanpa awalan `--`. */
export function themeVars(p: Partial<ThemeInput> = {}): ThemeVars {
  const ac = toRgb(p.aksen ?? '') || (toRgb(THEME_DEFAULT.aksen) as Rgb)
  const lt = toRgb(p.latar ?? '') || (toRgb(THEME_DEFAULT.latar) as Rgb)
  const u = deepen(toRgb(p.utama ?? '') || (toRgb(THEME_DEFAULT.utama) as Rgb), WHITE, 7)
  const u2 = mix(u, BLACK, 0.2)
  const l = lum(ac)
  // Kaca aksen: lapisan putih ditebalkan sampai teks gelap tetap kontras 5:1.
  let acw = 0.3
  while (acw < 0.9 && ratio(INK, mix(mix([11, 34, 27], WHITE, acw), ac, 0.42)) < 5) acw += 0.05
  const acRgb = ac.map(Math.round).join(',')
  const v: ThemeVars = {
    ac: toHex(ac),
    on: ratio(ac, INK) >= ratio(ac, WHITE) ? '#0F172A' : '#FFFFFF',
    hi: toHex(deepen(ac, lt, 3)),
    ink: toHex(deepen(ac, lt, 4.5)),
    ink2: toHex(deepen(ac, lt, 7)),
    tint: `rgba(${acRgb},${l > 0.4 ? 0.24 : l > 0.2 ? 0.18 : 0.12})`,
    soft: toHex(mix(ac, WHITE, 0.7)),
    acgl: `rgba(${acRgb},0.42)`,
    acw: `rgba(255,255,255,${acw.toFixed(2)})`,
    acb: `rgba(${acRgb},0.55)`,
    acs: `rgba(${acRgb},0.36)`,
    u: toHex(u),
    u2: toHex(u2),
    ovr: u2.map(Math.round).join(','),
    um: toHex(mix(u, WHITE, 0.82)),
    us: toHex(mix(u, WHITE, 0.86)),
    ud: toHex(mix(u, WHITE, 0.72)),
    ul: toHex(mix(u2, WHITE, 0.12)),
    uo: toHex(mix(u, WHITE, 0.3)),
    uh: toHex(mix(u, WHITE, 0.9)),
    lt: toHex(lt),
    lt2: toHex(mix(lt, INK, 0.012)),
  }
  const on = p.teks === 'gelap' ? '#0F172A' : p.teks === 'otomatis' ? v.on : '#FFFFFF'
  v.on = on
  if (p.gaya === 'kaca') {
    Object.assign(v, {
      bb: `linear-gradient(180deg,rgba(255,255,255,.45),rgba(255,255,255,0)),linear-gradient(${v.acgl},${v.acgl}),${v.acw}`,
      bf: '#0F172A',
      bd: `1px solid ${v.acb}`,
      bs: 'inset 0 1px 0 rgba(255,255,255,.75),0 10px 26px -16px rgba(15,23,42,.45)',
      bblur: 'blur(16px) saturate(170%)',
      bts: 'none',
      selbg: v.acs,
      selfg: '#0F172A',
      selbd: v.hi,
    })
  } else {
    Object.assign(v, {
      bb: v.ac,
      bf: on,
      bd: '1px solid transparent',
      bs: 'none',
      bblur: 'none',
      bts: on === '#FFFFFF' ? '0 1px 2px rgba(0,0,0,.28)' : 'none',
      selbg: v.ac,
      selfg: on,
      selbd: v.ac,
    })
  }
  return v
}

/** Objek style React (`{'--ac': '#00AEEF', ...}`) untuk <html>. */
export function themeStyle(p: Partial<ThemeInput>): Record<string, string> {
  const v = themeVars(p)
  return Object.fromEntries(Object.entries(v).map(([k, val]) => [`--${k}`, val]))
}

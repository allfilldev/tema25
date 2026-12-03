import { describe, expect, it } from 'vitest'
import { THEME_DEFAULT, ratio, themeVars, toRgb } from '@/lib/theme'

describe('themeVars default (PRD 5.1)', () => {
  const v = themeVars(THEME_DEFAULT)

  it('sama persis dengan tabel token turunan', () => {
    expect(v).toMatchObject({
      ac: '#00AEEF',
      on: '#FFFFFF',
      hi: '#0096CE',
      ink: '#0076A3',
      ink2: '#005777',
      tint: 'rgba(0,174,239,0.18)',
      soft: '#B3E7FA',
      u: '#0E2A22',
      u2: '#0B221B',
      ovr: '11,34,27',
      um: '#D4D9D7',
      us: '#DDE1E0',
      uo: '#566A64',
      uh: '#E7EAE9',
      lt: '#F3F5F7',
      lt2: '#F0F2F5',
      bb: '#00AEEF',
      bf: '#FFFFFF',
      bd: '1px solid transparent',
      bs: 'none',
      bblur: 'none',
      bts: '0 1px 2px rgba(0,0,0,.28)',
      selbg: '#00AEEF',
      selfg: '#FFFFFF',
      selbd: '#00AEEF',
    })
  })

  it('kontras --ink di --lt minimal 4,5:1', () => {
    expect(ratio(toRgb(v.ink)!, toRgb(v.lt)!)).toBeGreaterThanOrEqual(4.5)
  })
})

describe('themeVars variasi', () => {
  it('teks gelap mengganti teks di atas aksen', () => {
    const v = themeVars({ ...THEME_DEFAULT, teks: 'gelap' })
    expect(v.on).toBe('#0F172A')
    expect(v.bf).toBe('#0F172A')
    expect(v.bts).toBe('none')
  })

  it('aksen lain mengubah semua aksen turunan', () => {
    const v = themeVars({ ...THEME_DEFAULT, aksen: '#FF5B1F' })
    expect(v.ac).toBe('#FF5B1F')
    expect(v.bb).toBe('#FF5B1F')
    expect(v.hi).not.toBe('#0096CE')
  })

  it('gaya kaca memakai teks gelap dan blur', () => {
    const v = themeVars({ ...THEME_DEFAULT, gaya: 'kaca' })
    expect(v.bf).toBe('#0F172A')
    expect(v.bblur).toContain('blur(16px)')
  })
})

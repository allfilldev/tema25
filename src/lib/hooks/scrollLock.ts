/** Kunci scroll halaman dengan penghitung, dipakai modal dan panel menu bersamaan. */
let count = 0

export function lockScroll(on: boolean): void {
  if (typeof document === 'undefined') return
  const html = document.documentElement
  if (on) {
    if (count === 0) {
      const sbw = window.innerWidth - html.clientWidth
      html.style.setProperty('--sbw', `${sbw}px`)
      html.classList.add('scroll-locked')
    }
    count++
  } else if (count > 0) {
    count--
    if (count === 0) {
      html.classList.remove('scroll-locked')
      html.style.removeProperty('--sbw')
    }
  }
}

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
export const isMobile = matchMedia('(max-width: 820px), (max-aspect-ratio: 4/5)').matches
export const asset = (p: string) => new URL(p, document.baseURI).href

let lenis: Lenis | null = null
export function startScroll() {
  // phones and tablets keep their own native scrolling, which is already smooth
  if (reduced || lenis || matchMedia('(pointer: coarse)').matches) return
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(t => lenis?.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}
export const lockScroll = (on: boolean) => {
  if (lenis) on ? lenis.stop() : lenis.start()
  document.documentElement.style.overflow = on ? 'hidden' : ''
}
export function goTo(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const at = () => id === 'home' ? 0 : el.getBoundingClientRect().top + scrollY + (reduced ? 0 : Number(el.dataset.land || 0) * innerHeight)
  const y = at()
  if (lenis) lenis.scrollTo(y, { duration: 1.8, force: true, easing: t => 1 - Math.pow(1 - t, 4) })
  else scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' })
  // anything that loaded on the way can move the target: settle exactly on it
  if (!lenis) addEventListener('scrollend', () => { if (Math.abs(at() - scrollY) > 4) scrollTo({ top: at() }) }, { once: true })
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}
export { gsap, ScrollTrigger }

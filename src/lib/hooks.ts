import { useLayoutEffect, useRef } from 'react'
import { gsap, reduced } from './motion'

/** Runs GSAP code scoped to a section and cleans it up. Skipped for reduced motion. */
export function useScene(fn: (root: HTMLElement) => void | (() => void)) {
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    if (reduced || !ref.current) return
    const root = ref.current
    let extra: void | (() => void)
    const cx = gsap.context(() => { extra = fn(root) }, root)
    return () => { extra?.(); cx.revert() }
  }, [])
  return ref
}

/** Image cards: the frame opens from the bottom while the picture settles, then the text follows. */
export function reveal(root: HTMLElement, sel: string) {
  gsap.utils.toArray<HTMLElement>(sel, root).forEach(el => {
    const st = { trigger: el, start: 'top 85%' }
    gsap.fromTo(el.querySelector('.card-pic'), { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power4.inOut', scrollTrigger: st, clearProps: 'clipPath' })
    gsap.from(el.querySelector('.card-t'), { y: 26, autoAlpha: 0, duration: .8, delay: .55, ease: 'power3.out', scrollTrigger: st, clearProps: 'all' })
  })
}

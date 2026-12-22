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

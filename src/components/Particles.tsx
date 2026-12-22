import { useEffect, useRef } from 'react'
import { isMobile, reduced } from '../lib/motion'

/** Fine dust drifting through the evening light. Pauses offscreen. */
export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!
    if (reduced) return
    const cx = cv.getContext('2d')!, n = isMobile ? 14 : 60
    let w = 0, h = 0, raf = 0, on = false, odd = false
    const P = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .7, s: Math.random() * 6.28 }))
    const size = () => { w = cv.width = cv.clientWidth; h = cv.height = cv.clientHeight }
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick)
      if (isMobile && (odd = !odd)) return
      cx.clearRect(0, 0, w, h)
      for (const p of P) {
        p.y -= .00022 * p.z; p.x += Math.sin(t / 4200 + p.s) * .00012
        if (p.y < -.02) { p.y = 1.02; p.x = Math.random() }
        cx.globalAlpha = (.25 + .25 * Math.sin(t / 1500 + p.s)) * p.z
        cx.fillStyle = '#ffdcae'; cx.beginPath(); cx.arc(p.x * w, p.y * h, 1.7 * p.z, 0, 6.29); cx.fill()
      }
    }
    const ro = new ResizeObserver(size); ro.observe(cv)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; raf = requestAnimationFrame(tick) } else if (!e.isIntersecting) { on = false; cancelAnimationFrame(raf) } })
    io.observe(cv)
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf) }
  }, [])
  return <canvas ref={ref} className="fill pointer-events-none" aria-hidden="true" />
}

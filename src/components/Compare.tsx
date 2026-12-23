import { useEffect, useRef, type PointerEvent } from 'react'
import { gsap, reduced } from '../lib/motion'
import { Pic } from './ui'

/** Before and after slider. Drag anywhere on the picture, or use the arrow keys. */
export default function Compare({ a, b, name }: { a: string; b: string; name: string }) {
  const box = useRef<HTMLDivElement>(null), range = useRef<HTMLInputElement>(null), pos = useRef({ x: 50 })
  const put = (x: number) => { pos.current.x = Math.max(0, Math.min(100, x)); box.current?.style.setProperty('--x', pos.current.x + '%'); if (range.current) range.current.value = String(Math.round(pos.current.x)) }
  // a short sweep on arrival shows that the handle moves
  useEffect(() => {
    if (reduced) { put(50); return }
    pos.current.x = 88; put(88)
    const tw = gsap.to(pos.current, { x: 50, duration: 1.3, ease: 'power3.inOut', paused: true, onUpdate: () => put(pos.current.x) })
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tw.play(); io.disconnect() } }, { threshold: .35 })
    io.observe(box.current!)
    const stop = () => tw.kill()
    box.current!.addEventListener('pointerdown', stop)
    return () => { io.disconnect(); tw.kill(); box.current?.removeEventListener('pointerdown', stop) }
  }, [a])
  const at = (e: PointerEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(); put((e.clientX - r.left) / r.width * 100) }
  return (
    <div ref={box} className="cmp" onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); at(e) }} onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) at(e) }}>
      <Pic name={b} alt={name + ', after: concept visual'} sizes="(max-width:900px) 100vw, 66vw" />
      <div className="cmp-old"><Pic name={a} alt={name + ', before: concept visual'} sizes="(max-width:900px) 100vw, 66vw" /></div>
      <span className="cmp-l">Before</span><span className="cmp-r">After</span>
      <input ref={range} type="range" min="0" max="100" defaultValue="50" aria-label={`${name}: compare before and after`} onChange={e => put(+e.target.value)} />
      <i className="cmp-bar" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 6 3 12l6 6M15 6l6 6-6 6" /></svg></i>
    </div>
  )
}

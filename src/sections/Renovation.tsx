import { useEffect, useRef, useState } from 'react'
import { gsap, reduced } from '../lib/motion'
import { useScene } from '../lib/hooks'
import { RENOVATIONS } from '../lib/site'
import { asset } from '../lib/motion'
import { Btn, Pic } from '../components/ui'
import Compare from '../components/Compare'
import { enquire } from './Contact'

/* Same room, same camera. Scroll sweeps the new room across the old one;
   the handle can also be dragged or moved with the arrow keys. */
export default function Renovation() {
  const pin = useRef<HTMLDivElement>(null), range = useRef<HTMLInputElement>(null), v = useRef({ x: reduced ? 50 : 0 })
  const put = (x: number) => { v.current.x = x; pin.current!.style.setProperty('--x', x + '%'); if (range.current) range.current.value = String(x) }
  const ref = useScene(() => {
    put(0)
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.rn-run', start: 'top top', end: 'bottom bottom', scrub: .5 } })
      .to(v.current, { x: 100, duration: 2.2, onUpdate: () => put(v.current.x) }, .4)
      .fromTo('.rn-more', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .4 }, 1.5)
      .fromTo('.rn-img img', { scale: 1.08 }, { scale: 1, duration: 3 }, 0)
      .to({}, { duration: .5 })
  })
  const [k, setK] = useState(0), cur = RENOVATIONS[k], more = useRef<HTMLDivElement>(null)
  // fetch the other pairs once this block is close, so switching is instant
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); setTimeout(() => RENOVATIONS.slice(1).forEach(r => [r.a, r.b].forEach(n => { new Image().src = asset(`img/${n}${innerWidth * devicePixelRatio > 900 ? '' : '-s'}.webp`) })), 900) })
    io.observe(more.current!)
    return () => io.disconnect()
  }, [])
  return (
    <section id="renovation" ref={ref} className="renovation">
      <div className="rn-run">
        <div ref={pin} className="rn-pin" style={{ '--x': reduced ? '50%' : '0%' } as React.CSSProperties}>
          <div className="rn-img fill"><Pic name="before" alt="Before: a worn room with peeling plaster and bare boards, concept visual" /></div>
          <div className="rn-img rn-new fill"><Pic name="after" alt="After: the same room with marble hearth, oak floor and soft light, concept visual" /></div>
          <div className="rn-line" aria-hidden="true"><i /></div>
          <div className="rn-shade fill" />
          <input ref={range} type="range" min="0" max="100" defaultValue={reduced ? 50 : 0} className="rn-range" aria-label="Compare before and after" onChange={e => put(+e.target.value)} />
          <div className="wrap rn-copy">
            <h2>Give Your Space a New Beginning.</h2>
            <div className="rn-more"><p>From refreshing individual rooms to complete property transformations, we bring new life to existing spaces through thoughtful renovation and expert execution.</p><Btn solid onClick={() => enquire({ need: 'Renovate a home', kind: 'Whole home' })}>Discuss Your Project</Btn></div>
          </div>
        </div>
      </div>
      <div ref={more} className="wrap rn-types">
        <div className="rn-cmp"><Compare key={cur.a} a={cur.a} b={cur.b} name={cur.name} /></div>
        <div className="rn-side">
          <ul>{RENOVATIONS.map((r, i) => <li key={r.name}><button type="button" aria-pressed={i === k} onClick={() => setK(i)}>{r.name}</button></li>)}</ul>
          <p>{cur.text}</p>
          <Btn onClick={() => enquire({ need: cur.need, kind: cur.kind, note: `I am interested in ${cur.name.toLowerCase()}. ` })}>Get a Free Consultation</Btn>
        </div>
      </div>
    </section>
  )
}

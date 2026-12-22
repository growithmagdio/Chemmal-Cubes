import { useRef } from 'react'
import { gsap, reduced } from '../lib/motion'
import { useScene } from '../lib/hooks'
import { Btn, Pic } from '../components/ui'
import { enquire } from './Contact'

/* Same room, same camera. Scroll sweeps the new room across the old one;
   the handle can also be dragged or moved with the arrow keys. */
export default function Renovation() {
  const pin = useRef<HTMLDivElement>(null), range = useRef<HTMLInputElement>(null), v = useRef({ x: reduced ? 50 : 0 })
  const put = (x: number) => { v.current.x = x; pin.current!.style.setProperty('--x', x + '%'); if (range.current) range.current.value = String(x) }
  const ref = useScene(() => {
    put(0)
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.rn-run', start: 'top top', end: 'bottom bottom', scrub: .5 } })
      .to('.rn-l1', { autoAlpha: .28, duration: .4 }, .9)
      .to(v.current, { x: 100, duration: 2.2, onUpdate: () => put(v.current.x) }, .4)
      .fromTo('.rn-l2', { autoAlpha: .28 }, { autoAlpha: 1, duration: .4 }, .9)
      .to('.rn-l2', { autoAlpha: .28, duration: .4 }, 1.9)
      .fromTo('.rn-l3', { autoAlpha: .28 }, { autoAlpha: 1, duration: .4 }, 1.9)
      .to('.rn-l1,.rn-l2', { autoAlpha: 1, duration: .3 }, 2.6)
      .fromTo('.rn-more', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .4 }, 2.5)
      .fromTo('.rn-img img', { scale: 1.08 }, { scale: 1, duration: 3 }, 0)
      .to({}, { duration: .5 })
  })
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
            <h2><span className="rn-l1">Reimagine. </span><span className="rn-l2">Renovate. </span><span className="rn-l3">Rediscover.</span></h2>
            <div className="rn-more"><p>The walls stay. Everything they hold changes. We handle homes, shops and offices, from stripping out to the last light fitting.</p><div className="flex flex-wrap gap-3"><Btn solid onClick={() => enquire({ need: 'Renovate a home', kind: 'Whole home' })}>Renovate my home</Btn><Btn onClick={() => enquire({ need: 'Renovate a commercial space', kind: 'Office or shop' })}>Renovate a workspace</Btn></div></div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useRef, useState } from 'react'
import { ESTATE } from '../lib/site'
import { gsap } from '../lib/motion'
import { useScene } from '../lib/hooks'
import { Btn, Head, Pic } from '../components/ui'
import { enquire } from './Contact'

/* Three full-screen buildings. Each new one opens out of the last through a cube-shaped window. */
export default function Estate() {
  const [on, setOn] = useState(0), cur = useRef(0)
  const ref = useScene(root => {
    const im = gsap.utils.toArray<HTMLElement>('.es-img', root), tx = gsap.utils.toArray<HTMLElement>('.es-txt', root)
    gsap.set(im.slice(1), { clipPath: 'polygon(50% 50%,50% 50%,50% 50%,50% 50%,50% 50%,50% 50%)' })
    gsap.set(tx.slice(1), { autoAlpha: 0, y: 40 })
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: .8, onUpdate: s => { const i = Math.min(2, Math.floor(s.progress * 3)); if (i !== cur.current) { cur.current = i; setOn(i) } } } })
    im.forEach((el, i) => {
      if (i) {
        const at = i * 2 - .7
        // hexagon = the outline of a cube seen corner-on
        tl.to(tx[i - 1], { autoAlpha: 0, y: -40, duration: .35 }, at)
          .to(el, { clipPath: 'polygon(50% 18%,72% 34%,72% 66%,50% 82%,28% 66%,28% 34%)', duration: .45, ease: 'power2.out' }, at)
          .to(el, { clipPath: 'polygon(50% -60%,160% -10%,160% 110%,50% 160%,-60% 110%,-60% -10%)', duration: .7, ease: 'power2.in' }, at + .45)
          .to(tx[i], { autoAlpha: 1, y: 0, duration: .4, ease: 'power2.out' }, at + 1)
      }
      tl.fromTo(el.querySelector('img'), { scale: 1.14 }, { scale: 1, duration: 2.4 }, Math.max(0, i * 2 - .7))
    })
    tl.to({}, { duration: .5 })
  })
  return (
    <section id="real-estate" ref={ref} className="estate">
      <div className="es-pin">
        {ESTATE.map((e, i) => <div className="es-img" key={e.img}><Pic name={e.img} alt={e.name + ', concept visual'} /></div>)}
        <div className="es-shade fill" />
        <div className="wrap es-copy">
          <Head lines={['Property worth', 'coming home to']} />
          <div className="es-stack">
            {ESTATE.map(e => <div className="es-txt" key={e.name}><h3>{e.name}</h3><p>{e.text}</p><Btn onClick={() => enquire({ need: 'Buy a property', kind: e.topic })}>Ask about {e.name.toLowerCase()}</Btn></div>)}
          </div>
          <div className="es-ticks" aria-hidden="true">{ESTATE.map((e, i) => <i key={e.img} className={i === on ? 'on' : ''} />)}</div>
        </div>
      </div>
    </section>
  )
}

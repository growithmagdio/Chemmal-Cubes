import { useRef, useState } from 'react'
import { BUILD_STAGES, CONSTRUCTION } from '../lib/site'
import { gsap, reduced } from '../lib/motion'
import { reveal, useScene } from '../lib/hooks'
import { Btn, Pic } from '../components/ui'
import Card from '../components/Card'
import { enquire } from './Contact'

/* One house, one camera, three stages. Each stage rises from the ground over the last. */
export default function Construction() {
  const [on, setOn] = useState(reduced ? 2 : 0), cur = useRef(0)
  const ref = useScene(root => {
    const im = gsap.utils.toArray<HTMLElement>('.cn-img', root), ln = gsap.utils.toArray<HTMLElement>('.cn-rise', root)
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.cn-run', start: 'top top', end: 'bottom bottom', scrub: .5, onUpdate: s => { const i = s.progress < .36 ? 0 : s.progress < .74 ? 1 : 2; if (i !== cur.current) { cur.current = i; setOn(i) } } } })
    im.slice(1).forEach((el, i) => {
      const at = .45 + i * 1.5
      tl.fromTo(el, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.1 }, at)
        .fromTo(ln[i], { y: 0, autoAlpha: 1 }, { y: () => -innerHeight, duration: 1.1 }, at).set(ln[i], { autoAlpha: 0 }, at + 1.1)
    })
    tl.to({}, { duration: .5 })
    reveal(root, '.cn-cards .card')
  })
  return (
    <section id="construction" ref={ref} className="construction">
      <div className="cn-run"><div className="cn-pin">
        {BUILD_STAGES.map(s => <div className="cn-img" key={s.img}><Pic name={s.img} alt={`${s.name}: the villa under construction, concept visual`} /></div>)}
        <i className="cn-rise" aria-hidden="true" /><i className="cn-rise" aria-hidden="true" />
        <div className="cn-shade fill" />
        <div className="wrap cn-copy">
          <div className="cn-head"><h2>Building with Quality. Creating with Purpose.</h2><p>From planning and structural execution to the final finishing touches, we deliver construction solutions built around quality, durability, and trust.</p></div>
          <ol className="cn-steps">{BUILD_STAGES.map((s, i) => <li key={s.name} className={i === on ? 'on' : ''}><strong>{s.name}</strong><span>{s.text}</span></li>)}</ol>
        </div>
      </div></div>
      <div className="wrap cn-cards">{CONSTRUCTION.map((p, i) => <Card key={p.slug} list={CONSTRUCTION} i={i} label={p.title} sizes="(max-width:820px) 84vw, (max-width:1180px) 50vw, 25vw" />)}</div>
      <div className="wrap cn-end"><p>Have a plot, or a building that needs work?</p><Btn solid onClick={() => enquire({ need: 'Build a home', kind: 'Plot of land' })}>Discuss Your Project</Btn></div>
    </section>
  )
}

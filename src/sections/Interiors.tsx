import { gsap, isMobile } from '../lib/motion'
import { reveal, useScene } from '../lib/hooks'
import { INTERIORS } from '../lib/site'
import { Btn, Clip, Pic } from '../components/ui'
import Card from '../components/Card'
import { enquire } from './Contact'

/* The word itself is a window: the room shows through INTERIORS, then the letters open out. */
export default function Interiors() {
  const ref = useScene(root => {
    if (isMobile) {
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.in-stage', start: 'top top', end: 'bottom bottom', scrub: .3 } })
        .to('.in-door-l', { xPercent: -101, duration: 1, ease: 'power1.in' }, .1).to('.in-door-r', { xPercent: 101, duration: 1, ease: 'power1.in' }, .1)
        .fromTo('.in-cap', { autoAlpha: 0 }, { autoAlpha: 1, duration: .3 }, .95).to({}, { duration: .35 })
    } else {
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.in-stage', start: 'top top', end: 'bottom bottom', scrub: .6 } })
    // fly through the stem of the second "I"
    const t = root.querySelector<SVGTextElement>('.in-mask mask text')!, tint = root.querySelector<SVGTextElement>('.in-tint')!, z = { s: 1 }
    let cx = 800, cy = 432
    const aim = () => { try { const b = t.getExtentOfChar(5); cx = b.x + b.width / 2 } catch { /* keep centre */ } }
    document.fonts?.ready.then(aim)
    tl.to(z, { s: 95, duration: 1.9, ease: 'expo.in', onUpdate: () => { const m = `translate(${cx} ${cy}) scale(${z.s}) translate(${-cx} ${-cy})`; t.setAttribute('transform', m); tint.setAttribute('transform', m); tint.style.opacity = String(Math.max(0, .55 - (z.s - 1) * .12)) } }, .15)
      .to('.in-mask', { autoAlpha: 0, duration: .12 }, 1.95)
      .fromTo('.in-room video', { scale: 1.16 }, { scale: 1, duration: 3 }, 0)
      .fromTo('.in-cap', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .5, ease: 'power2.out' }, 2.15)
      .to({}, { duration: .7 })
    }
    reveal(root, '.in-cats .card')
    gsap.utils.toArray<HTMLElement>('.in-pic', root).forEach(el => {
      gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: { trigger: el.parentElement, start: 'top 75%' } })
      gsap.fromTo(el.querySelector('img'), { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  })
  return (
    <section id="interiors" ref={ref} className="interiors">
      <div className="in-stage">
        <div className="in-pin">
          <div className="in-room fill"><Clip slot="penthouse" poster="penthouse" alt="A double-height living room with a marble wall and evening skyline, concept visual" /></div>
          {isMobile ? <div className="fill in-mask" aria-hidden="true"><div className="in-door in-door-l"><b>INTERIORS</b></div><div className="in-door in-door-r"><b>INTERIORS</b></div></div> : <div className="in-mask fill" aria-hidden="true">
            <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><mask id="wm"><rect x="-400" y="-400" width="2400" height="1700" fill="#fff" /><text x={800} y={500} textAnchor="middle" fontSize={214} fontWeight={600} textLength={1180} fill="#000">INTERIORS</text></mask></defs><rect x="-400" y="-400" width="2400" height="1700" fill="#080808" mask="url(#wm)" /><text className="in-tint" x={800} y={500} textAnchor="middle" fontSize={214} fontWeight={600} textLength={1180} fill="#D99A42" style={{ opacity: .55 }}>INTERIORS</text></svg>
          </div>}
          <div className="in-cap"><div className="wrap in-cap-in"><h2>Interiors That Reflect Your Lifestyle</h2><div><p>We design thoughtfully crafted interiors that combine aesthetics, comfort, and functionality to transform everyday spaces into extraordinary experiences.</p><Btn solid onClick={() => enquire({ need: 'Interior design', kind: 'Whole home' })}>Get a Free Consultation</Btn></div></div></div>
        </div>
      </div>
      <div className="wrap in-cats">{INTERIORS.map((p, i) => <Card key={p.slug} list={INTERIORS} i={i} label={p.category} sub={p.title} sizes="(max-width:820px) 100vw, 56vw" />)}</div>
      <div className="wrap in-grid">
        <div className="in-txt"><h3>Materials you want to touch</h3><p>Gold-veined marble, oiled walnut, travertine, brushed brass, linen and leather. We build a board like this for every scheme, and you hold each sample before anything is ordered.</p></div>
        <div className="in-b"><div className="in-pic"><Pic name="board" alt="Material board: marble, walnut, travertine, brass, linen and leather" sizes="(max-width:820px) 100vw, 58vw" /></div></div>
      </div>
    </section>
  )
}

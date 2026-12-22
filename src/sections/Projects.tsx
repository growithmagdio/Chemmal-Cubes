import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { PROJECTS, type Project } from '../lib/site'
import { gsap, isMobile, lockScroll } from '../lib/motion'
import { useScene } from '../lib/hooks'
import { Btn, Head, Pic, tilt } from '../components/ui'
import { enquire } from './Contact'

function Detail({ p, close, step }: { p: Project; close: () => void; step: (n: number) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const back = document.activeElement as HTMLElement | null
    lockScroll(true); ref.current?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'Tab') {
        const f = [...ref.current!.querySelectorAll<HTMLElement>('button,a')]; if (!f.length) return
        const i = f.indexOf(document.activeElement as HTMLElement)
        if (e.shiftKey && i <= 0) { e.preventDefault(); f.at(-1)!.focus() } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus() }
      }
    }
    addEventListener('keydown', key)
    return () => { removeEventListener('keydown', key); lockScroll(false); back?.focus({ preventScroll: true }) }
  }, [p.slug])
  return (
    <m.div className="pj-dlg" role="dialog" aria-modal="true" aria-label={p.title} data-lenis-prevent ref={ref} tabIndex={-1}
      initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .8, ease: [.76, 0, .24, 1] }}>
      <div className="pj-bar"><span>Sample project</span><button type="button" onClick={close}>Close</button></div>
      <m.div key={p.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .6 }}>
        <div className="pj-big"><Pic name={p.img} alt={p.title + ', concept visual'} eager /></div>
        <div className="wrap pj-info">
          <div><h2>{p.title}</h2><p className="pj-meta">{p.category}, {p.place}</p></div>
          <div><p className="pj-long">{p.long}</p><dl>{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <p className="note">This is a concept visual made for this website. It is not a completed Chemmal Cubes project.</p></div>
        </div>
        <div className="wrap pj-more">{p.more.map(k => <Pic key={k} name={k} alt={p.title + ', another view'} />)}</div>
        <div className="wrap pj-foot"><Btn solid onClick={() => { close(); setTimeout(() => enquire({ need: p.category === 'Interior design' ? 'Interior design' : p.category === 'Home renovation' ? 'Renovate a home' : 'Buy a property', note: `I like the look of "${p.title}". ` }), 60) }}>Build something like this</Btn><div className="flex gap-3"><Btn onClick={() => step(-1)}>Previous</Btn><Btn onClick={() => step(1)}>Next project</Btn></div></div>
      </m.div>
    </m.div>
  )
}
export default function Projects() {
  const [i, setI] = useState<number | null>(null)
  const ref = useScene(root => {
    if (isMobile) return
    gsap.utils.toArray<HTMLElement>('.pj', root).forEach(el => {
      gsap.fromTo(el.querySelector('.pj-pic'), { clipPath: 'inset(16% 9% 16% 9%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 84%' } })
    })
  })
  const step = (n: number) => setI(c => c === null ? c : (c + n + PROJECTS.length) % PROJECTS.length)
  return (
    <section id="projects" ref={ref} className="projects wrap">
      <div className="pj-head"><Head lines={['Featured projects']} /><p>These six are sample projects: concept visuals that show the kind of work we do, not completed Chemmal Cubes buildings.</p></div>
      <div className="pj-grid">
        {PROJECTS.map((p, k) => (
          <button type="button" className="pj" key={p.slug} onClick={() => setI(k)} {...tilt()}>
            <span className="pj-pic"><Pic name={p.img} alt="" sizes="(max-width:820px) 100vw, 60vw" /><em>Sample</em></span>
            <span className="pj-t"><strong>{p.title}</strong><span>{p.category}, {p.place}</span></span>
            <span className="pj-s"><span>{p.short}</span><b>View project</b></span>
          </button>
        ))}
      </div>
      <p className="pj-hint">Swipe to see all six</p>
      <AnimatePresence>{i !== null && <Detail p={PROJECTS[i]} close={() => setI(null)} step={step} />}</AnimatePresence>
    </section>
  )
}

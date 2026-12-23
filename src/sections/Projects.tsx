import { PROJECTS } from '../lib/site'
import { gsap, isMobile } from '../lib/motion'
import { useScene } from '../lib/hooks'
import { Head, Pic, tilt } from '../components/ui'
import { view } from '../components/Viewer'

export default function Projects() {
  const ref = useScene(root => {
    if (isMobile) return
    gsap.utils.toArray<HTMLElement>('.pj', root).forEach(el => {
      gsap.fromTo(el.querySelector('.pj-pic'), { clipPath: 'inset(16% 9% 16% 9%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 84%' } })
    })
  })
  return (
    <section id="projects" ref={ref} className="projects wrap">
      <div className="pj-head"><Head lines={['Featured projects']} /><p>These six are sample projects: concept visuals that show the kind of work we do, not completed Chemmal Cubes buildings.</p></div>
      <div className="pj-grid">
        {PROJECTS.map((p, k) => (
          <button type="button" className="pj" key={p.slug} onClick={() => view(PROJECTS, k)} {...tilt()}>
            <span className="pj-pic"><Pic name={p.img} alt="" sizes="(max-width:820px) 100vw, 60vw" /><em>Sample</em></span>
            <span className="pj-t"><strong>{p.title}</strong><span>{p.category}, {p.place}</span></span>
            <span className="pj-s"><span>{p.short}</span><b>View Project</b></span>
          </button>
        ))}
      </div>
      <p className="pj-hint">Swipe to see all six</p>
    </section>
  )
}

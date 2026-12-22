import { useEffect, useRef, useState } from 'react'
import { asset, gsap, isMobile, reduced, ScrollTrigger } from '../lib/motion'
import { bindCanvas, loadFrames, saver } from '../lib/frames'
import { VIDEO } from '../lib/site'
import { Btn, Logo } from '../components/ui'
import Particles from '../components/Particles'

/* Sections 1 and 2 share one shot: the cubes assemble into the villa (video),
   then scrolling flies the camera over the pool, through the glass and inside. */
export default function Stage() {
  const root = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), vid = useRef<HTMLVideoElement>(null)
  const [phase, setPhase] = useState<'load' | 'intro' | 'live'>('load')

  // The page opens as soon as the first frame is in. The opening film plays only
  // if it is ready within 2.5 s, so a slow phone is never kept waiting.
  useEffect(() => {
    let dead = false, first = false, film = false
    const v = vid.current!, wantsFilm = !reduced && !saver() && scrollY < innerHeight * .3
    const go = (p: 'intro' | 'live') => { if (!dead) setPhase(c => c === 'load' ? p : c) }
    const check = () => { if (first && film) go('intro') }
    const onFilm = () => { film = true; check() }
    if (wantsFilm) {
      v.addEventListener('canplaythrough', onFilm, { once: true }); v.addEventListener('error', () => first && go('live'), { once: true })
      v.src = asset('video/' + VIDEO[isMobile ? 'introMobile' : 'intro']); v.load()
    }
    const t = setTimeout(() => first && go('live'), 2500)
    loadFrames(() => { first = true; if (!wantsFilm || performance.now() > 4000) go('live'); else check() })
    const late = setTimeout(() => go('live'), 6000)
    return () => { dead = true; clearTimeout(t); clearTimeout(late); v.removeEventListener('canplaythrough', onFilm) }
  }, [])

  useEffect(() => {
    if (phase !== 'intro') return
    const v = vid.current!, end = () => setPhase('live')
    v.addEventListener('ended', end); v.addEventListener('error', end)
    v.play().catch(end)
    const safety = setTimeout(end, 7000)
    const skip = () => scrollY > 30 && end()
    addEventListener('scroll', skip, { passive: true })
    return () => { clearTimeout(safety); v.removeEventListener('ended', end); v.removeEventListener('error', end); removeEventListener('scroll', skip) }
  }, [phase])

  // headline arrives as the last cube lands
  useEffect(() => {
    if (phase === 'load' || reduced) return
    const d = phase === 'intro' ? 1.5 : 0
    const tw = gsap.context(() => {
      if (root.current!.dataset.in) return
      root.current!.dataset.in = '1'
      gsap.fromTo('.hero-t .ln > span', { yPercent: 112 }, { yPercent: 0, duration: 1.5, ease: 'power4.out', stagger: .14, delay: d })
      gsap.fromTo('.hero-side > *', { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out', stagger: .1, delay: d + .5 })
    })
    return () => { void tw }
  }, [phase])

  // scroll: camera path
  useEffect(() => {
    const c = bindCanvas(cv.current!)
    if (reduced) { c.set(0); return c.destroy }
    const cx = gsap.context(() => {
      const o = { p: 0 }
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: .6 } })
      tl.to(o, { p: 1, duration: 7.6, onUpdate: () => c.set(o.p) }, .1)
        .to('.hero-copy', { yPercent: -18, autoAlpha: 0, duration: 1.1 }, .35)
        .to('.cue', { autoAlpha: 0, duration: .3 }, .1)
        .to('.scrim-b', { autoAlpha: 0, duration: 1 }, .7)
        .fromTo('.scrim-r', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 6.9)
        .fromTo('.about .ln > span', { yPercent: 112 }, { yPercent: 0, duration: .9, stagger: .14, ease: 'power3.out' }, 7.1)
        .fromTo('.about p', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .7, ease: 'power2.out' }, 7.7)
        .to({}, { duration: 1.5 })
    }, root)
    // gentle parallax so the frame is never fully still
    const mv = (e: PointerEvent) => { if (e.pointerType === 'mouse') gsap.to(cv.current, { x: (e.clientX / innerWidth - .5) * -16, y: (e.clientY / innerHeight - .5) * -10, duration: 1.4, ease: 'power2.out' }) }
    addEventListener('pointermove', mv, { passive: true })
    return () => { removeEventListener('pointermove', mv); cx.revert(); c.destroy() }
  }, [])
  useEffect(() => { if (phase === 'live') ScrollTrigger.refresh() }, [phase])

  return (
    <div ref={root} className={`stage ${reduced ? 'stage-still' : ''}`} id="home">
      <div className="stage-pin">
        <canvas ref={cv} className="stage-cv" role="img" aria-label="A villa of four stacked cubes beside a pool at dusk" />
        <video ref={vid} className={`stage-cv transition-opacity duration-500 ${phase === 'intro' ? '' : 'opacity-0'}`} muted playsInline preload="none" aria-hidden="true" />
        <Particles />
        <div className="scrim-b fill" /><div className="scrim-r fill" />
        <section className="hero-copy wrap" aria-label="Introduction">
          <h1 className="hero-t"><span className="ln"><span>BUILDING SPACES. </span></span><span className="ln"><span>CREATING EXPERIENCES.</span></span></h1>
          <div className="hero-side">
            <p>From finding your dream property to transforming your living spaces, we create places that inspire.</p>
            <div className="flex flex-wrap gap-3"><Btn to="projects" solid>Explore Our Projects</Btn><Btn to="services">Discover Our Services</Btn></div>
          </div>
        </section>
        <section className="about wrap" aria-label="About Chemmaal Cubes">
          <h2><span className="ln"><span>More Than Spaces. </span></span><span className="ln"><span>We Create Possibilities.</span></span></h2>
          <p>We are a property, interiors and renovation company in Old Pallavaram, Chennai. One team can find the building, shape the rooms inside it and bring an old one back to life, so the idea you start with is the one you move into.</p>
        </section>
        <div className="cue" aria-hidden="true"><i /><span>Scroll to step inside</span></div>
        <div className={`loader ${phase === 'load' ? '' : 'is-done'}`} role="status" aria-label="Loading">
          <Logo className="loader-logo" /><div className="loader-bar"><i /></div>
        </div>
      </div>
      <span id="about" className="about-anchor" />
    </div>
  )
}

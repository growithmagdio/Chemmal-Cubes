import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { SERVICES } from '../lib/site'
import { asset, isMobile, reduced } from '../lib/motion'
import { Head, go } from '../components/ui'
const get3D = () => import('../components/Cubes3D')
const Cubes3D = lazy(get3D)

const webgl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false } })()
class Safe extends Component<{ children: ReactNode; fallback: ReactNode }, { bad: boolean }> {
  state = { bad: false }
  static getDerivedStateFromError() { return { bad: true } }
  render() { return this.state.bad ? this.props.fallback : this.props.children }
}
export default function Services() {
  const [active, setActive] = useState(2), [near, setNear] = useState(false), [live, setLive] = useState(false)
  const box = useRef<HTMLDivElement>(null), touched = useRef(false)
  useEffect(() => {
    const a = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: isMobile ? '35% 0px' : '80% 0px' })
    const b = new IntersectionObserver(([e]) => setLive(e.isIntersecting))
    const pre = isMobile ? 0 : setTimeout(() => { void get3D() }, 4500)
    a.observe(box.current!); b.observe(box.current!)
    // until someone interacts, the model presents its own cubes in turn
    const t = reduced ? 0 : setInterval(() => { if (!touched.current && !document.hidden) setActive(i => (i + 1) % SERVICES.length) }, 3400)
    return () => { a.disconnect(); b.disconnect(); clearInterval(t); clearTimeout(pre) }
  }, [])
  const pick = (i: number) => { if (i >= SERVICES.length) return; touched.current = true; setActive(i) }
  const still = <img src={asset('img/cube-2.webp')} alt="A stack of cubes, one for each service" className="h-full w-full object-contain" />
  return (
    <section id="services" className="services wrap">
      <div className="svc-head"><Head lines={['Five services,', 'one structure']} /><p>Each cube is something we do. Take one, or build with all of them.{isMobile ? '' : ' Drag the model to turn it.'}</p></div>
      <div className="svc-grid">
        <div ref={box} className="svc-3d">{isMobile ? <div className="svc-pics" role="img" aria-label="A stack of cubes, one lifted out for each service">{SERVICES.map((s, i) => (near || i === active) && <img key={s.name} src={asset(`img/cube-${i}.webp`)} alt="" width={1066} height={794} loading="lazy" decoding="async" className={i === active ? 'on' : ''} />)}</div> : webgl ? <Safe fallback={still}>{near && <Suspense fallback={null}><Cubes3D active={active} pick={pick} live={live} /></Suspense>}</Safe> : still}</div>
        <ul className="svc-list">
          {SERVICES.map((s, i) => (
            <li key={s.name}><a href={'#' + s.id} className={active === i ? 'on' : ''} onClick={go(s.id)} onPointerEnter={e => e.pointerType === 'mouse' && pick(i)} onFocus={() => pick(i)}><strong>{s.name}</strong><span>{s.text}</span></a></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

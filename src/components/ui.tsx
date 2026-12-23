import { useEffect, useRef, type ReactNode, type MouseEvent } from 'react'
import { asset, goTo, gsap, isMobile, reduced } from '../lib/motion'
import { VIDEO } from '../lib/site'

const FACES = ['M237 133 358 362 195 560 73 337Z', 'M292 85 568 92 695 337 420 328Z', 'M420 391 688 402 518 608 248 599Z']
/** White by default. The original colours sit on top as separate paths and fade in
 *  when the surrounding .brand link is hovered or focused (see .brand in styles.css). */
export const Logo = ({ className = '' }: { className?: string }) => (
  <svg viewBox="60 60 650 570" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="ly" x1="73" y1="240" x2="358" y2="450" gradientUnits="userSpaceOnUse"><stop stopColor="#ecec3a" /><stop offset="1" stopColor="#f6cd38" /></linearGradient>
      <linearGradient id="lb" x1="300" y1="90" x2="690" y2="330" gradientUnits="userSpaceOnUse"><stop stopColor="#0b5fe3" /><stop offset=".45" stopColor="#383de0" /><stop offset="1" stopColor="#6a18e2" /></linearGradient>
      <linearGradient id="lr" x1="400" y1="390" x2="560" y2="610" gradientUnits="userSpaceOnUse"><stop stopColor="#e84444" /><stop offset="1" stopColor="#bc0a06" /></linearGradient>
    </defs>
    <g fill="#fff">{FACES.map(d => <path key={d} d={d} />)}</g>
    <g className="logo-colour">{FACES.map((d, i) => <path key={d} d={d} fill={`url(#${['ly', 'lb', 'lr'][i]})`} />)}</g>
  </svg>
)

export const go = (id: string) => (e: MouseEvent) => { e.preventDefault(); goTo(id) }

export function Btn({ to, href, solid, children, onClick }: { to?: string; href?: string; solid?: boolean; children: ReactNode; onClick?: () => void }) {
  const cls = `btn ${solid ? 'btn-solid' : ''}`
  if (onClick) return <button type="button" className={cls} onClick={onClick}><span>{children}</span></button>
  return <a className={cls} href={href ?? '#' + to} onClick={to ? go(to) : undefined} {...(href?.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}><span>{children}</span></a>
}

/** Responsive WebP with a small and a large file: public/img/<name>.webp and <name>-s.webp */
export const Pic = ({ name, alt, className = '', eager, sizes = '100vw' }: { name: string; alt: string; className?: string; eager?: boolean; sizes?: string }) => (
  <img className={className} src={asset(`img/${name}.webp`)} srcSet={`${asset(`img/${name}-s.webp`)} 768w, ${asset(`img/${name}.webp`)} 1536w`} sizes={sizes}
    width={1536} height={960} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
)

/** Muted looping clip with a poster. Loads only near the viewport; stays a still for reduced motion. */
export function Clip({ slot, poster, alt, className = '' }: { slot: string; poster: string; alt: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v || reduced || !VIDEO[slot]) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!v.src) v.src = asset('video/' + VIDEO[slot]); v.play().catch(() => {}) } else v.pause()
    }, { rootMargin: '30% 0px' })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return <video ref={ref} className={className} poster={asset(`img/${poster}.webp`)} muted loop playsInline preload="none" aria-label={alt} />
}

/** Headline whose lines rise out of a mask when they reach the viewport. */
export function Head({ lines, as: T = 'h2', className = '' }: { lines: string[]; as?: 'h1' | 'h2' | 'h3'; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (reduced || !ref.current) return
    const cx = gsap.context(() => {
      gsap.from('.ln > span', { yPercent: 112, duration: 1.25, ease: 'power4.out', stagger: 0.12, scrollTrigger: { trigger: ref.current, start: 'top 86%' } })
    }, ref)
    return () => cx.revert()
  }, [])
  return <T ref={ref} className={className}>{lines.map((l, i) => <span className="ln" key={i}><span>{l}{i < lines.length - 1 ? ' ' : ''}</span></span>)}</T>
}

/** 3D pointer tilt for cards (mouse only). */
export function tilt(max = 5) {
  if (isMobile || reduced) return {}
  return {
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      const el = e.currentTarget, r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5
      gsap.to(el, { rotateY: x * max, rotateX: -y * max, duration: .6, ease: 'power2.out', transformPerspective: 1100 })
      gsap.to(el.querySelector('img'), { xPercent: -x * 2.4, yPercent: -y * 2.4, duration: .9, ease: 'power2.out' })
    },
    onPointerLeave: (e: React.PointerEvent<HTMLElement>) => {
      gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, duration: 1, ease: 'power3.out' })
      gsap.to(e.currentTarget.querySelector('img'), { xPercent: 0, yPercent: 0, duration: 1, ease: 'power3.out' })
    },
  }
}

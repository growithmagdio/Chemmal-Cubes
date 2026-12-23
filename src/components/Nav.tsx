import { useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { NAV, SITE, mail, wa } from '../lib/site'
import { goTo, lockScroll } from '../lib/motion'
import { Logo, go } from './ui'

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const on = () => {
      setSolid(scrollY > 60)
      let cur = 'home'
      for (const [, id] of NAV) { const el = document.getElementById(id); if (el && id !== 'home' && el.getBoundingClientRect().top < innerHeight * .45) cur = id }
      setActive(cur)
    }
    on(); addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    lockScroll(open)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [open])
  const pick = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); lockScroll(false); requestAnimationFrame(() => goTo(id)) }
  return (
    <>
      <header className={`nav ${solid || open ? 'is-solid' : ''}`}>
        <a href="#home" className="brand" onClick={open ? pick('home') : go('home')} aria-label="Chemmal Cubes, home"><Logo className="h-8 w-auto" /><span>CHEMMAL CUBES</span></a>
        <nav aria-label="Main" className="links">
          {NAV.map(([n, id]) => <a key={id} href={'#' + id} onClick={go(id)} aria-current={active === id ? 'true' : undefined}>{n}</a>)}
        </nav>
        <a href="#enquire" className="nav-cta" onClick={open ? pick('enquire') : go('enquire')}>Get a Free Consultation</a>
        <button type="button" className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /></button>
      </header>
      <AnimatePresence>
        {open && (
          <m.div id="menu" className="menu" data-lenis-prevent initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .7, ease: [.76, 0, .24, 1] }}>
            <nav aria-label="Mobile">
              {NAV.map(([n, id], i) => (
                <m.a key={id} href={'#' + id} onClick={pick(id)} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .25 + i * .05, duration: .6, ease: [.2, .8, .2, 1] }}>{n}</m.a>
              ))}
            </nav>
            <div className="menu-foot">
              <a href={mail('Enquiry')}>{SITE.email}</a>
              <a href={wa('Hello Chemmal Cubes, I would like to know more.')} target="_blank" rel="noopener">WhatsApp</a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}

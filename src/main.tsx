import { createRoot } from 'react-dom/client'
import { useEffect } from 'react'
import { LazyMotion } from 'motion/react'
import './styles.css'
import { ScrollTrigger, goTo, startScroll } from './lib/motion'
import { NAV, wa } from './lib/site'
import Nav from './components/Nav'
import Stage from './sections/Stage'
import Services from './sections/Services'
import Estate from './sections/Estate'
import Rentals from './sections/Rentals'
import Interiors from './sections/Interiors'
import Renovation from './sections/Renovation'
import Construction from './sections/Construction'
import Projects from './sections/Projects'
import Viewer from './components/Viewer'
import Why from './sections/Why'
import Contact from './sections/Contact'

function App() {
  useEffect(() => {
    startScroll()
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    const h = location.hash.slice(1)
    if (h && NAV.some(([, id]) => id === h)) setTimeout(() => goTo(h), 400)
  }, [])
  return (
    <LazyMotion features={() => import('./lib/features').then(f => f.default)} strict>
      <a href="#services" className="skip">Skip to content</a>
      <Nav />
      <main><Stage /><Services /><Estate /><Rentals /><Interiors /><Renovation /><Construction /><Projects /><Why /><Contact /></main>
      <Viewer />
      <a className="wa" href={wa('Hello Chemmal Cubes, I would like to know more.')} target="_blank" rel="noopener" aria-label="Enquire on WhatsApp">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 20.5 5 16.4A8.4 8.4 0 1 1 8 19.3Z" /></svg><span>WhatsApp</span></a>
    </LazyMotion>
  )
}
createRoot(document.getElementById('root')!).render(<App />)

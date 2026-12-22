import { gsap } from '../lib/motion'
import { useScene } from '../lib/hooks'
import { Btn, Clip, Head, Pic } from '../components/ui'
import { enquire } from './Contact'

export default function Rentals() {
  const ref = useScene(root => {
    gsap.fromTo('.rt-film video', { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.rt-film', start: 'top bottom', end: 'bottom top', scrub: true } })
    gsap.fromTo('.rt-film', { clipPath: 'inset(9% 7% 9% 7%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.rt-film', start: 'top 90%', end: 'top 15%', scrub: true } })
    gsap.fromTo('.rt-bed', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'power4.inOut', scrollTrigger: { trigger: '.rt-row', start: 'top 72%' } })
    gsap.fromTo('.rt-bed img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: root.querySelector('.rt-row'), start: 'top bottom', end: 'bottom top', scrub: true } })
  })
  return (
    <section id="rentals" ref={ref} className="rentals">
      <div className="wrap rt-head"><Head lines={['Find a Space That', 'Feels Like Home.']} /><p>Studios to family flats, furnished or bare. Tell us the area, the budget and the date you need to move, and we will come back with places that match all three.</p></div>
      <div className="rt-film"><Clip slot="rental" poster="rental" alt="A bright furnished city apartment with a balcony, concept visual" /></div>
      <div className="wrap rt-row">
        <div className="rt-bed"><Pic name="bedroom" alt="A calm bedroom in morning light, concept visual" sizes="(max-width:820px) 100vw, 58vw" /></div>
        <div className="rt-two">
          <div><h3>Looking for a home</h3><p>You see a short list, not a long one. We set the viewings, explain the agreement and stay with you until the keys are in your hand.</p><Btn solid onClick={() => enquire({ need: 'Rent a home', kind: 'Apartment' })}>Find me a rental</Btn></div>
          <div><h3>Letting your property</h3><p>We prepare the home, list it and introduce tenants. If it needs work first, our renovation team is the same team.</p><Btn onClick={() => enquire({ need: 'Let out my property', kind: 'Apartment' })}>Let my property</Btn></div>
        </div>
      </div>
    </section>
  )
}

import { gsap } from '../lib/motion'
import { useScene } from '../lib/hooks'
import { Head } from '../components/ui'

const WHY = [
  ['Quality Construction', 'Sound structure and tidy detailing first. The finishes only look good if what is behind them is right.'],
  ['Thoughtful Design', 'Every wall, window and socket has a reason, and we can tell you what it is.'],
  ['Reliable Service', 'One point of contact from the first call to the handover, and a straight answer when something changes.'],
  ['Customer Satisfaction', 'The work is finished when you say it is, not when we do.'],
]
/* Four faces that stack into one block as you scroll. */
export default function Why() {
  const ref = useScene(() => {
    gsap.fromTo('.wy-face', { x: i => [-90, 70, -60, 100][i], rotate: i => [-3, 2.4, -1.8, 3][i] }, { x: 0, rotate: 0, ease: 'power2.out', stagger: .1, scrollTrigger: { trigger: '.wy-grid', start: 'top 95%', end: 'top 25%', scrub: .8 } })
  })
  return (
    <section id="why" ref={ref} className="why">
      <div className="wrap"><Head lines={['Why people build', 'with us']} />
        <div className="wy-grid">{WHY.map(([h, t]) => <div className="wy-face" key={h}><h3>{h}</h3><p>{t}</p></div>)}</div></div>
    </section>
  )
}

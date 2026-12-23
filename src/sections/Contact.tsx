import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { SITE, mail, maps, wa } from '../lib/site'
import { goTo, gsap, isMobile, reduced } from '../lib/motion'
import { bindCanvas } from '../lib/frames'
import { Btn, Logo, go } from '../components/ui'

type Prefill = { need?: string; kind?: string; note?: string }
let push: ((p: Prefill) => void) | null = null
/** Any button on the page can open the enquiry form with fields already chosen. */
export function enquire(p: Prefill) { push?.(p); goTo('enquire') }

const NEEDS = ['Buy a property', 'Sell my property', 'Rent a home', 'Let out my property', 'Interior design', 'Renovate a home', 'Renovate a commercial space', 'Build a home', 'Build a commercial building', 'Structural works']
const KINDS = ['Residential villa', 'Apartment', 'Commercial property', 'Office or shop', 'Whole home', 'One room', 'Plot of land']
const BUDGET = ['Not sure yet', 'Rent: under ₹25,000 a month', 'Rent: ₹25,000 or more a month', 'Under ₹25 lakh', '₹25 lakh to ₹75 lakh', '₹75 lakh to ₹1.5 crore', 'Above ₹1.5 crore']
const blank = { name: '', phone: '', email: '', need: NEEDS[0], kind: KINDS[0], area: '', budget: BUDGET[0], note: '' }
type F = typeof blank
const KEY = 'chemmal-enquiry'

export default function Contact() {
  const root = useRef<HTMLElement>(null), cv = useRef<HTMLCanvasElement>(null), out = useRef<HTMLDivElement>(null)
  const [tab, setTab] = useState<'property' | 'contact'>('property')
  const [f, setF] = useState<F>(() => { try { return { ...blank, ...JSON.parse(sessionStorage.getItem(KEY) || '{}') } } catch { return blank } })
  const [err, setErr] = useState<Partial<F>>({}), [msg, setMsg] = useState(''), [copied, setCopied] = useState('')
  const set = (k: keyof F) => (e: { target: { value: string } }) => { setF(o => ({ ...o, [k]: e.target.value })); setErr(o => ({ ...o, [k]: undefined })); setMsg('') }

  useEffect(() => { push = p => { setTab('property'); setMsg(''); setF(o => ({ ...o, ...p })) }; return () => { push = null } }, [])
  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(f)) } catch { /* private mode */ } }, [f])
  useEffect(() => { if (msg) out.current?.focus() }, [msg])

  // closing shot: the same camera, travelling back out of the house
  useEffect(() => {
    const c = bindCanvas(cv.current!)
    c.set(reduced ? .3 : .78)
    if (reduced) return c.destroy
    const cx = gsap.context(() => {
      const o = { p: .78 }
      gsap.timeline({ scrollTrigger: { trigger: '.ct-run', start: 'top bottom', end: 'bottom bottom', scrub: .8 } })
        .to(o, { p: .16, ease: 'none', duration: 3, onUpdate: () => c.set(o.p) }, 0)
        .fromTo('.ct-title .ln > span', { yPercent: 112 }, { yPercent: 0, duration: .8, stagger: .15, ease: 'power3.out' }, 1.5)
        .fromTo('.ct-cta', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .4 }, 2.4)
    }, root)
    return () => { cx.revert(); c.destroy() }
  }, [])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const bad: Partial<F> = {}
    if (!f.name.trim()) bad.name = 'Please add your name.'
    if (!/^[+\d][\d\s-]{7,15}$/.test(f.phone.trim()) && !/^\S+@\S+\.\S+$/.test(f.email.trim())) bad.phone = 'Add a phone number or an email so we can reply.'
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email.trim())) bad.email = 'This email does not look complete.'
    if (tab === 'contact' && !f.note.trim()) bad.note = 'Write a short message.'
    setErr(bad)
    const first = Object.keys(bad)[0]
    if (first) { document.getElementById('f-' + first)?.focus(); return }
    const L = [`Name: ${f.name}`, f.phone && `Phone: ${f.phone}`, f.email && `Email: ${f.email}`]
    if (tab === 'property') L.push(`I want to: ${f.need}`, `Property: ${f.kind}`, f.area && `Area: ${f.area}`, `Budget: ${f.budget}`)
    if (f.note.trim()) L.push((tab === 'property' ? 'Notes: ' : '\n') + f.note.trim())
    setMsg((tab === 'property' ? 'Property enquiry' : 'Message') + ' for Chemmal Cubes\n\n' + L.filter(Boolean).join('\n'))
  }
  const copy = async () => { try { await navigator.clipboard.writeText(msg); setCopied('Copied') } catch { setCopied('Select the text above to copy it') } }
  const field = (k: keyof F, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="fd"><label htmlFor={'f-' + k}>{label}</label><input id={'f-' + k} name={k} value={f[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? 'e-' + k : undefined} {...props} />{err[k] && <p className="er" id={'e-' + k}>{err[k]}</p>}</div>
  )
  const pick = (k: keyof F, label: string, opts: string[]) => (
    <div className="fd"><label htmlFor={'f-' + k}>{label}</label><select id={'f-' + k} name={k} value={f[k]} onChange={set(k)}>{opts.map(o => <option key={o}>{o}</option>)}</select></div>
  )
  return (
    <section id="contact" data-land={isMobile ? 1 : 1.5} ref={root} className="contact">
      <div className="ct-run"><div className="ct-pin">
        <canvas ref={cv} className="fill h-full w-full" aria-hidden="true" /><div className="ct-shade fill" />
        <div className="wrap ct-title"><h2><span className="ln"><span>LET'S BUILD SOMETHING </span></span><span className="ln"><span>EXTRAORDINARY.</span></span></h2><div className="ct-cta"><Btn to="enquire" solid>Discuss Your Project</Btn></div></div>
      </div></div>
      <div id="enquire" className="wrap ct-grid">
        <div className="ct-side">
          <h3>Talk to us</h3>
          <p>Tell us a little and we will reply with next steps.</p>
          <ul>
            <li><span>Email</span><a href={mail('Enquiry from the website')}>{SITE.email}</a></li>
            <li><span>WhatsApp</span><a href={wa('Hello Chemmal Cubes, I would like to know more.')} target="_blank" rel="noopener">Start a chat</a></li>
            <li><span>Instagram</span><a href={`https://www.instagram.com/${SITE.instagram}/`} target="_blank" rel="noopener">@{SITE.instagram}</a></li>
            <li><span>Visit</span><a href={maps} target="_blank" rel="noopener">{SITE.address}</a></li>
          </ul>
        </div>
        <form className="ct-form" onSubmit={submit} noValidate>
          <div className="tabs" role="group" aria-label="Type of message">
            {([['property', 'Property enquiry'], ['contact', 'General message']] as const).map(([k, n]) => <button type="button" key={k} aria-pressed={tab === k} onClick={() => { setTab(k); setMsg(''); setErr({}) }}>{n}</button>)}
          </div>
          <div className="fg">
            {field('name', 'Your name', { autoComplete: 'name' })}{field('phone', 'Phone', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' })}
            {field('email', tab === 'property' ? 'Email (optional)' : 'Email', { type: 'email', autoComplete: 'email' })}
            {tab === 'property' && <>{pick('need', 'I want to', NEEDS)}{pick('kind', 'Type of property', KINDS)}{field('area', 'Preferred area', { placeholder: 'Pallavaram, Tambaram, OMR' })}{pick('budget', 'Budget', BUDGET)}</>}
            <div className="fd wide"><label htmlFor="f-note">{tab === 'property' ? 'Anything else (optional)' : 'Message'}</label><textarea id="f-note" name="note" rows={4} value={f.note} onChange={set('note')} aria-invalid={!!err.note} />{err.note && <p className="er">{err.note}</p>}</div>
          </div>
          <button type="submit" className="btn btn-solid"><span>{tab === 'property' ? 'Prepare my enquiry' : 'Prepare my message'}</span></button>
          <AnimatePresence>{msg && (
            <m.div ref={out} tabIndex={-1} className="ct-out" role="status" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
              <p><strong>Your message is ready. Choose how to send it.</strong></p><pre>{msg}</pre>
              <div className="flex flex-wrap gap-3"><Btn solid href={wa(msg)}>Send on WhatsApp</Btn><Btn href={mail(msg.split('\n')[0], msg)}>Send by email</Btn><Btn onClick={copy}>{copied || 'Copy text'}</Btn></div>
              <p className="note">If your email app does not open, copy the text and send it to {SITE.email}.</p>
            </m.div>)}</AnimatePresence>
        </form>
      </div>
      <footer className="wrap foot">
        <a href="#home" onClick={go('home')} className="brand"><Logo className="h-9 w-auto" /><span>CHEMMAL CUBES</span></a>
        <p>{SITE.address}<br />{SITE.website}</p>
        <p>All building and room images on this site are concept visuals.<br /><a href="./credits.txt" target="_blank" rel="noopener">3D model credits</a></p>
      </footer>
    </section>
  )
}

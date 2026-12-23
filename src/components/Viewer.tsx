import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import type { Item } from '../lib/site'
import { lockScroll } from '../lib/motion'
import { Btn, Pic } from './ui'
import { enquire } from '../sections/Contact'

let show: ((v: { list: Item[]; i: number }) => void) | null = null
/** Open the full-screen viewer on item i of a list. */
export const view = (list: Item[], i: number) => show?.({ list, i })

function Detail({ p, close, step }: { p: Item; close: () => void; step: (n: number) => void }) {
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
      <div className="pj-bar"><span>{p.place ? 'Sample project' : p.category}</span><button type="button" onClick={close}>Close</button></div>
      <m.div key={p.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .6 }}>
        <div className="pj-big"><Pic name={p.img} alt={p.title + ', concept visual'} eager /></div>
        <div className="wrap pj-info">
          <div><h2>{p.title}</h2><p className="pj-meta">{p.place ? `${p.category}, ${p.place}` : p.category === p.title ? p.short : p.category}</p></div>
          <div><p className="pj-long">{p.long}</p><dl>{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <p className="note">This is a concept visual made for this website. It is not a completed Chemmal Cubes project.</p></div>
        </div>
        {p.more && <div className="wrap pj-more">{p.more.map(k => <Pic key={k} name={k} alt={p.title + ', another view'} />)}</div>}
        <div className="wrap pj-foot"><Btn solid onClick={() => { close(); setTimeout(() => enquire({ need: p.need, ...(p.kind ? { kind: p.kind } : {}), note: `I am interested in "${p.title}". ` }), 60) }}>Discuss Your Project</Btn><div className="flex gap-3"><Btn onClick={() => step(-1)}>Previous</Btn><Btn onClick={() => step(1)}>Next</Btn></div></div>
      </m.div>
    </m.div>
  )
}

export default function Viewer() {
  const [v, setV] = useState<{ list: Item[]; i: number } | null>(null)
  useEffect(() => { show = setV; return () => { show = null } }, [])
  const step = (n: number) => setV(c => c && { ...c, i: (c.i + n + c.list.length) % c.list.length })
  return <AnimatePresence>{v && <Detail p={v.list[v.i]} close={() => setV(null)} step={step} />}</AnimatePresence>
}

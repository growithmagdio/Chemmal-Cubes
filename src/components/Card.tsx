import type { Item } from '../lib/site'
import { Pic } from './ui'
import { view } from './Viewer'

/** Image card that opens the viewer. `label` is the heading, `sub` a quieter second line. */
export default function Card({ list, i, label, sub, sizes }: { list: Item[]; i: number; label: string; sub?: string; sizes: string }) {
  const p = list[i]
  return (
    <button type="button" className="card" onClick={() => view(list, i)}>
      <span className="card-pic"><Pic name={p.img} alt="" sizes={sizes} /></span>
      <span className="card-t"><strong>{label}</strong>{sub && <em>{sub}</em>}<span>{p.short}</span><b>Explore Project</b></span>
    </button>
  )
}

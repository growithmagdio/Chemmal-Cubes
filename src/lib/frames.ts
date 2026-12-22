import { asset, isMobile } from './motion'

/** The villa fly-through: rendered frames, drawn to <canvas> by scroll position.
 *  Files stay compressed in memory (about 1 MB on phones). Only the frames around
 *  the camera are decoded, off the main thread, so scrolling never waits for one. */
export const COUNT = isMobile ? 49 : 97
const dir = isMobile ? 'm' : 'd'
const AHEAD = isMobile ? 6 : 9
const blobs: (Blob | undefined)[] = []
const bmp = new Map<number, ImageBitmap>()
const busy = new Set<number>()
const subs = new Set<() => void>()
let started = false, focus = 0

/** Data saver or a 2G/3G connection: fewer frames, no opening film. */
export const saver = () => { const c = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection; return !!c && (!!c.saveData || /2g|3g/.test(c.effectiveType || '')) }

const keep = (i: number) => i % 12 === 0 || Math.abs(i - focus) <= AHEAD + 2
async function decode(i: number) {
  const b = blobs[i]
  if (!b || bmp.has(i) || busy.has(i)) return
  busy.add(i)
  try {
    const m = await createImageBitmap(b)
    if (keep(i)) { bmp.set(i, m); subs.forEach(f => f()) } else m.close()
  } catch { /* skip a damaged frame */ }
  busy.delete(i)
}
function around() {
  for (const [i, m] of bmp) if (!keep(i)) { m.close(); bmp.delete(i) }
  for (let d = 0; d <= AHEAD && busy.size < 4; d++) { void decode(focus + d); if (d) void decode(focus - d) }
}
async function load(i: number) {
  if (blobs[i]) return
  try {
    const r = await fetch(asset(`seq/${dir}${String(i).padStart(3, '0')}.webp`))
    if (r.ok) blobs[i] = await r.blob()
  } catch { return }
  if (keep(i)) await decode(i)
}
export async function loadFrames(onFirst?: () => void) {
  if (started) return onFirst?.()
  started = true
  await load(0)
  onFirst?.()
  const order: number[] = []
  for (const step of saver() ? [12, 6, 3] : [12, 6, 3, 1]) for (let i = 0; i < COUNT; i += step) if (i && !order.includes(i)) order.push(i)
  const run = (list: number[], n: number) => Promise.all(Array.from({ length: n }, async () => { while (list.length) await load(list.shift()!) }))
  await run(order.splice(0, Math.ceil(COUNT / 3)), isMobile ? 4 : 6)
  await new Promise<void>(r => 'requestIdleCallback' in window ? requestIdleCallback(() => r(), { timeout: 1200 }) : setTimeout(r, 300))
  await run(order, isMobile ? 3 : 6)
  around()
}
const nearest = (i: number) => {
  for (let d = 0; d < COUNT; d++) { if (bmp.has(i - d)) return i - d; if (bmp.has(i + d)) return i + d }
  return -1
}
/** Binds a canvas; returns a setter taking a 0..1 position in the sequence. */
export function bindCanvas(cv: HTMLCanvasElement) {
  const cx = cv.getContext('2d', { alpha: false })!
  let want = 0, key = '', seen = false
  const draw = () => {
    if (!seen) return
    const i = nearest(want), k = i + ':' + cv.width + ':' + cv.height
    if (i < 0 || k === key) return
    key = k
    const im = bmp.get(i)!, s = Math.max(cv.width / im.width, cv.height / im.height), w = im.width * s, h = im.height * s
    cx.drawImage(im, (cv.width - w) / 2, (cv.height - h) / 2, w, h)
  }
  // no larger than the source frames: the GPU does the final scaling
  const size = () => {
    const H = cv.clientHeight, W = cv.clientWidth
    if (!H || !W) return
    const d = Math.min(devicePixelRatio || 1, isMobile ? Math.max(1, 1000 / H) : 1.5)
    const w = Math.round(W * d), h = Math.round(H * d)
    if (w !== cv.width || h !== cv.height) { cv.width = w; cv.height = h; key = ''; draw() }
  }
  const ro = new ResizeObserver(size); ro.observe(cv); size()
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { focus = want; around(); draw() } }, { rootMargin: '40% 0px' }); io.observe(cv)
  subs.add(draw)
  return {
    set: (p: number) => { const i = Math.round(Math.max(0, Math.min(1, p)) * (COUNT - 1)); if (i === want) return; want = i; if (seen) { focus = i; around(); draw() } },
    destroy: () => { ro.disconnect(); io.disconnect(); subs.delete(draw) },
  }
}

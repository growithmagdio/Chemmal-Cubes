import { asset, isMobile } from './motion'

/** The villa fly-through: rendered frames, drawn to <canvas> by scroll position. */
export const COUNT = isMobile ? 49 : 97
const dir = isMobile ? 'm' : 'd'
const imgs: HTMLImageElement[] = []
const ready: boolean[] = []
const subs = new Set<() => void>()
let started = false
/** Data saver or a 2G/3G connection: fewer frames, no opening film. */
export const saver = () => { const c = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection; return !!c && (!!c.saveData || /2g|3g/.test(c.effectiveType || '')) }

const load = (i: number) => new Promise<void>(res => {
  if (imgs[i]) return res()
  const im = new Image()
  imgs[i] = im
  im.decoding = 'async'
  // decode off the main thread before it is ever drawn: no hitch while scrolling
  im.onload = () => im.decode().catch(() => {}).then(() => { ready[i] = true; subs.forEach(f => f()); res() })
  im.onerror = () => res()
  im.src = asset(`seq/${dir}${String(i).padStart(3, '0')}.webp`)
})
/** Coarse frames first, so scrubbing works at once and then sharpens. */
export async function loadFrames(onFirst?: () => void) {
  if (started) return
  started = true
  const order: number[] = []
  const slow = saver()
  for (const step of slow ? [16, 8, 4] : [16, 8, 4, 2, 1]) for (let i = 0; i < COUNT; i += step) if (!order.includes(i)) order.push(i)
  // 1. the very first frame, so the page can appear
  await load(order.shift()!)
  onFirst?.()
  // 2. a coarse set across the whole shot, so scrubbing works straight away
  const coarse = order.splice(0, Math.ceil(COUNT / 4))
  const run = (list: number[], n: number) => Promise.all(Array.from({ length: n }, async () => { while (list.length) await load(list.shift()!) }))
  await run(coarse, isMobile ? 4 : 6)
  // 3. the in-betweens, once the browser is idle
  await new Promise<void>(r => 'requestIdleCallback' in window ? requestIdleCallback(() => r(), { timeout: 1200 }) : setTimeout(r, 300))
  await run(order, isMobile ? 3 : 6)
}
const nearest = (i: number) => {
  for (let d = 0; d < COUNT; d++) { if (ready[i - d]) return i - d; if (ready[i + d]) return i + d }
  return -1
}
/** Binds a canvas; returns a setter taking a 0..1 position in the sequence. */
export function bindCanvas(cv: HTMLCanvasElement) {
  const cx = cv.getContext('2d', { alpha: false })!
  let pos = 0, last = -1, key = ''
  const draw = () => {
    const i = nearest(Math.round(pos * (COUNT - 1)))
    const k = i + ':' + cv.width + ':' + cv.height
    if (i < 0 || (i === last && k === key)) return
    last = i; key = k
    const im = imgs[i], s = Math.max(cv.width / im.naturalWidth, cv.height / im.naturalHeight)
    const w = im.naturalWidth * s, h = im.naturalHeight * s
    cx.imageSmoothingQuality = isMobile ? 'medium' : 'high'
    cx.drawImage(im, (cv.width - w) / 2, (cv.height - h) / 2, w, h)
  }
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, isMobile ? 2 : 1.5)
    const w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d)
    if (w && h && (w !== cv.width || h !== cv.height)) { cv.width = w; cv.height = h; key = ''; draw() }
  }
  const ro = new ResizeObserver(size); ro.observe(cv); size()
  subs.add(draw)
  return { set: (p: number) => { pos = Math.max(0, Math.min(1, p)); draw() }, destroy: () => { ro.disconnect(); subs.delete(draw) } }
}

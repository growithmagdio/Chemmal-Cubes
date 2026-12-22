import { asset, isMobile } from './motion'

/** The villa fly-through: rendered frames, drawn to <canvas> by scroll position. */
export const COUNT = isMobile ? 49 : 97
const dir = isMobile ? 'm' : 'd'
const imgs: HTMLImageElement[] = []
const ready: boolean[] = []
const subs = new Set<() => void>()
let started = false

const load = (i: number) => new Promise<void>(res => {
  if (imgs[i]) return res()
  const im = new Image()
  imgs[i] = im
  im.decoding = 'async'
  im.onload = () => { ready[i] = true; subs.forEach(f => f()); res() }
  im.onerror = () => res()
  im.src = asset(`seq/${dir}${String(i).padStart(3, '0')}.webp`)
})
/** Coarse frames first, so scrubbing works at once and then sharpens. */
export async function loadFrames(onProgress?: (p: number) => void) {
  if (started) return
  started = true
  const order: number[] = []
  for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < COUNT; i += step) if (!order.includes(i)) order.push(i)
  let done = 0
  const first = Math.ceil(COUNT / 8) + 1
  const lane = async () => { while (order.length) { await load(order.shift()!); onProgress?.(Math.min(1, ++done / first)) } }
  await Promise.all(Array.from({ length: 6 }, lane))
}
const nearest = (i: number) => {
  for (let d = 0; d < COUNT; d++) { if (ready[i - d]) return i - d; if (ready[i + d]) return i + d }
  return -1
}
/** Binds a canvas; returns a setter taking a 0..1 position in the sequence. */
export function bindCanvas(cv: HTMLCanvasElement) {
  const cx = cv.getContext('2d')!
  let pos = 0, last = -1, key = ''
  const draw = () => {
    const i = nearest(Math.round(pos * (COUNT - 1)))
    const k = i + ':' + cv.width + ':' + cv.height
    if (i < 0 || (i === last && k === key)) return
    last = i; key = k
    const im = imgs[i], s = Math.max(cv.width / im.naturalWidth, cv.height / im.naturalHeight)
    const w = im.naturalWidth * s, h = im.naturalHeight * s
    cx.imageSmoothingQuality = 'high'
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

import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { isMobile } from '../lib/motion'

/* Live model: six open-fronted cubes, one per service. The active one slides
   out of the stack and lights up. To use a real model instead, load a .glb here. */
type V3 = [number, number, number]
const CUBES: { p: V3; s: V3; out: V3; m: 'stone' | 'cedar' | 'plaster' | 'bronze' }[] = [
  { p: [-1.05, 0, .1], s: [2.5, 1.2, 2.2], out: [-.9, 0, .7], m: 'stone' },
  { p: [1.35, 0, -.1], s: [2.1, 1.2, 1.9], out: [.9, 0, .7], m: 'bronze' },
  { p: [-1.55, 1.24, .35], s: [2.0, 1.2, 2.0], out: [-1, .1, .7], m: 'cedar' },
  { p: [.75, 1.24, .15], s: [2.4, 1.2, 1.9], out: [.7, .1, 1], m: 'plaster' },
  { p: [-.6, 2.48, -.1], s: [2.2, 1.2, 1.7], out: [-.5, .5, .5], m: 'stone' },
  { p: [1.25, 2.48, 0], s: [1.35, 1.2, 1.5], out: [.7, .5, .6], m: 'bronze' },
]
const MAT = {
  stone: { color: '#55504a', roughness: .82, metalness: 0 }, cedar: { color: '#7d5636', roughness: .6, metalness: 0 },
  plaster: { color: '#d9d1c4', roughness: .85, metalness: 0 }, bronze: { color: '#a97a49', roughness: .34, metalness: 1 },
}
/** soft downlight falloff for the back walls */
let washTex: THREE.CanvasTexture | null = null
const wash = () => {
  if (washTex) return washTex
  const c = document.createElement('canvas'); c.width = 128; c.height = 64
  const x = c.getContext('2d')!; x.fillStyle = '#2a2018'; x.fillRect(0, 0, 128, 64)
  for (const px of [24, 64, 104]) { const g = x.createRadialGradient(px, -4, 2, px, 4, 52); g.addColorStop(0, 'rgba(255,240,215,.95)'); g.addColorStop(1, 'rgba(255,220,170,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 64) }
  washTex = new THREE.CanvasTexture(c); washTex.colorSpace = THREE.SRGBColorSpace
  return washTex
}
const damp = THREE.MathUtils.damp

function Env() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const g = new THREE.PMREMGenerator(gl), t = g.fromScene(new RoomEnvironment(), .04).texture
    scene.environment = t; scene.environmentIntensity = .34
    return () => { t.dispose(); g.dispose() }
  }, [])
  return null
}
function Cube({ i, active, pick }: { i: number; active: number; pick: (i: number) => void }) {
  const c = CUBES[i], g = useRef<THREE.Group>(null), glow = useRef<THREE.MeshStandardMaterial>(null), lamp = useRef<THREE.PointLight>(null)
  const [w, h, d] = c.s, t = .09, m = MAT[c.m]
  const walls: [V3, V3][] = [[[w, t, d], [0, h - t / 2, 0]], [[w, t, d], [0, t / 2, 0]], [[t, h - 2 * t, d], [-w / 2 + t / 2, h / 2, 0]], [[t, h - 2 * t, d], [w / 2 - t / 2, h / 2, 0]]]
  const n = Math.round(w / .5)
  useFrame((_, dt) => {
    const on = active === i ? 1 : 0, G = g.current!
    G.position.set(damp(G.position.x, c.p[0] + c.out[0] * on, 4, dt), damp(G.position.y, c.p[1] + c.out[1] * on, 4, dt), damp(G.position.z, c.p[2] + c.out[2] * on, 4, dt))
    glow.current!.emissiveIntensity = damp(glow.current!.emissiveIntensity, on ? 1.25 : .3, 4, dt)
    if (lamp.current) lamp.current.intensity = damp(lamp.current.intensity, on ? 5 : .9, 4, dt)
  })
  return (
    <group ref={g} position={c.p} onClick={e => { e.stopPropagation(); pick(i) }} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}>
      {walls.map(([s, p], k) => <mesh key={k} position={p} castShadow receiveShadow><boxGeometry args={s} /><meshStandardMaterial {...m} /></mesh>)}
      <mesh position={[0, h / 2, -d / 2 + .06]} receiveShadow><boxGeometry args={[w - 2 * t, h - 2 * t, .05]} /><meshStandardMaterial ref={glow} color="#8d7250" emissive="#ffb468" emissiveIntensity={.3} emissiveMap={wash()} roughness={.9} /></mesh>
      <mesh position={[0, t + .012, .0]}><boxGeometry args={[w - 2 * t, .02, d - .1]} /><meshStandardMaterial color="#8c6a48" roughness={.5} /></mesh>
      <mesh position={[-w * .16, t + .13, -d * .12]} castShadow><boxGeometry args={[w * .36, .17, .34]} /><meshStandardMaterial color="#e4dccf" roughness={.95} /></mesh>
      <mesh position={[-w * .16, t + .27, -d * .12 - .14]} castShadow><boxGeometry args={[w * .36, .2, .08]} /><meshStandardMaterial color="#e4dccf" roughness={.95} /></mesh>
      <mesh position={[w * .24, t + .16, -d * .1]} castShadow><cylinderGeometry args={[.16, .1, .3, 24]} /><meshStandardMaterial color="#b98549" metalness={1} roughness={.3} /></mesh>
      <mesh position={[0, h / 2, d / 2 - .34]}><boxGeometry args={[w - 2 * t, h - 2 * t, .012]} /><meshStandardMaterial color="#dfe9ee" transparent opacity={.13} roughness={.03} metalness={0} envMapIntensity={2.2} /></mesh>
      {Array.from({ length: n + 1 }, (_, k) => <mesh key={k} position={[-w / 2 + t + (w - 2 * t) * k / n, h / 2, d / 2 - .34]}><boxGeometry args={[.016, h - 2 * t, .035]} /><meshStandardMaterial color="#15120f" roughness={.4} /></mesh>)}
      {!isMobile && <pointLight ref={lamp} position={[0, h * .72, 0]} color="#ffbd7a" intensity={.9} distance={3} decay={2} />}
    </group>
  )
}
function Model({ active, pick, drag, still }: { still?: boolean; active: number; pick: (i: number) => void; drag: React.RefObject<{ v: number; x: number }> }) {
  const g = useRef<THREE.Group>(null), t = useRef(0)
  useFrame((_, dt) => {
    t.current += dt
    drag.current.v *= Math.pow(.04, dt); drag.current.x += drag.current.v * dt
    g.current!.rotation.y = still ? -.32 : -.42 + (still ? 0 : Math.sin(t.current * .22) * .42 + drag.current.x)
  })
  return <group ref={g} position={[0, -1.75, 0]}>{CUBES.map((_, i) => <Cube key={i} i={i} active={active} pick={pick} />)}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.005, 0]} receiveShadow><circleGeometry args={[3.7, 96]} /><meshStandardMaterial color="#1d1a18" roughness={.42} metalness={.15} /></mesh></group>
}
export default function Cubes3D({ active, pick, live, still }: { still?: boolean; active: number; pick: (i: number) => void; live: boolean }) {
  const drag = useRef({ v: 0, x: 0 }), last = useRef<number | null>(null)
  const cam = useMemo(() => ({ position: [0, 3.1, 12.4] as V3, fov: 33 }), [])
  return (
    <Canvas shadows={isMobile ? false : 'percentage'} dpr={[1, isMobile ? 1.4 : 1.75]} frameloop={live ? 'always' : 'never'} camera={cam} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }} style={{ touchAction: 'pan-y' }}
      onCreated={({ camera }) => camera.lookAt(0, .05, 0)}
      onPointerDown={e => { last.current = e.clientX }} onPointerUp={() => { last.current = null }} onPointerLeave={() => { last.current = null }}
      onPointerMove={e => { if (last.current === null) return; const dx = e.clientX - last.current; last.current = e.clientX; drag.current.x += dx * .006; drag.current.v = dx * .12 }}>
      <Env />
      <directionalLight position={[5, 8, 6]} intensity={2.1} color="#ffe2bf" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-.0004} shadow-normalBias={.02}><orthographicCamera attach="shadow-camera" args={[-6, 6, 6, -6, 1, 24]} /></directionalLight>
      <directionalLight position={[-7, 3, -4]} intensity={1.1} color="#8ea2c8" />
      <Model still={still} active={active} pick={pick} drag={drag} />
    </Canvas>
  )
}

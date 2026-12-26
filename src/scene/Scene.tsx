// Scène adaptée de sen-3d-resume (Sen Zheng, licence MIT) : même fond dégradé, mêmes lumières,
// même logique de défilement et de flou. Le personnage et les mouvements de caméra sont propres à ce site.
import { useEffect, useMemo, useRef, type MutableRefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom, DepthOfField, SMAA } from '@react-three/postprocessing'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import * as THREE from 'three'
import { VUES, type Vue } from './vues'
import type { Personnage } from './Personnage'

const N = VUES.length - 4 // nombre d'étapes du parcours
const NODE_LINE = 0.3 // une étape est « atteinte » quand son titre passe à 30 % du haut de l'écran

function GradientBackground() {
  const uniforms = useMemo(() => ({ uTop: { value: new THREE.Color('#6f906f') }, uBottom: { value: new THREE.Color('#dbd3b5') }, uSteep: { value: 1.4 } }), [])
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ camera }) => ref.current?.position.copy(camera.position))
  return (
    <mesh ref={ref} scale={60}>
      <sphereGeometry args={[1, 32, 32]} />
      <shaderMaterial
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`varying vec3 vDir;void main(){vDir=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`}
        fragmentShader={`uniform vec3 uTop;uniform vec3 uBottom;uniform float uSteep;varying vec3 vDir;void main(){float t=clamp(vDir.y*uSteep*0.5+0.5,0.0,1.0);gl_FragColor=vec4(mix(uBottom,uTop,t),1.0);}`}
      />
    </mesh>
  )
}

function Lights() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const p = new THREE.PMREMGenerator(gl), t = p.fromScene(new RoomEnvironment(), 0.04)
    scene.environment = t.texture; scene.environmentIntensity = 0.5
    return () => { scene.environment = null; t.dispose(); p.dispose() }
  }, [gl, scene])
  return (
    <>
      <hemisphereLight args={['#ffffff', '#404040', 0.9]} />
      <directionalLight position={[5, 8, 7]} intensity={2.5} color="#ffd9c6" castShadow shadow-mapSize={[2048, 2048]} shadow-radius={6} shadow-normalBias={0.03} shadow-bias={-0.0004}>
        <orthographicCamera attach="shadow-camera" args={[-4, 4, 4, -7, 0.1, 30]} />
      </directionalLight>
      <directionalLight position={[-6, 4, -5]} intensity={2.3} color="#9fc6ff" />
    </>
  )
}

const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
/** pause autour de chaque étape, passage rapide entre les deux */
const dwell = (t: number) => { const d = 0.35; return t < d ? 0 : t > 1 - d ? 1 : THREE.MathUtils.smoothstep((t - d) / (1 - 2 * d), 0, 1) }

/** position continue : 0 accueil, 1…N étapes, N+1 entrée de la galerie, N+2 et N+3 galerie */
function lirePosition() {
  const ih = innerHeight
  const g = document.querySelector('.wk-gallery')?.getBoundingClientRect()
  if (g && g.top < ih) return g.top > 0 ? N + cl(1 - g.top / ih, 0, 1) : N + 1 + cl(-g.top / innerWidth, 0, 2)
  const tops = [...document.querySelectorAll('.tl-entry')].map((e) => e.getBoundingClientRect().top - ih * NODE_LINE)
  if (!tops.length) return 0
  if (tops[0] >= 0) return dwell(cl(scrollY / Math.max(1, tops[0] + scrollY), 0, 1))
  for (let i = 0; i < tops.length - 1; i++) if (tops[i + 1] >= 0) return 1 + i + dwell(-tops[i] / Math.max(1, tops[i + 1] - tops[i]))
  return N
}

function Sujet({ perso, focus, flou }: { perso: Personnage; focus: MutableRefObject<THREE.Vector3>; flou: MutableRefObject<{ b: number; r: number }> }) {
  const p = useRef(0), etape = useRef(-1), souris = useRef({ x: 0, y: 0, sx: 0, sy: 0 })
  useEffect(() => {
    const f = (e: PointerEvent) => {
      souris.current.x = (e.clientX / innerWidth) * 2 - 1; souris.current.y = -((e.clientY / innerHeight) * 2 - 1)
      perso.regarder(souris.current.x * 1.2, -souris.current.y - 0.1)
    }
    addEventListener('pointermove', f, { passive: true })
    return () => removeEventListener('pointermove', f)
  }, [perso])
  const v = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ camera, size, clock }, dt0) => {
    const dt = Math.min(dt0, 0.05), cible = lirePosition()
    p.current += (cible - p.current) * (perso.calme ? 1 : 1 - Math.pow(cible > N ? 0.002 : 0.06, dt))
    const i = Math.min(Math.floor(p.current), VUES.length - 2), t = p.current - i, a = VUES[i], b = VUES[i + 1]
    const m = (k: keyof Vue) => THREE.MathUtils.lerp(a[k] as number, b[k] as number, t)
    const mobile = size.width <= 640
    const recul = Math.sin(t * Math.PI) * Math.min(2.2, Math.abs(b.angle - a.angle) / 60)
    const ang = THREE.MathUtils.degToRad(m('angle')), d = (m('dist') + recul) * (mobile ? 1.2 : Math.max(1, 1.45 / (size.width / size.height)))
    const s = souris.current, k = 1 - Math.pow(0.1, dt)
    s.sx += (s.x - s.sx) * k; s.sy += (s.y - s.sy) * k
    const para = mobile || perso.calme ? 0 : THREE.MathUtils.degToRad(4)
    focus.current.set(m('cx'), m('cy'), m('cz'))
    const haut = m('y') - m('cy')
    v.set(Math.sin(ang - s.sx * para) * d, haut + s.sy * para * d * 0.6, Math.cos(ang - s.sx * para) * d)
    camera.position.copy(focus.current).add(v); camera.lookAt(focus.current)
    const c = camera as THREE.PerspectiveCamera
    c.setViewOffset(size.width, size.height, -(mobile ? 0 : m('dx')) * size.width, mobile ? -0.25 * size.height * cl(p.current, 0, 1) * cl(N + 1 - p.current, 0, 1) : 0, size.width, size.height)
    flou.current.b = m('flou'); flou.current.r = m('net')
    const e = Math.round(p.current)
    if (e !== etape.current) { etape.current = e; if (VUES[e].photo && !perso.calme) perso.prendrePhoto() }
    perso.image(clock.elapsedTime, dt)
  })
  return <primitive object={perso.groupe} />
}

function Post({ focus, flou }: { focus: MutableRefObject<THREE.Vector3>; flou: MutableRefObject<{ b: number; r: number }> }) {
  const ref = useRef<any>(null)
  useFrame(() => {
    const e = ref.current
    if (!e) return
    e.target?.copy(focus.current); e.bokehScale = flou.current.b
    if (e.cocMaterial) e.cocMaterial.focusRange = flou.current.r
  })
  return (
    <EffectComposer multisampling={0} stencilBuffer={false} depthBuffer>
      <DepthOfField ref={ref} target={[0, 0, 0]} worldFocusRange={2} bokehScale={4} height={480} />
      <Bloom mipmapBlur intensity={0.45} luminanceThreshold={0.85} luminanceSmoothing={0.3} />
      <SMAA />
    </EffectComposer>
  )
}

export default function Scene({ perso }: { perso: Personnage }) {
  const focus = useRef(new THREE.Vector3(0, -1.75, 0)), flou = useRef({ b: 3, r: 4 })
  return (
    <>
      <GradientBackground />
      <Lights />
      <Sujet perso={perso} focus={focus} flou={flou} />
      <Post focus={focus} flou={flou} />
    </>
  )
}

// Le personnage 3D : chargement du modèle, matières, animations (respiration, clignement,
// regard, photo avec flash). La caméra et les lumières sont dans Scene.tsx.
import * as T from 'three'
import META from './modele.json'

const D = META as any
// couleur, rugosité, métal
const M: Record<string, [string, number, number?]> = {
  peau: ['#a5674a', 0.52], locks: ['#2a2024', 0.78], rouge: ['#d8342f', 0.85], rouge2: ['#b8323f', 0.7],
  jaune: ['#ecbc3c', 0.85], vert: ['#1f7a55', 0.85], noir: ['#231f27', 0.85], casq: ['#24252e', 0.72],
  pull: ['#2a4070', 0.92], pullF: ['#263a68', 0.92], tel: ['#1c1d24', 0.32], gris: ['#a9aebb', 0.35, 0.3],
  trait: ['#120c10', 0.5], or: ['#d9bd78', 0.35, 0.8], metal: ['#dfe4ec', 0.22, 0.9], boite: ['#e9dcc4', 0.7],
  verre: ['#22305a', 0.08], blanc: ['#ffffff', 0.4], creme: ['#fff3cf', 0.4],
}
const cl = (v: number, a = -1, b = 1) => Math.max(a, Math.min(b, v))
const sm = (t: number) => ((t = cl(t, 0, 1)), t * t * (3 - 2 * t))

export class Personnage {
  readonly groupe = new T.Group()
  private G: Record<string, T.Group> = {}
  private I: Record<string, HTMLImageElement> = {}
  private fc = document.createElement('canvas')
  private ft: T.CanvasTexture
  private eclat!: T.Sprite
  private cle = ''
  private raf = 0
  private last = 0
  private tx = 0; private ty = 0; private x = 0; private y = 0
  private lx = 0; private lv = 0; private vu = -1e9; private now = 0
  private photo = -99; private clin = 1.2; private gx = 0; private gy = 0; private ng = 0
  calme = matchMedia('(prefers-reduced-motion: reduce)').matches

  constructor() {
    this.fc.width = D.w; this.fc.height = D.h
    this.ft = this.tex(this.fc)
  }

  private tex(src: any) {
    const t = new T.Texture(src)
    t.anisotropy = 8; t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true
    return t as T.CanvasTexture
  }
  private matiere(k: string) {
    const [c, r, m = 0] = M[k]
    return new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m, side: /casq|rouge2|pullF/.test(k) ? T.DoubleSide : T.FrontSide })
  }
  /** vinyle verni ; effet holographique pour le sceau du hackathon */
  private sticker(k: string) {
    const holo = k === 'st_hackathon'
    return new T.MeshPhysicalMaterial({
      map: this.tex(this.I[k]), transparent: true, roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.22,
      iridescence: holo ? 1 : 0, iridescenceIOR: 1.8, iridescenceThicknessRange: [180, 620], metalness: holo ? 0.25 : 0,
      depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    })
  }
  private decal(map: T.Texture) {
    return new T.MeshStandardMaterial({ map, transparent: true, roughness: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
  }

  async charger(base: string, progres?: (v: number) => void) {
    const total = D.tex.length + 1
    let ok = 0
    const pas = () => progres?.(++ok / total)
    const local: string | undefined = (window as any).__MODELE_B64__ // aperçu sans serveur de fichiers binaires
    const bin = local ? Promise.resolve(Uint8Array.from(atob(local), (c) => c.charCodeAt(0)).buffer).then((b) => (pas(), b)) : fetch(base + 'mac.bin').then((r) => { if (!r.ok) throw new Error('modèle introuvable'); return r.arrayBuffer() }).then((b) => (pas(), b))
    await Promise.all(D.tex.map(async (k: string) => {
      const i = new Image(); i.src = `${base}${k}.webp`; await i.decode(); this.I[k] = i; pas()
    }))
    this.monter(await bin)
  }

  private monter(raw: ArrayBuffer) {
    const grp = (k: string, p: string | null, o: [number, number, number]) => {
      const g = new T.Group(); g.position.set(...o); g.userData.o = o; (p ? this.G[p] : this.groupe).add(g); this.G[k] = g
    }
    grp('base', null, [0, 0, 0]); grp('corps', 'base', [0, -4.75, -0.2]); grp('tete', 'base', [0, -1.35, -0.2])
    grp('bras', 'base', [0, -2.3, -0.2]); grp('locksG', 'tete', [-0.8, -0.05, -0.3]); grp('locksD', 'tete', [0.8, -0.05, -0.3])
    const org = (k: string) => { const v = new T.Vector3(); for (let g: any = this.G[k]; g && g.userData.o; g = g.parent) v.add(new T.Vector3(...g.userData.o)); return v }
    const mats: Record<string, T.Material> = {}
    for (const m of D.m) {
      const q = new Uint16Array(raw, m.p, m.c * 4), o = org(m.g), P = new Float32Array(m.c * 3)
      for (let i = 0; i < m.c; i++) for (let j = 0; j < 3; j++) P[i * 3 + j] = (q[i * 4 + j] / 65535) * m.s + m.lo[j] - o.getComponent(j)
      const g = new T.BufferGeometry()
      g.setAttribute('position', new T.BufferAttribute(P, 3))
      g.setAttribute('normal', new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Int8Array(raw, m.nn, m.c * 4), 4), 3, 0, true))
      g.setIndex(new T.BufferAttribute(new Uint16Array(raw, m.f, m.i), 1))
      if (m.uv >= 0) g.setAttribute('uv', new T.BufferAttribute(new Float32Array(raw, m.uv, m.c * 2), 2))
      const mat = m.uv >= 0 ? m.m.startsWith('st_') ? this.sticker(m.m) : this.decal(m.m === 'visage' ? this.ft : this.tex(this.I[m.m])) : (mats[m.m] ??= this.matiere(m.m))
      const mesh = new T.Mesh(g, mat)
      mesh.receiveShadow = true; mesh.castShadow = m.uv < 0
      if (m.uv >= 0) mesh.renderOrder = 2
      this.G[m.g].add(mesh)
    }
    // éclat du flash
    const e = document.createElement('canvas'); e.width = e.height = 256
    const c = e.getContext('2d')!; c.translate(128, 128)
    const r = c.createRadialGradient(0, 0, 0, 0, 0, 110); r.addColorStop(0, '#fff'); r.addColorStop(0.3, 'rgba(255,246,207,.8)'); r.addColorStop(1, 'rgba(255,233,160,0)')
    c.fillStyle = r; c.fillRect(-128, -128, 256, 256); c.fillStyle = '#fff'
    for (const [R1, r1, a] of [[126, 11, 0], [62, 8, Math.PI / 4]]) { c.save(); c.rotate(a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r1 : R1; c.lineTo(q * Math.sin((i * Math.PI) / 4), -q * Math.cos((i * Math.PI) / 4)) } c.fill(); c.restore() }
    this.eclat = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(e), transparent: true, depthTest: false }))
    this.eclat.renderOrder = 9; this.eclat.position.set(-0.175, 1.28, 1.65); this.eclat.visible = false; this.G.bras.add(this.eclat)
  }

  private visage(s: { smile: boolean; wink: boolean; shut: boolean; sq: number; gx: number; gy: number }) {
    const k = JSON.stringify(s); if (k === this.cle) return; this.cle = k
    const f = this.fc.getContext('2d')!, d = (n: string) => f.drawImage(this.I[n], 0, 0)
    f.clearRect(0, 0, D.w, D.h); d('traits'); d(s.smile ? 'bouche2' : 'bouche1')
    for (const e of ['G', 'D']) {
      const c: number[][] = D.clip[e], cy = c.reduce((a, p) => a + p[1], 0) / c.length
      if (e === 'D' && s.wink) d('joieD')
      else if (s.shut) d('ferme' + e)
      else {
        f.save(); if (s.sq < 1) { f.translate(0, cy); f.scale(1, s.sq); f.translate(0, -cy) }
        d('blanc' + e); f.save(); f.beginPath(); c.forEach((p) => f.lineTo(p[0], p[1])); f.clip(); f.drawImage(this.I['iris' + e], s.gx, s.gy); f.restore(); d('cils' + e); f.restore()
      }
      f.drawImage(this.I['sourcil' + e], 0, s.smile ? -9 : 0)
    }
    this.ft.needsUpdate = true
  }

  regarder(x: number, y: number) { this.tx = cl(x); this.ty = cl(y); this.vu = performance.now() }
  prendrePhoto() { if (this.now - this.photo > 2.6) this.photo = this.now }
  image(t: number, dt: number) {
    this.now = t
    const calme = this.calme, idle = performance.now() - this.vu > 2500
    if (t > this.ng) { this.ng = t + 1.6 + Math.random() * 2; this.gx = (Math.random() * 2 - 1) * 0.7; this.gy = (Math.random() * 2 - 1) * 0.35 }
    const p = t - this.photo, on = p >= 0 && p < 2.6, up = on ? sm(p / 0.28) * (1 - sm((p - 2.1) / 0.45)) : 0
    const TX = on || calme ? 0 : idle ? this.gx : this.tx, TY = on ? 0.1 : calme ? 0 : idle ? this.gy : this.ty, k = 1 - Math.exp(-dt * 6)
    this.x += (TX - this.x) * k; this.y += (TY - this.y) * k
    const G = this.G, x = this.x, y = this.y, vie = calme ? 0 : 1, br = Math.sin(t * 2.1) * vie, hr = x * 0.34
    G.base.rotation.y = x * 0.08; G.tete.rotation.set(y * 0.14 + br * 0.008 - up * 0.03, hr, -x * 0.05 + Math.sin(t * 1.05) * 0.018 * vie + up * 0.07); G.tete.position.y = -1.35 + br * 0.012
    this.lv += ((hr - this.lx) * 80 - this.lv * 6) * Math.min(dt, 0.03); this.lx += this.lv * Math.min(dt, 0.03)
    const lag = cl((hr - this.lx) * 0.9, -0.28, 0.28)
    for (const [q, s] of [['locksG', 0], ['locksD', 0.8]] as const) G[q].rotation.set(Math.sin(t * 1.6 + s) * 0.03 * vie, 0, lag + Math.sin(t * 1.7 + s) * 0.035 * vie)
    G.corps.scale.set(1 + br * 0.004, 1 + br * 0.004, 1 + br * 0.012)
    G.bras.position.y = -2.3 + br * 0.014 + up * 0.07 - (p > 0.5 && p < 0.62 ? 0.03 : 0); G.bras.rotation.z = Math.sin(t * 1.05) * 0.006 * vie - up * 0.02
    if (t > this.clin + 0.16) this.clin = t + 1.4 + Math.random() * 3
    const c = t > this.clin && !on && vie ? Math.sin(((t - this.clin) / 0.16) * Math.PI) : 0, smile = p > 0.62 && p < 2.6
    this.visage({ smile, wink: p > 0.72 && p < 1.9, shut: c > 0.75, sq: Math.round((1 - 0.75 * c - (smile ? 0.12 : 0)) * 20) / 20, gx: Math.round(x * 19), gy: Math.round(y * 12) })
    const f = (p - 0.5) / 0.55, sp = this.eclat, spm = sp.material as T.SpriteMaterial
    sp.visible = f > 0 && f < 1
    if (sp.visible) { const q = 0.5 + 2.2 * sm(f * 2.4); sp.scale.set(q, q, 1); spm.rotation = f * 0.9; spm.opacity = f < 0.15 ? 1 : 1 - sm((f - 0.15) / 0.85) }
  }
}

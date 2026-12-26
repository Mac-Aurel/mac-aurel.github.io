// Mise en page adaptée de sen-3d-resume (Sen Zheng, licence MIT).
import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import * as THREE from 'three'
import Scene from './scene/Scene'
import { Personnage } from './scene/Personnage'
import NoiseOverlay from './ui/NoiseOverlay'
import Resume from './ui/Resume'
import Works from './ui/Works'
import Secours3D from './ui/Secours3D'
import LoadingScreen from './ui/LoadingScreen'
import { GitHub } from './ui/SocialIcons'
import { COPY, LIENS, type Lang } from './data/i18n'

function Hero({ lang, cueOpacity }: { lang: Lang; cueOpacity: MotionValue<number> }) {
  const { title, cue } = COPY[lang]
  // le texte est net à l'arrivée, puis se dissout sur les 60 premiers % d'écran
  const { scrollY } = useScroll()
  const scrollYProgress = useTransform(scrollY, [0, window.innerHeight * 0.6], [0, 1])
  const blur = useTransform(scrollYProgress, [0, 0.5], ['blur(0px)', 'blur(16px)'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -96])
  const spacing = useTransform(scrollYProgress, [0, 1], ['0.01em', '0.42em'])
  return (
    <section className="hero">
      <motion.div className="about" style={{ filter: blur, opacity }}>
        <div className="about-intro">
          <motion.h1 className="about-title" style={{ y: titleY, letterSpacing: spacing }}>{title.replace('Mac-Aurel', '')}<span className="insecable">Mac-Aurel</span></motion.h1>
        </div>
      </motion.div>
      <motion.div className="scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true">
        <span className="scroll-cue-label">{cue}</span>
        <span className="scroll-cue-track"><span className="scroll-cue-dot" /></span>
      </motion.div>
    </section>
  )
}

export default function App() {
  // anglais par défaut ; ?lang=fr pour un lien direct en français
  const [lang, setLang] = useState<Lang>(() => (new URLSearchParams(location.search).get('lang') === 'fr' ? 'fr' : 'en'))
  const [perso, setPerso] = useState<Personnage | null>(null)
  const [progres, setProgres] = useState(0)
  const [pret, setPret] = useState(false)
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => {
    const p = new Personnage()
    p.charger(`${import.meta.env.BASE_URL}modele/`, setProgres).then(() => setPerso(p)).catch((e) => console.error(e)).finally(() => setTimeout(() => setPret(true), 400))
  }, [])

  const { scrollY } = useScroll()
  const worksRef = useRef(null)
  const { scrollYProgress: worksProgress } = useScroll({ target: worksRef, offset: ['start end', 'start center'] })
  const fogBg = useTransform(worksProgress, [0, 1], ['rgba(8, 11, 18, 0)', 'rgba(8, 11, 18, 0.41)'])
  const scrimOpacity = useTransform(scrollY, [0, 520], [0, 0.4])
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0])
  const vh = window.innerHeight
  const railOpacity = useTransform(scrollY, [vh * 0.5, vh * 1.1], [0, 1])
  const chromeOpacity = useTransform(scrollY, [0, 280], [1, 0])
  const c = COPY[lang]
  return (
    <>
      <LoadingScreen progres={progres} pret={pret} />
      <div className="scene-bg" aria-hidden="true">
        <Secours3D image>
        <Canvas shadows={{ type: THREE.PCFSoftShadowMap }} dpr={[1, 1.5]} camera={{ position: [0, -1, 19], fov: 24, near: 0.5, far: 120 }} gl={{ antialias: false, stencil: false, depth: true, toneMapping: THREE.ACESFilmicToneMapping }}>
          <color attach="background" args={['#0a0e16']} />
          {perso && <Scene perso={perso} />}
        </Canvas>
        </Secours3D>
      </div>
      <motion.div className="scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />
      <motion.div className="hero-gradient" style={{ opacity: chromeOpacity }} aria-hidden="true" />
      <motion.div className="stage-fog" style={{ background: fogBg }} aria-hidden="true" />
      <motion.div className="glass-rail" style={{ opacity: railOpacity }} aria-hidden="true" />

      <nav className="top-nav" aria-label={lang === 'fr' ? 'Liens' : 'Links'}>
        <a href={LIENS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHub /></a>
        <button onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')} aria-label={lang === 'fr' ? 'Read in English' : 'Lire en français'}>{lang === 'fr' ? 'EN' : 'FR'}</button>
      </nav>

      <motion.div className="hero-chrome" style={{ opacity: chromeOpacity }} aria-hidden="true">
        <div className="hero-frame" />
        <span className="hero-mark tl">+</span><span className="hero-mark tr">+</span><span className="hero-mark bl">+</span><span className="hero-mark br">+</span>
        <div className="hero-meta hm-tl"><span className="hm-name">Mac-Aurel Laourou</span></div>
        <div className="hero-meta hm-tr">{c.portfolio}</div>
        <div className="hero-meta hm-right">{c.lieu}</div>
      </motion.div>

      <Secours3D><NoiseOverlay /></Secours3D>
      <main className="content">
        <Hero lang={lang} cueOpacity={cueOpacity} />
        <Resume lang={lang} />
        <Works lang={lang} innerRef={worksRef} />
      </main>
    </>
  )
}

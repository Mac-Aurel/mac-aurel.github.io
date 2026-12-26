import { useEffect, useRef, useState, type Ref } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { PANNEAUX, type Panneau, type Projet } from '../data/projets'
import { fiche } from '../data/fiches'
import { LIENS, type Lang } from '../data/i18n'

const EASE = [0.22, 1, 0.36, 1]
const media = (f: string) => `${import.meta.env.BASE_URL}medias/${f}`
const T = {
  fr: { titre: 'Projets', fermer: 'Fermer', suite: 'Continuer', code: 'Voir le code', contact: 'Contact', contactSous: "Ouvert à un CDI à partir d'octobre 2027", cv: 'Mon CV', telecharger: 'Télécharger', outils: 'Outils', credit: 'Site construit à partir du code libre de' },
  en: { titre: 'Works', fermer: 'Close', suite: 'Keep scrolling', code: 'View the code', contact: 'Contact', contactSous: 'Open to a permanent role from October 2027', cv: 'My CV (French)', telecharger: 'Download', outils: 'Tools', credit: 'Site built on open-source code by' },
}

function Card({ no, titre, sous, image, children }: { no: string; titre: string; sous: string; image: string; children: React.ReactNode }) {
  return (
    <div className="wk-card">
      <div className="wk-card-head">
        <span className="wk-card-no">{no}</span>
        <h3 className="wk-card-title">{titre}</h3>
        <span className="wk-card-tagline">{sous}</span>
      </div>
      <div className="wk-card-cover"><img src={media(image)} alt="" /></div>
      <div className="wk-card-body">{children}</div>
    </div>
  )
}

function Section({ p, no, lang, ouvrir }: { p: Panneau; no: string; lang: Lang; ouvrir: (q: Projet) => void }) {
  return (
    <Card no={no} titre={p.titre[lang]} sous={p.sous[lang]} image={p.image}>
      <ul className="wk-list">
        {p.projets.map((q) => (
          <li className="wk-line" key={q.slug}>
            <button className="wk-line-btn" onClick={() => ouvrir(q)}>
              <span className="wk-line-name">{q.nom[lang]}</span>
              <span className="wk-line-meta"><span className="wk-line-num">{q.meta[lang]}</span></span>
            </button>
          </li>
        ))}
      </ul>
      {p.pied && <div className="wk-foot"><p className="wk-foot-line">{p.pied[lang]}</p></div>}
    </Card>
  )
}

function Contact({ no, lang }: { no: string; lang: Lang }) {
  const t = T[lang]
  const l: [string, string, string, boolean?][] = [
    ['E-mail', LIENS.email, `mailto:${LIENS.email}`],
    ['LinkedIn', 'olade-laourou', LIENS.linkedin],
    ['GitHub', 'Mac-Aurel', LIENS.github],
    [t.cv, t.telecharger, `${import.meta.env.BASE_URL}${LIENS.cv}`, true],
  ]
  return (
    <Card no={no} titre={t.contact} sous={t.contactSous} image="couv-contact.webp">
      <ul className="wk-list">
        {l.map(([nom, val, href, dl]) => (
          <li className="wk-line" key={nom}>
            <a className="wk-line-btn" href={href} {...(dl ? { download: true } : href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
              <span className="wk-line-name">{nom}</span>
              <span className="wk-line-meta"><span className="wk-line-num">{val}</span></span>
            </a>
          </li>
        ))}
      </ul>
      <div className="wk-foot">
        <p className="wk-foot-line">SQL, Python, Power BI, Tableau, Power Platform, PostgreSQL, Databricks, Airflow, Docker</p>
        <p className="wk-foot-line">{t.credit} <a href="https://github.com/dayinji/sen-3d-resume" target="_blank" rel="noreferrer">Sen Zheng</a></p>
      </div>
    </Card>
  )
}

function WorkDetail({ q, lang, onClose }: { q: Projet; lang: Lang; onClose: () => void }) {
  const f = fiche(q.slug, lang), t = T[lang], ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const avant = document.activeElement as HTMLElement | null
    ref.current?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true })
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab') return
      const l = [...ref.current!.querySelectorAll<HTMLElement>('button,a[href],video')], z = l[l.length - 1]
      if (e.shiftKey && document.activeElement === l[0]) { e.preventDefault(); z.focus() } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); l[0].focus() }
    }
    addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; avant?.focus({ preventScroll: true }) }
  }, [])
  return (
    <>
      <motion.div className="wk-detail-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={onClose} />
      <motion.div className="wk-detail" ref={ref} role="dialog" aria-modal="true" aria-labelledby="wk-titre" initial={{ opacity: 0, scale: 0.985, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.99, y: 6 }} transition={{ duration: 0.42, ease: EASE }}>
        <button className="wk-detail-close" onClick={onClose} aria-label={t.fermer}>✕</button>
        {q.image ? (
          <div className="wk-detail-banner"><img src={media(q.image)} alt="" /></div>
        ) : (
          <div className="wk-detail-banner is-ph" aria-hidden="true"><span className="wk-detail-ph-text">{q.nom[lang]}</span></div>
        )}
        <article className="wk-detail-article">
          <header className="wk-detail-head">
            <h3 className="wk-detail-title" id="wk-titre">{q.nom[lang]}</h3>
            <div className="wk-detail-sub">{q.meta[lang]}</div>
            {f.tags.length > 0 && <div className="wk-detail-tags">{f.tags.map((x) => <span key={x} className="wk-badge">{x}</span>)}</div>}
          </header>
          <div className="wk-md">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{f.corps}</ReactMarkdown>
            {q.video && <video src={media(`${q.video}.mp4`)} poster={media(`${q.video}.jpg`)} controls muted loop playsInline preload="none" />}
          </div>
          {q.code && <a className="wk-detail-link" href={q.code} target="_blank" rel="noreferrer">{t.code} <span aria-hidden="true">↗</span></a>}
        </article>
      </motion.div>
    </>
  )
}

export default function Works({ lang, innerRef }: { lang: Lang; innerRef: Ref<HTMLElement> }) {
  const [active, setActive] = useState<Projet | null>(null)
  const galleryRef = useRef<HTMLDivElement>(null), trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: galleryRef, offset: ['start start', 'end end'] })
  const [range, setRange] = useState(0)
  useEffect(() => {
    const el = trackRef.current!
    const measure = () => setRange(Math.max(0, el.scrollWidth - innerWidth))
    measure(); const ro = new ResizeObserver(measure); ro.observe(el); addEventListener('resize', measure)
    return () => { ro.disconnect(); removeEventListener('resize', measure) }
  }, [lang])
  const x = useTransform(scrollYProgress, [0, 1], [0, -range])
  const hintOpacity = useTransform(scrollYProgress, [0.85, 1], [1, 0])
  // au clavier : ramène à l'écran le panneau qui reçoit le focus
  const focus = (e: React.FocusEvent) => {
    const c = (e.target as HTMLElement).closest<HTMLElement>('.wk-card')
    if (!c || innerWidth <= 640 || !(e.target as HTMLElement).matches(':focus-visible')) return
    galleryRef.current!.querySelector('.wk-gallery-sticky')!.scrollLeft = 0
    scrollTo({ top: galleryRef.current!.offsetTop + (galleryRef.current!.offsetParent as HTMLElement).offsetTop + Math.min(range, c.offsetLeft - innerWidth * 0.15) })
  }
  return (
    <section className="works" id="projets" ref={innerRef}>
      <div className="wk-gallery" ref={galleryRef} style={{ height: `calc(100vh + ${range}px)` }}>
        <div className="wk-gallery-sticky">
          <h2 className="wk-gallery-title">{T[lang].titre}</h2>
          <motion.div className="wk-track" ref={trackRef} style={{ x }} onFocus={focus}>
            {PANNEAUX.map((p, i) => <Section key={p.id} p={p} no={`0${i + 1}`} lang={lang} ouvrir={setActive} />)}
            <Contact no={`0${PANNEAUX.length + 1}`} lang={lang} />
          </motion.div>
          <div className="wk-progress" aria-hidden="true"><motion.div className="wk-progress-fill" style={{ scaleX: scrollYProgress }} /></div>
          <motion.span className="wk-hint" style={{ opacity: hintOpacity }} aria-hidden="true">{T[lang].suite}</motion.span>
        </div>
      </div>
      {createPortal(<AnimatePresence>{active && <WorkDetail key={active.slug} q={active} lang={lang} onClose={() => setActive(null)} />}</AnimatePresence>, document.body)}
    </section>
  )
}

import { motion } from 'framer-motion'
import { PARCOURS, type Etape } from '../data/parcours'
import { LIENS, type Lang } from '../data/i18n'
import { GitHub, LinkedIn, Mail } from './SocialIcons'

const EASE = [0.22, 1, 0.36, 1]
const containerV = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } } }
const itemV = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } } }

function Entry({ e, lang, dernier }: { e: Etape; lang: Lang; dernier: boolean }) {
  return (
    <motion.div className="tl-entry" variants={containerV} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-12% 0px -12% 0px' }}>
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>{e.periode[lang]}</motion.div>
        <motion.div className="tl-head" variants={itemV}><h3 className="tl-place">{e.lieu[lang]}</h3></motion.div>
        <motion.div className="tl-role" variants={itemV}>{e.role[lang]}</motion.div>
        {e.points && <motion.ul className="tl-points" variants={itemV}>{e.points[lang].map((p) => <li key={p}>{p}</li>)}</motion.ul>}
        {e.note && <motion.div className="tl-role tl-note" variants={itemV}>{e.note[lang]}</motion.div>}
        {dernier && (
          <motion.div className="tl-logos" variants={itemV}>
            <a className="tl-logo" href={LIENS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><LinkedIn /></a>
            <a className="tl-logo" href={LIENS.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><GitHub /></a>
            <a className="tl-logo" href={`mailto:${LIENS.email}`} aria-label={LIENS.email} title={LIENS.email}><Mail /></a>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: Lang }) {
  return (
    <section className="resume" id="parcours">
      <motion.h2 className="resume-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.7, ease: EASE }}>
        {lang === 'fr' ? 'Parcours' : 'Résumé'}
      </motion.h2>
      <div className="timeline">{PARCOURS.map((e, i) => <Entry key={e.id} e={e} lang={lang} dernier={i === PARCOURS.length - 1} />)}</div>
    </section>
  )
}

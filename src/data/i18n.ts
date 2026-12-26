export type Lang = 'fr' | 'en'
export type Bi = Record<Lang, string>
export type BiListe = Record<Lang, string[]>
export const LIENS = {
  email: 'macaurellaourou@gmail.com',
  linkedin: 'https://www.linkedin.com/in/olade-laourou',
  github: 'https://github.com/Mac-Aurel',
  cv: 'cv/CV_Mac-Aurel_LAOUROU.pdf',
}
export const COPY: Record<Lang, { title: string; cue: string; portfolio: string; lieu: string }> = {
  en: { title: 'About Mac-Aurel', cue: 'Scroll', portfolio: 'Portfolio 2026', lieu: 'Based near Paris' },
  fr: { title: 'À propos de Mac-Aurel', cue: 'Faire défiler', portfolio: 'Portfolio 2026', lieu: 'Basé en Île-de-France' },
}

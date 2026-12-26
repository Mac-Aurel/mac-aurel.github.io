// Fiches projet : src/content/projets/<slug>.<fr|en>.md, avec un petit en-tête « tags: [a, b] ».
import type { Lang } from './i18n'
const fichiers = import.meta.glob('../content/projets/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
export function fiche(slug: string, lang: Lang): { tags: string[]; corps: string } {
  const brut = fichiers[`../content/projets/${slug}.${lang}.md`] ?? ''
  const m = /^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/.exec(brut)
  if (!m) return { tags: [], corps: brut }
  const t = /tags:\s*\[(.*)\]/.exec(m[1])
  return { tags: t ? t[1].split(',').map((s) => s.trim()).filter(Boolean) : [], corps: m[2].trim() }
}

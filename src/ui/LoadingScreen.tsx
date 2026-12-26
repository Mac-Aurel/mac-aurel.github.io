import { useEffect, useState } from 'react'

/** Écran de chargement : un anneau qui suit la progression réelle, puis s'efface. */
export default function LoadingScreen({ progres, pret }: { progres: number; pret: boolean }) {
  const [retire, setRetire] = useState(false)
  useEffect(() => { if (!pret) return; const t = setTimeout(() => setRetire(true), 1000); return () => clearTimeout(t) }, [pret])
  if (retire) return null
  const C = 2 * Math.PI * 34
  return (
    <div className={`loading-screen${pret ? ' is-hidden' : ''}`} role="status" aria-label="Chargement">
      <div className="loading-ring">
        <svg viewBox="0 0 80 80">
          <circle className="lr-track" cx="40" cy="40" r="34" />
          <circle className="lr-arc" cx="40" cy="40" r="34" style={{ strokeDasharray: C, strokeDashoffset: C * (1 - progres) }} />
        </svg>
      </div>
    </div>
  )
}

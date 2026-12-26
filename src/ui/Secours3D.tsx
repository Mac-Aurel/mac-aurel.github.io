import { Component, type ReactNode } from 'react'

function webglDisponible() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

/** Sans WebGL (PC d'entreprise, accélération coupée), une image fixe remplace la scène : le contenu reste lisible. */
export default class Secours3D extends Component<{ children: ReactNode; image?: boolean }, { ko: boolean }> {
  state = { ko: !webglDisponible() }
  static getDerivedStateFromError() {
    return { ko: true }
  }
  render() {
    if (!this.state.ko) return this.props.children
    if (!this.props.image) return null
    return <div className="scene-secours" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}medias/secours.webp)` }} />
  }
}

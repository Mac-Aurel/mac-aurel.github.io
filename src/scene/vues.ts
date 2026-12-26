// Arrêts de caméra : accueil, une vue par étape du parcours (même ordre que src/data/parcours.ts),
// puis la galerie : entrée de dos, retour de face à gauche, et sortie du cadre.
export interface Vue {
  angle: number // degrés autour du personnage (0 = de face)
  dist: number
  y: number // hauteur de la caméra
  cx: number; cy: number; cz: number // point regardé, qui est aussi le point net
  dx: number // position du sujet à l'écran (part de la largeur : 0 = centre, - = gauche)
  flou: number // intensité du flou de profondeur
  net: number // profondeur de la zone nette
  photo?: boolean
}
export const VUES: Vue[] = [
  { angle: 0, dist: 16.6, y: -1.1, cx: 0, cy: -1.42, cz: 0.6, dx: 0, flou: 3, net: 4, photo: true },
  { angle: 206, dist: 5.6, y: 1.3, cx: -0.35, cy: 0.85, cz: -0.8, dx: -0.19, flou: 7, net: 1.1 },
  { angle: 283, dist: 5.4, y: 1.3, cx: -0.75, cy: 0.8, cz: -0.1, dx: -0.19, flou: 7, net: 1.1 },
  { angle: 364, dist: 5.4, y: -0.8, cx: 0.0, cy: -1.15, cz: 1.36, dx: -0.19, flou: 6, net: 1.2, photo: true },
  { angle: 534, dist: 7.2, y: -2.4, cx: 0, cy: -2.75, cz: -0.9, dx: -0.19, flou: 7, net: 1.3 },
  { angle: 440, dist: 5.6, y: -2.3, cx: 1.6, cy: -2.75, cz: 0, dx: -0.19, flou: 7, net: 1.1 },
  { angle: 368, dist: 5.6, y: -2.7, cx: 1.05, cy: -3.35, cz: 1.5, dx: -0.19, flou: 6, net: 1.2 },
  { angle: 540, dist: 15, y: -0.6, cx: 0, cy: -0.9, cz: 0, dx: -0.14, flou: 4, net: 3 },
  { angle: 706, dist: 15, y: -0.6, cx: 0, cy: -0.9, cz: 0, dx: -0.4, flou: 3, net: 4 },
  { angle: 706, dist: 15, y: -0.6, cx: 0, cy: -0.9, cz: 0, dx: -0.95, flou: 3, net: 4 },
]

# Portfolio de Mac-Aurel Laourou

Site en ligne : https://mac-aurel.github.io

Un parcours à explorer en 3D : la caméra tourne autour du personnage pendant le défilement et s'arrête sur un sticker à chaque étape.

React Three Fiber, TypeScript et Vite. Site statique, sans serveur ni clé d'API.

## Lancer le site

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # site prêt à publier dans dist/
```

## Modifier le contenu

| Pour changer | Fichier |
| --- | --- |
| Accroche, liens, outils, contact | `src/data/i18n.ts` |
| Étapes du parcours | `src/data/parcours.ts` |
| Liste des projets | `src/data/projets.ts` |
| Détail d'un projet | `src/content/projets/<slug>.fr.md` et `.en.md` |
| Images et vidéos | `public/medias/` |
| CV | `public/cv/` |
| Arrêts de caméra et flou | `src/scene/vues.ts` |

Pour ajouter une étape au parcours, ajoutez une entrée dans `parcours.ts` **et** une vue au même rang dans `vues.ts`.

## Publier

Chaque envoi sur la branche `main` publie le site sur GitHub Pages (`.github/workflows/deploy.yml`). Dans les réglages du dépôt : Pages, puis Source : GitHub Actions.

## Crédits

La mise en page, la feuille de style, le grain et la mise en scène viennent de [sen-3d-resume](https://github.com/dayinji/sen-3d-resume) de Sen Zheng (licence MIT). Le personnage 3D, les textes, les projets et les images sont ceux de Mac-Aurel Laourou. Polices : Mansalva, Cormorant Upright et Chiron GoRound TC (SIL Open Font License).

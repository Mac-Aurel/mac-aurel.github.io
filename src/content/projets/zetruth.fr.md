---
tags: [Python, API INSEE et Eurostat, Tests et CI]
---

Pendant un débat télévisé, les chiffres s'enchaînent et personne n'a le temps de les vérifier. zetruth cherche à le faire, uniquement à partir de sources officielles comme l'INSEE ou Eurostat.

Mes partis pris :

- **Les chiffres sont comparés par du code**, jamais par un modèle de langage.
- **Six verdicts** au lieu de vrai ou faux, dont « trompeur » et « invérifiable ».
- **Tout est rejouable** : chaque verdict garde la trace de ses sources et de ses règles.
- **La même méthode pour tous**, quel que soit le bord politique.

**Où en est le projet :** la première version travaille hors ligne, sur des transcriptions de débats passés, pour valider la méthode.

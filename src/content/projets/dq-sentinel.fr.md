---
tags: [Python, SAP ECC, API INSEE, Similarité]
---

France Boissons travaille avec des dizaines de milliers de tiers dans SAP. Certains ont fermé, d'autres sont en double ou mal renseignés, et personne ne peut les relire à la main.

J'ai conçu DQ Sentinel, un pipeline de contrôle qualité qui passe en revue **47 000 tiers**. Il les croise avec les données de l'INSEE et calcule un score de similarité pour repérer les fiches douteuses.

**Résultat :** plus de 1 100 entreprises fermées détectées.

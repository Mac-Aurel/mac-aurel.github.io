---
tags: [FastAPI, Node.js, React, PostgreSQL + pgvector, Llama 3.1, Docker]
---

Ohara rassemble des flux d'actualités, résume les articles, vérifie les faits et ajoute du contexte historique tiré de Wikipedia.

L'application est découpée en microservices. La recherche combine similarité sémantique et mots-clés, et le chat cite ses sources ou répond qu'il ne sait pas. Les articles qui racontent la même histoire sont regroupés, ce qui évite de payer plusieurs fois la même vérification.

Projet mené en équipe, dont j'ai écrit la plus grande partie du code. Il tourne en local pour l'instant.

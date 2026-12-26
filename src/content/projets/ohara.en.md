---
tags: [FastAPI, Node.js, React, PostgreSQL + pgvector, Llama 3.1, Docker]
---

Ohara gathers news feeds, summarises articles, checks facts and adds historical context from Wikipedia.

The app is split into microservices. Search combines semantic similarity and keywords, and the chat either cites its sources or says it does not know. Articles covering the same story are grouped, so the same check is never paid for twice.

A team project for which I wrote most of the code. It currently runs locally.

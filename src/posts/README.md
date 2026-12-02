# Articoli del blog

Aggiungi qui un file `.md` per ogni articolo. Vite lo carica automaticamente al build/dev
(non serve toccare codice). Nome file = slug dell'URL (`/blog/nome-file`).

## Frontmatter

```yaml
---
title: "Titolo dell'articolo"
description: "Sommario breve per card e meta description"
date: 2026-12-02
author: "Nome Autore"
tags: ["energia", "transizione-5.0"]
draft: false
---
```

- `draft: true` → visibile solo in `npm run dev`, escluso dalla build di produzione.
- `title`, `description`, `date` sono obbligatori; `author` e `tags` opzionali.
- Corpo in Markdown standard (GFM: tabelle, checklist, link).

## Struttura consigliata

- Apertura con il problema del lettore (non con "In today's...").
- Un H2 per argomento, frasi brevi, dati solo se verificabili.
- Chiusura con una CTA verso l'assessment (`/contatti#prenota`).

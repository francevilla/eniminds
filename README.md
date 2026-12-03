# Numina — React + Vite

Rebrand di [www.eniminds.com](https://www.eniminds.com) costruito con **Node.js, React 19 e Vite 8**.
Nessun WordPress, nessun PHP, nessun page builder: solo componenti React, CSS custom properties e
animazioni di scroll con [Motion](https://motion.dev).

## Avvio

```bash
npm install
npm run dev      # http://localhost:8080 (host 0.0.0.0, pronto per il preview)
npm run build    # build di produzione in dist/
npm run preview  # serve la build
```

## Struttura

```
index.html              # entry HTML (Vite)
vite.config.js           # host 0.0.0.0, porta 8080, allowedHosts per il preview
src/
  main.jsx               # bootstrap React
  App.jsx                # router (react-router-dom v7)
  content.js             # tutti i contenuti/copy in un unico modulo
  styles/numina.css      # design system v2 "Il registro delle misure"
  components/
    Layout.jsx           # header, nav, footer, scroll progress, transizioni pagina
    LeadForm.jsx         # form qualificato (demo, nessun invio)
    motion.jsx           # Reveal, Stagger, Parallax, CountUp (reduced motion aware)
    Dashboard.jsx        # tavole simulate: carico, CER, bolletta (dati demo)
    ui.jsx               # Logo Quota, CheckIcon, CtaBanner, PageHero, Checklist
  pages/                 # Home, Servizi, Metodo, ChiSiamo, Risorse, Contatti, Blog, BlogPost
  posts/                 # articoli in Markdown (frontmatter + corpo): un file = un articolo
  blog.js                # loader dei post (glob import, bozze escluse in produzione)
  components/MarketSection.jsx  # servizi di filiera (produttori, reseller, portfolio, dispacciamento, trading)
  components/RegulatorioSection.jsx  # CACER e Tariffa Chiara con fonti
  demo/                  # demo "Analisi bolletta": dati statici, Rete/Oneri separati, test
  design-system.test.jsx # logo Quota, fix superfici scure, dati dashboard
  css-cascade.test.jsx   # cascata CSS reale: titoli/testi su chiaro e scuro
  a11y-audit.test.jsx    # heading, id, alt, button, ancore
  app-smoke.test.jsx     # route e demo in jsdom
  brandbook.test.js      # token, contrasti AA, asset satellite
  ssr-check.test.jsx     # SSR delle pagine
  design/                # prompt per review OpenDesign (logo, layout, motion, dashboard)
public/
  clone/                 # clone statico del sito originale (HTML/CSS/JS, immutato)
  assets/                # SVG del brand
  llms.txt robots.txt sitemap.xml
```

## Brandbook

La cartella `brandbook/` contiene il brandbook **v2.0** (direzione A "Il registro delle misure",
marchio Quota): `index.html` (consultabile, con stampa/salvataggio PDF), `BRANDBOOK.md`
(piattaforma, voce, lessico, governance),
`tokens.css` / `tokens.json` (design token e contrasti WCAG) e `examples/` (firma email,
slide, report, one-pager). Principi: professionalità, evidence based, ingegneria, dati
scientifici, zero fuffa.

## Animazioni

Le animazioni di scroll vivono in `src/components/motion.jsx` (Motion for React):

- `<Reveal>` — fade/slide all'ingresso nel viewport;
- `<Stagger>` + `<StaggerItem>` — ingresso scaglionato di griglie e card;
- `<Parallax>` — mantenuto per compatibilità, solo su media reali (niente parallax decorativo);
- scroll progress bar e transizioni di pagina in `Layout.jsx`.

Tutte rispettano `prefers-reduced-motion`; le tavole dashboard espongono sempre alternativa testuale o tabella.
Per nuove animazioni: importa da `motion/react` e usa `useScroll`, `useTransform`,
`useSpring`, `whileInView`.

## Demo "Analisi bolletta"

Componente isolato in `src/demo/`, caricato in lazy-load nella pagina Risorse
(`#demo-bolletta`). Solo front-end: dati precaricati, nessun upload reale, nessuna chiamata a
terzi, nessun dato personale. Etichetta **DEMO — dati di esempio** e disclaimer sempre visibili.

- `bollettaData.js`: scenari A/B/C e parametri regolati del brief.
- `bollettaCalc.js`: funzioni pure (fissa, potenza, consumi, gas, delta residenza, esiti).
- `bollettaCalc.test.js`: test unitari (`npm test`) su calcoli, totali e assenza identificativi.
- `BollettaDemo.jsx` + `bolletta-demo.css`: UI accessibile (tab, grafico SVG/CSS, tabella,
  criticità, fonti, glossario, interruttore residente/non residente).

## Blog

Il blog è pronto ma senza articoli: mostra uno stato vuoto curato con CTA verso Risorse e
contatti. Per pubblicare, aggiungi un file `.md` in `src/posts/` (vedi `src/posts/README.md`):
frontmatter con `title`, `description`, `date`, `author`, `tags`, `draft`. Le bozze
(`draft: true`) si vedono solo in `npm run dev`. Rendering Markdown con `react-markdown` +
`remark-gfm`.

## Clone del sito originale

Il clone statico di eniminds.com è servito da `public/clone/` ed è raggiungibile su
`/clone/index.html`. Non è stato convertito in React: resta la fotografia fedele del sito
precedente per confronto.

## Documentazione

- `ANALISI.md` — mappatura sintomo dell'assessment → skill → correzione.
- `Report_Eniminds_CEO_Preliminare.*` e `Pitch_Eniminds_CEO.*` — assessment originale.
- `.agents/skills/*` — skill usate per strategia, copy, CRO, SEO e AI visibility.

## Note

- I moduli (contatti, newsletter) sono dimostrativi: non trasmettono dati.
- Il dominio `www.numina.energy` in sitemap/robots/llms.txt è segnaposto.
- Il nome "Numina" è una proposta creativa: verificare dominio e marchio prima dell'uso reale.

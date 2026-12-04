# Migrazione direzione A — stato

Data: 3 dicembre 2026. Branch: `arena/c291071a-eniminds`.

## Cosa è stato migrato nel sito React

- **Direzione A “Il registro delle misure”**: griglia editoriale 12 colonne, note a margine,
  riferimenti numerati, tipografia display editoriale + sans di sistema + mono tecnica.
- **Marchio Quota** (due riferimenti di misura e punto di lettura): header, footer, favicon,
  asset pubblici, `brandbook/assets/logo.svg` e `logo-on-dark.svg`. Il vecchio marchio a tile
  con N è stato rimosso.
- **Layout editoriale-tecnico** in tutte le pagine: Home, Servizi, Metodo, Chi siamo,
  Risorse, Contatti, Blog e articolo.
- **Tavole dashboard simulate** in `src/components/Dashboard.jsx`:
  - profilo di carico/baseline (SVG animato, con `<title>/<desc>`),
  - flussi energia condivisa (CACER),
  - scomposizione bolletta e tabella atteso/fatturato alimentate da `src/demo/bollettaData.js`.
  Tutte etichettate "Simulazione" / "Demo · dati di esempio".
- **Movimento sobrio**: reveal e stagger con Motion, transizioni route, scroll progress,
  grafici animati una sola volta; `prefers-reduced-motion` rispettato e contenuto statico.
- **Corretto il difetto dei titoli su superfici scure**: regole dedicate per hero e sezioni
  `.dark`, ripristino del testo inchiostro dentro card/tavole/tavole chiare, fix specifici per
  `.step p` (specificità) e `.rule-label` delle hero.

## Brandbook 2.0

- `brandbook/tokens.json` e `tokens.css` versione **2.0.0** con palette, tipografia, griglia,
  raggi 0/3 px, motion, data-viz, logo Quota, changelog e tabella contrasti AA ricalcolata.
- `brandbook/index.html` e `BRANDBOOK.md` aggiornati a v2.0, inclusa la sezione data-viz.
- Esempi satellite riallineati: firma email, slide titolo (con marchio Quota), copertina
  report, one-pager.
- Alias di compatibilità v1 mantenuti in `tokens.css` (`--numina-card`, `--radius`,
  `--leading-body`, ecc.).

## Verifiche

- `npm test`: **67 test superati** (calcoli/dati demo, SSR, accessibilità, cascata CSS,
  brandbook, smoke jsdom delle route e della demo).
- `npm run build`: successo.
- `npm audit --omit=dev`: 0 vulnerabilità.
- Tutte le route e gli asset pubblici rispondono 200 in preview.
- Verifica browser/visiva non disponibile in questo ambiente: nessun Chromium scaricabile
  (`cdn.playwright.dev` bloccato). La verifica visiva resta da fare in browser reale.

## Vincoli demo bollette (invariati)

- Dati statici, nessun backend/upload/rete verso terzi, nessun dato personale.
- Etichetta DEMO sempre visibile.
- **Rete e Oneri di sistema separati** in quattro macro-voci (+ Altro), riconciliate al
  fatturato; test su calcoli e totali.
- Nessun uso di dati reali senza conferma esplicita.

## Punti aperti (invariati)

- Quote rete EE e QT/UG2 gas `[A]`.
- Definizioni UC3/UC6 e GS/RS/UG1/UG2 “da validare”.
- Ripartizioni `[S]`; aliquote/scadenze agevolazioni e finestre CACER/TIAD da riverificare.
- Nessun deploy in produzione senza conferma esplicita.

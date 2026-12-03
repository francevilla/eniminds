> **Aggiornamento 3 dicembre 2026 (migrazione direzione A / brandbook v2.0)**
> La suite ora conta 67 test; la separazione **Rete / Oneri di sistema** è stata implementata
> con `vociSeparate()` (quattro macro-voci + Altro) e non è più un punto "da confermare".
> Il punto 5 che descriveva Rete+Oneri raggruppati è superato. Vedi `MIGRATION.md`.

# Consegna — Servizi CACER/Tariffa Chiara + preview “Analisi bolletta”

Branch: `arena/74354c66-eniminds` (base `main` @ `144783b`). Solo staging/anteprima: nessun deploy di produzione.

## 1. File creati

| File | Contenuto |
| --- | --- |
| `src/demo/bollettaData.js` | Dati precaricati degli scenari A/B/C, parametri EE/gas, fonti §6, glossario §7. Nessun identificativo personale. |
| `src/demo/bollettaCalc.js` | Funzioni pure: fissa rete/oneri, potenza, consumi, fissa e variabile gas, delta residenza, esiti, macro-voci, formattazione it-IT. |
| `src/demo/bollettaCalc.test.js` | 19 test: calcoli §4, totali §5, delta residenza, soglie esito, assenza identificativi. |
| `src/demo/bolletta-demo.css` | CSS isolato, mobile-first, token del sito, `prefers-reduced-motion`. |
| `src/demo/BollettaDemo.jsx` | Componente React isolato: tab A/B/C, caricamento finto, grafico SVG accessibile, tabella atteso/fatturato, criticità, fonti, glossario, interruttore residente, CTA. |
| `src/demo/bollettaDemo.test.jsx` | 5 test SSR su etichette DEMO, disclaimer, tab, assenza form/upload/dati personali, CTA. |
| `src/components/RegulatorioSection.jsx` | Sezione “CACER e Tariffa Chiara” con fonti ufficiali. |
| `src/ssr-check.test.jsx` | 3 test SSR sulle pagine modificate. |
| `HANDOFF_DEMO_BOLLETTE.md` | Questo documento. |

## 2. File modificati

- `src/content.js` — nuove sezioni servizi `diagnosi` (06) e `finanza-agevolata` (07); card Home; 4 nuove guide; 3 nuove FAQ; sezione `REGOLATORIO`; nuovi interessi form `diagnosi`/`finanza`; ampliamento sezione CER con CACER e Tariffa Chiara.
- `src/pages/Servizi.jsx` — titolo “Sette linee”, inclusion di `RegulatorioSection`.
- `src/pages/Risorse.jsx` — lazy-load `BollettaDemo` in `#demo-bolletta`.
- `src/components/Seo.jsx` — metadata e JSON-LD aggiornati.
- `public/llms.txt`, `README.md` — documentazione.
- `package.json` / `package-lock.json` — `npm test` con Vitest (dev only, produzione senza vulnerabilità).
- `vite.config.js` — configurazione `test.include`; nessun impatto sulla build.

## 3. Istruzioni di attivazione

- La demo è già attiva nella pagina **Risorse**, ancora `#demo-bolletta`, in lazy-load: nessuna azione richiesta.
- Test: `npm test` (Vitest, Node environment).
- Sviluppo: `npm run dev` su `0.0.0.0:8080` (server già avviato).
- Build: `npm run build`; il chunk `BollettaDemo` resta separato (~15 kB, ~5 kB gzip).
- Per togliere la demo dalla preview: rimuovere `<section id="demo-bolletta">` da `src/pages/Risorse.jsx`; il modulo `src/demo/` è isolato e non ha import da altre pagine.
- Per collegarla ad altre pagine: usare lo stesso pattern `lazy(() => import('../demo/BollettaDemo'))`.

## 4. Esito verifiche

- `npm test`: **29 test superati** (21 calcoli/dati, 5 componente demo, 3 SSR).
- `npm run build`: successo; code-splitting della demo preservato.
- `npm audit`: 0 vulnerabilità; `npm audit --omit=dev`: 0.
- Route `/`, `/servizi`, `/risorse`, `/contatti`, `/blog`: HTTP 200.
- Verificati SSR: 7 sezioni servizi, `RegulatorioSection`, 10 risorse, 9 FAQ, nuove card Home. Il glossario è chiuso di default (test verificano i dati, non il rendering).
- Verificati dati: 55,81 € / 104,66 € / 36,58 €, somma voci = totale; gas Δ +0,76 € → Scostamento; residenza ±7,92 €/mese; fissa A 9,84 → 1,92.
- Nessun dato personale, nessun `<form>`, nessun `<input>`, nessuna richiesta di rete verso terzi nella demo.
- Build senza chiamate a backend, senza upload reale, senza cookie/tracker.

## 5. Deviazioni dal brief

- Stack/tokens: seguite le convenzioni del sito (il brief ammette colori/font diversi). Palette semantica della demo derivata dai token del sito con accenti ARERA-like; Georgia/system/monospace come il brandbook.
- `Esito` a11y: etichetta OK/Scostamento non affidata al solo colore (✓/✕ + testo).
- Grafico: implementato come barra SVG orizzontale (il brief richiede SVG) con `<title>/<desc>` e legenda testuale, invece di torte.
- “Rete+Oneri” nei dati è raggruppata come macro unica `Rete+Oneri` e mostrata come “Rete e oneri” nella leggenda; la richiesta prevedeva macro distinte Vendita/Rete/Oneri/Imposte/Altro. **Da confermare** se serve separazione Rete vs Oneri.
- Le voci `nome` dei dati sono state allineate alle diciture del brief; `Quota potenza (3 kW)` è cercata dinamicamente per kW.

## 6. Punti aperti (bloccanti per la produzione)

- Quote rete EE (`quota_fissa_trasporto`, `quota_potenza`, `trasporto_consumi`) e gas `QT`/`distribuzione`: restano **[A]** finché non confermate sulle pagine ARERA.
- Definizioni `UC3/UC6` e `GS/RS/UG1/UG2`: marcate **“da validare”** nel glossario.
- Aliquote/scadenze di iperammortamento/crediti d'imposta 4.0-5.0: non inserite, in attesa di verifica MIMIT/GSE (scenario 2026).
- Finestre temporali CACER/TIAD e contributo PNRR: da riverificare prima della pubblicazione.
- Nessuna pubblicazione in produzione senza conferma esplicita.

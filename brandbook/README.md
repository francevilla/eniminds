# Numina — Brandbook

Cartella del brandbook. Tutto è autonomo: non richiede build né dipendenze. Con il server di sviluppo (`npm run dev`) è consultabile su `/brandbook/`.

## File

| File | A cosa serve |
|---|---|
| `index.html` | Versione consultabile con campioni visivi live. Aprilo nel browser; il pulsante **Stampa / salva PDF** genera il PDF con i colori corretti. |
| `BRANDBOOK.md` | Documento sorgente completo: piattaforma, voce, lessico, identità, governance. |
| `tokens.css` | Design token (colore, tipo, spazio, forma, movimento) + tabella dei contrasti WCAG. |
| `tokens.json` | Stessi token in formato dati per tool e design system. |
| `assets/` | Logo, pattern e icone SVG. |
| `examples/` | Firma email, slide titolo 16:9, copertina report A4, one-pager A4. |

## Come si usa

- **Consulenza:** apri `index.html`.
- **Sviluppo:** importa `tokens.css` o leggi `tokens.json`. Le variabili sono prefissate `--numina-*`.
- **Stampa:** `index.html` ha un CSS `@media print`; anche `examples/slide-title.html`, `examples/report-cover.html` e `examples/one-pager.html` sono impaginati per la stampa.
- **Copy:** `BRANDBOOK.md` sezioni 4 (tono) e 6 (messaggi) sono il riferimento per writer e AI.

## Principi non negoziabili

Professionalità · Evidence based · Ingegneria · Dati scientifici · Zero fuffa.
**Siamo ingegneri, non venditori.**

## Manutenzione

- Owner: direzione Numina. Valori, posizionamento, logo e token cambiano solo con revisione dell'owner.
- Ogni modifica: aggiornare `BRANDBOOK.md`, `tokens.css` e `tokens.json` in modo coerente e incrementare la versione.
- Audit trimestrale su homepage, un preventivo, un report e tre post social.

## Nota

Nome, dominio e contatti sono dimostrativi. Prima dell'uso pubblico: verifica marchio/dominio, dati societari, autorizzazioni e claim.

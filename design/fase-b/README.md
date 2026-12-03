# Fase B — Tre proposte di marchio

**Direzione:** A — Il registro delle misure
**Stato:** bozze per revisione, nessuna modifica al sito o al brandbook.

Apri `index.html` per la tavola completa: lockup, solo segno, favicon, monocromia, chiaro/scuro,
dimensioni 24/32/48/54 px, regole d'uso e rischi.

## File

| File | Uso |
|---|---|
| `quota.svg`, `scostamento.svg`, `registro.svg` | Segni in `currentColor`; il quadrato d'accento va colorato nel contesto. |
| `wordmark.svg` | Wordmark in tracciati, font sans di prova. Non è il carattere definitivo. |
| `lockup-*.svg` | Lockup orizzontali autonomi, senza `<text>` o font esterni. |
| `lockup-*-on-dark.svg` | Varianti per fondo scuro, con segno chiaro e quadrato lime. |
| `favicon-*.svg` | Favicon con tile scura (solo per icona browser, non per il logo principale). |

## Raccomandazione

1. **Quota** — misura + punto di lettura; la più coerente con diagnosi e verifica.
2. **Registro** — perimetro + documento; più istituzionale.
3. **Scostamento** — atteso vs misurato; la più distintiva, ma richiede più tempo per essere appresa.

## Note di produzione

- Il wordmark usa un font di prova convertito in tracciati: prima della scelta definitiva va
  rifinito o sostituito con il font della direzione A.
- Su fondo chiaro il quadrato non è lime: il lime `#d8f26a` non raggiunge il contrasto 3:1.
  Su fondo scuro il segno è `#e7f2d3` e il quadrato resta lime.
- Nessuna modifica a `src/components/ui.jsx`, `public/assets/` o `brandbook/` finché la
  proposta non è approvata.

# Fase C — Prototipo "Il registro delle misure"

**Logo:** Quota (confermato)
**Stato:** prototipo statico per revisione. Nessuna modifica al sito React/Vite o al brandbook.

## Avvio

```bash
python3 -m http.server 8090 --bind 0.0.0.0 --directory design/fase-c
```

Poi apri `/index.html`, `/servizi.html`, `/risorse.html`, `/contatti.html`.

## Cosa contiene

- **Home**: hero editoriale con scheda di lettura, fatti, problema, 9 aree di servizio, metodo,
  3 tavole dashboard, credenziali, blog vuoto, FAQ e CTA.
- **Servizi**: indice e 8 sezioni con output, più CACER/Tariffa Chiara.
- **Risorse**: 10 guide e demo bolletta completa e interattiva (A/B/C, caricamento, grafico,
  tabella atteso/fatturato, criticità, fonti, glossario, interruttore residenza).
- **Contatti**: processo e form dimostrativo.
- **Motion**: reveal scaglionati, disegno delle curve, barre, flussi CACER, progress bar;
  `prefers-reduced-motion` rispettato e contenuto visibile senza JavaScript.
- **Dashboard**: tutte etichettate "Simulazione" / "Dati dimostrativi", con unità, periodo e
  alternativa testuale.

## File

| File | Contenuto |
|---|---|
| `index.html`, `servizi.html`, `risorse.html`, `contatti.html` | Prototipi. |
| `assets/site.css`, `assets/site.js` | Stili e interazioni leggere. |
| `assets/demo-data.js` | Soli dati del brief, nessun identificativo. |
| `assets/quota.svg`, `assets/lockup-quota*.svg` | Marchio scelto. |
| `tokens.json` | Token proposti e mapping dalla v1, con contrasti verificati. |

## Verifiche eseguite

- HTML: un H1 per pagina, alt presenti, riferimenti interni e ancore valide.
- Dati demo: totali 55,81 / 104,66 / 36,58 €; fissa A 9,84 → 1,92; potenza 5,93;
  consumi A 2,35; gas 0,46 € atteso, Δ +0,76 € → Scostamento; nessuna stringa personale.
- Macro Home coerenti: Vendita 31,52 + Rete 8,57 + Oneri 9,54 + Imposte 6,18 = 55,81 €.
- Contrasto: tutte le coppie testo/sfondo >= 4,5:1, anche `muted` su `panel`; lime solo su scuro.
- Anti-AI: niente gradienti decorativi, glow, bento grid, stock image, emoji o claim inventati.
- JS: `node --check` superato.

## Limiti

- Nessuno screenshot automatico: il download di Chromium è bloccato dalla rete del sandbox.
  La verifica visiva va fatta nel browser.
- Il wordmark è ancora il tracciato da font di prova della Fase B.
- Le dashboard mostrano dati dimostrativi: prima della produzione servono dati reali autorizzati
  o la dicitura esplicita di esempio.

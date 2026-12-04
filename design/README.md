# Design — brief per OpenDesign

`opendesign-review-prompt.md` contiene il prompt da incollare in OpenDesign per la review del
sito e del brandbook, con ridisegno di logo/layout, animazioni e simulazioni dashboard.

Flusso consigliato: importa il repository o il sito come design system, incolla il prompt, ferma
l'agente al checkpoint della Fase A, scegli una direzione, poi procedi con logo e prototipo.
Nessuna modifica al sito o al brandbook finché le proposte non sono approvate.

## Fase A — audit completato

`fase-a-audit.md` contiene l'audit euristico di logo, layout, brandbook, accessibilità e
contenuti, il registro dei rilievi e 3 direzioni creative. Raccomandazione: **A — Il registro
delle misure**. La Fase B (logo) e il prototipo partono dopo la scelta della direzione.

## Fase B — proposte di marchio (direzione A)

`fase-b/` contiene la tavola di prova (`index.html`), i segni, i lockup autonomi e le favicon.
Tre proposte: **Quota** (raccomandata), **Scostamento**, **Registro**. Il sito non è stato
modificato; la scelta del marchio precede il prototipo di layout.

## Fase C — prototipo direzione A (logo Quota)

`fase-c/` contiene il prototipo navigabile di Home, Servizi, Risorse/demo e Contatti, con
`tokens.json`, mapping dalla v1, dashboard simulate e demo bolletta interattiva. Il sito
React/Vite non è stato modificato.

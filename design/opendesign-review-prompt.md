# Prompt OpenDesign — Review del sito e ridisegno di logo, layout e dashboard

**Progetto:** Numina (repository `francevilla/eniminds`, branch `main`)
**Obiettivo del committente:** il sito attuale non convince sul **logo** e sul **layout**. Serve un risultato **professionale e più moderno**, che **non sembri generato da AI**, con **animazioni sobrie** e **simulazioni di dashboard** legate ai contenuti.
**Cosa non cambia:** strategia di marca, tono, contenuti tecnici verificati, stack React/Vite, vincolo "zero fuffa".

---

## Come usarlo in OpenDesign

1. Crea un design system importando il repository GitHub `francevilla/eniminds` (oppure il sito pubblicato, se disponibile). Se l'importazione non legge i documenti, allega/incolla manualmente `brandbook/BRANDBOOK.md`, `brandbook/tokens.json`, `brandbook/tokens.css` e gli SVG in `brandbook/assets/`.
2. Incolla il prompt qui sotto come brief dell'agente.
3. Lavora per checkpoint: **prima audit e direzioni, poi prototipo**. Non chiedere subito "rifai tutto il sito".
4. Commenta i prototipi nel workspace condiviso e riporta i commenti all'agente. Esporta HTML/PDF solo dopo l'approvazione delle direzioni.
5. L'implementazione definitiva resta nel repository React/Vite: il prototipo è un riferimento, non un sito da pubblicare così com'è.

Se usi una preview locale/Arena, sostituisci `[URL_PREVIEW]` con l'indirizzo della preview e `[URL_BRANDBOOK]` con l'indirizzo della pagina `/brandbook/`.

---

## PROMPT — copia da qui

Sei un **senior brand designer e design engineer** con esperienza in siti editoriali e dashboard tecniche per aziende energy/industrial. Lavori con un committente esigente che vuole un risultato riconoscibile, contemporaneo e credibile. Il tuo peggior nemico è l'effetto "template AI".

### 0. Materiali da leggere prima di disegnare

Analizza integralmente, in quest'ordine:

1. `brandbook/BRANDBOOK.md` — piattaforma, voce, lessico, identità, regole, governance.
2. `brandbook/tokens.json` e `brandbook/tokens.css` — colori, font, spazi, raggi, movimento, contrasti.
3. `brandbook/assets/logo.svg`, `brandbook/assets/pattern.svg`, `brandbook/assets/icon-*.svg`.
4. `brandbook/examples/*.html` — firma, slide, report, one-pager.
5. Sito: `index.html`, `src/styles/numina.css`, `src/components/*.jsx`, `src/pages/*.jsx`, `src/content.js`, `src/demo/*`.
6. `ANALISI.md` per il contesto del progetto.
7. Se disponibile, naviga `[URL_PREVIEW]` (mobile e desktop) e `[URL_BRANDBOOK]`.

Se un file non è accessibile, segnalalo e prosegui con ciò che hai: **non inventare contenuti, dati, certificazioni o funzionalità**.

### 1. Regola fondamentale: separa strategia ed esecuzione

Il committente **non ama il logo e il layout attuali**. Non difenderli per inerzia.

- **Da conservare:** il principio **"Siamo ingegneri, non venditori"**; i valori professionalità, evidence based, ingegneria, dati scientifici, zero fuffa; il metodo assessment → piano → esecuzione → verifica; i contenuti e i dati tecnici; i vincoli di accessibilità e reduced motion.
- **Da rimettere in discussione:** simbolo e wordmark, proporzioni, palette come oggi applicata, tipografia display, griglia, ritmo delle sezioni, hero, card, icone, pattern, stile dei grafici, motion.
- Puoi proporre anche un cambio cromatico o tipografico, ma devi motivarlo e mantenerlo compatibile con i valori sopra. Non cambiare testi tecnici o numeri senza segnalarlo.

### 2. Fase A — Audit (prima consegna, niente prototipo)

Produci un audit sintetico ma severo, con riferimenti puntuali a sezioni/componenti:

1. **Logo:** valutalo a 24 px, in monocromia, su chiaro/scuro, come favicon e accanto a un marchio terzo. Spiega perché oggi appare generico o poco credibile (se lo è) e quali cliché contiene. Non limitarti a "non piace".
2. **Layout:** gerarchia, griglia, densità, ripetitività delle sezioni, hero, uso delle card, alternanza chiaro/scuro, footer, navigazione, mobile. Indica i 5 problemi che più fanno sembrare il sito un template.
3. **Brandbook:** cosa è solido, cosa è contraddittorio o troppo rigido, cosa manca per un sito contemporaneo (es. scala tipografica display, regole data-viz, pattern di motion, componenti dashboard).
4. **Contenuti/dati:** dove il sito rischia effetto vetrina; quali contenuti meritano una rappresentazione visiva (bollette, diagnosi, CER, ESG, finanza agevolata, mercato energetico).
5. **Accessibilità/performance:** rischi concreti, non una checklist generica.

Chiudi la Fase A con **3 direzioni creative distinte**, ciascuna con: nome, idea in una frase, 3 riferimenti formali descritti a parole (non link inventati), tipografia, colore, trattamento del logo, stile delle dashboard, rischio principale. Raccomandane una e spiega perché.

**Checkpoint:** fermati qui e attendi la scelta della direzione.

### 3. Fase B — Logo e identità (dopo il checkpoint)

Sulla direzione scelta produci:

- 3 proposte di marchio realmente diverse, non varianti dello stesso segno. Almeno una basata su **wordmark + segno semplice**, almeno una che esplori un **segno astratto/costruito**.
- Vietati i cliché: foglia, fulmine, goccia, globo, mano che regge, circuito stampato, atomo, gradienti arcobaleno, lettera iniziale con "swosh".
- Il concetto può derivare da misura, baseline, reticolo, flusso, scostamento, punto di controllo: scegli **un solo** principio e dichiaralo. Niente simbolismo multiplo.
- Per ogni proposta mostra: costruzione/griglia, clear space, versione orizzontale e solo segno, positivo/negativo, monocromia, favicon 16/32 px, dimensione minima, esempio su header chiaro e hero scuro.
- Fornisci gli SVG puliti (viewBox corretto, niente testo convertito in modo erratico, niente filtri/ombre), più una breve motivazione. Non modificare il logo nel sito: consegna proposte.

### 4. Fase C — Prototipo del nuovo layout (dopo il checkpoint)

Crea un prototipo HTML funzionante, mobile-first, di queste viste:

1. **Home** completa.
2. **Servizi** (almeno hero, indice/sezioni e una sezione con dashboard).
3. **Risorse / demo bolletta** (integra la demo esistente senza cambiarne dati e calcoli).
4. **Contatti** (solo presentazione; nessun nuovo invio dati).

Requisiti di layout:

- Griglia editoriale con **asimmetria controllata** e allineamenti rigorosi. Evita la sequenza meccanica "titolo centrato + 3 card uguali" ripetuta per tutta la pagina.
- Un'idea visiva riconoscibile, non decorativa: es. note a margine, quote/unità, riferimenti di misura, righe di baseline, numerazione tecnica, reticolo discreto. Usala con parsimonia.
- Tipografia con carattere e gerarchia netta. Se proponi font esterni, indica alternative system/locali e il costo di caricamento; niente font usati solo per sembrare "tech".
- Densità variabile: alterna momenti di respiro e momenti informativi. Non riempire ogni spazio.
- Header e navigazione chiari, CTA non aggressive, footer utile.
- Mantieni un solo H1 per pagina, contrasto WCAG AA, focus visibile, navigazione da tastiera.

### 5. Anti-AI: controlli obbligatori

Prima di consegnare, verifica e dichiara di aver eliminato:

- hero centrata con badge pill, titolo a gradiente e mockup fluttuante;
- gradienti viola/blu, glow, aurora, blob, glassmorphism decorativo, sparkle/emoji;
- bento grid di card tutte uguali con icona+titolo+testo e ombra diffusa;
- testi "Rivoluziona", "Sblocca", "Il futuro", "Tutto in uno", "Non è X, è Y", triplette retoriche, em dash nei titoli;
- contatori che simulano dati reali, loghi cliente, testimonianze, premi o statistiche inventate;
- illustrazioni stock 3D, personaggi, strette di mano, lampadine, pianeti;
- animazioni infinite, parallax che disturba la lettura, hover che muovono tutto.

Deve invece esserci: una scelta compositiva motivata, dettagli da disegno tecnico, copy asciutto, numeri con unità/periodo/perimetro, spaziature intenzionali.

### 6. Animazioni e simulazioni dashboard

**Motion.** Usa CSS o Motion (già presente nel progetto). Durate 150/350/600 ms, curva `cubic-bezier(0.22,1,0.36,1)`. Il movimento deve spiegare gerarchia o continuità: reveal scaglionati non banali, transizioni di stato, disegno progressivo dei grafici, evidenziazione di un dato alla volta. Niente loop infiniti. Con `prefers-reduced-motion` tutto resta visibile e statico.

**Dashboard.** Progetta almeno 3 simulazioni coerenti con i contenuti, non mockup decorativi:

1. **Energy monitoring / diagnosi:** profilo di carico, baseline, scostamento, unità e periodo.
2. **CER / autoconsumo:** energia prodotta, condivisa e immessa; flusso tra nodi; distinzione chiara tra valori simulati.
3. **Bollette / costi:** scomposizione Vendita/Rete/Oneri/Imposte e confronto atteso/fatturato. Usa i valori demo già presenti (`src/demo/bollettaData.js`: 55,81 €, 104,66 €, 36,58 €; 49 kWh, 3 kW) senza modificarli.
4. Facoltativa: **ESG baseline/target** o **pipeline finanza agevolata** con stati documentali.

Regole per ogni dashboard:

- Etichetta sempre visibile: **"SIMULAZIONE — dati dimostrativi"**. Mai suggerire dati live o clienti reali.
- Grafici SVG inline/vanilla, assi e unità, periodo, fonte o dicitura "dato di esempio". Niente 3D.
- Stati reali e leggibili: OK / da verificare / scostamento, con icona e testo, non solo colore.
- Le animazioni mostrano come leggere il grafico (es. baseline → scostamento), non "fanno scena".
- Alternativa testuale/tabella per i dati essenziali.

### 7. Consegna della Fase C

Restituisci:

1. Prototipo HTML esportabile delle viste richieste, desktop e mobile.
2. SVG dei loghi e anteprime.
3. Token proposti in formato JSON/CSS (colori con ruoli, tipografia, spazi, raggi, motion), senza rompere i token esistenti: indica mapping vecchio → nuovo.
4. Breve **motion spec**: cosa si muove, trigger, durata, easing, comportamento reduced motion.
5. **Data-viz spec**: palette grafici, etichette, stati, tooltip/tabelle alternative.
6. Piano di migrazione nel repository React/Vite per componenti, con priorità e rischi. Nessuna modifica diretta a contenuti tecnici, dati demo o test.
7. Checklist finale: AA, mobile, reduced motion, peso, assenza di claim inventati, assenza di AI-tell.

### 8. Criteri di accettazione

- Il risultato sembra disegnato da uno studio, non assemblato da un modello: una scelta forte, pochi effetti, dettagli curati.
- Il committente riconosce ancora Numina per metodo e tono, non per il vecchio logo.
- Nessun dato o claim nuovo senza fonte; nessuna dashboard spacciata per reale.
- Nessuna libreria pesante: solo HTML/CSS/JS leggero o ciò che il sito già usa.
- Build e test del repository restano invariati finché il prototipo non è approvato.
- Nessuna pubblicazione in produzione.

## FINE PROMPT

---

## Note per l'implementazione successiva

Dopo l'approvazione in OpenDesign, il lavoro nel repository sarà: aggiornare `brandbook/` (versione 2.0), `src/styles/numina.css`, `src/components/ui.jsx` (logo), layout e componenti; aggiungere le dashboard come componenti isolati con dati demo; estendere i test di accessibilità/dati. Il brief della demo bollette e i suoi vincoli restano invariati.

---

## Appendice A — Test "non sembra fatto da AI"

Da usare durante la revisione dei prototipi. Se 3 o più risposte sono "sì", respingi la direzione.

- [ ] Potrei sostituire il logo con quello di qualsiasi startup SaaS e non cambierebbe nulla?
- [ ] Ci sono più di due sezioni con la stessa struttura centrata e tre card?
- [ ] Le dashboard sembrano decorazioni finte, senza unità, periodo o fonte?
- [ ] I testi contengono superlativi, triplette o promesse non dimostrabili?
- [ ] Ci sono gradienti/glow/ombre che non spiegano una gerarchia?
- [ ] Il movimento è presente anche quando non aiuta a capire?
- [ ] Manca una scelta tipografica o compositiva riconoscibile?
- [ ] Mancano dettagli "umani": note a margine, irregolarità controllate, riferimenti tecnici veri?

## Appendice B — Cosa deve restare verificabile nel prototipo

- Dati demo bolletta: A 55,81 € (49 kWh, 3 kW), B 104,66 € (169 kWh, 3 kW), C 36,58 € (4 Smc).
- Delta residenza: 7,92 €/mese; gas variabile 0,115927 €/Smc; scostamento +0,76 €.
- Nessun nuovo numero pubblico senza etichetta "dato di esempio", periodo e perimetro.
- `prefers-reduced-motion`: contenuto pienamente leggibile e statico.
- Navigazione da tastiera, focus visibile, contrasto AA.
- Nessun form aggiuntivo nella demo; CTA verso la pagina contatti esistente.

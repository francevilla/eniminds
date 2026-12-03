# Fase A — Audit di brandbook, logo e layout del sito Numina

**Data:** 3 dicembre 2026
**Perimetro:** `brandbook/`, `src/`, `public/`, contenuti e componenti. Audit euristico su codice e contenuti, senza ispezione pixel in browser: le conclusioni visive vanno validate sul prototipo.
**Esito:** 3 direzioni creative e una raccomandazione. Nessuna modifica a sito, logo o brandbook in questa fase.

---

## 1. Sintesi esecutiva

La strategia è più forte dell'esecuzione. Il brandbook sa dire cosa Numina è e come parla; il sito, invece, lo traduce in un linguaggio visivo da template: hero scura con badge, sezioni centrate, griglie di card, stessa immagine-pattern ripetuta, titoli in Georgia e reveal dal basso. È ordinato e leggibile, ma poco memorabile. Non sembra "fatto male": sembra **intercambiabile**.

Ci sono anche due problemi concreti da correggere a prescindere dalla direzione scelta:

1. **Titoli poco leggibili o invisibili nelle sezioni scure.** La regola `.section.dark h2, .section.dark h3 { color: #fff }` in `src/styles/numina.css` colora di bianco anche i titoli dentro `.card` e `.step`, che hanno fondo bianco. Riguarda gli step "Come si inizia" in Home e le card di `MarketSection` in Home/Servizi.
2. **L'immagine principale è sempre la stessa.** `pattern.svg` è usato nella hero, nelle due sezioni split della Home e in ogni `MediaCard` di Servizi/Metodo/Chi siamo. Su Servizi compare sette volte nella stessa pagina. Il pattern, nato come rappresentazione di rete, diventa un riempitivo.

La direzione consigliata è **A — Il registro delle misure**: un'identità editoriale-tecnica, chiara, con griglia asimmetrica, dettagli da strumento di misura e dashboard trattate come tavole di un rapporto. È la strada più credibile per unire professionalità, modernità e contenuti tecnici senza ricadere nell'estetica "AI SaaS".

---

## 2. Cosa conservare

- Il principio **"Siamo ingegneri, non venditori"** e i cinque valori: sono specifici e già producono scelte di copy riconoscibili.
- La disciplina di scrittura: numeri con unità/periodo/perimetro, incertezza dichiarata, niente testimonianze o risultati inventati.
- La struttura dei contenuti: servizi, metodo, guide, FAQ e demo bolletta sono una base solida.
- I token tecnici e la cultura del contrasto: `brandbook/tokens.json` contiene già una tabella AA utile.
- L'attenzione a `prefers-reduced-motion`, focus, skip link, tab accessibili e lazy-load.
- Il verde profondo come patrimonio: non va buttato, va reso meno "eco-generico" con proporzioni, tipografia e data-viz più proprietarie.

## 3. Cosa rimettere in discussione

- Il simbolo e il lockup del logo, non il nome.
- La coppia Georgia + system sans come unica voce tipografica.
- La composizione ripetitiva: eyebrow centrato, titolo, lead, tre card; oppure split 50/50 con immagine e checklist.
- L'uso del lime come decorazione diffusa (check, badge, CTA, pattern) invece che come unico punto di attenzione.
- Il motion uniforme: quasi tutto entra con lo stesso fade-up; il parallax è applicato a immagini decorative e non aggiunge significato.

---

## 4. Audit del logo

**File:** `brandbook/assets/logo.svg`, componente `Logo` in `src/components/ui.jsx`.

### Cosa non funziona

1. **È un'icona da app, non un marchio.** Quadrato 48×48 con raggio 12, lettera N disegnata e pallino: è la grammatica di mille app icon. Il contenitore arrotondato rende il segno dipendente da una "tile" e poco adatto a lockup editoriali, documenti e co-branding.
2. **Il concetto non è proprietario.** Tre aste e un punto possono significare "dato", ma anche rete, nodo, energia, connessione. Manca una costruzione che solo Numina potrebbe rivendicare.
3. **Il pallino è fragile.** A 24 px il punto da 3,4 unità e i tratti da 4 unità competono; in monocromia o stampa il rapporto si perde. La regola "clear space = altezza del punto" è difficile da applicare perché il punto è piccolo e staccato.
4. **Due personalità nello stesso lockup.** Il simbolo è geometrico e sans; il wordmark nell'header è Georgia minuscolo con payoff in maiuscoletto. Non c'è una relazione di forma, asse o proporzione. Il footer usa inoltre `numina.` testuale, creando una terza versione.
5. **Manca un sistema di lockup.** Non esistono versioni orizzontale/compatta documentate, favicon ottimizzata, uso su fotografia, co-branding reale o comportamento a piccole dimensioni. Il brandbook vieta di ricreare il logo con un font, ma l'header di fatto affianca un wordmark tipografico senza regole.

### Cosa chiedere alla Fase B

Tre direzioni realmente diverse, con wordmark e segno costruiti insieme; test a 16/24/32 px, monocromia, chiaro/scuro, favicon, header e documento. Vietati foglia, fulmine, goccia, globo, atomo, circuito e "lettera con swosh".

---

## 5. Audit del layout e dell'esperienza

### 5.1 Home: lunga, prevedibile, poco dimostrativa

La Home concatena: announcement, hero, proof, problema, 8 card servizi, metodo, 3 pacchetti, mercato, perché Numina, FAQ, form. Ogni blocco è corretto, ma quasi tutti usano lo stesso schema: **eyebrow + H2 centrato + lead + griglia**. Il risultato è un ritmo piatto e una pagina che sembra un elenco di sezioni, non un racconto.

- La sezione "Cosa facciamo" promette **"Tre competenze"**, ma `SERVICES` contiene **8 card**: energia, sostenibilità, innovazione, CER, assessment, diagnosi, finanza agevolata, condomìni. La griglia a 3 colonne lascia una riga finale incompleta e il messaggio si disperde.
- La hero usa l'immagine-pattern con badge sovrapposto: è il pattern più riconoscibile dei siti generati automaticamente.
- Le sezioni "problema" e "perché Numina" sono due split speculari con la stessa immagine. Cambia il testo, non cambia l'esperienza.
- Manca una prova visiva del lavoro: un estratto di report, una diagnosi, una baseline, una tabella, una schermata di calcolo. La demo bolletta esiste ma è confinata in Risorse.

### 5.2 Pagine interne: stesso stampo

`PageHero` + sezioni alternate + `MediaCard` + CTA banner si ripetono su Servizi, Metodo e Chi siamo. Su Servizi ogni servizio alterna testo e immagine, ma l'immagine è sempre `pattern.svg`: sette ripetizioni annullano il valore dell'alternanza e rendono la pagina più lunga senza aggiungere informazione.

### 5.3 Sistema di componenti: solido tecnicamente, povero formalmente

`Reveal`, `Stagger`, `StaggerItem`, `Parallax`, `CountUp` sono ben implementati e rispettano il reduced motion. Il problema è l'uso: quasi ogni elemento entra dal basso con la stessa curva; il parallax è applicato a immagini decorative; non ci sono transizioni che spieghino un processo o un grafico. `CountUp` non è usato, ed è un bene: un contatore animato senza dati reali sarebbe peggio.

### 5.4 Tipografia e colore

- Georgia dà un tono editoriale, ma è una scelta molto comune per il binomio "serif istituzionale + sans tecnica". Manca un dettaglio tipografico proprietario: numeri, note, assi, citazioni e tabelle non hanno una voce coordinata.
- La palette verde/lime è coerente e accessibile, ma è anche la scorciatoia più usata nel settore energy/sostenibilità. Il problema non è il verde: è l'assenza di un uso inatteso e di una palette dati distinta dagli stati.
- Le icone SVG condividono lo stesso contenitore `lime-soft` e lo stesso stile: corrette, ma sembrano un set generico.

### 5.5 Brandbook: ottimo documento verbale, sistema visivo incompleto

Il brandbook è forte su piattaforma, voce, lessico e governance. La parte visiva, però, si limita a un logo, un pattern, undici icone e quattro esempi. Mancano:

- griglia editoriale e regole responsive;
- tipografia display più caratterizzata e regole per dati/tabelle;
- sistema data-viz: serie, assi, unità, stati, tooltip, alternative testuali;
- componenti dashboard e pattern di simulazione;
- direzione fotografica o illustrativa realmente producibile;
- esempi di motion e principi per animare i grafici;
- regole per lockup multipli e co-branding.

La rigidità "logo e token cambiano solo con revisione dell'owner" è corretta, ma oggi protegge un sistema visivo ancora poco distintivo.

---

## 6. Contenuti che meritano una dashboard

| Contenuto | Rappresentazione utile | Dati disponibili |
|---|---|---|
| Diagnosi / energy management | Profilo di carico, baseline, scostamento, ripartizione per vettore | Solo dati demo da etichettare; niente clienti |
| CER / CACER | Flusso produzione → condivisione → immissione, nodi e periodo | Valori dimostrativi; regole da fonti già citate |
| Bollette / Tariffa Chiara | Vendita, Rete, Oneri, Imposte; atteso vs fatturato | `src/demo/bollettaData.js`: 55,81 €, 104,66 €, 36,58 €; 49/169 kWh, 3 kW, 4 Smc |
| Finanza agevolata | Pipeline documentale: requisito → evidenza → verifica → finestra | Stati di processo, non importi promessi |
| ESG | Baseline, perimetro, target e avanzamento documentale | Solo esempio dichiarato |

Le dashboard devono essere **tavole tecniche**, non ornamenti: etichetta "SIMULAZIONE — dati dimostrativi", unità, periodo, fonte o "dato di esempio", tabella alternativa e stati non affidati al solo colore.

---

## 7. Accessibilità, performance e rischi

**Punti solidi:** skip link, focus visibile, HTML semantico, un H1 per pagina, reduced motion, lazy-load di Blog e demo, nessuna libreria grafica pesante, controlli sui dati personali.

**Problemi e verifiche necessarie:**

1. **Contrasto dei titoli nelle sezioni scure:** `.section.dark h2, .section.dark h3` forza il bianco anche dentro superfici `--card`. Va corretto con token distinti `on-dark` / `on-card` e selettori che non attraversino i componenti.
2. **`muted` su `panel`:** i token dichiarano 4,28:1 e la combinazione è vietata per testo normale. Verificare tutti i punti in cui `--muted` compare dentro `.section.panel`.
3. **Densità mobile:** la Home è molto lunga; la ripetizione di sezioni e CTA può rendere difficile capire la priorità. Servono gerarchia e sintesi, non solo impilamento responsive.
4. **Percezione di performance:** le transazioni `AnimatePresence mode="wait"` e i reveal possono dare impressione di lentezza se applicati a ogni blocco. Il motion va ridotto e reso intenzionale.
5. **Peso del redesign:** ogni font esterno o libreria grafica va giustificato. Il brief richiede SVG inline/vanilla e componenti leggeri.

---

## 8. Registro dei rilievi

| # | Rilievo | Evidenza | Gravità | Intervento |
|---|---|---|---|---|
| 1 | Titoli bianchi su card/step bianchi | `numina.css` `.section.dark h2/h3`; Home step; `MarketSection` | Critica | Correggere i token/selettori nella fase di implementazione |
| 2 | Pattern identico ripetuto ovunque | `Home.jsx`, `MediaCard`, Servizi/Metodo/Chi siamo | Alta | Sostituire con visualizzazioni e immagini pertinenti |
| 3 | Logo generico, lockup incoerente | `logo.svg`, header/footer | Alta | Nuova identità e lockup in Fase B |
| 4 | Ritmo "sezione centrata + griglia" ripetuto | Home e pagine interne | Alta | Nuova griglia editoriale e densità variabile |
| 5 | "Tre competenze" ma 8 card | `Home.jsx` + `SERVICES` | Media | Riorganizzare l'architettura della Home |
| 6 | Dashboard assenti o isolate | Demo solo in Risorse | Alta | Portare tavole tecniche in Home/Servizi |
| 7 | Data-viz e motion non sistematizzati | Brandbook sez. 5.6–5.7 | Media | Aggiungere specifiche al brandbook 2.0 |
| 8 | Tipografia poco proprietaria | Georgia + system sans | Media | Nuova scala e dettagli tipografici |
| 9 | Link "Clone del sito originale" nel footer | `Layout.jsx` | Bassa | Rimuovere dalla navigazione pubblica di produzione |
| 10 | Stili inline sparsi | `MarketSection`, `RegulatorioSection`, footer | Bassa | Consolidare in classi/token durante il redesign |

---

## 9. Tre direzioni creative

### Direzione A — Il registro delle misure (consigliata)

**Idea:** il sito come un quaderno di lavoro ingegneristico contemporaneo: carta chiara, inchiostro verde, note a margine, riferimenti di misura, tavole numerate e una sola evidenziazione per schermata.

- **Logo:** wordmark costruito con un dettaglio proprietario (tacca/baseline o modulo di misura) e segno autonomo derivato dallo stesso gesto. Niente tile.
- **Tipografia:** sans neo-grottesco leggibile per UI e testo, carattere display più autoriale per i titoli, mono solo per dati e riferimenti. Alternative locali obbligatorie.
- **Colore:** canvas caldo e verde profondo restano; il lime diventa raro e funzionale. Palette dati separata, con stati OK/attenzione/scostamento.
- **Layout:** griglia a 12 colonne con asimmetrie controllate, colonne laterali per fonti e note, sezioni non tutte centrate, densità alternata.
- **Dashboard:** tavole tecniche con didascalie, revisione, unità e periodo; animazione che costruisce baseline e scostamento.
- **Rischio:** può diventare troppo austero. Si evita con scala tipografica decisa, ritmo e un dettaglio distintivo ripetuto con disciplina.

### Direzione B — Strumento di controllo

**Idea:** un'interfaccia chiara da strumento di misura: moduli compatti, reticolo fine, indicatori e viste operative.

- **Logo:** segno modulare costruito su una griglia di controllo; wordmark sans compatto.
- **Tipografia:** sans tecnica + mono molto presente, display più contenuto.
- **Colore:** superfici chiare, pannelli strumentali, verde e un accento segnale; il scuro solo per hero e footer.
- **Layout:** dashboard in primo piano, navigazione per viste, card informative con gerarchie diverse.
- **Dashboard:** native e centrali, con stati, filtri statici e confronti.
- **Rischio:** effetto SaaS/dashboard generica. Va evitato con copy tecnico vero, pochi moduli e zero decorazioni "smart".

### Direzione C — Rapporto indipendente

**Idea:** una rivista tecnica/editoriale di alto livello: titoli forti, note, citazioni, figure scientifiche e impaginazione asimmetrica.

- **Logo:** wordmark protagonista, eventuale segno tipografico minimo; grande cura di proporzioni e spaziatura.
- **Tipografia:** serif display contemporaneo + sans neutro, tabelle e note molto curate.
- **Colore:** bianco/carta, inchiostro, verde come firma; accento solo per link e dati.
- **Layout:** colonne editoriali, sommari, note a margine, approfondimenti e figure.
- **Dashboard:** figure di report con didascalie e metodologia, più sobrie che interattive.
- **Rischio:** percezione più da pubblicazione che da consulenza operativa; le CTA e i percorsi devono restare molto chiari.

---

## 10. Raccomandazione

**Direzione A — Il registro delle misure.**

È la più coerente con "evidence based, ingegneria, dati scientifici" e permette di:

- rinnovare il logo senza perdere il verde e la sobrietà;
- costruire un layout riconoscibile senza effetti "AI";
- trasformare i contenuti in tavole e dashboard credibili;
- mantenere leggerezza, accessibilità e reduced motion;
- creare un sistema che funzioni anche su report, slide e documenti, non solo sul sito.

**Prossimo passo dopo il checkpoint:** Fase B con 3 proposte di marchio sulla direzione scelta, test dimensionali/monocromia/lockup e, solo dopo, il prototipo Home + Servizi + Risorse/demo + Contatti.

---

## Appendice — Verdetto anti-template sul sito attuale

| Segnale | Presente? | Nota |
|---|---|---|
| Hero scura con badge/pill e mockup | Sì | Pattern + badge "Un solo piano" |
| Sezioni centrate con 3 card ripetute | Sì | Home, Servizi, Chi siamo |
| Gradienti/glow/glassmorphism | No | Il problema qui non sono gli effetti, è la ripetizione |
| Immagine/illustrazione generica ripetuta | Sì | `pattern.svg` in più contesti |
| Copy con superlativi o promesse inventate | No | Copy generalmente disciplinato |
| Dati finti presentati come reali | No | Demo e stati sono dichiarati |
| Motion uniforme e decorativo | Sì | Reveal/parallax con stessa logica |
| Scelta tipografica proprietaria | Debole | Georgia + system sans |
| Dettagli tecnici veri e note di metodo | Parziale | Presenti nei testi, non nella forma |
| Dashboard con unità, periodo e alternativa | Solo demo | Da estendere e portare in primo piano |

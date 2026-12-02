# Clone + rebrand di www.eniminds.com

Questo repository contiene due deliverable statici:

- **`clone/`** — fotografia fedele del sito attuale (home + 6 pagine interne) ricostruita dai contenuti pubblici di eniminds.com.
- **`rebrand/`** — nuova versione rebranded (**Numina**) costruita applicando i rilievi dell'assessment e le skill in `.agents/skills`.

Apri **`index.html`** per il launcher. Il server locale (`python3 -m http.server 8080`) mostra entrambe le versioni.

## Fonti usate

- `Report_Eniminds_CEO_Preliminare.html` / `.pdf` — assessment con scorecard 3,0/10 e 8 sintomi.
- `Pitch_Eniminds_CEO.html` / `.pdf` — sintesi per la Direzione e direzione strategica.
- `.agents/skills/*` — skill CMO.so (clone, positioning, copywriting, landing page, CRO, SEO, AI visibility, brand naming/profile, schema, site architecture).

## Metodo

1. **Clone** — recuperate le pagine pubbliche (homepage, Chi siamo, Vision e mission, Priorità, Consulenze, Per Consumatori, Per Condomini) e ricostruita la struttura: top bar, header/menu, hero, bande alternate, card servizi, sezioni per pubblico, form "Richiedi informazioni" e footer. Gli asset originali sono richiamati dagli URL `wp-content` del sito con fallback locali; il form è volutamente non funzionante come nel rilievo ("Clone statico: modulo dimostrativo").
2. **Analisi** — i sintomi del report sono stati tradotti in requisiti di rebuild.
3. **Rebrand** — nome, identità visiva e copy nuovi, mantenendo i fatti verificati (startup innovativa e benefit, fondata nel 2024, founder accreditato MIMIT, sede a San Lazzaro di Savena, servizi reali).

## Mappatura sintomo → skill → correzione

| # | Sintomo dell'assessment | Skill applicate | Correzione in `rebrand/` |
|---|---|---|---|
| 1 | Nessuna prenotazione consulenza online (CRITICO) | `cmo-landing-page-builder`, `cmo-page-cro` | CTA primario unico "Prenota un assessment" ripetuto; sezione prenotazione con scelta fascia oraria; pagina Contatti dedicata |
| 2 | Form con campi "New Field" (CRITICO) | `cmo-form-cro`, `cmo-copywriting` | Form qualificato con etichette reali: tema, organizzazione, fascia preferita, contesto, consenso privacy; stato di successo e messaggi per tema |
| 3 | Servizi non pacchettizzati (ALTO) | `cmo-offer-design`, `cmo-pricing-strategy`, `cmo-copywriting` | Tre percorsi d'ingresso: Check-up Energetico, Transizione 5.0 Ready, CER Starter, con output e perimetro chiari |
| 4 | Nessun lead magnet (ALTO) | `cmo-lead-magnets`, `cmo-content-strategy` | Pagina Risorse con 6 guide/checklist richiedibili e newsletter nel footer |
| 5 | Nessuna prova sociale (ALTO) | `cmo-copywriting`, `cmo-brand-profile` | Sostituti onesti senza inventare clienti: credenziali founder, accreditamento MIMIT, status benefit, indipendenza, metodo documentale |
| 6 | Contenuti minimi, SEO debole (MEDIO) | `cmo-seo-audit`, `cmo-site-architecture`, `cmo-ai-visibility-audit` | Titoli/meta unici, H1 singolo, copy esteso per intento, architettura a hub servizi, internal linking, sitemap, robots |
| 7 | Nessun segnale per le AI (ALTO) | `cmo-ai-visibility`, `cmo-schema-markup`, `cmo-aeo-content` | JSON-LD `ProfessionalService` + `FAQPage`, `llms.txt`, risposte dirette in FAQ, Open Graph |
| 8 | Vincoli piattaforma builder (MEDIO) | `cmo-landing-page-builder`, `cmo-technical-seo` | HTML statico leggero, CSS custom properties, zero dipendenze, pronto per hosting/CDN |

## Direzione di marca (skill: positioning, brand-naming)

- **Nome:** Numina — dal latino *numen*, lo spirito vitale che anima un luogo. Suggerisce energia e intelligenza, è breve, pronunciabile in italiano e non descrittivo (più difendibile di "Energy Consulting").
- **Promessa:** "Energia sotto controllo. Crescita che si dimostra." Un solo piano che collega energia, ESG e incentivi.
- **Pubblico:** imprese energivore e supply chain industriale, enti/associazioni, condomìni con amministratore.
- **Voce:** concreta, indipendente, senza superlativi; il cliente è il protagonista, Numina è la guida con un metodo.
- **Identità:** verde profondo `#0c2b23` / `#175c48`, lime `#d8f26a`, serif display + sans di sistema. Contrasti verificati WCAG AA (vedi sotto).
- **Da verificare prima dell'uso reale:** disponibilità dominio/handle, ricerca marchio EUIPO/UIBM, native check linguistico (skill `cmo-brand-naming`).

## Qualità verificata

- Link interni: 0 rotti su 13 pagine (script di crawl su server locale).
- HTML: un solo `h1` per pagina, `alt` su tutte le immagini, label collegate, anchor valide.
- JS: `node --check` ok; form con validazione, stato di successo, preselezione tema da CTA e `prefers-reduced-motion` rispettato.
- CSS: graffe bilanciate, nessuna classe HTML senza regola; layout responsive con breakpoint 1020/720 px e menu mobile.
- Contrasto: tutte le coppie testo/sfondo ≥ 4,5:1 (WCAG 2.2 AA), testo grande ≥ 3:1.
- AI/SEO: JSON-LD valido su tutte le pagine rebrand, `sitemap.xml`, `robots.txt`, `llms.txt`, canonical e Open Graph.

## Cosa non è incluso (onestà)

- Nessuna testimonianza, logo cliente o numero di risultato inventato: il report segnala l'assenza di prova sociale e le skill vietano di fabbricarla. Sono stati usati sostituti onesti (credenziali, processo, indipendenza).
- Nessun prezzo inventato: i pacchetti indicano l'attività iniziale gratuita e rinviano a preventivo scritto.
- Nessuna disponibilità reale di agenda: la prenotazione è dimostrativa. Per la produzione serve un backend (es. scheduling + CRM) e l'informativa privacy definitiva.
- I file `llms.txt`, sitemap e canonical usano il dominio segnaposto `www.numina.energy`: da aggiornare al dominio reale.
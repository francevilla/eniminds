// Single source of truth for Numina copy. All facts trace to the cloned
// eniminds.com content and the assessment documents in the repo.

export const COMPANY = {
  name: 'Numina',
  legal: 'Numina S.r.l.',
  email: 'info@numina.energy',
  city: 'San Lazzaro di Savena (BO)',
  founded: '2024',
  tagline: 'Energia sotto controllo. Crescita che si dimostra.',
};

// CTA condivisi: un solo invito primario, ripetuto senza varianti.
export const CTA = {
  assessment: "Prenota l'assessment gratuito",
  assessmentShort: "Prenota l'assessment",
  guides: 'Consulta le guide operative',
};

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/servizi', label: 'Servizi' },
  { to: '/metodo', label: 'Metodo' },
  { to: '/chi-siamo', label: 'Chi siamo' },
  { to: '/risorse', label: 'Risorse' },
  { to: '/blog', label: 'Blog' },
  { to: '/contatti', label: 'Contatti' },
];

export const SERVICES = [
  {
    icon: '/assets/icon-energia.svg',
    title: 'Energia',
    text: 'Tutoraggio energetico, diagnosi, verifica contrattuale e conciliazioni ARERA: sappiamo dove finiscono i tuoi euro e come recuperarli.',
    to: '/servizi#energia',
    cta: 'Analizza i costi energetici',
  },
  {
    icon: '/assets/icon-esg.svg',
    title: 'Sostenibilità e carbon',
    text: 'Piani ESG e carbon management che partono dai consumi reali: emissioni misurate, obiettivi di riduzione, reporting difendibile.',
    to: '/servizi#esg',
    cta: 'Struttura il piano ESG',
  },
  {
    icon: '/assets/icon-innovazione.svg',
    title: 'Innovazione e incentivi',
    text: "Piani 4.0, Transizione 5.0 e R&S con pre-analisi di eleggibilità e perizie asseverate, prima delle scadenze.",
    to: '/servizi#incentivi',
    cta: 'Verifica gli incentivi 5.0',
  },
  {
    icon: '/assets/icon-cer.svg',
    title: 'Comunità energetiche',
    text: 'Dalla fattibilità alla costituzione e gestione di CER e gruppi di autoconsumo, integrate con il piano energetico.',
    to: '/servizi#cer',
    cta: 'Valuta la tua CER',
  },
  {
    icon: '/assets/icon-assessment.svg',
    title: 'Assessment iniziale',
    text: "Il punto di partenza: 45 minuti per capire dove sei, cosa vale la pena fare e in che ordine. Gratis e senza impegno.",
    to: '/metodo',
    cta: 'Scopri il metodo',
  },
  {
    icon: '/assets/icon-assessment.svg',
    title: 'Diagnosi e perizie',
    text: "Diagnosi energetiche, diagnosi obbligatorie ex D.Lgs. 102/2014 e perizie asseverate Industria 4.0: requisiti, misure e documenti che reggono i controlli.",
    to: '/servizi#diagnosi',
    cta: 'Verifica gli obblighi',
  },
  {
    icon: '/assets/icon-portfolio.svg',
    title: 'Finanza agevolata',
    text: "Bandi, crediti d'imposta, contributi e strumenti agevolati: verifichiamo requisiti e scadenze prima di costruire il piano.",
    to: '/servizi#finanza-agevolata',
    cta: 'Trova i bandi adatti',
  },
  {
    icon: '/assets/icon-esg.svg',
    title: 'Condomìni e immobili',
    text: "Gestione ordinaria e piani di sostenibilità che aumentano il valore dell'immobile, anche in affiancamento all'amministratore.",
    to: '/servizi#condomini',
    cta: 'Valorizza il condominio',
  },
];

export const STEPS = [
  {
    title: 'Assessment di 45 minuti',
    text: 'Guardiamo bollette, obiettivi e scadenze. Individuiamo una priorità concreta e ti diciamo se possiamo aiutarti davvero.',
  },
  {
    title: 'Piano con priorità e ritorno',
    text: 'Ricevi un perimetro scritto: attività, tempi, documenti necessari e risultato atteso. Niente voci vaghe.',
  },
  {
    title: 'Esecuzione e verifica',
    text: 'Gestiamo diagnosi, pratiche e reporting, e verifichiamo i risultati con te a intervalli concordati.',
  },
];

export const PACKAGES = [
  {
    name: 'Check-up Energetico',
    who: 'Per imprese che vogliono capire dove vanno i costi',
    price: 'Assessment iniziale gratuito',
    interest: 'assessment',
    cta: 'Prenota il check-up gratuito',
    features: [
      'Lettura di bollette e contratti',
      'Mappa dei consumi e delle anomalie',
      'Tre azioni prioritarie, in ordine di ritorno',
      'Indicazione su diagnosi e monitoraggio',
    ],
  },
  {
    name: 'Transizione 5.0 Ready',
    who: 'Per imprese con investimenti in efficienza ed energia',
    price: 'Pre-analisi di eleggibilità',
    interest: 'incentivi',
    cta: "Verifica l'eleggibilità 5.0",
    featured: true,
    features: [
      'Verifica requisiti 4.0 / 5.0 / R&S',
      'Stima del risparmio energetico atteso',
      'Roadmap documentale e scadenze',
      'Affiancamento per perizie asseverate',
    ],
  },
  {
    name: 'CER Starter',
    who: 'Per enti, aziende e territori che valutano una comunità',
    price: 'Studio di fattibilità iniziale',
    interest: 'cer',
    cta: 'Valuta la tua CER',
    features: [
      'Verifica di cabina e perimetro',
      'Stima di autoconsumo e benefici',
      'Modello di governance e ruoli',
      "Integrazione con il piano energetico",
    ],
  },
];

export const FAQS = [
  {
    q: 'Quanto costa una diagnosi energetica?',
    a: "Dipende da perimetro, siti e dati disponibili. Dopo l'assessment gratuito ricevi un preventivo scritto con attività e risultato atteso. La diagnosi può spesso rientrare in percorsi agevolati 4.0/5.0: lo verifichiamo prima di proporti qualsiasi attività.",
  },
  {
    q: "Possiamo accedere ai crediti Transizione 5.0?",
    a: "Serve una verifica tecnica: tipologia di investimento, risparmio energetico conseguibile e documentazione disponibile. Nella pre-analisi ti diciamo con chiarezza se ci sono i presupposti, prima di impegnare budget in perizie.",
  },
  {
    q: "Una comunità energetica conviene anche a un'azienda?",
    a: "Dipende da profilo di consumo, disponibilità di superfici o impianti e soggetti vicini sulla stessa cabina primaria. Lo studio di fattibilità iniziale chiarisce numeri e ruoli prima della costituzione.",
  },
  {
    q: "Lavorate anche con i condomìni?",
    a: "Sì, con e senza amministratore. Gestiamo gli adempimenti ordinari e progettiamo piani di sostenibilità che valorizzano l'immobile, affiancando l'amministratore quando presente.",
  },
  {
    q: 'Cosa devo preparare per il primo incontro?',
    a: "Bastano due o tre bollette recenti, un'idea degli obiettivi e le scadenze che hai in testa. Se hai già audit, contratti o perizie, portali: accelerano la lettura.",
  },
  {
    q: 'Sostituite il nostro energy manager o il consulente ESG?',
    a: "No, li rendiamo più efficaci. Possiamo affiancare i referenti interni o i consulenti esistenti con la parte tecnica, energetica e documentale.",
  },
  {
    q: "La mia impresa è obbligata alla diagnosi ex D.Lgs. 102/2014?",
    a: "L'obbligo riguarda grandi imprese e imprese a forte consumo di energia. Grandi imprese: oltre 250 occupati oppure fatturato oltre 50 milioni e bilancio oltre 43 milioni. Energivore: consumi sopra 1 GWh/anno nei settori degli elenchi CSEA. Ci sono esenzioni per consumi sotto 50 tep e per sistemi ISO 50001, ISO 14001 o EMAS con audit conforme. Verifichiamo il perimetro e l'eventuale esenzione prima di proporti la diagnosi.",
  },
  {
    q: 'Cosa serve per una perizia Industria 4.0?',
    a: "Servono le caratteristiche tecniche dei beni rispetto agli allegati applicabili e la prova dell'interconnessione al sistema aziendale di gestione della produzione o alla rete di fornitura. Prepariamo l'analisi tecnica e coordiniamo il professionista abilitato, con fatture, schede, layout di rete, log e date di entrata in funzione.",
  },
  {
    q: 'Cosa cambia con CACER e Tariffa Chiara?',
    a: "CACER è il quadro delle configurazioni di autoconsumo e condivisione dell'energia rinnovabile: CER, gruppi di autoconsumo e autoconsumo a distanza. Tariffa Chiara è il nuovo modo di leggere bollette e offerte, con vendita separata da rete e oneri. Insieme permettono di verificare i costi e stimare il valore dell'energia condivisa.",
  },
];

export const SERVICE_SECTIONS = [
  {
    id: 'energia',
    eyebrow: '01 · Energy management',
    title: 'Prima si capisce. Poi si risparmia.',
    lead: 'Tutoraggio energetico continuativo, diagnosi e verifica contrattuale. Lavoriamo su dati reali, non su stime da brochure.',
    bullets: [
      'Analisi di bollette, contratti e curve di carico',
      'Diagnosi energetiche e piani di efficientamento',
      'Verifica degli aspetti contrattuali e regolatori',
      'Conciliazioni ARERA e supporto nelle controversie',
      'Monitoraggio dei risultati con report periodici',
    ],
    interest: 'assessment',
    cta: 'Prenota il check-up gratuito',
  },
  {
    id: 'cer',
    eyebrow: '02 · Comunità energetiche',
    title: 'Produci, condividi, rendicontalo.',
    lead: "Progettiamo e gestiamo configurazioni CACER (CER, gruppi di autoconsumo e autoconsumo a distanza) e leggiamo le bollette con la logica della Tariffa Chiara: vendita separata da rete e oneri, così i numeri si verificano.",
    bullets: [
      'Studio di fattibilità: cabina primaria, consumi, impianti',
      'Scelta della configurazione CACER: CER, gruppo o autoconsumo a distanza',
      'Costituzione del soggetto giuridico, governance e modello di riparto',
      "Gestione operativa, reporting e valorizzazione dell'energia condivisa",
      'Lettura bolletta in ottica Tariffa Chiara: vendita, rete, oneri e imposte separati',
    ],
    interest: 'cer',
    cta: 'Valuta la tua CER',
  },
  {
    id: 'esg',
    eyebrow: '03 · Sostenibilità e carbon',
    title: "L'ESG che regge le domande di clienti, banche e auditor.",
    lead: 'Piani di sostenibilità e carbon management costruiti sui dati dei consumi: misuriamo le emissioni, definiamo obiettivi di riduzione, prepariamo un reporting difendibile.',
    bullets: [
      'Analisi di materialità e perimetro di rendicontazione',
      'Inventario emissioni GHG e baseline',
      'Piano di riduzione con azioni, costi e priorità',
      'Eventuale compensazione delle emissioni residue',
      'Documento di sostenibilità pronto per gli stakeholder',
    ],
    interest: 'esg',
    cta: 'Struttura il piano ESG',
  },
  {
    id: 'incentivi',
    eyebrow: "04 · Innovazione e crediti d'imposta",
    title: '4.0, 5.0 e R&S: prima i requisiti, poi le perizie.',
    lead: "Sviluppiamo piani di innovazione orientati alla sostenibilità e verifichiamo l'eleggibilità prima che tu impegni budget. Le perizie asseverate arrivano quando il percorso è solido.",
    bullets: [
      "Pre-analisi di eleggibilità Industria 4.0, Transizione 5.0, R&S",
      'Stima del risparmio energetico conseguibile',
      'Roadmap documentale, scadenze e responsabilità',
      'Affiancamento per perizie asseverate e pratiche',
      'Piani di innovazione collegati a CER ed ESG',
    ],
    interest: 'incentivi',
    cta: "Verifica l'eleggibilità 5.0",
  },
  {
    id: 'condomini',
    eyebrow: '05 · Condomìni e immobili',
    title: 'Dalla gestione ordinaria al valore sostenibile.',
    lead: "Affianchiamo condomìni con e senza amministratore: gli adempimenti di sempre e un piano di sostenibilità che aumenta il valore dell'immobile.",
    bullets: [
      'Gestioni ordinarie condominiali e immobiliari',
      'Tabelle millesimali, regolamenti e revisioni',
      'Assistenza sinistri e supporto nelle liti condominiali',
      "Piano di sostenibilità e valorizzazione immobiliare",
      "Affiancamento agli amministratori che vogliono innovare",
    ],
    interest: 'condominio',
    cta: 'Valorizza il condominio',
  },
  {
    id: 'diagnosi',
    eyebrow: '06 · Diagnosi e perizie',
    title: 'Diagnosi energetiche e perizie che reggono i controlli.',
    lead: "Eseguiamo diagnosi utili a decidere e diagnosi valide per l'obbligo del D.Lgs. 102/2014, con dati misurati e tracciabili. Prepariamo e coordiniamo le perizie asseverate per i beni Industria 4.0, con l'interconnessione documentata.",
    bullets: [
      'Diagnosi energetica di sito, processo o edificio con bilancio energetico e indici',
      'Diagnosi obbligatoria ex D.Lgs. 102/2014 per grandi imprese ed energivore',
      'Verifica esenzioni: ISO 50001, ISO 14001, EMAS o consumi sotto 50 tep',
      'Supporto alla trasmissione ENEA Audit102 e agli adempimenti collegati',
      'Perizie asseverate Industria 4.0 con analisi tecnica e prova di interconnessione',
    ],
    interest: 'diagnosi',
    cta: 'Verifica gli obblighi 102/2014',
  },
  {
    id: 'finanza-agevolata',
    eyebrow: '07 · Finanza agevolata',
    title: "L'agevolazione giusta, prima della scadenza.",
    lead: "Mappiamo bandi, crediti d'imposta, contributi in conto capitale e strumenti finanziari per energia, innovazione ed ESG. Partiamo dai requisiti: se non ci sono, non costruiamo il progetto.",
    bullets: [
      'Ricognizione di bandi nazionali, regionali ed europei pertinenti',
      "Crediti d'imposta, iperammortamento e Transizione 5.0",
      'Contributi PNRR e a fondo perduto per CER e autoconsumo',
      'Finanza sostenibile: linee di credito e strumenti ESG',
      'Business plan, documentazione e monitoraggio degli adempimenti',
    ],
    interest: 'finanza',
    cta: 'Trova le agevolazioni adatte',
  },
];

export const RESOURCES = [
  {
    icon: '/assets/icon-assessment.svg',
    title: 'Checklist Transizione 5.0',
    text: "I sette documenti da raccogliere prima di una pre-analisi di eleggibilità, e gli errori che fanno perdere tempo.",
    interest: 'incentivi',
    cta: 'Richiedi la checklist 5.0',
  },
  {
    icon: '/assets/icon-energia.svg',
    title: 'Leggere una bolletta',
    text: 'Le voci che contano davvero, come individuare anomalie e cosa chiedere al fornitore prima di rinegoziare.',
    interest: 'assessment',
    cta: 'Richiedi la guida bolletta',
  },
  {
    icon: '/assets/icon-cer.svg',
    title: 'CER: test di fattibilità',
    text: 'Dieci domande per capire se una comunità energetica ha senso nel tuo perimetro, prima di uno studio completo.',
    interest: 'cer',
    cta: 'Fai il test di fattibilità',
  },
  {
    icon: '/assets/icon-esg.svg',
    title: 'Piano ESG minimo',
    text: "Da dove partire quando un cliente o una banca chiede un report: perimetro, baseline, tre obiettivi credibili.",
    interest: 'esg',
    cta: 'Richiedi il piano ESG',
  },
  {
    icon: '/assets/icon-assessment.svg',
    title: 'Diagnosi: cosa aspettarsi',
    text: "Cosa deve contenere una diagnosi energetica utile, e quali segnali indicano un documento fatto solo per l'archivio.",
    interest: 'assessment',
    cta: 'Richiedi la guida diagnosi',
  },
  {
    icon: '/assets/icon-esg.svg',
    title: 'Condominio sostenibile',
    text: "Le azioni che aumentano davvero il valore dell'immobile, in che ordine farle e come coinvolgere i condomini.",
    interest: 'condominio',
    cta: 'Richiedi la guida condominio',
  },
  {
    icon: '/assets/icon-assessment.svg',
    title: 'Obbligo diagnosi 102/2014',
    text: "Chi è obbligato, esenzioni, scadenze e documenti: la checklist per capire se la tua impresa deve trasmettere la diagnosi a ENEA.",
    interest: 'diagnosi',
    cta: "Verifica l'obbligo 102/2014",
  },
  {
    icon: '/assets/icon-innovazione.svg',
    title: 'Perizia Industria 4.0',
    text: "Cosa deve dimostrare una perizia asseverata: caratteristiche dei beni, interconnessione e documentazione per non perdere il beneficio.",
    interest: 'diagnosi',
    cta: 'Richiedi la guida perizia',
  },
  {
    icon: '/assets/icon-portfolio.svg',
    title: 'Mappa della finanza agevolata',
    text: "Bandi, crediti d'imposta e contributi per energia e innovazione: come leggere requisiti, intensità e scadenze senza promesse.",
    interest: 'finanza',
    cta: 'Richiedi la mappa bandi',
  },
  {
    icon: '/assets/icon-cer.svg',
    title: 'CACER e Tariffa Chiara',
    text: "Le configurazioni di autoconsumo e la nuova struttura della bolletta: come usarle per verificare i costi e valorizzare l'energia condivisa.",
    interest: 'cer',
    cta: 'Richiedi la guida CACER',
  },
];

export const INTEREST_LABELS = {
  assessment: 'Costi energetici / diagnosi',
  incentivi: "Transizione 5.0 / crediti d'imposta",
  cer: 'Comunità energetica',
  esg: 'Piano ESG / carbon management',
  condominio: 'Condominio o immobile',
  mercato: 'Vendita/acquisto energia e trading',
  diagnosi: 'Diagnosi energetica / perizia 4.0',
  finanza: 'Finanza agevolata / bandi',
  altro: 'Altro',
};

export const INTEREST_MESSAGES = {
  assessment: "Ti ricontattiamo entro 1 giorno lavorativo per confermare l'assessment.",
  cer: 'Ti inviamo subito la checklist CER e ti contattiamo per il passo successivo.',
  incentivi: "Ti contattiamo per verificare l'eleggibilità e i documenti necessari.",
  esg: 'Ti contattiamo per capire obiettivi, perimetro e tempistiche del piano ESG.',
  condominio: 'Ti contattiamo per una prima valutazione del condominio.',
  mercato: 'Ti ricontatta il nostro desk energia per capire volumi, profilo e obiettivi.',
  diagnosi: 'Ti contattiamo per verificare obblighi, perimetro e documenti necessari.',
  finanza: 'Ti contattiamo per mappare bandi e requisiti applicabili al tuo progetto.',
  altro: 'Ti ricontattiamo entro 1 giorno lavorativo.',
};

export const MARKET_INTRO = {
  eyebrow: 'Mercato energetico',
  title: 'Compriamo, vendiamo e gestiamo energia. Anche per chi non ha un trading desk.',
  lead: "Accanto alla consulenza, operiamo sulla filiera: ritiriamo energia rinnovabile dai piccoli produttori, vendiamo elettricità e gas al contatore attraverso i reseller e gestiamo portafoglio, dispacciamento e trading per chi preferisce un partner invece di una struttura interna.",
};

export const MARKET_SERVICES = [
  {
    icon: '/assets/icon-produttori.svg',
    title: 'Ai produttori',
    text: "Acquistiamo energia rinnovabile dai piccoli produttori con condizioni chiare e pianificazione su misura: valorizziamo l'energia immessa senza che tu debba costruirti un accesso al mercato.",
    to: '/contatti?interesse=mercato#prenota',
    cta: 'Valuta la cessione di energia',
  },
  {
    icon: '/assets/icon-reseller.svg',
    title: 'Ai reseller',
    text: 'Vendiamo energia elettrica e gas al contatore dei clienti finali, dove i reseller acquistano per rivendere: supply affidabile, condizioni competitive e un partner per crescere.',
    to: '/contatti?interesse=mercato#prenota',
    cta: 'Diventa partner di fornitura',
  },
  {
    icon: '/assets/icon-portfolio.svg',
    title: 'Portfolio management',
    text: "Gestiamo il portafoglio energetico con esperienza di settore, sistemi informativi, desk di trading e previsioni basate su modelli di intelligenza artificiale sviluppati internamente: niente trading desk interno da mantenere.",
    to: '/contatti?interesse=mercato#prenota',
    cta: 'Parla del tuo portafoglio',
  },
  {
    icon: '/assets/icon-dispacciamento.svg',
    title: 'Dispacciamento energia',
    text: "Gestiamo la supply chain di approvvigionamento e produzione con precisione: per chi non vuole strutturarsi su questa parte della filiera offriamo accesso competitivo al mercato e affidabilità nel tempo.",
    to: '/contatti?interesse=mercato#prenota',
    cta: 'Richiedi condizioni di dispacciamento',
  },
  {
    icon: '/assets/icon-trading.svg',
    title: 'Trading energetico',
    text: "Mettiamo il nostro desk al servizio di partner e investitori: strategie per massimizzare il valore dell'energia e gestire i rischi operativi e di mercato, con reporting trasparente.",
    to: '/contatti?interesse=mercato#prenota',
    cta: 'Parla con il desk trading',
  },
];

export const MARKET_POINTS = [
  'Previsioni e analisi con modelli di intelligenza artificiale sviluppati internamente',
  'Energia consegnata al contatore, senza un trading desk dedicato da parte tua',
  'Esperienza di filiera: produzione, supply, dispacciamento e vendita finale',
  'Condizioni e rischi gestiti con metodo, non con promesse',
];

export const REGOLATORIO = {
  eyebrow: 'Normativa e strumenti',
  title: 'CACER e Tariffa Chiara: due bussole per leggere il mercato',
  lead: "Le regole cambiano il modo di produrre, condividere e leggere l'energia. Le usiamo come strumenti di lavoro, non come slogan.",
  cards: [
    {
      title: 'CACER',
      subtitle: "Configurazioni di Autoconsumo per la Condivisione dell'Energia Rinnovabile",
      text: "Il quadro introdotto dal D.Lgs. 199/2021 e disciplinato dal decreto MASE 414/2023 e dal TIAD ARERA. Comprende CER, gruppi di autoconsumatori e autoconsumo a distanza: l'energia rinnovabile si condivide sotto la stessa cabina primaria e la quota condivisa può accedere a valorizzazione e incentivi.",
      bullets: [
        'Configurazioni: CER, gruppi di autoconsumo, autoconsumo a distanza',
        'Requisito chiave: stessa cabina primaria per accedere agli incentivi',
        'Impianti fino a 1 MW per la tariffa incentivante; oltre, solo valorizzazione',
        'Tariffa incentivante e, per i comuni sotto 5.000 abitanti, contributo PNRR',
      ],
      source: {
        label: 'MASE · Contesto normativo delle CER',
        url: 'https://culturaeconsapevolezza.mase.gov.it/news/il-contesto-normativo-delle-cer',
      },
    },
    {
      title: 'Tariffa Chiara',
      subtitle: 'Bollette e offerte con vendita, rete e oneri separati',
      text: "Dal 1° luglio 2025 la bolletta luce e gas ha una struttura standard: frontespizio unificato, scontrino dell'energia e box offerta. Nei contratti e sui siti dei venditori i corrispettivi di vendita sono separati da rete e oneri, con codice offerta, condizioni tecnico-economiche e scheda sintetica.",
      bullets: [
        'Frontespizio unificato: dati fornitura, importo e assistenza',
        "Scontrino dell'energia: quota consumi, quota fissa e quota potenza",
        'Box offerta: codice offerta e condizioni economiche applicate',
        'Dal 1° aprile 2026: un corrispettivo fisso annuo e uno variabile',
      ],
      source: {
        label: 'ARERA · Nuova bolletta luce e gas',
        url: 'https://www.arera.it/nuova-bolletta',
      },
    },
  ],
};

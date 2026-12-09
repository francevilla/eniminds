import { Link } from 'react-router-dom';
import { CTA, FAQS, PACKAGES, STEPS } from '../content';
import { CtaBanner, Eyebrow } from '../components/ui';
import LeadForm, { ContactAside } from '../components/LeadForm';
import { Reveal, Stagger, StaggerItem } from '../components/motion';
import DashboardSection from '../components/Dashboard';
import MarketSection from '../components/MarketSection';
import { FAQSchema } from '../components/Seo';

const PROBLEMS = [
  ['Costi', 'Costi che non si spiegano.', 'Fatture e contratti senza una lettura tecnica: si paga senza sapere dove si perde margine.'],
  ['Dati', 'ESG come adempimento.', "Dati raccolti una volta l'anno, senza un piano che li trasformi in competitività."],
  ['Tempo', 'Incentivi a rischio.', 'Perizie e pre-analisi preparate tardi, quando le finestre si stanno chiudendo.'],
];

const PROOF = [
  ['2024', 'startup innovativa e società benefit'],
  ['45 min', 'assessment iniziale, online o a Bologna'],
  ['Un piano', 'energia, ESG e incentivi collegati'],
  ['Zero claim', 'nessun risparmio promesso senza dati'],
];

const WHY = [
  ['Founder accreditato MIMIT.', "Esperienza ultradecennale su energia e innovazione, con un passato nella tutela dei consumatori."],
  ['Indipendenza.', 'Non vendiamo impianti né contratti luce: la nostra raccomandazione guarda solo al tuo ritorno.'],
  ['Metodo documentale.', 'Ogni attività lascia un output che puoi mostrare a soci, banche, clienti o auditor.'],
  ['Società benefit.', 'La sostenibilità non è un servizio che vendiamo: è il modo in cui siamo costituiti.'],
];

const HOME_SERVICES = [
  { num: '01', title: 'Energia', text: 'Tutoraggio, diagnosi, verifica contrattuale e conciliazioni ARERA.', to: '/servizi#energia', cta: 'Analizza i costi energetici' },
  { num: '02', title: 'Sostenibilità e carbon', text: 'Piani ESG e carbon management dai consumi reali.', to: '/servizi#esg', cta: 'Struttura il piano ESG' },
  { num: '03', title: 'Innovazione e incentivi', text: '4.0, Transizione 5.0 e R&S: prima i requisiti, poi le perizie.', to: '/servizi#incentivi', cta: 'Verifica gli incentivi 5.0' },
  { num: '04', title: 'Comunità energetiche', text: 'CER, gruppi di autoconsumo e autoconsumo a distanza.', to: '/servizi#cer', cta: 'Valuta la tua CER' },
  { num: '05', title: 'Diagnosi e perizie', text: 'D.Lgs. 102/2014 e perizie asseverate 4.0.', to: '/servizi#diagnosi', cta: 'Verifica gli obblighi' },
  { num: '06', title: 'Finanza agevolata', text: "Bandi, crediti d'imposta e contributi: requisiti prima delle scadenze.", to: '/servizi#finanza-agevolata', cta: 'Trova i bandi adatti' },
  { num: '07', title: 'Condomìni e immobili', text: "Gestione ordinaria e valore sostenibile dell'immobile.", to: '/servizi#condomini', cta: 'Valorizza il condominio' },
  { num: '08', title: 'Assessment iniziale', text: '45 minuti per capire da dove partire. Gratis e senza impegno.', to: '/metodo', cta: 'Scopri il metodo' },
  { num: '09', title: 'Mercato energetico', text: 'Produttori, reseller, portfolio, dispacciamento e trading.', to: '/servizi#mercato-energetico', cta: 'Esplora i servizi di filiera' },
];

function HeroSheet() {
  return (
    <div className="sheet">
      <div className="sheet-head"><span>Scheda di lettura · A</span><span className="sim">Simulazione</span></div>
      <div className="sheet-body">
        <p className="sheet-title">Luce · seconda casa</p>
        <p className="sheet-sub">Settembre 2026 · 49 kWh · 3 kW</p>
        <div className="metric"><span>Vendita</span><b>31,52 €</b></div>
        <div className="metric"><span>Rete</span><b>8,57 €</b></div>
        <div className="metric"><span>Oneri di sistema</span><b>9,54 €</b></div>
        <div className="metric"><span>Imposte</span><b>6,18 €</b></div>
        <div className="metric"><span>Totale</span><b>55,81 €</b></div>
        <div className="sheet-foot"><span>Fonte: bolletta di esempio</span><span>Δ fissa 7,92 €</span></div>
      </div>
      <div className="delta-badge">+7,92 €/mese<br />quota fissa non residente</div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <Reveal y={18}><p className="rule-label"><span className="n">01</span> Consulenza energia, ESG e innovazione</p></Reveal>
            <Reveal y={22} delay={0.05}>
              <h1>Energia sotto controllo. <em>Crescita che si dimostra.</em></h1>
            </Reveal>
            <Reveal y={22} delay={0.12}>
              <p className="lead">Bollette, consumi e obblighi diventano un piano unico e verificabile. Partiamo dai dati, scriviamo il perimetro, eseguiamo e verifichiamo.</p>
            </Reveal>
            <Reveal y={22} delay={0.18}>
              <div className="hero-actions">
                <Link className="btn btn-lime" to="/contatti#prenota">{CTA.assessment}</Link>
                <Link className="btn btn-ghost-light" to="/risorse#demo-bolletta">Prova la demo bollette</Link>
              </div>
              <div className="risk">
                <span>45 minuti, senza impegno</span>
                <span>Founder accreditato MIMIT</span>
                <span>Società benefit</span>
              </div>
            </Reveal>
          </div>
          <Reveal y={26} delay={0.12}><HeroSheet /></Reveal>
        </div>
      </section>

      <section className="proof" aria-label="Fatti">
        <div className="wrap">
          <Stagger className="proof-grid">
            {PROOF.map(([title, sub]) => (
              <StaggerItem key={title} className="proof-item">
                <strong>{title}</strong><span>{sub}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap grid-12">
          <div className="col-7">
            <Reveal>
              <p className="rule-label"><span className="n">02</span> Il problema</p>
              <h2>Bollette, reporting e bandi non parlano tra loro.</h2>
              <p className="lead">Il problema raramente è una sola voce di costo. È la mancanza di un perimetro comune: i consumi non diventano baseline, la baseline non orienta gli investimenti, gli investimenti non arrivano in tempo per le finestre.</p>
            </Reveal>
          </div>
          <Reveal className="aside-note" y={16}><b>Nota di metodo</b>Prima il fatto, poi l'aggettivo. Ogni numero pubblico ha valore, unità, periodo, perimetro e fonte.</Reveal>
          <div className="col-8 indent">
            <Stagger className="steps">
              {PROBLEMS.map(([kicker, title, text], i) => (
                <StaggerItem key={title} className="step">
                  <span className="micro" style={{ display: 'block', marginBottom: 14 }}>{`0${i + 1} / ${kicker}`}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="section panel">
        <div className="wrap">
          <div className="grid-12">
            <div className="col-7">
              <Reveal><p className="rule-label"><span className="n">03</span> Cosa facciamo</p><h2>Nove aree, un solo metodo di lavoro.</h2></Reveal>
            </div>
            <div className="col-5">
              <Reveal><p className="lead">Non vendiamo adempimenti isolati. Ogni attività lascia un documento che serve al passaggio successivo.</p></Reveal>
            </div>
          </div>
          <Stagger className="service-index" style={{ marginTop: 44 }}>
            {HOME_SERVICES.map((service) => (
              <Link key={service.title} to={service.to}>
                <span className="num">{service.num}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <span className="go">{service.cta} →</span>
              </Link>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section dark" id="metodo">
        <div className="wrap">
          <div className="grid-12">
            <div className="col-7">
              <Reveal><p className="rule-label"><span className="n">04</span> Come si inizia</p><h2>Dal primo confronto a un piano con i numeri.</h2></Reveal>
            </div>
            <div className="col-5">
              <Reveal><p className="lead">Tre passaggi, nessuna proposta commerciale generica. Se non c'è un ritorno, te lo diciamo al primo passaggio.</p></Reveal>
            </div>
          </div>
          <Stagger className="steps">
            {STEPS.map((step, i) => (
              <StaggerItem key={step.title} className="step">
                <span className="micro" style={{ display: 'block', marginBottom: 14 }}>{`0${i + 1} / ${['Ascolto', 'Perimetro', 'Verifica'][i]}`}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal><p style={{ marginTop: 42 }}><Link className="btn btn-lime" to="/contatti#prenota">{CTA.assessment}</Link></p></Reveal>
        </div>
      </section>

      <DashboardSection />

      <section className="section">
        <div className="wrap">
          <div className="grid-12">
            <div className="col-7">
              <Reveal>
                <p className="rule-label"><span className="n">06</span> Punti di partenza</p>
                <h2>Scegli da dove vuoi cominciare.</h2>
              </Reveal>
            </div>
            <div className="col-5">
              <Reveal><p className="lead">Tre percorsi chiari, pensati per il momento in cui ti trovi. Il primo passo è sempre lo stesso: capire i numeri.</p></Reveal>
            </div>
          </div>
          <Stagger className="packages">
            {PACKAGES.map((pack) => (
              <StaggerItem key={pack.name} className={`package${pack.featured ? ' featured' : ''}`}>
                {pack.featured && <span className="tag">Più richiesto</span>}
                <h3>{pack.name}</h3>
                <p className="who">{pack.who}</p>
                <p className="price">{pack.price}</p>
                <ul>
                  {pack.features.map((feature) => (
                    <li key={feature}><span aria-hidden="true" style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)' }}>✓</span><span>{feature}</span></li>
                  ))}
                </ul>
                <Link className={`btn ${pack.featured ? 'btn-primary' : 'btn-outline'}`} to={`/contatti?interesse=${pack.interest}#prenota`}>
                  {pack.cta}
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal>
            <p className="fineprint">I percorsi iniziali sono gratuiti e non costituiscono proposta contrattuale. Eventuali attività successive vengono preventivate per iscritto dopo l&apos;assessment. Le agevolazioni sono soggette ai requisiti di legge e alle finestre vigenti.</p>
          </Reveal>
        </div>
      </section>

      <MarketSection compact id="mercato-energetico" />

      <section className="section">
        <div className="wrap grid-12">
          <div className="col-5">
            <Reveal>
              <p className="rule-label"><span className="n">07</span> Perché Numina</p>
              <h2>Le credenziali che contano, prima delle slide.</h2>
              <p className="lead">Siamo una realtà giovane con esperienza da senior. Il nostro lavoro è rendere leggibili temi opachi e trasformarli in decisioni.</p>
            </Reveal>
          </div>
          <div className="col-6 col-end-7">
            {WHY.map(([title, text]) => (
              <Reveal key={title}>
                <div className="note" style={{ marginBottom: 20 }}><strong>{title}</strong> {text}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section panel">
        <div className="wrap">
          <Reveal className="center">
            <p className="rule-label" style={{ justifyContent: 'center' }}><span className="n">08</span> Domande frequenti</p>
            <h2>Le risposte che cerchi prima di chiamarci</h2>
          </Reveal>
          <Reveal className="faq">
            {FAQS.map((faq) => (
              <details key={faq.q}><summary>{faq.q}</summary><p>{faq.a}</p></details>
            ))}
          </Reveal>
          <Reveal>
            <div className="legal-note"><strong>Nota trasparenza:</strong> questa è una versione dimostrativa rebranded del sito Eniminds, costruita per mostrare il miglioramento. Contatti, iscrizioni e prenotazioni sono simulati e non inviano dati.</div>
          </Reveal>
          <FAQSchema questions={FAQS} />
        </div>
      </section>

      <section className="section paper" id="prenota">
        <div className="wrap booking">
          <Reveal>
            <Eyebrow>Assessment iniziale</Eyebrow>
            <h2>Prenota 45 minuti con un consulente</h2>
            <p className="lead">Raccontaci il minimo indispensabile. Ti ricontattiamo entro un giorno lavorativo per confermare data e documenti utili.</p>
            <ContactAside />
          </Reveal>
          <Reveal delay={0.08}><LeadForm /></Reveal>
        </div>
      </section>
    </>
  );
}

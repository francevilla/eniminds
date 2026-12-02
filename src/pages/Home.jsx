import { Link } from 'react-router-dom';
import { FAQS, PACKAGES, SERVICES, STEPS } from '../content';
import { CheckIcon, Checklist, CtaBanner, Eyebrow } from '../components/ui';
import LeadForm, { ContactAside } from '../components/LeadForm';
import { Parallax, Reveal, Stagger, StaggerItem } from '../components/motion';
import MarketSection from '../components/MarketSection';

const PROBLEMS = [
  ['Costi che non si spiegano.', 'Fatture e contratti senza una lettura tecnica: si paga senza sapere dove si perde margine.'],
  ['ESG come adempimento.', "Dati raccolti una volta l'anno, senza un piano che li trasformi in competitività."],
  ['Incentivi a rischio.', 'Perizie e pre-analisi preparate tardi, quando le finestre si stanno chiudendo.'],
];

const PROOF = [
  ['Startup innovativa e benefit', 'costituita nel 2024'],
  ['Esperienza ultradecennale', 'energia, innovazione, tutela consumatori'],
  ['Accreditamento MIMIT', 'founder esperto di energia e innovazione'],
  ['45 minuti per iniziare', 'assessment online o a Bologna'],
];

const WHY = [
  ['Founder accreditato MIMIT.', "Esperienza ultradecennale su energia e innovazione, con un passato nella tutela dei consumatori."],
  ['Indipendenza.', 'Non vendiamo impianti né contratti luce: la nostra raccomandazione guarda solo al tuo ritorno.'],
  ['Metodo documentale.', 'Ogni attività lascia un output che puoi mostrare a soci, banche, clienti o auditor.'],
  ['Società benefit.', 'La sostenibilità non è un servizio che vendiamo: è il modo in cui siamo costituiti.'],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <Reveal y={18}><Eyebrow light>Consulenza energia, ESG e innovazione</Eyebrow></Reveal>
            <Reveal y={22} delay={0.05}>
              <h1>Energia sotto controllo. <em>Crescita che si dimostra.</em></h1>
            </Reveal>
            <Reveal y={22} delay={0.12}>
              <p className="lead">Aiutiamo imprese, enti e condomìni a tagliare i costi energetici, rendicontare l&apos;impatto ESG e accedere agli incentivi 4.0 e 5.0, con un piano unico e numeri verificabili.</p>
            </Reveal>
            <Reveal y={22} delay={0.18}>
              <div className="hero-actions">
                <Link className="btn btn-lime" to="/contatti#prenota">Prenota un assessment gratuito</Link>
                <Link className="btn btn-ghost-light" to="/risorse">Scarica la checklist Transizione 5.0</Link>
              </div>
              <div className="risk">
                <span><CheckIcon /> 45 minuti, senza impegno</span>
                <span><CheckIcon /> Founder accreditato MIMIT</span>
                <span><CheckIcon /> Società benefit</span>
              </div>
            </Reveal>
          </div>
          <Parallax className="hero-art" distance={45}>
            <img src="/assets/pattern.svg" alt="Rete energetica stilizzata: nodi e flussi di energia" width="900" height="600" />
            <div className="hero-badge"><strong>Un solo piano</strong><span>energia, ESG e incentivi collegati, non tre progetti separati</span></div>
          </Parallax>
        </div>
      </section>

      <section className="proof" aria-label="Credenziali">
        <div className="wrap">
          <Stagger className="proof-grid">
            {PROOF.map(([title, sub]) => (
              <StaggerItem key={title} className="proof-item">
                <CheckIcon /><div><strong>{title}</strong><span>{sub}</span></div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal>
            <Eyebrow>Il problema</Eyebrow>
            <h2>Bollette, reporting e bandi non parlano tra loro. Tu paghi il prezzo.</h2>
            <p className="lead">Le imprese che incontriamo hanno lo stesso schema: costi energetici opachi, richieste ESG dai clienti o dalle banche, scadenze degli incentivi che arrivano prima dei documenti.</p>
            <ul className="checklist">
              {PROBLEMS.map(([title, text]) => (
                <li key={title}><CheckIcon /><span><strong>{title}</strong> {text}</span></li>
              ))}
            </ul>
          </Reveal>
          <Parallax distance={55}>
            <div className="split-media"><img src="/assets/pattern.svg" alt="" width="900" height="600" loading="lazy" /></div>
          </Parallax>
        </div>
      </section>

      <section className="section panel">
        <div className="wrap">
          <Reveal className="center">
            <Eyebrow>Cosa facciamo</Eyebrow>
            <h2>Tre competenze, un unico piano operativo</h2>
            <p className="lead">Non vendiamo singoli adempimenti. Colleghiamo energia, sostenibilità e innovazione perché le decisioni migliori nascono quando i dati si parlano.</p>
          </Reveal>
          <Stagger className="grid-3">
            {SERVICES.map((service) => (
              <StaggerItem key={service.title} className="card">
                <img className="icon" src={service.icon} alt="" width="54" height="54" />
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <Link className="more" to={service.to}>{service.cta} →</Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <Reveal className="center">
            <Eyebrow light>Come si inizia</Eyebrow>
            <h2>Dal primo confronto a un piano con i numeri</h2>
            <p className="lead">Tre passaggi, nessuna proposta commerciale generica. Se non c&apos;è un ritorno, te lo diciamo al primo passaggio.</p>
          </Reveal>
          <Stagger className="steps">
            {STEPS.map((step) => (
              <StaggerItem key={step.title} className="step">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="center" delay={0.1}>
            <p style={{ marginTop: 38 }}><Link className="btn btn-lime" to="/contatti#prenota">Parti dall&apos;assessment gratuito</Link></p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="center">
            <Eyebrow>Punti di partenza</Eyebrow>
            <h2>Scegli da dove vuoi cominciare</h2>
            <p className="lead">Tre percorsi chiari, pensati per il momento in cui ti trovi. Il primo passo è sempre lo stesso: capire i numeri.</p>
          </Reveal>
          <Stagger className="packages">
            {PACKAGES.map((pack) => (
              <StaggerItem key={pack.name} className={`package${pack.featured ? ' featured' : ''}`}>
                {pack.featured && <span className="tag">Più richiesto</span>}
                <h3>{pack.name}</h3>
                <p className="who">{pack.who}</p>
                <p className="price">{pack.price}</p>
                <ul>
                  {pack.features.map((feature) => (
                    <li key={feature}><CheckIcon />{feature}</li>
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

      <MarketSection compact />

      <section className="section panel">
        <div className="wrap split">
          <Parallax distance={55}>
            <div className="split-media"><img src="/assets/pattern.svg" alt="" width="900" height="600" loading="lazy" /></div>
          </Parallax>
          <Reveal>
            <Eyebrow>Perché Numina</Eyebrow>
            <h2>Le credenziali che contano, prima ancora delle slide</h2>
            <p className="lead">Siamo una realtà giovane con esperienza da senior. Il nostro lavoro è rendere leggibili temi che spesso restano opachi, e trasformarli in decisioni.</p>
            <ul className="checklist">
              {WHY.map(([title, text]) => (
                <li key={title}><CheckIcon /><span><strong>{title}</strong> {text}</span></li>
              ))}
            </ul>
            <p style={{ marginTop: 26 }}><Link className="btn btn-outline" to="/chi-siamo">Conosci il team</Link></p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="center">
            <Eyebrow>Domande frequenti</Eyebrow>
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
        </div>
      </section>

      <section className="section panel" id="prenota">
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

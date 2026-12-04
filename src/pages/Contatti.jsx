import LeadForm from '../components/LeadForm';
import { Reveal, Stagger, StaggerItem } from '../components/motion';

const STEPS = [
  ['1. Leggiamo la tua richiesta', 'La legge un consulente, non un filtro commerciale. Se serve un dettaglio, ti scriviamo.'],
  ['2. Confermiamo data e documenti', 'Entro un giorno lavorativo: data, ora e la lista minima di documenti utili.'],
  ['3. Assessment e restituzione', '45 minuti e una sintesi scritta con la priorità emersa. Il resto è una tua scelta.'],
];

export default function Contatti() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <Reveal><p className="rule-label"><span className="n">00</span> Contatti</p></Reveal>
            <Reveal delay={0.05}><h1>Parti da una conversazione di 45 minuti.</h1></Reveal>
            <Reveal delay={0.1}>
              <p className="lead">Scrivici due righe o prenota direttamente l&apos;assessment. Ti rispondiamo entro un giorno lavorativo, con una domanda utile o con una data.</p>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <div className="sheet">
              <div className="sheet-head"><span>Richiesta</span><span className="sim">Risposta in 1 giorno</span></div>
              <div className="sheet-body">
                <p className="sheet-title">Cosa succede dopo</p>
                <p className="sheet-sub">Nessun call center, nessun filtro commerciale</p>
                <div className="metric"><span>Lettura</span><b>da un consulente</b></div>
                <div className="metric"><span>Conferma</span><b>entro 1 giorno</b></div>
                <div className="metric"><span>Restituzione</span><b>priorità scritta</b></div>
                <div className="sheet-foot"><span>Dati trattati con parsimonia</span><span>v. 2026</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section paper" id="prenota">
        <div className="wrap booking">
          <Reveal>
            <p className="rule-label"><span className="n">01</span> Cosa succede dopo</p>
            <h2>Tre passaggi, nessun call center.</h2>
            <Stagger className="contact-points">
              {STEPS.map(([title, text]) => (
                <StaggerItem key={title} className="contact-point">
                  <span aria-hidden="true" style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)' }}>✓</span>
                  <div><strong>{title}</strong><span>{text}</span></div>
                </StaggerItem>
              ))}
            </Stagger>
            <div className="contact-points">
              <div className="contact-point"><span aria-hidden="true" style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)' }}>@</span><div><strong>Email</strong><span><a href="mailto:info@numina.energy">info@numina.energy</a></span></div></div>
              <div className="contact-point"><span aria-hidden="true" style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)' }}>⌖</span><div><strong>Dove siamo</strong><span>San Lazzaro di Savena (BO) · online in tutta Italia</span></div></div>
            </div>
          </Reveal>
          <Reveal delay={0.08}><LeadForm /></Reveal>
        </div>
      </section>
    </>
  );
}

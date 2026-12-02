import { CheckIcon, PageHero } from '../components/ui';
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
      <PageHero
        eyebrow="Contatti"
        title="Parti da una conversazione di 45 minuti"
        lead="Scrivici due righe o prenota direttamente l'assessment. Ti rispondiamo entro un giorno lavorativo, con una domanda utile o con una data."
      />
      <section className="section" id="prenota">
        <div className="wrap booking">
          <Reveal>
            <p className="eyebrow">Cosa succede dopo</p>
            <h2 style={{ fontSize: 32 }}>Tre passaggi, nessun call center</h2>
            <Stagger className="contact-points">
              {STEPS.map(([title, text]) => (
                <StaggerItem key={title} className="contact-point">
                  <CheckIcon /><div><strong>{title}</strong><span>{text}</span></div>
                </StaggerItem>
              ))}
            </Stagger>
            <div className="contact-points">
              <div className="contact-point"><CheckIcon /><div><strong>Email</strong><span><a href="mailto:info@numina.energy">info@numina.energy</a></span></div></div>
              <div className="contact-point"><CheckIcon /><div><strong>Dove siamo</strong><span>San Lazzaro di Savena (BO) · online in tutta Italia</span></div></div>
            </div>
          </Reveal>
          <Reveal delay={0.08}><LeadForm /></Reveal>
        </div>
      </section>
    </>
  );
}

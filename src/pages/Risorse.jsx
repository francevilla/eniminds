import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { RESOURCES } from '../content';
import { CtaBanner, PageHero } from '../components/ui';
import { Reveal, Stagger, StaggerItem } from '../components/motion';

const BollettaDemo = lazy(() => import('../demo/BollettaDemo'));

export default function Risorse() {
  return (
    <>
      <PageHero
        eyebrow="Risorse"
        title="Guide operative per decidere prima e meglio"
        lead="Checklist e guide sintetiche su energia, ESG e incentivi. Le usiamo anche noi con i clienti: sono il punto di partenza, non un sostituto della verifica tecnica."
      />
      <section className="section">
        <div className="wrap">
          <Stagger className="grid-3">
            {RESOURCES.map((resource) => (
              <StaggerItem key={resource.title} className="card">
                <img className="icon" src={resource.icon} alt="" width="54" height="54" />
                <h3>{resource.title}</h3>
                <p>{resource.text}</p>
                <Link className="more" to={`/contatti?interesse=${resource.interest}#prenota`}>{resource.cta} →</Link>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal>
            <div className="legal-note"><strong>Nota trasparenza:</strong> nella versione dimostrativa le guide si richiedono dal modulo contatti; i contenuti vengono predisposti sul tema scelto e non sono scaricabili come file.</div>
          </Reveal>
        </div>
      </section>
      <section className="section" id="demo-bolletta">
        <div className="wrap">
          <Suspense fallback={<p className="muted">Caricamento della demo…</p>}>
            <BollettaDemo />
          </Suspense>
        </div>
      </section>
      <CtaBanner title="Non sai quale guida ti serve?" text="Prenota l'assessment: ti diciamo noi da quale documento partire, in base al tuo caso." />
    </>
  );
}

import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { RESOURCES } from '../content';
import { CtaBanner } from '../components/ui';
import { Reveal, Stagger, StaggerItem } from '../components/motion';

const BollettaDemo = lazy(() => import('../demo/BollettaDemo'));

export default function Risorse() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <Reveal><p className="rule-label"><span className="n">00</span> Risorse</p></Reveal>
            <Reveal delay={0.05}><h1>Guide operative per decidere prima e meglio.</h1></Reveal>
            <Reveal delay={0.1}>
              <p className="lead">Checklist e guide sintetiche su energia, ESG e incentivi. Le usiamo anche noi con i clienti: sono il punto di partenza, non un sostituto della verifica tecnica.</p>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <div className="sheet">
              <div className="sheet-head"><span>Archivio guide</span><span className="sim">{RESOURCES.length} documenti</span></div>
              <div className="sheet-body">
                <p className="sheet-title">Dal documento alla decisione</p>
                <p className="sheet-sub">Ogni guida rimanda a un perimetro e a una verifica</p>
                <div className="metric"><span>Diagnosi</span><b>obblighi e perimetro</b></div>
                <div className="metric"><span>Energia</span><b>bollette e baseline</b></div>
                <div className="metric"><span>CER / ESG</span><b>fonti e scadenze</b></div>
                <div className="sheet-foot"><span>Niente download automatici</span><span>v. 2026</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <Reveal><h2 className="rule-label"><span className="n">Archivio</span> Guide e checklist</h2></Reveal>
          <Stagger className="service-index">
            {RESOURCES.map((resource, i) => (
              <StaggerItem key={resource.title} className="resource-cell">
                <Link to={`/contatti?interesse=${resource.interest}#prenota`}>
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{resource.title}</h3>
                  <p>{resource.text}</p>
                  <span className="go">{resource.cta} →</span>
                </Link>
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
          <Reveal>
            <p className="rule-label"><span className="n">Demo</span> Controlla la tua bolletta</p>
            <h2>Tre scenari, stessa logica di verifica.</h2>
            <p className="lead">Scegli uno scenario, carica la bolletta di esempio e guarda come si scompone il costo e dove guardare per verificarlo.</p>
          </Reveal>
          <div style={{ marginTop: 36 }}>
            <Suspense fallback={<p className="muted">Caricamento della demo…</p>}>
              <BollettaDemo />
            </Suspense>
          </div>
        </div>
      </section>
      <CtaBanner title="Non sai quale guida ti serve?" text="Prenota l'assessment: ti diciamo noi da quale documento partire, in base al tuo caso." />
    </>
  );
}

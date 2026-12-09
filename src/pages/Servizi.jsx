import { Link } from 'react-router-dom';
import { SERVICE_SECTIONS } from '../content';
import { Checklist, CtaBanner } from '../components/ui';
import { Reveal, Stagger, StaggerItem } from '../components/motion';
import MarketSection from '../components/MarketSection';
import RegulatorioSection from '../components/RegulatorioSection';

function ServiziHero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <Reveal><p className="rule-label"><span className="n">00</span> Servizi</p></Reveal>
          <Reveal delay={0.05}><h1>Otto aree di lavoro, un solo metodo.</h1></Reveal>
          <Reveal delay={0.1}>
            <p className="lead">Dalla diagnosi alla finanza agevolata, ogni attività produce un documento verificabile e serve al passaggio successivo.</p>
          </Reveal>
        </div>
        <Reveal delay={0.14}>
          <div className="sheet">
            <div className="sheet-head"><span>Registro di lavoro</span><span className="sim">Metodo</span></div>
            <div className="sheet-body">
              <p className="sheet-title">Perimetro → misura → verifica</p>
              <p className="sheet-sub">Output documentali, non attività vaghe</p>
              <div className="metric"><span>Assessment</span><b>45 min</b></div>
              <div className="metric"><span>Piano</span><b>perimetro scritto</b></div>
              <div className="metric"><span>Verifica</span><b>baseline e scadenze</b></div>
              <div className="sheet-foot"><span>Nessun claim senza fonte</span><span>v. 2026</span></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Servizi() {
  return (
    <>
      <ServiziHero />
      <section className="section paper">
        <div className="wrap">
          <Reveal><h2 className="rule-label"><span className="n">Indice</span> Aree di lavoro</h2></Reveal>
          <Stagger className="service-index">
            {SERVICE_SECTIONS.map((service, i) => (
              <a key={service.id} href={`#${service.id}`}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{service.title.split(':')[0].replace(/\.$/, '')}</h3>
                <p>{service.lead.split('.')[0]}.</p>
                <span className="go">{service.cta} →</span>
              </a>
            ))}
            <a href="#mercato-energetico">
              <span className="num">{String(SERVICE_SECTIONS.length + 1).padStart(2, '0')}</span>
              <h3>Mercato energetico</h3>
              <p>Produttori, reseller, portfolio management, dispacciamento e trading.</p>
              <span className="go">Servizi di filiera →</span>
            </a>
          </Stagger>
        </div>
      </section>

      {SERVICE_SECTIONS.map((service, index) => (
        <section className={`service-section${index % 2 === 1 ? ' panel' : ''}`} id={service.id} key={service.id}>
          <div className="wrap grid-12">
            <div className="col-5">
              <Reveal>
                <span className="service-num">{service.eyebrow}</span>
                <h2>{service.title}</h2>
              </Reveal>
            </div>
            <div className="col-6 col-end-7">
              <Reveal>
                <p className="lead">{service.lead}</p>
                <Checklist items={service.bullets} />
                <p style={{ marginTop: 30 }}>
                  <Link className="btn btn-primary" to={`/contatti?interesse=${service.interest}#prenota`}>{service.cta}</Link>
                </p>
              </Reveal>
            </div>
          </div>
        </section>
      ))}
      <RegulatorioSection />
      <MarketSection id="mercato-energetico" />
      <CtaBanner />
    </>
  );
}

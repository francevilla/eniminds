import { Link } from 'react-router-dom';
import { MARKET_INTRO, MARKET_POINTS, MARKET_SERVICES } from '../content';
import { Reveal, Stagger, StaggerItem } from './motion';

export default function MarketSection({ compact = false, id }) {
  return (
    <section className="section dark" id={id}>
      <div className="wrap">
        <div className="grid-12">
          <div className="col-7">
            <Reveal><p className="rule-label"><span className="n">10</span> {MARKET_INTRO.eyebrow}</p><h2>{MARKET_INTRO.title}</h2></Reveal>
          </div>
          <div className="col-5">
            <Reveal><p className="lead">{MARKET_INTRO.lead}</p></Reveal>
          </div>
        </div>
        <Stagger className="grid-3">
          {MARKET_SERVICES.map((service, i) => (
            <StaggerItem key={service.title} className="card">
              <span className="micro" style={{ display: 'block', marginBottom: 16 }}>{String(i + 1).padStart(2, '0')}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <Link className="more" to={service.to}>{service.cta} →</Link>
            </StaggerItem>
          ))}
          {!compact && (
            <StaggerItem className="card">
              <span className="micro" style={{ display: 'block', marginBottom: 16 }}>Nota</span>
              <h3>Perché con noi</h3>
              <ul className="checklist" style={{ marginTop: 6 }}>
                {MARKET_POINTS.map((point) => (
                  <li key={point}><span aria-hidden="true" style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)' }}>✓</span><span>{point}</span></li>
                ))}
              </ul>
            </StaggerItem>
          )}
        </Stagger>
        {compact && (
          <Reveal>
            <p style={{ marginTop: 36 }}><Link className="btn btn-lime" to="/servizi#mercato-energetico">Scopri tutti i servizi di filiera</Link></p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

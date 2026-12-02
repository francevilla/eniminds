import { Link } from 'react-router-dom';
import { MARKET_INTRO, MARKET_POINTS, MARKET_SERVICES } from '../content';
import { CheckIcon } from './ui';
import { Parallax, Reveal, Stagger, StaggerItem } from './motion';

export default function MarketSection({ compact = false, id }) {
  return (
    <section className="section dark" id={id}>
      <div className="wrap">
        <Reveal className="center">
          <p className="eyebrow" style={{ color: 'var(--lime)' }}>{MARKET_INTRO.eyebrow}</p>
          <h2>{MARKET_INTRO.title}</h2>
          <p className="lead">{MARKET_INTRO.lead}</p>
        </Reveal>
        <Stagger className="grid-3">
          {MARKET_SERVICES.map((service) => (
            <StaggerItem key={service.title} className="card">
              <img className="icon" src={service.icon} alt="" width="54" height="54" />
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <Link className="more" to={service.to}>{service.cta} →</Link>
            </StaggerItem>
          ))}
          {!compact && (
            <StaggerItem className="card">
              <h3 style={{ marginTop: 6 }}>Perché con noi</h3>
              <ul className="checklist" style={{ marginTop: 6 }}>
                {MARKET_POINTS.map((point) => (
                  <li key={point}><CheckIcon /><span>{point}</span></li>
                ))}
              </ul>
            </StaggerItem>
          )}
        </Stagger>
        {compact && (
          <Reveal className="center">
            <p style={{ marginTop: 36 }}>
              <Link className="btn btn-lime" to="/servizi#mercato-energetico">Tutti i servizi di filiera</Link>
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

import { REGOLATORIO } from '../content';
import { Reveal, Stagger, StaggerItem } from './motion';

export default function RegulatorioSection() {
  return (
    <section className="section dark" id="normativa">
      <div className="wrap">
        <div className="grid-12">
          <div className="col-7">
            <Reveal><p className="rule-label"><span className="n">09</span> Normativa e strumenti</p><h2>{REGOLATORIO.title}</h2></Reveal>
          </div>
          <div className="col-5">
            <Reveal><p className="lead">{REGOLATORIO.lead}</p></Reveal>
          </div>
        </div>
        <Stagger className="grid-2">
          {REGOLATORIO.cards.map((card) => (
            <StaggerItem key={card.title} className="card">
              <span className="tag">{card.title}</span>
              <h3 style={{ marginTop: 18 }}>{card.subtitle}</h3>
              <p>{card.text}</p>
              <ul className="checklist">
                {card.bullets.map((bullet) => (
                  <li key={bullet}><span aria-hidden="true" style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)' }}>✓</span><span>{bullet}</span></li>
                ))}
              </ul>
              <p style={{ marginTop: 18, fontSize: 14 }}>
                Fonte: <a href={card.source.url} target="_blank" rel="noreferrer">{card.source.label}</a>
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

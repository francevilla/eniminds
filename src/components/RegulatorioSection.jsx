import { REGOLATORIO } from '../content';
import { CheckIcon } from './ui';
import { Reveal, Stagger, StaggerItem } from './motion';

export default function RegulatorioSection() {
  return (
    <section className="section panel" id="normativa">
      <div className="wrap">
        <Reveal className="center">
          <p className="eyebrow">{REGOLATORIO.eyebrow}</p>
          <h2>{REGOLATORIO.title}</h2>
          <p className="lead">{REGOLATORIO.lead}</p>
        </Reveal>
        <Stagger className="grid-2">
          {REGOLATORIO.cards.map((card) => (
            <StaggerItem key={card.title} className="card">
              <h3 style={{ fontSize: 26 }}>{card.title}</h3>
              <p style={{ fontWeight: 600, color: 'var(--green-deep)' }}>{card.subtitle}</p>
              <p>{card.text}</p>
              <ul className="checklist">
                {card.bullets.map((bullet) => (
                  <li key={bullet}><CheckIcon /><span>{bullet}</span></li>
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

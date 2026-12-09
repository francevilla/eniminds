import { Link } from 'react-router-dom';
import { CTA } from '../content';

export function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="11" fill="#175c48" />
      <path d="m7 12 3.2 3.2L17 8.5" fill="none" stroke="#d8f26a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Eyebrow({ children, light = false }) {
  return <p className="eyebrow" style={light ? { color: 'var(--lime)' } : undefined}>{children}</p>;
}

export function Logo() {
  // Marchio Quota: riferimenti di misura e punto di lettura.
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M7 9v30M41 9v30M7 24h34" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="square" />
      <rect x="20.5" y="20.5" width="7" height="7" fill="currentColor" />
    </svg>
  );
}

export function Checklist({ items }) {
  return (
    <ul className="checklist">
      {items.map((item) => (
        <li key={item}><CheckIcon /><span>{item}</span></li>
      ))}
    </ul>
  );
}

export function CtaBanner({
  title = 'Parliamo del tuo prossimo passo energetico.',
  text = "Un assessment iniziale di 45 minuti, senza impegno: esci con una priorità chiara, anche se non lavoreremo insieme.",
}) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="cta-banner">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="actions">
            <Link className="btn btn-lime" to="/contatti#prenota">{CTA.assessment}</Link>
            <Link className="btn btn-ghost-light" to="/risorse">{CTA.guides}</Link>
            <p className="micro">45 minuti · online o a Bologna · nessun impegno</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, lead }) {
  return (
    <section className="section dark">
      <div className="wrap">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 style={{ color: '#fff', maxWidth: 920 }}>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </section>
  );
}

export function MediaCard({ alt = '' }) {
  return (
    <div className="split-media">
      <img src="/assets/pattern.svg" alt={alt} width="900" height="600" loading="lazy" />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { INTEREST_LABELS, INTEREST_MESSAGES } from '../content';

export default function LeadForm() {
  const [status, setStatus] = useState(null);
  const [interest, setInterest] = useState('');
  const { search } = useLocation();

  useEffect(() => {
    const param = new URLSearchParams(search).get('interesse');
    if (param && INTEREST_LABELS[param]) setInterest(param);
  }, [search]);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const name = String(data.get('nome') || '').trim().split(' ')[0];
    const slot = data.get('slot');
    const topic = data.get('interesse');
    setStatus({
      name,
      slot,
      message: INTEREST_MESSAGES[topic] || INTEREST_MESSAGES.altro,
    });
    form.reset();
    setInterest('');
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="nome">Nome e cognome <span className="req">*</span></label>
          <input id="nome" name="nome" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="azienda">Organizzazione</label>
          <input id="azienda" name="azienda" type="text" autoComplete="organization" />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="email">Email di lavoro <span className="req">*</span></label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="field">
          <label htmlFor="telefono">Telefono <span className="req">*</span></label>
          <input id="telefono" name="telefono" type="tel" autoComplete="tel" required />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="interesse">Tema principale <span className="req">*</span></label>
          <select id="interesse" name="interesse" required value={interest} onChange={(e) => setInterest(e.target.value)}>
            <option value="" disabled>Seleziona…</option>
            {Object.entries(INTEREST_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="slot">Fascia preferita</label>
          <select id="slot" name="slot" defaultValue="">
            <option value="">Indifferente</option>
            <option>Martedì mattina</option>
            <option>Giovedì pomeriggio</option>
            <option>Venerdì mattina</option>
          </select>
          <p className="hint">Ti confermiamo noi data e ora.</p>
        </div>
      </div>
      <div className="field">
        <label htmlFor="messaggio">Contesto in due righe</label>
        <textarea id="messaggio" name="messaggio" placeholder="Es. due stabilimenti in Emilia-Romagna, bollette gas in aumento, cliente che chiede report ESG." />
      </div>
      <label className="consent">
        <input type="checkbox" required />
        <span>Ho letto l&apos;informativa privacy e acconsento a essere ricontattato per questa richiesta. <span className="req">*</span></span>
      </label>
      <button className="btn btn-primary" type="submit">Richiedi l&apos;assessment</button>
      {status && (
        <p className="form-status show" role="status" aria-live="polite" tabIndex={-1}>
          <strong>Grazie{status.name ? ` ${status.name}` : ''}.</strong> Richiesta registrata
          {status.slot ? <> per la fascia <strong> {status.slot}</strong></> : null}. {status.message}
          {' '}Nella versione demo i dati non lasciano il browser.
        </p>
      )}
      <p className="form-note">Versione demo: nessun dato viene trasmesso o salvato.</p>
    </form>
  );
}

export function ContactAside() {
  const points = [
    ['Un output, non una chiacchierata', 'Esci con una priorità chiara e un prossimo passo, anche se decidi di non andare avanti.'],
    ['Online o a Bologna', 'San Lazzaro di Savena, in videoconferenza o presso la tua sede per gruppi di lavoro.'],
    ['Dati trattati con parsimonia', 'Usiamo i dati solo per gestire la richiesta. Niente liste, niente cessioni.'],
  ];
  return (
    <div className="contact-points">
      {points.map(([title, text]) => (
        <div className="contact-point" key={title}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#175c48" /><path d="m7 12 3.2 3.2L17 8.5" fill="none" stroke="#d8f26a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <div><strong>{title}</strong><span>{text}</span></div>
        </div>
      ))}
    </div>
  );
}

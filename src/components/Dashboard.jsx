import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { Reveal } from './motion';
import { Link } from 'react-router-dom';
import { BOLLETTA_DATA } from '../demo/bollettaData';
import { fmtEuro, macroVoci, righeAttesoFatturato, vociSeparate } from '../demo/bollettaCalc';

function useInView(reduce) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduce || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      el.classList.add('in');
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);
  return ref;
}

export function Board({ title, subtitle, tag = 'Simulazione', children, footer }) {
  return (
    <article className="board">
      <div className="board-head">
        <div><h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div>
        <span className="tag">{tag}</span>
      </div>
      <div className="board-body">{children}</div>
      {footer && <div className="board-foot">{footer}</div>}
    </article>
  );
}

export function LoadProfileBoard() {
  const reduce = useReducedMotion();
  const ref = useInView(reduce);
  return (
    <div ref={ref}>
      <Board
        title="Profilo di carico e baseline"
        subtitle="Diagnosi energetica · andamento giornaliero"
        footer={<><span>Unità: kW · Periodo: giorno tipo · Dato di esempio</span><span>Output: baseline + verifica</span></>}
      >
        <svg viewBox="0 0 640 260" role="img" aria-labelledby="chart-load-title chart-load-desc" style={{ width: '100%', height: 'auto' }}>
          <title id="chart-load-title">Profilo di carico e baseline</title>
          <desc id="chart-load-desc">Grafico dimostrativo: il carico misurato supera la baseline nelle ore centrali; l'area tra le curve indica lo scostamento da verificare.</desc>
          <g stroke="#d7dbce" strokeWidth="1"><line x1="58" y1="24" x2="58" y2="214"/><line x1="58" y1="214" x2="620" y2="214"/><line x1="58" y1="154" x2="620" y2="154" strokeDasharray="4 5"/><line x1="58" y1="94" x2="620" y2="94" strokeDasharray="4 5"/><line x1="58" y1="34" x2="620" y2="34" strokeDasharray="4 5"/></g>
          <g fontFamily="ui-monospace,monospace" fontSize="10" fill="#5f6f67"><text x="8" y="218">0</text><text x="8" y="158">50</text><text x="8" y="98">100</text><text x="2" y="38">150 kW</text><text x="58" y="238">00:00</text><text x="206" y="238">06:00</text><text x="356" y="238">12:00</text><text x="506" y="238">18:00</text><text x="594" y="238">24:00</text></g>
          <path className="chart-area" d="M58 178 L120 172 L182 166 L244 118 L306 82 L368 96 L430 140 L492 158 L554 168 L620 176 L620 190 L554 184 L492 178 L430 170 L368 154 L306 150 L244 158 L182 172 L120 178 L58 182 Z" fill="#8a5e00" opacity=".14"/>
          <path d="M58 182 L120 178 L182 172 L244 158 L306 150 L368 154 L430 170 L492 178 L554 184 L620 190" fill="none" stroke="#3b4f47" strokeWidth="2" strokeDasharray="6 5"/>
          <path className="chart-line" d="M58 178 L120 172 L182 166 L244 118 L306 82 L368 96 L430 140 L492 158 L554 168 L620 176" fill="none" stroke="#175c48" strokeWidth="3"/>
          <g className="chart-point"><circle cx="306" cy="82" r="5" fill="#8a5e00"/><text x="318" y="74" fontFamily="ui-monospace,monospace" fontSize="11" fill="#8a5e00">scostamento da verificare</text></g>
        </svg>
        <div className="legend"><span><i style={{ background: '#175c48' }}/>Carico misurato (esempio)</span><span><i style={{ background: '#3b4f47' }}/>Baseline</span><span><i style={{ background: '#8a5e00' }}/>Area di scostamento</span></div>
      </Board>
    </div>
  );
}

export function CerFlowBoard() {
  const reduce = useReducedMotion();
  const ref = useInView(reduce);
  return (
    <div ref={ref}>
      <Board
        title="Energia condivisa"
        subtitle="Configurazione CACER · riparto mensile"
        footer={<><span>Valori dimostrativi · stessa cabina primaria</span><span>Fonte: scenario CACER</span></>}
      >
        <svg viewBox="0 0 440 260" role="img" aria-labelledby="chart-cer-title chart-cer-desc" style={{ width: '100%', height: 'auto' }}>
          <title id="chart-cer-title">Flussi di energia condivisa</title>
          <desc id="chart-cer-desc">Diagramma dimostrativo: impianto fotovoltaico, utenze e rete. La quota maggiore è autoconsumata, una parte condivisa e una immessa.</desc>
          <g fontFamily="ui-monospace,monospace" fontSize="10" fill="#3b4f47">
            <g className="flow-node"><rect x="20" y="96" width="110" height="54" fill="#ecefe4" stroke="#175c48"/><text x="32" y="118">IMPIANTO FV</text><text x="32" y="136">100%</text></g>
            <g className="flow-node"><rect x="300" y="20" width="120" height="54" fill="#ecefe4" stroke="#0f7f8c"/><text x="312" y="42">AUTOCONSUMO</text><text x="312" y="60">45%</text></g>
            <g className="flow-node"><rect x="300" y="102" width="120" height="54" fill="#ecefe4" stroke="#175c48"/><text x="312" y="124">CONDIVISA</text><text x="312" y="142">35%</text></g>
            <g className="flow-node"><rect x="300" y="184" width="120" height="54" fill="#ecefe4" stroke="#3b4f47"/><text x="312" y="206">IMMESSA</text><text x="312" y="224">20%</text></g>
          </g>
          <g fill="none" strokeWidth="2"><path className="flow-link" d="M130 123 C210 123 210 47 300 47" stroke="#0f7f8c"/><path className="flow-link" d="M130 123 L300 129" stroke="#175c48"/><path className="flow-link" d="M130 123 C210 123 210 211 300 211" stroke="#3b4f47"/></g>
        </svg>
        <div className="kpis"><div className="kpi"><b>45%</b><span>autoconsumo diretto</span></div><div className="kpi"><b>35%</b><span>energia condivisa</span></div><div className="kpi"><b>20%</b><span>immessa in rete</span></div></div>
      </Board>
    </div>
  );
}

const MACRO_COLORS = {
  Vendita: '#175c48',
  Rete: '#0f7f8c',
  'Oneri di sistema': '#8a5e00',
  Imposte: '#3b4f47',
  Altro: '#6b5b95',
};

export function BillBoard() {
  const reduce = useReducedMotion();
  const ref = useInView(reduce);
  const scenario = BOLLETTA_DATA.scenari.A;
  const macros = macroVoci(vociSeparate(scenario));
  const righe = righeAttesoFatturato(scenario);
  const total = scenario.totale;
  return (
    <div ref={ref}>
      <Board
        title="Bolletta: scomposizione e verifica"
        subtitle="Scenario A · luce seconda casa · settembre 2026"
        tag="Demo · dati di esempio"
        footer={<><span>Fonte: brief demo · dati statici, nessuna rete o upload</span><Link to="/risorse#demo-bolletta">Apri la demo interattiva →</Link></>}
      >
        <div className="bar" role="img" aria-label={macros.map((m) => `${m.macro} ${fmtEuro(m.eur)}`).join(', ')} style={{ height: 32 }}>
          {macros.map((m) => <i key={m.macro} style={{ width: `${(m.eur / total) * 100}%`, background: MACRO_COLORS[m.macro] }} />)}
        </div>
        <div className="legend">
          {macros.map((m) => <span key={m.macro}><i style={{ background: MACRO_COLORS[m.macro] }} />{m.macro} <b>{fmtEuro(m.eur)}</b></span>)}
        </div>
        <div className="table-wrap" style={{ marginTop: 22 }}>
          <table>
            <caption>Atteso vs fatturato · scenario A · {scenario.kWh} kWh · {scenario.kW} kW</caption>
            <thead><tr><th scope="col">Voce</th><th scope="col" className="num">Fatturato</th><th scope="col" className="num">Atteso</th><th scope="col" className="num">Δ</th><th scope="col">Esito</th></tr></thead>
            <tbody>
              {righe.map((r) => (
                <tr key={r.voce}>
                  <td>{r.voce}</td>
                  <td className="num">{fmtEuro(r.fatturato)}</td>
                  <td className="num">{fmtEuro(r.atteso)}</td>
                  <td className="num">{fmtEuro(r.delta)}</td>
                  <td><span className={`status ${r.ok ? 'ok' : 'ko'}`}>{r.ok ? '✓ OK' : '✕ Scostamento'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Board>
    </div>
  );
}

export default function DashboardSection() {
  return (
    <section className="section paper" id="dashboard">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="rule-label"><span className="n">05</span> Tavole di lavoro</p>
          <h2>Il metodo, reso visibile nei grafici.</h2>
          <p className="lead">Tre simulazioni tratte dai contenuti. Non sono dati live: mostrano come leggiamo un problema e cosa consegniamo.</p>
        </Reveal>
        <div className="grid-12">
          <div className="col-7"><LoadProfileBoard /></div>
          <div className="col-5"><CerFlowBoard /></div>
          <div className="col-12"><BillBoard /></div>
        </div>
      </div>
    </section>
  );
}

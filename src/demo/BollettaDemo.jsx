import { useMemo, useState } from 'react';
import { BOLLETTA_DATA, GLOSSARY, SOURCES } from './bollettaData';
import {
  deltaResidenza,
  fmtEuro,
  fmtNumero,
  fmtPerc,
  gasVariabileRete,
  gasVariabileReteSmc,
  macroVoci,
  righeAttesoFatturato,
  vociSeparate,
} from './bollettaCalc';
import './bolletta-demo.css';

// Palette data-viz v2 (tokens brandbook): categorie distinte, testo sempre associato.
const COLORS = {
  Vendita: '#175c48',
  Rete: '#0f7f8c',
  'Oneri di sistema': '#8a5e00',
  Imposte: '#3b4f47',
  Altro: '#6b5b95',
};

const MACRO_LABEL = {
  Vendita: 'Vendita',
  Rete: 'Rete',
  'Oneri di sistema': 'Oneri di sistema',
  Imposte: 'Imposte',
  Altro: 'Altro',
};

export default function BollettaDemo() {
  const [scenarioKey, setScenarioKey] = useState('A');
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [residente, setResidente] = useState(null);
  const [showGlossary, setShowGlossary] = useState(false);

  const scenario = BOLLETTA_DATA.scenari[scenarioKey];
  const isGas = scenarioKey === 'C';
  const residenteAttivo = residente ?? scenario.residente;

  const vociGrafico = useMemo(() => vociSeparate(scenario), [scenario]);
  const macros = useMemo(() => macroVoci(vociGrafico), [vociGrafico]);
  const righe = useMemo(
    () => righeAttesoFatturato(scenario, { residente: isGas ? undefined : residenteAttivo }),
    [scenario, isGas, residenteAttivo],
  );
  const residenza = useMemo(
    () => (isGas ? null : deltaResidenza({ kWh: scenario.kWh, kW: scenario.kW })),
    [isGas, scenario],
  );

  function changeScenario(key) {
    setScenarioKey(key);
    setLoaded(false);
    setLoading(false);
    setResidente(null);
  }

  function caricaEsempio() {
    setLoading(true);
    setLoaded(false);
    window.setTimeout(() => {
      setLoading(false);
      setLoaded(true);
    }, 1500);
  }

  const unita = isGas ? 'Smc' : 'kWh';
  const consumo = isGas ? scenario.Smc : scenario.kWh;

  return (
    <div className="bolletta-demo">
      <span className="bd-badge">Demo — dati di esempio</span>
      <h2>Controlla la tua bolletta</h2>
      <p className="bd-lead">Scegli uno scenario, carica la bolletta di esempio e guarda come si scompone il costo e dove guardare per verificarlo.</p>

      <div className="bd-tabs" role="tablist" aria-label="Scenario di esempio">
        {Object.entries(BOLLETTA_DATA.scenari).map(([key, item]) => (
          <button
            key={key}
            type="button"
            role="tab"
            id={`bd-tab-${key}`}
            aria-selected={scenarioKey === key}
            aria-controls="bd-panel"
            tabIndex={scenarioKey === key ? 0 : -1}
            className="bd-tab"
            onClick={() => changeScenario(key)}
            onKeyDown={(event) => {
              const keys = Object.keys(BOLLETTA_DATA.scenari);
              const index = keys.indexOf(scenarioKey);
              if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                event.preventDefault();
                const next = event.key === 'ArrowRight' ? (index + 1) % keys.length : (index - 1 + keys.length) % keys.length;
                changeScenario(keys[next]);
                document.getElementById(`bd-tab-${keys[next]}`)?.focus();
              }
            }}
          >
            {key} · {item.titolo}
          </button>
        ))}
      </div>

      <div className="bd-panel" id="bd-panel" role="tabpanel" aria-labelledby={`bd-tab-${scenarioKey}`}>
        <p style={{ margin: 0 }}>
          <strong>{scenario.titolo}</strong> · {scenario.periodo} ·{' '}
          {isGas ? `${scenario.Smc} Smc` : `${scenario.kWh} kWh · ${scenario.kW} kW`}
        </p>
        <div className="bd-actions">
          <button type="button" className="bd-btn bd-btn-primary" onClick={caricaEsempio} disabled={loading}>
            {loading ? 'Lettura voci…' : 'Carica bolletta di esempio'}
          </button>
          <span className="bd-status" role="status" aria-live="polite">
            {loading ? 'Analisi delle voci in corso. Nessun file viene letto.' : loaded ? 'Analisi completata sui dati di esempio.' : 'Nessun file viene caricato: i dati sono precaricati.'}
          </span>
        </div>
        {loading && <div className="bd-progress" aria-hidden="true"><span /></div>}

        {loaded && (
          <>
            <div className="bd-grid">
              <div className="bd-card">
                <h3>Scomposizione</h3>
                <p className="bd-total">{fmtEuro(scenario.totale)}<small>totale bolletta di esempio</small></p>
                <svg
                  className="bd-bar"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  role="img"
                  aria-labelledby="bd-bar-title bd-bar-desc"
                >
                  <title id="bd-bar-title">Scomposizione del totale di bolletta</title>
                  <desc id="bd-bar-desc">
                    {macros.map((m) => `${MACRO_LABEL[m.macro] || m.macro}: ${fmtEuro(m.eur)}, ${fmtPerc((m.eur / scenario.totale) * 100)}.`).join(' ')}
                  </desc>
                  {(() => {
                    let offset = 0;
                    return macros.map((m) => {
                      const width = (m.eur / scenario.totale) * 100;
                      const x = offset;
                      offset += width;
                      return (
                        <rect
                          key={m.macro}
                          x={x}
                          y={0}
                          width={width}
                          height={10}
                          fill={COLORS[m.macro] || '#5f6f67'}
                        />
                      );
                    });
                  })()}
                </svg>
                <ul className="bd-legend">
                  {macros.map((m) => (
                    <li key={m.macro}>
                      <span className="bd-dot" style={{ background: COLORS[m.macro] || '#5f6f67' }} aria-hidden="true" />
                      <span>{MACRO_LABEL[m.macro] || m.macro}</span>
                      <span className="bd-val">
                        {fmtEuro(m.eur)} · {fmtPerc((m.eur / scenario.totale) * 100)} · {fmtNumero(m.eur / consumo, 4)} €/{unita}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="bd-note">
                  Le macro Rete/Oneri sono separate con metodo deterministico: componenti note da §4 e ripartizione pro-quota dei consumi [S].
                </p>
              </div>

              <div className="bd-card">
                <h3>Criticità</h3>
                <ul className="bd-issues">
                  {scenario.criticita.map((item) => (
                    <li key={item.t} className={item.g.toLowerCase()}>
                      <span className="bd-sev">{item.g}</span>{item.t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bd-card" style={{ marginTop: 22 }}>
              <h3>Atteso vs fatturato</h3>
              <p className="bd-note" style={{ marginTop: 0 }}>
                Atteso calcolato con i parametri regolati del brief. Esito OK se |Δ| ≤ 0,01 € o ≤ 1%; altrimenti "Scostamento".
              </p>
              <div className="bd-table-wrap">
                <table>
                  <caption className="bd-sr-only">Confronto tra importi fatturati e attesi per le componenti regolate</caption>
                  <thead>
                    <tr>
                      <th scope="col">Voce</th>
                      <th scope="col" className="num">Fatturato</th>
                      <th scope="col" className="num">Atteso</th>
                      <th scope="col" className="num">Δ</th>
                      <th scope="col">Esito</th>
                      <th scope="col">Fonte</th>
                    </tr>
                  </thead>
                  <tbody>
                    {righe.map((riga) => (
                      <tr key={riga.voce}>
                        <td>{riga.voce}</td>
                        <td className="num">{fmtEuro(riga.fatturato)}</td>
                        <td className="num">{fmtEuro(riga.atteso)}</td>
                        <td className="num">{fmtEuro(riga.delta)}</td>
                        <td>
                          <span className={`bd-esito ${riga.ok ? 'ok' : 'ko'}`}>
                            {riga.ok ? '✓ OK' : '✕ Scostamento'}
                          </span>
                        </td>
                        <td><span className="bd-tag">{riga.tag}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {!isGas && residenza && (
                <>
                  <div className="bd-switch" role="group" aria-label="Residenza anagrafica">
                    <span style={{ fontSize: 14, fontWeight: 700 }}>Residenza:</span>
                    <button type="button" aria-pressed={residenteAttivo === true} onClick={() => setResidente(true)}>Residente</button>
                    <button type="button" aria-pressed={residenteAttivo === false} onClick={() => setResidente(false)}>Non residente</button>
                    <span className="bd-status">
                      Fissa rete e oneri: <strong>{fmtEuro(residenza[residenteAttivo ? 'residente' : 'nonResidente'].fissaReteOneri)}</strong>/mese
                      {' · '}Δ rispetto all'altro profilo: {fmtEuro(residenza.deltaFissa)}/mese
                    </span>
                  </div>
                  <p className="bd-note">Vendita, accise e IVA non ricalcolate in questa demo. Il ricalcolo riguarda solo le componenti regolate.</p>
                </>
              )}
              {isGas && (
                <p className="bd-note">
                  Variabile di rete attesa: {fmtNumero(gasVariabileReteSmc(), 6)} €/Smc × {scenario.Smc} Smc = {fmtEuro(gasVariabileRete(scenario.Smc))}. Il valore QT è [A] da verificare.
                </p>
              )}
            </div>

            <div className="bd-card" style={{ marginTop: 22 }}>
              <h3>Fonti</h3>
              <p className="bd-note" style={{ marginTop: 0 }}>
                Legenda: <span className="bd-tag">[V]</span> verificato su fonte ufficiale · <span className="bd-tag">[S]</span> stimato/ricalcolato · <span className="bd-tag">[A]</span> assunto/da verificare.
                Le quote di rete EE e QT/UG2 gas restano [A] finché non confermate sulle pagine ARERA.
              </p>
              <ul className="bd-sources">
                {SOURCES.map((fonte) => (
                  <li key={fonte.url}>
                    <span className="bd-tag">[{fonte.tag}]</span>{' '}
                    <a href={fonte.url} target="_blank" rel="noreferrer">{fonte.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>

      <div className="bd-glossary">
        <button
          type="button"
          className="bd-btn bd-btn-ghost"
          aria-expanded={showGlossary}
          aria-controls="bd-glossary-list"
          onClick={() => setShowGlossary((v) => !v)}
        >
          {showGlossary ? 'Nascondi glossario' : 'Mostra glossario delle sigle'}
        </button>
        {showGlossary && (
          <div id="bd-glossary-list" style={{ marginTop: 14 }}>
            {Object.entries(GLOSSARY).map(([sigla, definizione]) => (
              <details key={sigla}>
                <summary>{sigla}</summary>
                <p>{definizione}</p>
              </details>
            ))}
          </div>
        )}
      </div>

      <div className="bd-actions">
        <a className="bd-btn bd-btn-primary" href="/contatti?interesse=assessment#prenota">Richiedi l'analisi della tua bolletta</a>
      </div>

      <p className="bd-foot">
        Demo dimostrativa con dati di esempio, non costituisce consulenza né parere tecnico. Valori regolati ARERA verificati il 24/10/2026: confermare sempre su arera.it.
      </p>
    </div>
  );
}

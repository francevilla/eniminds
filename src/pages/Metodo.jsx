import { CtaBanner } from '../components/ui';
import { Reveal, Stagger, StaggerItem } from '../components/motion';

const METHOD = [
  ['Ascolto e dati', 'Raccogliamo bollette, contratti, obiettivi e vincoli. Se mancano dati, partiamo da quelli che ci sono e diciamo cosa serve.'],
  ['Assessment di 45 minuti', 'Restituiamo una lettura iniziale: dove si perde valore, quali opportunità sono realistiche, in che ordine affrontarle.'],
  ['Piano scritto', "Perimetro, attività, tempi, documenti e risultato atteso. Il preventivo arriva solo dopo, e solo se ha senso."],
  ['Esecuzione e verifica', 'Gestiamo diagnosi, pratiche, CER o reporting con verifiche periodiche. Ogni attività lascia un output documentale.'],
];

const NO_GO = [
  'Investimento con ritorno troppo lungo per la tua situazione',
  'CER senza i requisiti tecnici o di governance',
  'Pratiche 5.0 senza risparmio energetico documentabile',
  'Report ESG che sarebbe solo cosmetico',
];

export default function Metodo() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <Reveal><p className="rule-label"><span className="n">00</span> Il metodo</p></Reveal>
            <Reveal delay={0.05}><h1>Niente proposte generiche: un percorso in quattro tappe.</h1></Reveal>
            <Reveal delay={0.1}>
              <p className="lead">Ogni progetto Numina segue lo stesso schema. Serve a te per sapere cosa aspettarti, e a noi per non venderti attività che non servono.</p>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <div className="sheet">
              <div className="sheet-head"><span>Registro di progetto</span><span className="sim">4 tappe</span></div>
              <div className="sheet-body">
                <p className="sheet-title">Dati → piano → esecuzione → verifica</p>
                <p className="sheet-sub">Ogni passaggio lascia un output</p>
                <div className="metric"><span>Input</span><b>bollette e vincoli</b></div>
                <div className="metric"><span>Output</span><b>piano con perimetro</b></div>
                <div className="metric"><span>Controllo</span><b>verifica periodica</b></div>
                <div className="sheet-foot"><span>Se non serve, non si propone</span><span>v. 2026</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="sr-only">Le quattro fasi del metodo</h2>
          <Stagger className="steps">
            {METHOD.map(([title, text], i) => (
              <StaggerItem key={title} className="step">
                <span className="micro" style={{ display: 'block', marginBottom: 14 }}>{`0${i + 1}`}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Stagger className="grid-2">
            <StaggerItem className="card"><h3>Cosa porti tu</h3><p>Due o tre bollette recenti, i contratti energia se disponibili, gli obiettivi dell&apos;organizzazione e le scadenze che ti preoccupano. Bastano 20 minuti di raccolta interna.</p></StaggerItem>
            <StaggerItem className="card"><h3>Cosa portiamo noi</h3><p>Competenza tecnica, lettura regolatoria, metodo documentale e indipendenza: non vendiamo impianti né contratti, quindi la raccomandazione guarda solo al tuo ritorno.</p></StaggerItem>
          </Stagger>
        </div>
      </section>

      <section className="section panel">
        <div className="wrap grid-12">
          <div className="col-6">
            <Reveal>
              <p className="rule-label"><span className="n">Filtro</span> Quando ti diciamo di non partire</p>
              <h2>Un buon consulente non serve solo a dire sì.</h2>
              <p className="lead">Se i numeri non tornano, lo diciamo all&apos;assessment e ti risparmiamo il progetto.</p>
            </Reveal>
          </div>
          <div className="col-5 col-end-8">
            <Reveal>
              <div className="board">
                <div className="board-head"><div><h3>Disqualificatori</h3><p>Non tutti i progetti hanno senso</p></div><span className="tag">Regole</span></div>
                <div className="board-body">
                  <ul className="checklist" style={{ marginTop: 0 }}>
                    {NO_GO.map((item) => (<li key={item}><span aria-hidden="true" style={{ color: 'var(--error)', fontFamily: 'var(--font-mono)' }}>✕</span><span>{item}</span></li>))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <CtaBanner title="Vuoi vedere il metodo sul tuo caso?" text="Porta bollette e obiettivi: in 45 minuti hai una lettura iniziale e una priorità. Se non possiamo aiutarti, te lo diciamo subito." />
    </>
  );
}

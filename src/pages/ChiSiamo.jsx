import { CtaBanner } from '../components/ui';
import { Reveal, Stagger, StaggerItem } from '../components/motion';

const CREDENTIALS = [
  [<><strong>Michele E. Lo Martire</strong>, founder: esperto di energia e innovazione, già accreditato presso il Ministero dell&apos;Industria e del Made in Italy.</>],
  [<>Esperienza ultradecennale tra mercati energetici, progetti di innovazione e tutela dei consumatori.</>],
  [<>Focus su smart grid, Industria 5.0 e tecnologie abilitanti: AI, IoT, cybersecurity e blockchain applicate all&apos;energia.</>],
  [<>Costituiti come società benefit: la sostenibilità è nello statuto, non nel listino.</>],
];

export default function ChiSiamo() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <Reveal><p className="rule-label"><span className="n">00</span> Chi siamo</p></Reveal>
            <Reveal delay={0.05}><h1>Giovani come azienda. Senior sul campo.</h1></Reveal>
            <Reveal delay={0.1}>
              <p className="lead">Numina nasce nel 2024 dall&apos;esperienza di professionisti dell&apos;energia e dell&apos;innovazione. Siamo una startup innovativa e società benefit con base a San Lazzaro di Savena, Bologna.</p>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <div className="sheet">
              <div className="sheet-head"><span>Registro</span><span className="sim">Dal 2024</span></div>
              <div className="sheet-body">
                <p className="sheet-title">Competenza prima del marchio</p>
                <p className="sheet-sub">Esperienza su energia, innovazione e tutela</p>
                <div className="metric"><span>Founder</span><b>accreditato MIMIT</b></div>
                <div className="metric"><span>Forma</span><b>startup benefit</b></div>
                <div className="metric"><span>Sede</span><b>Bologna</b></div>
                <div className="sheet-foot"><span>Indipendenza come metodo</span><span>v. 2026</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-12">
          <div className="col-6">
            <Reveal>
              <p className="rule-label"><span className="n">01</span> Da dove veniamo</p>
              <h2>L&apos;esperienza prima del logo.</h2>
              <p className="lead">Abbiamo lavorato su energia, innovazione e tutela dei consumatori prima che diventassero titoli di giornale. Oggi mettiamo quell&apos;esperienza al servizio di imprese, enti e famiglie.</p>
            </Reveal>
          </div>
          <div className="col-5 col-end-8">
            <Reveal>
              <div className="board">
                <div className="board-head"><div><h3>Credenziali</h3><p>Cosa possiamo documentare</p></div><span className="tag">Registro</span></div>
                <div className="board-body">
                  <ul className="checklist" style={{ marginTop: 0 }}>
                    {CREDENTIALS.map(([text], i) => (<li key={i}><span aria-hidden="true" style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)' }}>✓</span><span>{text}</span></li>))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section panel">
        <div className="wrap">
          <Reveal className="center"><p className="rule-label" style={{ justifyContent: 'center' }}><span className="n">02</span> Vision e mission</p><h2>Il ruolo che vogliamo avere nella transizione.</h2></Reveal>
          <Stagger className="grid-2">
            <StaggerItem className="card"><h3>Vision</h3><p>Un mercato energetico in cui rinnovabili e smart grid rendono ogni consumatore un prosumer: non solo consuma, ma produce, condivide e vende energia e servizi. Un&apos;Industria 5.0 in cui la tecnologia assiste le persone e l&apos;ambiente, invece di sostituirle.</p></StaggerItem>
            <StaggerItem className="card"><h3>Mission</h3><p>Aiutare imprese, enti e famiglie a prendere decisioni energetiche e di sostenibilità basate sui dati. Portare metodo, indipendenza e documentazione dove spesso ci sono solo adempimenti e promesse.</p></StaggerItem>
          </Stagger>
        </div>
      </section>
      <CtaBanner title="Parla con chi farà il lavoro." text="Niente passaggi di consegne: al primo incontro trovi chi seguirebbe davvero il progetto." />
    </>
  );
}

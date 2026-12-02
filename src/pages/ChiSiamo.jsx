import { CheckIcon, CtaBanner, MediaCard, PageHero } from '../components/ui';
import { Parallax, Reveal, Stagger, StaggerItem } from '../components/motion';

const CREDENTIALS = [
  [<><strong>Michele E. Lo Martire</strong>, founder: esperto di energia e innovazione, già accreditato presso il Ministero dell&apos;Industria e del Made in Italy.</>],
  [<>Esperienza ultradecennale tra mercati energetici, progetti di innovazione e tutela dei consumatori.</>],
  [<>Focus su smart grid, Industria 5.0 e tecnologie abilitanti: AI, IoT, cybersecurity e blockchain applicate all&apos;energia.</>],
  [<>Costituiti come società benefit: la sostenibilità è nello statuto, non nel listino.</>],
];

export default function ChiSiamo() {
  return (
    <>
      <PageHero
        eyebrow="Chi siamo"
        title="Giovani come azienda. Senior sul campo."
        lead="Numina nasce nel 2024 dall'esperienza di professionisti dell'energia e dell'innovazione. Siamo una startup innovativa e società benefit con base a San Lazzaro di Savena, Bologna."
      />
      <section className="section">
        <div className="wrap split">
          <Reveal>
            <p className="eyebrow">Da dove veniamo</p>
            <h2>L&apos;esperienza prima del logo</h2>
            <p className="lead">Abbiamo lavorato su energia, innovazione e tutela dei consumatori prima che diventassero titoli di giornale. Oggi mettiamo quell&apos;esperienza al servizio di imprese, enti e famiglie.</p>
            <ul className="checklist">
              {CREDENTIALS.map(([text], i) => (<li key={i}><CheckIcon /><span>{text}</span></li>))}
            </ul>
          </Reveal>
          <Parallax distance={55}><MediaCard /></Parallax>
        </div>
      </section>
      <section className="section panel">
        <div className="wrap">
          <Reveal className="center"><p className="eyebrow">Vision e mission</p><h2>Il ruolo che vogliamo avere nella transizione</h2></Reveal>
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

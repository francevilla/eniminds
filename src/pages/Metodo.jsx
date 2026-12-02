import { CtaBanner, MediaCard, PageHero } from '../components/ui';
import { Parallax, Reveal, Stagger, StaggerItem } from '../components/motion';
import { CheckIcon } from '../components/ui';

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
      <PageHero
        eyebrow="Il metodo"
        title="Niente proposte generiche: un percorso in quattro tappe"
        lead="Ogni progetto Numina segue lo stesso schema. Serve a te per sapere cosa aspettarti, e a noi per non venderti attività che non servono."
      />
      <section className="section">
        <div className="wrap">
          <Stagger className="steps">
            {METHOD.map(([title, text]) => (
              <StaggerItem key={title} className="step"><h3>{title}</h3><p>{text}</p></StaggerItem>
            ))}
          </Stagger>
          <Stagger className="grid-2">
            <StaggerItem className="card"><h3 style={{ fontSize: 24 }}>Cosa porti tu</h3><p>Due o tre bollette recenti, i contratti energia se disponibili, gli obiettivi dell&apos;organizzazione e le scadenze che ti preoccupano. Bastano 20 minuti di raccolta interna.</p></StaggerItem>
            <StaggerItem className="card"><h3 style={{ fontSize: 24 }}>Cosa portiamo noi</h3><p>Competenza tecnica, lettura regolatoria, metodo documentale e indipendenza: non vendiamo impianti né contratti, quindi la raccomandazione guarda solo al tuo ritorno.</p></StaggerItem>
          </Stagger>
        </div>
      </section>
      <section className="section panel">
        <div className="wrap split">
          <Reveal>
            <p className="eyebrow">Il nostro filtro</p>
            <h2>Quando ti diciamo di non partire</h2>
            <p className="lead">Un buon consulente non serve solo a dire sì. Se i numeri non tornano, lo diciamo all&apos;assessment e ti risparmiamo il progetto.</p>
            <ul className="checklist">
              {NO_GO.map((item) => (<li key={item}><CheckIcon /><span>{item}</span></li>))}
            </ul>
          </Reveal>
          <Parallax distance={55}><MediaCard /></Parallax>
        </div>
      </section>
      <CtaBanner title="Vuoi vedere il metodo sul tuo caso?" text="Porta bollette e obiettivi: in 45 minuti hai una lettura iniziale e una priorità. Se non possiamo aiutarti, te lo diciamo subito." />
    </>
  );
}

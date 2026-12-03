import { Link } from 'react-router-dom';
import { SERVICE_SECTIONS } from '../content';
import { Checklist, CtaBanner, MediaCard, PageHero } from '../components/ui';
import { Parallax, Reveal, Stagger, StaggerItem } from '../components/motion';
import MarketSection from '../components/MarketSection';
import RegulatorioSection from '../components/RegulatorioSection';

export default function Servizi() {
  return (
    <>
      <PageHero
        eyebrow="Servizi"
        title="Sette linee, un unico piano per la tua organizzazione"
        lead="Ogni servizio ha un output chiaro e si collega agli altri: i consumi che misuriamo diventano il piano ESG, il piano ESG orienta gli investimenti 5.0, gli investimenti rendono possibile la comunità energetica, le diagnosi e le perizie rendono i benefici difendibili."
      />
      {SERVICE_SECTIONS.map((service, index) => (
        <section className={`section${index % 2 === 1 ? ' panel' : ''}`} id={service.id} key={service.id}>
          <div className="wrap split">
            {index % 2 === 1 && (
              <Parallax distance={55}><MediaCard /></Parallax>
            )}
            <Reveal>
              <p className="eyebrow">{service.eyebrow}</p>
              <h2>{service.title}</h2>
              <p className="lead">{service.lead}</p>
              <Checklist items={service.bullets} />
              <p style={{ marginTop: 26 }}>
                <Link className="btn btn-primary" to={`/contatti?interesse=${service.interest}#prenota`}>{service.cta}</Link>
              </p>
            </Reveal>
            {index % 2 === 0 && (
              <Parallax distance={55}><MediaCard /></Parallax>
            )}
          </div>
        </section>
      ))}
      <RegulatorioSection />
      <MarketSection id="mercato-energetico" />
      <CtaBanner />
    </>
  );
}

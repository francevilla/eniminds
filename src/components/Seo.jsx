import { useEffect } from 'react';

const ORG = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Numina',
  url: 'https://www.numina.energy/',
  description: "Consulenza energetica, ESG e innovazione e servizi di filiera: acquisto energia rinnovabile, vendita elettricità e gas ai reseller, portfolio management, dispacciamento e trading energetico.",
  areaServed: 'IT',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'San Lazzaro di Savena',
    addressRegion: 'BO',
    addressCountry: 'IT',
  },
  email: 'info@numina.energy',
  knowsAbout: [
    'Energy management',
    'Comunità energetiche',
    'Sostenibilità ESG',
    'Carbon management',
    'Transizione 5.0',
    'Industria 4.0',
    'Diagnosi energetica',
    'Diagnosi D.Lgs. 102/2014',
    'Perizie asseverate Industria 4.0',
    'Finanza agevolata',
    'CACER',
    'Tariffa Chiara',
    'Portfolio management energia',
    'Dispacciamento energia',
    'Trading energetico',
    'Vendita energia elettrica e gas',
    'Ritiro energia rinnovabile',
  ],
};

// Keeps title, meta description and canonical in sync per route.
export default function Seo({ title, description, faqQuestions }) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
    // Canonical self-referencing per ogni rotta
    const base = window.location.origin;
    const path = window.location.pathname;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', base + path);
  }, [title, description]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG) }}
      />
      {faqQuestions && faqQuestions.length > 0 && (
        <FAQSchema questions={faqQuestions} />
      )}
    </>
  );
}

// JSON-LD FAQPage schema per le pagine con domande frequenti.
export function FAQSchema({ questions }) {
  if (!questions || questions.length === 0) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: questions.map((q) => ({
            '@type': 'Question',
            name: q.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: q.a,
            },
          })),
        }),
      }}
    />
  );
}

export const SEO_BY_PATH = {
  '/': {
    title: 'Numina | Energia, ESG e innovazione con i numeri in ordine',
    description: "Consulenza energetica, ESG e innovazione per imprese, enti e condomìni. Assessment iniziale gratuito: diagnosi, comunità energetiche, carbon management e Transizione 5.0.",
  },
  '/servizi': {
    title: 'Servizi | Numina — diagnosi, perizie 4.0, CER, CACER, finanza agevolata',
    description: "Diagnosi energetiche ex D.Lgs. 102/2014, perizie Industria 4.0, finanza agevolata, CER/CACER, Tariffa Chiara, ESG e mercato energetico. Un unico piano operativo.",
  },
  '/metodo': {
    title: 'Il metodo | Numina — assessment, piano, verifica',
    description: 'Come lavoriamo: ascolto e dati, assessment gratuito di 45 minuti, piano scritto con priorità e ritorno, esecuzione con verifica dei risultati.',
  },
  '/chi-siamo': {
    title: 'Chi siamo | Numina — energia e innovazione dal 2024',
    description: "Numina è una startup innovativa e società benefit fondata da professionisti dell'energia. Founder accreditato MIMIT, esperienza ultradecennale, base a Bologna.",
  },
  '/risorse': {
    title: 'Risorse e guide | Numina — energia, ESG, incentivi',
    description: 'Checklist e guide operative: Transizione 5.0, bollette, comunità energetiche, piano ESG minimo, diagnosi energetica e condomini sostenibili.',
  },
  '/blog': {
    title: 'Blog | Numina — energia, ESG e innovazione',
    description: 'Approfondimenti operativi su Transizione 5.0, comunità energetiche, bollette, ESG e mercato energetico firmati da chi lavora sui progetti.',
  },
  '/contatti': {
    title: 'Contatti e prenotazione | Numina',
    description: "Prenota un assessment iniziale gratuito di 45 minuti con un consulente Numina. Energia, CER, ESG, Transizione 5.0 e mercato energetico. Risposta entro un giorno lavorativo.",
  },
};

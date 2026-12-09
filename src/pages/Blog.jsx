import { useState } from 'react';
import { Link } from 'react-router-dom';
import { POSTS, formatDate } from '../blog';
import { PageHero } from '../components/ui';
import { Reveal, Stagger, StaggerItem } from '../components/motion';

export default function Blog() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Note operative su energia, ESG e innovazione"
        lead="Approfondimenti scritti da chi lavora sui progetti: scadenze, norme, numeri e decisioni. Niente contenuti riempitivi."
      />
      <section className="section">
        <div className="wrap">
          {POSTS.length === 0 ? <EmptyState /> : (
            <Stagger className="grid-3">
              {POSTS.map((post) => (
                <StaggerItem key={post.slug} className="card">
                  <p className="post-meta">{formatDate(post.date)}{post.author ? ` · ${post.author}` : ''}</p>
                  <h3 style={{ fontSize: 23 }}>{post.title}</h3>
                  <p>{post.description}</p>
                  {post.tags.length > 0 && (
                    <p className="post-tags">{post.tags.map((tag) => <span key={tag}>#{tag}</span>)}</p>
                  )}
                  <Link className="more" to={`/blog/${post.slug}`}>Leggi l&apos;articolo →</Link>
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>
    </>
  );
}

function EmptyState() {
  const [sent, setSent] = useState(false);
  return (
    <Reveal className="empty-state">
      <p className="eyebrow">In preparazione</p>
      <h2>I primi articoli sono in lavorazione</h2>
      <p className="lead">
        Stiamo preparando i primi approfondimenti su Transizione 5.0, comunità energetiche,
        lettura delle bollette e reporting ESG. Nel frattempo trovi le guide operative nella
        sezione Risorse o puoi chiederci direttamente un tema.
      </p>
      <div className="hero-actions" style={{ justifyContent: 'center' }}>
        <Link className="btn btn-primary" to="/risorse">Esplora le guide operative</Link>
        <Link className="btn btn-outline" to="/contatti?interesse=altro#prenota">Proponi un tema</Link>
      </div>
      <p className="muted" style={{ marginTop: 26, fontSize: 14 }}>
        Vuoi essere avvisato quando pubblichiamo? Lascia la tua email nel form qui sotto o nella
        newsletter in fondo alla pagina.
      </p>
      <form className="inline-form" onSubmit={(e) => { e.preventDefault(); setSent(true); e.currentTarget.reset(); }}>
        <label className="skip-link" htmlFor="blog-email">Email</label>
        <input id="blog-email" name="email" type="email" required placeholder="nome@azienda.it" />
        <button className="btn btn-primary" type="submit">Avvisami quando pubblichi</button>
        <p className="nl-status" role="status">{sent ? 'Grazie! Ti avvisiamo al primo articolo (demo, nessun invio reale).' : ''}</p>
      </form>
    </Reveal>
  );
}

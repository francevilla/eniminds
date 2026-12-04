import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { COMPANY, NAV } from '../content';
import { Logo } from './ui';
import Seo, { SEO_BY_PATH } from './Seo';

function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  if (reduce) return null;
  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: 3,
        background: 'var(--lime)', transformOrigin: '0% 50%', scaleX, zIndex: 100,
      }}
    />
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const reduce = useReducedMotion();

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <>
      <Seo title={SEO_BY_PATH[location.pathname]?.title} description={SEO_BY_PATH[location.pathname]?.description} />
      <ScrollToTop />
      <ScrollProgress />
      <a className="skip-link" href="#contenuto">Vai al contenuto</a>
      <div className="announce">
        <div className="wrap">
          <span><strong>Assessment 2026</strong> · energia, diagnosi, CER e finanza agevolata</span>
          <span>San Lazzaro di Savena (BO) · online in tutta Italia</span>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap">
          <Link className="brand" to="/" aria-label="Numina, home">
            <Logo />
            <span className="brand-word">numina<small>energia · esg · innovazione</small></span>
          </Link>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Chiudi' : 'Menu'}
          </button>
          <nav id="main-nav" aria-label="Navigazione principale" className={open ? 'open' : ''}>
            <ul>
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li><Link className="btn btn-primary btn-sm" to="/contatti#prenota">Prenota un assessment</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="contenuto"
          key={location.pathname}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <Footer />
    </>
  );
}

function Footer() {
  const [sent, setSent] = useState(false);
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">numina<span>.</span></div>
            <p>Consulenza energetica, ESG e innovazione per imprese, enti e condomìni. Startup innovativa e società benefit.</p>
            <p>{COMPANY.city}<br /><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
          </div>
          <div>
            <h3>Servizi</h3>
            <ul>
              <li><Link to="/servizi#energia">Energy management</Link></li>
              <li><Link to="/servizi#cer">Comunità energetiche</Link></li>
              <li><Link to="/servizi#esg">Sostenibilità e carbon</Link></li>
              <li><Link to="/servizi#incentivi">Transizione 5.0 e R&amp;S</Link></li>
              <li><Link to="/servizi#diagnosi">Diagnosi e perizie</Link></li>
              <li><Link to="/servizi#finanza-agevolata">Finanza agevolata</Link></li>
              <li><Link to="/servizi#mercato-energetico">Mercato energetico e trading</Link></li>
            </ul>
          </div>
          <div>
            <h3>Esplora</h3>
            <ul>
              <li><Link to="/metodo">Metodo</Link></li>
              <li><Link to="/chi-siamo">Chi siamo</Link></li>
              <li><Link to="/risorse">Risorse e guide</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contatti">Contatti</Link></li>
            </ul>
          </div>
          <div>
            <h3>Resta aggiornato</h3>
            <p>Una email al mese: bandi, scadenze e guide operative su energia ed ESG. Niente spam.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                e.currentTarget.reset();
              }}
            >
              <label className="skip-link" htmlFor="nl-email">Email</label>
              <input
                id="nl-email"
                name="email"
                type="email"
                required
                placeholder="nome@azienda.it"
                style={{ width: '100%', padding: '12px 13px', borderRadius: 0, border: '1px solid #3c5a4e', background: '#123a30', color: '#fff', font: '15px var(--font-body)', marginBottom: 10 }}
              />
              <button className="btn btn-lime btn-sm" type="submit" style={{ width: '100%' }}>Iscrivimi</button>
              <p role="status" style={{ fontSize: 13, margin: '10px 0 0', color: '#d8f26a' }}>
                {sent ? 'Grazie! Iscrizione registrata (demo, nessun invio reale).' : ''}
              </p>
            </form>
          </div>
        </div>
        <div className="copyright">
          <span>© {new Date().getFullYear()} {COMPANY.legal} · Startup innovativa e società benefit · Progetto dimostrativo</span>
          <span>React + Vite · Nessun WordPress</span>
        </div>
      </div>
    </footer>
  );
}

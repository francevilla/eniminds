import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import Home from './pages/Home';
import Servizi from './pages/Servizi';
import Metodo from './pages/Metodo';
import ChiSiamo from './pages/ChiSiamo';
import Risorse from './pages/Risorse';
import Contatti from './pages/Contatti';
import Blog from './pages/Blog';
import { SERVICE_SECTIONS } from './content';

const PAGES = { Home, Servizi, Metodo, ChiSiamo, Risorse, Contatti, Blog };

function render(Page) {
  return renderToString(<MemoryRouter><Page /></MemoryRouter>);
}

describe('audit SSR di accessibilità e struttura', () => {
  for (const [name, Page] of Object.entries(PAGES)) {
    it(`${name}: un solo h1, id unici, immagini con alt, button con type`, () => {
      const html = render(Page);
      expect((html.match(/<h1[ >]/g) || []).length).toBe(1);
      const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
      expect(ids.filter((x, i) => ids.indexOf(x) !== i)).toEqual([]);
      for (const img of html.matchAll(/<img\b[^>]*>/g)) expect(img[0]).toContain('alt=');
      for (const btn of html.matchAll(/<button\b[^>]*>/g)) expect(btn[0]).toContain('type=');
      for (const svg of html.matchAll(/<svg\b[^>]*>/g)) {
        expect(svg[0].includes('aria-hidden') || svg[0].includes('role=')).toBe(true);
      }
    });
  }

  it('ogni ancora interna della pagina Servizi risolve un id presente', () => {
    const html = render(Servizi);
    const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
    const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    expect(anchors.length).toBeGreaterThan(0);
    for (const a of anchors) expect(ids.has(a)).toBe(true);
  });

  it('gli id delle aree servizi sono tutti presenti nella pagina Servizi', () => {
    const html = render(Servizi);
    for (const s of SERVICE_SECTIONS) expect(html).toContain(`id="${s.id}"`);
  });
});

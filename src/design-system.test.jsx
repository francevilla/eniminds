import { describe, expect, it } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Servizi from './pages/Servizi';
import { Logo } from './components/ui';
import DashboardSection from './components/Dashboard';

const render = (path, Page) => renderToString(
  <MemoryRouter initialEntries={[path]}>
    <Routes><Route path={path} element={<Page />} /></Routes>
  </MemoryRouter>,
);

const css = readFileSync('src/styles/numina.css', 'utf8');

describe('design system v2', () => {
  it('il logo Quota non contiene la vecchia tile né il vecchio tracciato N', () => {
    const html = renderToString(<Logo />);
    expect(html).toContain('M7 9v30M41 9v30M7 24h34');
    expect(html).not.toContain('rx="12"');
    expect(html).not.toContain('M12 34V14l8 11');
  });

  it('il fix sezioni scure non forza il bianco su card/step chiari', () => {
    // v1 aveva `.section.dark h2,.section.dark h3{color:#fff}` globalmente.
    expect(css).not.toMatch(/\.section\.dark h2,\s*\.section\.dark h3\{color:#fff\}/);
    expect(css).toContain('.section.dark :where(.card,.board,.sheet,.package,.form-card,.table-wrap) :where(h1,h2,h3,h4){color:var(--ink)}');
    expect(css).toContain('.section.dark :where(h1,h2,h3,h4){color:#fff}');
  });

  it('Home contiene dashboard con etichetta simulazione e dati demo', () => {
    const html = render('/', Home);
    expect(html).toContain('Simulazione');
    expect(html).toContain('Profilo di carico e baseline');
    expect(html).toContain('Energia condivisa');
    expect(html).toContain('55,81');
    expect(html).toContain('31,52');
    expect(html).toContain('8,57');
    expect(html).toContain('9,54');
  });

  it('Servizi mantiene tutte le sezioni e il mercato', () => {
    const html = render('/servizi', Servizi);
    for (const id of ['energia', 'cer', 'esg', 'incentivi', 'condomini', 'diagnosi', 'finanza-agevolata', 'mercato-energetico', 'normativa']) {
      expect(html).toContain(`id="${id}"`);
    }
  });

  it('Home conserva pacchetti, mercato e sezioni storiche', () => {
    const html = render('/', Home);
    for (const text of ['Check-up Energetico', 'Transizione 5.0 Ready', 'CER Starter', 'Ai produttori', 'Punti di partenza', 'Domande frequenti']) {
      expect(html).toContain(text);
    }
    expect(html).toContain('id="mercato-energetico"');
    const servizi = render('/servizi', Servizi);
    expect(servizi).toContain('Perché con noi');
  });

  it('dashboard ha alternativa testuale e stati non solo colore', () => {
    const html = renderToString(
      <MemoryRouter>
        <DashboardSection />
      </MemoryRouter>,
    );
    expect(html).toContain('Grafico dimostrativo');
    expect(html).toContain('Diagramma dimostrativo');
    expect(html).toContain('✓ OK');
  });
});

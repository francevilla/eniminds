import { describe, expect, it } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Servizi from './pages/Servizi';
import Risorse from './pages/Risorse';
import Home from './pages/Home';

const render = (path, Page) => renderToString(
  <MemoryRouter initialEntries={[path]}>
    <Routes><Route path={path} element={<Page />} /></Routes>
  </MemoryRouter>,
);

describe('SSR pagine modificate', () => {
  it('Servizi contiene nuove sezioni e CACER/Tariffa Chiara', () => {
    const html = render('/servizi', Servizi);
    expect(html).toContain('id="diagnosi"');
    expect(html).toContain('id="finanza-agevolata"');
    expect(html).toContain('Configurazioni di Autoconsumo');
    expect(html).toContain('Tariffa Chiara');
    expect(html).toContain('D.Lgs. 102/2014');
    for (const id of ['energia', 'cer', 'esg', 'incentivi', 'condomini', 'diagnosi', 'finanza-agevolata']) {
      expect(html).toContain(`id="${id}"`);
    }
  });

  it('Risorse include lazy demo e nuove guide', () => {
    const html = render('/risorse', Risorse);
    expect(html).toContain('Caricamento della demo');
    for (const title of ['Obbligo diagnosi 102/2014', 'Perizia Industria 4.0', 'Mappa della finanza agevolata', 'CACER e Tariffa Chiara']) {
      expect(html).toContain(title);
    }
  });

  it('Home include nuove card e FAQ', () => {
    const html = render('/', Home);
    expect(html).toContain('Diagnosi e perizie');
    expect(html).toContain('Finanza agevolata');
    expect(html).toContain('perizia Industria 4.0');
  });
});

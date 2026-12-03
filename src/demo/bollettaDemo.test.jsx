import { describe, expect, it } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import BollettaDemo from './BollettaDemo';
import { BOLLETTA_DATA, GLOSSARY, SOURCES } from './bollettaData';

const html = renderToString(<BollettaDemo />);

describe('componente BollettaDemo (SSR)', () => {
  it('mostra etichetta DEMO e disclaimer', () => {
    expect(html).toContain('Demo — dati di esempio');
    expect(html).toContain('non costituisce consulenza né parere tecnico');
    expect(html).toContain('24/10/2026');
    expect(html).toContain('confermare sempre su arera.it');
  });

  it('include tre tab scenario accessibili', () => {
    for (const key of ['A', 'B', 'C']) {
      expect(html).toContain(`id="bd-tab-${key}"`);
      expect(html).toContain(BOLLETTA_DATA.scenari[key].titolo);
    }
    expect(html).toContain('role="tablist"');
    expect(html).toContain('role="tab"');
    expect(html).toContain('aria-selected="true"');
  });

  it('non contiene form, upload, cookie o identificativi', () => {
    expect(html).not.toMatch(/<form|<input|<textarea/i);
    expect(html).not.toMatch(/type="file"/i);
    expect(html).not.toMatch(/POD|PDR|codice fiscale|codice cliente/i);
    expect(html).not.toMatch(/cookie|tracker|analytics/i);
  });

  it('CTA verso il contatto esistente', () => {
    expect(html).toContain('/contatti?interesse=assessment#prenota');
  });

  it('fonti obbligatorie e glossario con definizioni da validare', () => {
    expect(SOURCES.length).toBeGreaterThanOrEqual(6);
    expect(SOURCES.map((f) => f.label).join(' ')).toContain('Del. 227/2026/R/com');
    expect(SOURCES.map((f) => f.label).join(' ')).toContain('Del. 343/2026/R/com');
    expect(SOURCES.map((f) => f.label).join(' ')).toContain('Del. 588/2025/R/com');
    expect(GLOSSARY['UC3/UC6']).toContain('da validare');
    expect(GLOSSARY['GS/RS/UG1/UG2']).toContain('da validare');
    expect(html).not.toContain('<details'); // glossario chiuso di default
  });
});

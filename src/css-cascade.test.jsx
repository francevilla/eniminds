// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import Home from './pages/Home';
import Servizi from './pages/Servizi';
import MarketSection from './components/MarketSection';
import RegulatorioSection from './components/RegulatorioSection';
import Blog from './pages/Blog';
import { CtaBanner } from './components/ui';

const css = readFileSync(resolve(process.cwd(), 'src/styles/numina.css'), 'utf8');
const rootBlock = css.match(/:root\{([^}]*)\}/)[1];
const tokens = Object.fromEntries(
  [...rootBlock.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]),
);

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`;
}

function normalize(value) {
  let v = String(value).trim();
  const varMatch = v.match(/^var\(--([\w-]+)\)$/);
  if (varMatch) v = tokens[varMatch[1]] || v;
  if (v.startsWith('#')) return hexToRgb(v);
  return v.replace(/\s+/g, ' ');
}

function computed(html, selector) {
  document.documentElement.innerHTML = `<style>${css}</style>${html}`;
  const el = document.querySelector(selector);
  if (!el) throw new Error(`Selettore non trovato: ${selector}`);
  return normalize(getComputedStyle(el).color);
}

describe('cascata superfici scure', () => {
  it('hero: titolo bianco e rule-label lime, non verde su verde', () => {
    const html = renderToString(<MemoryRouter><Home /></MemoryRouter>);
    expect(computed(html, '.hero h1')).toBe('rgb(255, 255, 255)');
    expect(computed(html, '.hero .rule-label')).toBe('rgb(216, 242, 106)');
    expect(computed(html, '.hero .rule-label .n')).toBe('rgb(157, 184, 170)');
  });

  it('sezione dark: titoli bianchi, paragrafo chiaro e passi leggibili', () => {
    const html = renderToString(<MemoryRouter><Home /></MemoryRouter>);
    expect(computed(html, '.section.dark h2')).toBe('rgb(255, 255, 255)');
    expect(computed(html, '.section.dark .lead')).toBe('rgb(191, 210, 200)');
    expect(computed(html, '.section.dark .step h3')).toBe('rgb(255, 255, 255)');
    expect(computed(html, '.section.dark .step p')).toBe('rgb(191, 210, 200)');
  });

  it('card chiare su fondo scuro: testo mai bianco', () => {
    const html = renderToString(<MemoryRouter><Servizi /></MemoryRouter>);
    expect(computed(html, '.section.dark .card h3')).toBe('rgb(20, 35, 29)');
    expect(computed(html, '.section.dark .card p')).toBe('rgb(60, 77, 69)');
  });

  it('tavole/card chiare su scuro: titolo inchiostro, non bianco', () => {
    for (const Page of [() => <MarketSection id="mercato-energetico" />, RegulatorioSection]) {
      const html = renderToString(<MemoryRouter><Page /></MemoryRouter>);
      expect(computed(html, '.section.dark .card h3')).toBe('rgb(20, 35, 29)');
      expect(computed(html, '.section.dark .card p')).toBe('rgb(60, 77, 69)');
    }
    const html = renderToString(<MemoryRouter><RegulatorioSection /></MemoryRouter>);
    expect(computed(html, '.section.dark .card .tag')).toBe('rgb(23, 92, 72)');
  });

  it('pacchetto inserito per errore su scuro resta leggibile', () => {
    const html = renderToString(
      <section className="section dark">
        <div className="package">
          <h3>CER Starter</h3>
          <p className="who">Per enti e aziende</p>
          <p className="price">Studio di fattibilità</p>
          <ul><li>Verifica di cabina</li></ul>
          <a href="#x">Approfondisci</a>
        </div>
      </section>,
    );
    expect(computed(html, '.package h3')).toBe('rgb(20, 35, 29)');
    expect(computed(html, '.package .who')).toBe('rgb(95, 111, 103)');
    expect(computed(html, '.package .price')).toBe('rgb(12, 43, 35)');
    expect(computed(html, '.package li')).toBe('rgb(60, 77, 69)');
    expect(computed(html, '.package a')).toBe('rgb(23, 92, 72)');
  });

  it('PageHero (Blog): titolo bianco leggibile', () => {
    const html = renderToString(<MemoryRouter><Blog /></MemoryRouter>);
    expect(computed(html, '.section.dark h1')).toBe('rgb(255, 255, 255)');
    expect(computed(html, '.section.dark .lead')).toBe('rgb(191, 210, 200)');
  });

  it('CtaBanner (Home): titolo e testo su verde', () => {
    const html = renderToString(<MemoryRouter><CtaBanner /></MemoryRouter>);
    expect(computed(html, '.cta-banner h2')).toBe('rgb(255, 255, 255)');
    expect(computed(html, '.cta-banner p')).toBe('rgb(214, 230, 221)');
  });

  it('tavole dashboard chiare: testo inchiostro, non bianco', () => {
    const html = renderToString(<MemoryRouter><Home /></MemoryRouter>);
    expect(computed(html, '.board h3')).toBe('rgb(20, 35, 29)');
    expect(computed(html, '.board p')).toBe('rgb(95, 111, 103)');
  });

  it('index servizi: titoli inchiostro su fondo chiaro', () => {
    const html = renderToString(<MemoryRouter><Servizi /></MemoryRouter>);
    expect(computed(html, '.service-index h3')).toBe('rgb(20, 35, 29)');
    expect(computed(html, '.service-index p')).toBe('rgb(60, 77, 69)');
  });
});

// @vitest-environment jsdom
import { describe, expect, it, beforeAll } from 'vitest';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import App from './App';

beforeAll(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  window.scrollTo = () => {};
  Element.prototype.scrollIntoView = () => {};
  window.matchMedia = window.matchMedia || ((q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
  globalThis.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
});

function mount(path) {
  window.history.pushState({}, '', path);
  const el = document.createElement('div');
  document.body.appendChild(el);
  const root = createRoot(el);
  return { el, root };
}

async function settle(ms = 60) {
  await act(async () => { await new Promise((r) => setTimeout(r, ms)); });
}

async function waitFor(predicate, { tries = 40, step = 25 } = {}) {
  for (let i = 0; i < tries; i += 1) {
    if (predicate()) return true;
    await settle(step);
  }
  return predicate();
}

describe('app smoke (jsdom)', () => {
  for (const path of ['/', '/servizi', '/metodo', '/chi-siamo', '/risorse', '/contatti', '/blog']) {
    it(`route ${path} si renderizza senza errori`, async () => {
      const { el, root } = mount(path);
      await act(async () => { root.render(<App />); });
      await waitFor(() => Boolean(el.querySelector('h1')));
      expect(el.querySelector('h1')).toBeTruthy();
      expect(el.textContent).toContain('Numina');
      expect(el.textContent).not.toContain('Application error');
      await act(async () => root.unmount());
      el.remove();
    });
  }

  it('demo bollette: Rete e Oneri separati dopo il caricamento di esempio', async () => {
    const { el, root } = mount('/risorse');
    await act(async () => { root.render(<App />); });
    await settle();
    const btn = [...el.querySelectorAll('button')].find((b) => b.textContent.includes('Carica bolletta di esempio'));
    expect(btn).toBeTruthy();
    await act(async () => { btn.dispatchEvent(new MouseEvent('click', { bubbles: true })); });
    await waitFor(() => Boolean(el.querySelector('.bd-legend')), { tries: 60, step: 50 });
    const legend = el.querySelector('.bd-legend');
    expect(legend).toBeTruthy();
    const labels = [...legend.querySelectorAll('li')].map((li) => li.textContent);
    expect(labels.some((t) => t.includes('Rete') && t.includes('8,57'))).toBe(true);
    expect(labels.some((t) => t.includes('Oneri di sistema') && t.includes('9,54'))).toBe(true);
    expect(el.textContent).toContain('55,81');
    await act(async () => root.unmount());
    el.remove();
  });

  it('menu mobile: toggle aggiorna aria-expanded e stato', async () => {
    const { el, root } = mount('/');
    await act(async () => { root.render(<App />); });
    await settle();
    const toggle = el.querySelector('.menu-toggle');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    await act(async () => { toggle.dispatchEvent(new MouseEvent('click', { bubbles: true })); });
    expect(el.querySelector('.menu-toggle').getAttribute('aria-expanded')).toBe('true');
    expect(el.querySelector('nav').className).toContain('open');
    await act(async () => root.unmount());
    el.remove();
  });
});

import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const json = JSON.parse(readFileSync(resolve(process.cwd(), 'brandbook/tokens.json'), 'utf8'));
const css = readFileSync(resolve(process.cwd(), 'brandbook/tokens.css'), 'utf8');

function lum(hex) {
  const h = hex.replace('#', '');
  const rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}
function ratio(a, b) {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

describe('brandbook v2', () => {
  it('versione 2.0.0 con logo Quota e changelog', () => {
    expect(json.version).toBe('2.0.0');
    expect(json.logo.name).toBe('Quota');
    expect(json.logo.files).toContain('assets/logo-on-dark.svg');
    expect(json.changelog.at(-1).version).toBe('2.0.0');
  });

  it('ogni colore token esiste nel CSS', () => {
    for (const [name, token] of Object.entries(json.color)) {
      expect(css.toLowerCase(), `token ${name}`).toContain(token.value.toLowerCase());
    }
  });

  it('tutte le coppie dichiarate AA rispettano davvero 4.5:1', () => {
    const colors = Object.fromEntries(Object.entries(json.color).map(([k, v]) => [k, v.value]));
    expect(json.contrast.AA.length).toBeGreaterThan(15);
    for (const [fg, bg, declared] of json.contrast.AA) {
      const real = ratio(colors[fg], colors[bg]);
      expect(real, `${fg}/${bg}`).toBeGreaterThanOrEqual(4.5);
      expect(Math.abs(real - declared), `${fg}/${bg}`).toBeLessThanOrEqual(0.02);
    }
  });

  it('il CSS ha gli alias di compatibilità v1 e i token dark', () => {
    for (const token of ['--numina-card', '--radius', '--leading-body', '--numina-green-deep', '--numina-on-dark-2']) {
      expect(css).toContain(token);
    }
  });

  it('logo chiari/scuri e esempi satellite esistono', () => {
    for (const file of ['brandbook/assets/logo.svg', 'brandbook/assets/logo-on-dark.svg',
      'brandbook/examples/email-signature.html', 'brandbook/examples/one-pager.html',
      'brandbook/examples/report-cover.html', 'brandbook/examples/slide-title.html']) {
      expect(() => readFileSync(resolve(process.cwd(), file))).not.toThrow();
    }
  });
});

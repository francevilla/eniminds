import { describe, expect, it } from 'vitest';
import {
  consumiReteOneri,
  deltaResidenza,
  esitoDelta,
  fissaReteOneriMese,
  gasFissaReteMese,
  gasVariabileRete,
  gasVariabileReteSmc,
  macroVoci,
  potenzaMese,
  ricalcolaEERegolato,
  righeAttesoFatturato,
  sommaVoci,
  vociSeparate,
} from './bollettaCalc';
import { BOLLETTA_DATA } from './bollettaData';

const round2 = (n) => Math.round(n * 100) / 100;

describe('calcoli EE regolati (brief §4)', () => {
  it('scenario A non residente: fissa 9,8443 → 9,84 €/mese', () => {
    expect(fissaReteOneriMese(false)).toBeCloseTo(9.8443, 4);
    expect(round2(fissaReteOneriMese(false))).toBe(9.84);
  });

  it('scenario A residente: fissa 1,92 €/mese', () => {
    expect(round2(fissaReteOneriMese(true))).toBe(1.92);
  });

  it('potenza 3 kW: 5,9298 → 5,93 €/mese', () => {
    expect(potenzaMese(3)).toBeCloseTo(5.9298, 4);
    expect(round2(potenzaMese(3))).toBe(5.93);
  });

  it('consumi 49 kWh: 2,3463 → 2,35 € (fatturato 2,34, Δ ≤ 0,01: OK)', () => {
    expect(consumiReteOneri(49)).toBeCloseTo(2.3463, 4);
    expect(round2(consumiReteOneri(49))).toBe(2.35);
    expect(esitoDelta(2.34, consumiReteOneri(49)).ok).toBe(true);
  });

  it('ricalcolo scenario A completo', () => {
    const reg = ricalcolaEERegolato({ kWh: 49, kW: 3, residente: false });
    expect(round2(reg.fissaReteOneri)).toBe(9.84);
    expect(round2(reg.potenza)).toBe(5.93);
    expect(round2(reg.consumiReteOneri)).toBe(2.35);
  });
});

describe('calcoli gas (brief §4)', () => {
  it('fissa rete: (67,78 − 21,63) / 12 = 3,8458 €/mese', () => {
    expect(gasFissaReteMese()).toBeCloseTo(3.8458, 4);
  });

  it('variabile rete: 0,115927 €/Smc e 0,46 € su 4 Smc', () => {
    expect(gasVariabileReteSmc()).toBeCloseTo(0.115927, 6);
    expect(round2(gasVariabileRete(4))).toBe(0.46);
  });

  it('fatturato 1,22 € → Δ +0,76 € → Scostamento', () => {
    const { delta, ok } = esitoDelta(1.22, gasVariabileRete(4));
    expect(round2(delta)).toBe(0.76);
    expect(ok).toBe(false);
  });
});

describe('interruttore residente/non residente (brief §8)', () => {
  it('scenario A: fissa 9,84 → 1,92 €/mese, Δ −7,92 €/mese', () => {
    const d = deltaResidenza({ kWh: 49, kW: 3 });
    expect(round2(d.nonResidente.fissaReteOneri)).toBe(9.84);
    expect(round2(d.residente.fissaReteOneri)).toBe(1.92);
    expect(round2(-d.deltaFissa)).toBe(-7.92);
  });

  it('scenario B in senso inverso: +7,92 €/mese', () => {
    const d = deltaResidenza({ kWh: 169, kW: 3 });
    expect(round2(d.deltaFissa)).toBe(7.92);
    expect(round2(d.deltaTotaleRegolato)).toBe(7.92);
  });
});

describe('dati demo (brief §5)', () => {
  it('somma voci = totale per ogni scenario', () => {
    for (const [key, scenario] of Object.entries(BOLLETTA_DATA.scenari)) {
      expect(round2(sommaVoci(scenario.voci)), `scenario ${key}`).toBe(scenario.totale);
    }
  });

  it('totali attesi 55,81 · 104,66 · 36,58', () => {
    expect(BOLLETTA_DATA.scenari.A.totale).toBe(55.81);
    expect(BOLLETTA_DATA.scenari.B.totale).toBe(104.66);
    expect(BOLLETTA_DATA.scenari.C.totale).toBe(36.58);
  });

  it('nessun identificativo personale nei dati', () => {
    const json = JSON.stringify(BOLLETTA_DATA);
    for (const pattern of [/\bPOD\b/i, /\bPDR\b/i, /codice fiscale/i, /\bvia\s/i, /codice cliente/i, /numero documento/i]) {
      expect(pattern.test(json), `pattern ${pattern}`).toBe(false);
    }
  });

  it('macro-voci con 4 categorie separate + Altro', () => {
    const macro = macroVoci(vociSeparate(BOLLETTA_DATA.scenari.A)).map((m) => m.macro);
    expect(macro).toEqual(['Vendita', 'Rete', 'Oneri di sistema', 'Imposte']);
    const macroB = macroVoci(vociSeparate(BOLLETTA_DATA.scenari.B)).map((m) => m.macro);
    expect(macroB).toEqual(['Vendita', 'Rete', 'Oneri di sistema', 'Imposte', 'Altro']);
  });

  it('separazione Rete/Oneri conserva il totale di ogni scenario', () => {
    for (const scenario of Object.values(BOLLETTA_DATA.scenari)) {
      const separate = vociSeparate(scenario);
      expect(round2(sommaVoci(separate))).toBe(scenario.totale);
      const totaleMacro = macroVoci(separate).reduce((s, m) => s + m.eur, 0);
      expect(round2(totaleMacro)).toBe(scenario.totale);
    }
  });

  it('ripartizione consumi A: Rete 0,72 / Oneri 1,62 da 2,34 €', () => {
    const separate = vociSeparate(BOLLETTA_DATA.scenari.A);
    expect(separate.find((v) => v.nome === 'Trasporto consumi [S]').eur).toBe(0.72);
    expect(separate.find((v) => v.nome === 'Oneri consumi (ASOS + ARIM) [S]').eur).toBe(1.62);
    expect(separate.find((v) => v.macro === 'Rete' && v.nome === 'Quota fissa trasporto').eur).toBe(1.92);
    expect(separate.find((v) => v.macro === 'Oneri di sistema' && v.nome === 'Quota fissa oneri di sistema').eur).toBe(7.92);
  });

  it('gas: fissa rete resta intera in Rete, variabile ripartita', () => {
    const separate = vociSeparate(BOLLETTA_DATA.scenari.C);
    expect(separate.find((v) => v.nome === 'Quota fissa rete e oneri').eur).toBe(3.86);
    expect(separate.find((v) => v.nome === 'Rete variabile (QT + distribuzione) [S]').eur).toBe(0.78);
    expect(separate.find((v) => v.nome === 'Oneri variabili (GS + RS + UG1) [S]').eur).toBe(0.44);
  });
});

describe('atteso vs fatturato per scenario', () => {
  it('scenario A: tutte le voci regolate sono OK', () => {
    const righe = righeAttesoFatturato(BOLLETTA_DATA.scenari.A);
    expect(righe.every((r) => r.ok)).toBe(true);
  });

  it('scenario B: tutte le voci regolate sono OK', () => {
    const righe = righeAttesoFatturato(BOLLETTA_DATA.scenari.B);
    expect(righe.every((r) => r.ok)).toBe(true);
  });

  it('scenario C: variabile rete in scostamento, fissa OK', () => {
    const [variabile, fissa] = righeAttesoFatturato(BOLLETTA_DATA.scenari.C);
    expect(variabile.ok).toBe(false);
    expect(round2(variabile.delta)).toBe(0.76);
    expect(fissa.ok).toBe(true);
  });
});

describe('esitoDelta', () => {
  it('soglia 0,01 € o 1%', () => {
    expect(esitoDelta(10.01, 10).ok).toBe(true);
    expect(esitoDelta(10.02, 10).ok).toBe(true); // entro 1% di 10 €
    expect(esitoDelta(10.2, 10).ok).toBe(false); // oltre 1% di 10 €
    expect(esitoDelta(101, 100).ok).toBe(true); // 1%
    expect(esitoDelta(101.01, 100).ok).toBe(false);
  });
});

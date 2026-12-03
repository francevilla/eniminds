// Funzioni pure per la DEMO bollette. Nessun arrotondamento nei calcoli:
// l'arrotondamento a 2 decimali avviene solo in visualizzazione.
import { EE_PARAMS, GAS_PARAMS } from './bollettaData';

export function fissaReteOneriMese(residente, params = EE_PARAMS) {
  const oneriFissi = residente
    ? params.oneri_quota_fissa_residente.value
    : params.oneri_quota_fissa_non_residente.value;
  return (params.quota_fissa_trasporto.value + oneriFissi) / 12;
}

export function potenzaMese(kW, params = EE_PARAMS) {
  return (params.quota_potenza.value * kW) / 12;
}

export function consumiReteOneri(kWh, params = EE_PARAMS) {
  return (params.trasporto_consumi.value + params.oneri_consumi.value) * kWh;
}

export function ricalcolaEERegolato({ kWh, kW, residente }, params = EE_PARAMS) {
  return {
    fissaReteOneri: fissaReteOneriMese(residente, params),
    potenza: potenzaMese(kW, params),
    consumiReteOneri: consumiReteOneri(kWh, params),
  };
}

export function gasFissaReteMese(params = GAS_PARAMS) {
  return (params.fissa_rete_anno_lordo.value - params.fissa_rete_anno_sconto.value) / 12;
}

export function gasVariabileReteSmc(params = GAS_PARAMS) {
  const v = params.variabile_rete;
  return v.gs.value + v.rs.value + v.ug1.value + v.qt.value + v.distribuzione.value;
}

export function gasVariabileRete(Smc, params = GAS_PARAMS) {
  return gasVariabileReteSmc(params) * Smc;
}

// Esito: OK se |Δ| <= 0,01 € oppure <= 1% dell'atteso (brief §3.4).
export function esitoDelta(fatturato, atteso) {
  const delta = fatturato - atteso;
  const soglia = Math.max(0.01, Math.abs(atteso) * 0.01);
  return { delta, ok: Math.abs(delta) <= soglia };
}

export function sommaVoci(voci) {
  return voci.reduce((sum, voce) => sum + voce.eur, 0);
}

export function macroVoci(voci) {
  const order = ['Vendita', 'Rete', 'Oneri di sistema', 'Imposte', 'Altro'];
  const map = new Map();
  for (const voce of voci) {
    map.set(voce.macro, (map.get(voce.macro) || 0) + voce.eur);
  }
  return [...map.entries()]
    .map(([macro, eur]) => ({ macro, eur }))
    .sort((a, b) => {
      const ia = order.indexOf(a.macro);
      const ib = order.indexOf(b.macro);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
}

// Righe "Atteso vs fatturato" per scenario.
export function righeAttesoFatturato(scenario, { residente } = {}) {
  const isGas = typeof scenario.Smc === 'number';
  if (isGas) {
    const attesoVariabile = gasVariabileRete(scenario.Smc);
    const attesoFissa = gasFissaReteMese();
    const fattVariabile = scenario.voci.find((v) => v.nome === 'Rete e oneri variabili')?.eur ?? 0;
    const fattFissa = scenario.voci.find((v) => v.nome === 'Quota fissa rete e oneri')?.eur ?? 0;
    return [
      { voce: 'Rete e oneri variabili', fatturato: fattVariabile, atteso: attesoVariabile, tag: '[V]/[A]' },
      { voce: 'Quota fissa rete e oneri', fatturato: fattFissa, atteso: attesoFissa, tag: '[A]' },
    ].map((r) => ({ ...r, ...esitoDelta(r.fatturato, r.atteso) }));
  }

  const reg = ricalcolaEERegolato({
    kWh: scenario.kWh,
    kW: scenario.kW,
    residente: residente ?? scenario.residente,
  });
  const find = (nome) => scenario.voci.find((v) => v.nome === nome)?.eur ?? 0;
  return [
    { voce: 'Rete e oneri sui consumi', fatturato: find('Rete e oneri sui consumi'), atteso: reg.consumiReteOneri, tag: '[V]/[A]' },
    { voce: 'Quota fissa rete e oneri', fatturato: find('Quota fissa rete e oneri'), atteso: reg.fissaReteOneri, tag: '[V]/[A]' },
    { voce: 'Quota potenza', fatturato: find(`Quota potenza (${scenario.kW} kW)`), atteso: reg.potenza, tag: '[A]' },
  ].map((r) => ({ ...r, ...esitoDelta(r.fatturato, r.atteso) }));
}

// Delta interruttore residente/non residente: solo componenti regolate.
export function deltaResidenza({ kWh, kW }, params = EE_PARAMS) {
  const nonRes = ricalcolaEERegolato({ kWh, kW, residente: false }, params);
  const res = ricalcolaEERegolato({ kWh, kW, residente: true }, params);
  return {
    nonResidente: nonRes,
    residente: res,
    deltaFissa: nonRes.fissaReteOneri - res.fissaReteOneri,
    deltaTotaleRegolato:
      nonRes.fissaReteOneri + nonRes.potenza + nonRes.consumiReteOneri -
      (res.fissaReteOneri + res.potenza + res.consumiReteOneri),
  };
}

// Formattazione it-IT (virgola decimale, punto migliaia, € dopo l'importo).
export function fmtEuro(value, digits = 2) {
  return `${new Intl.NumberFormat('it-IT', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)} €`;
}

export function fmtNumero(value, digits = 2) {
  return new Intl.NumberFormat('it-IT', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function fmtPerc(value, digits = 1) {
  return `${new Intl.NumberFormat('it-IT', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)}%`;
}

// Separazione delle macro-voci "Rete+Oneri" in Rete e Oneri di sistema.
// Metodo: componenti note da §4; consumi/variabile gas ripartiti pro-quota
// sull'atteso e riconciliati al fatturato (tag [S]). Nessun importo inventato:
// la somma delle macro resta esattamente uguale al totale dello scenario.
export function vociSeparate(scenario, params = { EE_PARAMS, GAS_PARAMS }) {
  const isGas = typeof scenario.Smc === 'number';
  const voci = [];

  for (const voce of scenario.voci) {
    if (voce.macro !== 'Rete+Oneri') {
      voci.push({ ...voce });
      continue;
    }

    if (isGas) {
      if (voce.nome === 'Quota fissa rete e oneri') {
        voci.push({ macro: 'Rete', nome: voce.nome, eur: voce.eur, tag: '[A]' });
        continue;
      }
      const attesoRete = GAS_PARAMS.variabile_rete.qt.value + GAS_PARAMS.variabile_rete.distribuzione.value;
      const attesoOneri =
        GAS_PARAMS.variabile_rete.gs.value +
        GAS_PARAMS.variabile_rete.rs.value +
        GAS_PARAMS.variabile_rete.ug1.value;
      const rete = round2(voce.eur * (attesoRete / (attesoRete + attesoOneri)));
      voci.push({ macro: 'Rete', nome: 'Rete variabile (QT + distribuzione) [S]', eur: rete, tag: '[S]' });
      voci.push({ macro: 'Oneri di sistema', nome: 'Oneri variabili (GS + RS + UG1) [S]', eur: round2(voce.eur - rete), tag: '[S]' });
      continue;
    }

    if (voce.nome === 'Quota fissa rete e oneri') {
      const rete = EE_PARAMS.quota_fissa_trasporto.value / 12;
      voci.push({ macro: 'Rete', nome: 'Quota fissa trasporto', eur: round2(rete), tag: '[A]' });
      const oneri = round2(voce.eur - round2(rete));
      if (oneri !== 0 || scenario.residente === false) {
        voci.push({ macro: 'Oneri di sistema', nome: 'Quota fissa oneri di sistema', eur: oneri, tag: '[V]' });
      }
      continue;
    }
    if (voce.nome.startsWith('Quota potenza')) {
      voci.push({ macro: 'Rete', nome: voce.nome, eur: voce.eur, tag: '[A]' });
      continue;
    }
    // Consumi: ripartizione pro-quota su trasporto/oneri attesi, riconciliata.
    const attesoRete = EE_PARAMS.trasporto_consumi.value * scenario.kWh;
    const attesoOneri = EE_PARAMS.oneri_consumi.value * scenario.kWh;
    const rete = round2(voce.eur * (attesoRete / (attesoRete + attesoOneri)));
    voci.push({ macro: 'Rete', nome: 'Trasporto consumi [S]', eur: rete, tag: '[S]' });
    voci.push({ macro: 'Oneri di sistema', nome: 'Oneri consumi (ASOS + ARIM) [S]', eur: round2(voce.eur - rete), tag: '[S]' });
  }

  return voci;
}

export function round2(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

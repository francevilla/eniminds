// Dati DEMO — nessun identificativo personale, nessun dato reale.
// Fonte: brief_demo_preview_analisi_bollette.md (§5). Non aggiungere campi.

export const BOLLETTA_DATA = {
  scenari: {
    A: {
      titolo: 'Luce · seconda casa (non residente)',
      periodo: 'Settembre 2026',
      kWh: 49,
      kW: 3,
      residente: false,
      voci: [
        { macro: 'Vendita', nome: 'Energia (PUN orario + spread + CDISPD)', eur: 14.12, tag: '[V] da bolletta' },
        { macro: 'Vendita', nome: 'Quota fissa di vendita (PCV)', eur: 17.40, tag: '[V] da bolletta' },
        { macro: 'Rete+Oneri', nome: 'Rete e oneri sui consumi', eur: 2.34, tag: '[V]' },
        { macro: 'Rete+Oneri', nome: 'Quota fissa rete e oneri', eur: 9.84, tag: '[V]' },
        { macro: 'Rete+Oneri', nome: 'Quota potenza (3 kW)', eur: 5.93, tag: '[V]' },
        { macro: 'Imposte', nome: 'Accise + IVA 10%', eur: 6.18, tag: '[S]' },
      ],
      totale: 55.81,
      criticita: [
        { g: 'Media', t: 'Quota fissa di vendita 17,40 €/mese (208,80 €/anno) su 49 kWh: costo medio 1,139 €/kWh.' },
        { g: 'Info', t: 'Seconda casa: +95,0916 €/anno di quota fissa degli oneri di sistema (ASOS) per i non residenti. Regola ARERA, non sovrapprezzo del distributore.' },
      ],
    },
    B: {
      titolo: 'Luce · prima casa (residente)',
      periodo: 'Settembre 2026',
      kWh: 169,
      kW: 3,
      residente: true,
      voci: [
        { macro: 'Vendita', nome: 'Energia', eur: 49.00, tag: '[V]' },
        { macro: 'Vendita', nome: 'Quota fissa di vendita (PCV)', eur: 13.40, tag: '[V]' },
        { macro: 'Rete+Oneri', nome: 'Rete e oneri sui consumi', eur: 8.10, tag: '[V]' },
        { macro: 'Rete+Oneri', nome: 'Quota fissa rete e oneri', eur: 1.92, tag: '[V]' },
        { macro: 'Rete+Oneri', nome: 'Quota potenza (3 kW)', eur: 5.93, tag: '[V]' },
        { macro: 'Imposte', nome: 'Accise + IVA 10%', eur: 8.31, tag: '[S]' },
        { macro: 'Altro', nome: 'Canone TV (fuori base IVA)', eur: 18.00, tag: '[V]' },
      ],
      totale: 104.66,
      criticita: [
        { g: 'Info', t: 'Residente: nessuna quota fissa di oneri di sistema; franchigia accise sui primi 150 kWh/mese.' },
        { g: 'Info', t: "Sconto commerciale di 4,00 €/mese presente su questa fornitura e non sull'altra: verificare i requisiti dell'offerta." },
      ],
    },
    C: {
      titolo: 'Gas · contatore fino a G6',
      periodo: 'Settembre 2026',
      Smc: 4,
      voci: [
        { macro: 'Vendita', nome: 'Materia prima (PSV-Da + spread)', eur: 4.33, tag: '[V]' },
        { macro: 'Vendita', nome: 'Quota fissa di vendita', eur: 19.99, tag: '[V]' },
        { macro: 'Rete+Oneri', nome: 'Rete e oneri variabili', eur: 1.22, tag: '[V]' },
        { macro: 'Rete+Oneri', nome: 'Quota fissa rete e oneri', eur: 3.86, tag: '[V]' },
        { macro: 'Imposte', nome: 'Accise + IVA', eur: 7.18, tag: '[S]' },
      ],
      totale: 36.58,
      criticita: [
        { g: 'Alta', t: 'Variabile di rete e oneri fatturata 0,305 €/Smc contro circa 0,116 €/Smc atteso: scostamento di circa 0,76 € su 4 Smc. Da chiarire con il venditore.' },
        { g: 'Media', t: 'Accise e IVA gas (7,18 €) non riproducibili con le aliquote attese: da verificare con Dogane/MEF.' },
        { g: 'Media', t: 'Quota fissa di vendita 19,99 €/mese (239,88 €/anno) su 4 Smc: costo medio 9,15 €/Smc.' },
      ],
    },
  },
};

// Parametri regolati (brief §4). [A] = assunto/da verificare, [V] = verificato su fonte ufficiale.
export const EE_PARAMS = {
  quota_fissa_trasporto: { value: 23.04, unit: '€/anno', tag: 'A' },
  quota_potenza: { value: 23.7192, unit: '€/kW/anno', tag: 'A' },
  trasporto_consumi: { value: 0.014730, unit: '€/kWh', tag: 'A' },
  oneri_consumi: { value: 0.033153, unit: '€/kWh', tag: 'V' }, // ASOS 0.031515 + ARIM 0.001638
  oneri_quota_fissa_non_residente: { value: 95.0916, unit: '€/anno', tag: 'V' },
  oneri_quota_fissa_residente: { value: 0, unit: '€/anno', tag: 'V' },
};

export const GAS_PARAMS = {
  fissa_rete_anno_lordo: { value: 67.78, unit: '€/anno', tag: 'A' },
  fissa_rete_anno_sconto: { value: 21.63, unit: '€/anno', tag: 'A' },
  variabile_rete: {
    gs: { value: 0.003907, unit: '€/Smc', tag: 'V' },
    rs: { value: 0.002788, unit: '€/Smc', tag: 'V' },
    ug1: { value: 0.034837, unit: '€/Smc', tag: 'V' },
    qt: { value: 0.074395, unit: '€/Smc', tag: 'A' },
    distribuzione: { value: 0, unit: '€/Smc', tag: 'A' },
  },
};

export const SOURCES = [
  {
    label: 'ARERA · Oneri generali di sistema e ulteriori componenti',
    url: 'https://www.arera.it/area-operatori/prezzi-e-tariffe/oneri-generali-di-sistema-e-ulteriori-componenti',
    tag: 'V',
  },
  {
    label: 'Del. 227/2026/R/com · ASOS dal 01/07/2026, quota fissa non residenti',
    url: 'https://www.arera.it/atti-e-provvedimenti/dettaglio/26/227-26',
    tag: 'V',
  },
  {
    label: 'Del. 343/2026/R/com · conferma dal 01/10/2026',
    url: 'https://www.arera.it/atti-e-provvedimenti/dettaglio/26/343-26',
    tag: 'V',
  },
  {
    label: 'Del. 588/2025/R/com · ARIM, UC3/UC6, gas GS/RS/UG1',
    url: 'https://www.arera.it/atti-e-provvedimenti/dettaglio/25/588-25',
    tag: 'V',
  },
  {
    label: 'ARERA · Valori rete e oneri domestici EE',
    url: 'https://www.arera.it/consumatori/valori-rete-oneri-domestici-ee',
    tag: 'V',
  },
  {
    label: 'ARERA · Valori rete e oneri domestici gas',
    url: 'https://www.arera.it/consumatori/valori-rete-oneri-domestici-gas',
    tag: 'V',
  },
];

export const GLOSSARY = {
  ARERA: 'Autorità di Regolazione per Energia Reti e Ambiente',
  ASOS: 'componente degli oneri generali per il sostegno alle fonti rinnovabili',
  ARIM: 'rimanenti oneri generali di sistema',
  'UC3/UC6': 'componenti tariffarie di rete (perequazione e qualità) — definizione da validare',
  CDISPD: 'corrispettivo di dispacciamento',
  PCV: 'prezzo di commercializzazione e vendita (quota fissa)',
  PUN: 'Prezzo Unico Nazionale',
  PSV: 'Punto di Scambio Virtuale',
  QT: 'quota trasporto nazionale gas',
  'GS/RS/UG1/UG2': 'componenti degli oneri generali gas — definizione da validare',
  Smc: 'standard metro cubo',
  kWh: 'chilowattora',
  kW: 'chilowatt',
  IVA: 'imposta sul valore aggiunto',
};

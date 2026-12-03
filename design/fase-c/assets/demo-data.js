// Solo dati del brief. Nessun identificativo personale. DEMO.
window.BOLLETTA_DEMO = {
  scenari: {
    A: {
      titolo: 'Luce · seconda casa (non residente)', periodo: 'Settembre 2026', kWh: 49, kW: 3, residente: false,
      voci: [
        { macro: 'Vendita', nome: 'Energia (PUN orario + spread + CDISPD)', eur: 14.12, tag: '[V]' },
        { macro: 'Vendita', nome: 'Quota fissa di vendita (PCV)', eur: 17.40, tag: '[V]' },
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
      titolo: 'Luce · prima casa (residente)', periodo: 'Settembre 2026', kWh: 169, kW: 3, residente: true,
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
      titolo: 'Gas · contatore fino a G6', periodo: 'Settembre 2026', Smc: 4,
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

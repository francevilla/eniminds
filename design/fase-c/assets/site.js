// Prototipo Fase C — interazioni leggere, progressive enhancement.
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Menu mobile
  const toggle = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Chiudi' : 'Menu';
    });
  }

  // Reveal: il contenuto resta visibile senza JS.
  const revealEls = document.querySelectorAll('.reveal, .stagger, .chart, .board, .bar');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  }

  // Demo bolletta (prototipo statico con i soli dati del brief).
  const data = window.BOLLETTA_DEMO;
  const root = document.querySelector('[data-demo]');
  if (root && data) initDemo(root, data, reduce);

  function euro(n, digits = 2) {
    return new Intl.NumberFormat('it-IT', { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n) + ' €';
  }

  function initDemo(root, data, reduce) {
    const tabs = [...root.querySelectorAll('[role=tab]')];
    const result = root.querySelector('.demo-result');
    const loadBtn = root.querySelector('[data-load]');
    const status = root.querySelector('[data-status]');
    const resSwitch = root.querySelector('[data-residenza]');
    let current = 'A';
    let loaded = false;
    let residente = null;

    function selectTab(key, focus) {
      current = key;
      loaded = false;
      residente = null;
      tabs.forEach((tab) => {
        const active = tab.dataset.key === key;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        if (active && focus) tab.focus();
      });
      result.classList.remove('show');
      loadBtn.disabled = false;
      loadBtn.textContent = 'Carica bolletta di esempio';
      status.textContent = 'Nessun file viene letto: i dati sono precaricati.';
      resSwitch.hidden = key === 'C';
      render();
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => selectTab(tab.dataset.key, false));
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const next = e.key === 'ArrowRight' ? (i + 1) % tabs.length : (i - 1 + tabs.length) % tabs.length;
        selectTab(tabs[next].dataset.key, true);
      });
    });

    loadBtn.addEventListener('click', () => {
      loadBtn.disabled = true;
      loadBtn.textContent = 'Lettura voci…';
      status.textContent = 'Analisi delle voci in corso. Nessun file viene letto.';
      window.setTimeout(() => {
        loaded = true;
        loadBtn.textContent = 'Ricarica bolletta di esempio';
        loadBtn.disabled = false;
        status.textContent = 'Analisi completata sui dati di esempio.';
        render();
      }, reduce ? 0 : 1500);
    });

    resSwitch.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        residente = btn.dataset.value === 'res';
        render();
      });
    });

    function separate(s) {
      const out = [];
      const isGas = typeof s.Smc === 'number';
      for (const v of s.voci) {
        if (v.macro !== 'Rete+Oneri') { out.push({ ...v }); continue; }
        if (isGas) {
          if (v.nome === 'Quota fissa rete e oneri') { out.push({ macro: 'Rete', nome: v.nome, eur: v.eur, tag: '[A]' }); continue; }
          const rete = Math.round((v.eur * (0.074395 / (0.074395 + 0.003907 + 0.002788 + 0.034837)) + Number.EPSILON) * 100) / 100;
          out.push({ macro: 'Rete', nome: 'Rete variabile (QT) [S]', eur: rete, tag: '[S]' });
          out.push({ macro: 'Oneri di sistema', nome: 'Oneri variabili (GS+RS+UG1) [S]', eur: Math.round((v.eur - rete) * 100) / 100, tag: '[S]' });
        } else {
          if (v.nome === 'Quota fissa rete e oneri') {
            const rete = Math.round((23.04 / 12) * 100) / 100;
            out.push({ macro: 'Rete', nome: 'Quota fissa trasporto', eur: rete, tag: '[A]' });
            out.push({ macro: 'Oneri di sistema', nome: 'Quota fissa oneri', eur: Math.round((v.eur - rete) * 100) / 100, tag: '[V]' });
          } else if (v.nome.startsWith('Quota potenza')) {
            out.push({ macro: 'Rete', nome: v.nome, eur: v.eur, tag: '[A]' });
          } else {
            const rete = Math.round((v.eur * (0.014730 / (0.014730 + 0.033153)) + Number.EPSILON) * 100) / 100;
            out.push({ macro: 'Rete', nome: 'Trasporto consumi [S]', eur: rete, tag: '[S]' });
            out.push({ macro: 'Oneri di sistema', nome: 'Oneri consumi [S]', eur: Math.round((v.eur - rete) * 100) / 100, tag: '[S]' });
          }
        }
      }
      return out;
    }

    function rowsEE(s, res) {
      const atteso = (fissa, pot, cons) => [
        { voce: 'Rete e oneri sui consumi', fatt: s.voci.find(v => v.nome === 'Rete e oneri sui consumi')?.eur || 0, att: cons, tag: '[V]/[A]' },
        { voce: 'Quota fissa rete e oneri', fatt: s.voci.find(v => v.nome === 'Quota fissa rete e oneri')?.eur || 0, att: fissa, tag: '[V]/[A]' },
        { voce: 'Quota potenza', fatt: s.voci.find(v => v.nome.startsWith('Quota potenza'))?.eur || 0, att: pot, tag: '[A]' },
      ];
      const fissa = (23.04 + (res ? 0 : 95.0916)) / 12;
      const pot = 23.7192 * s.kW / 12;
      const cons = (0.014730 + 0.033153) * s.kWh;
      return atteso(fissa, pot, cons);
    }

    function rowsGas(s) {
      const attVar = 0.003907 + 0.002788 + 0.034837 + 0.074395;
      return [
        { voce: 'Rete e oneri variabili', fatt: s.voci.find(v => v.nome === 'Rete e oneri variabili').eur, att: attVar * s.Smc, tag: '[V]/[A]' },
        { voce: 'Quota fissa rete e oneri', fatt: s.voci.find(v => v.nome === 'Quota fissa rete e oneri').eur, att: (67.78 - 21.63) / 12, tag: '[A]' },
      ];
    }

    function outcome(fatt, att) {
      const delta = fatt - att;
      const ok = Math.abs(delta) <= Math.max(0.01, Math.abs(att) * 0.01);
      return { delta, ok };
    }

    function render() {
      const s = data.scenari[current];
      const isGas = current === 'C';
      const res = residente === null ? s.residente : residente;
      root.querySelector('[data-scenario-title]').textContent = s.titolo;
      root.querySelector('[data-scenario-meta]').textContent = s.periodo + ' · ' + (isGas ? s.Smc + ' Smc' : s.kWh + ' kWh · ' + s.kW + ' kW');
      root.querySelector('[data-total]').textContent = euro(s.totale);
      root.querySelector('[data-consumo]').textContent = isGas ? 'Smc' : 'kWh';
      const consumo = isGas ? s.Smc : s.kWh;
      const separateVoci = separate(s);
      const order = ['Vendita', 'Rete', 'Oneri di sistema', 'Imposte', 'Altro'];
      const macros = order.map(name => ({ name, eur: separateVoci.filter(v => v.macro === name).reduce((a, v) => a + v.eur, 0) })).filter(m => m.eur > 0);
      const colors = { Vendita: '#175c48', Rete: '#0f7f8c', 'Oneri di sistema': '#9a6a00', Imposte: '#3b4f47', Altro: '#6b5b95' };

      const bar = root.querySelector('[data-bar]');
      bar.innerHTML = macros.map(m => `<i style="width:${(m.eur / s.totale * 100).toFixed(3)}%;background:${colors[m.name]}"></i>`).join('');
      bar.setAttribute('aria-label', macros.map(m => `${m.name} ${euro(m.eur)}`).join(', '));
      root.querySelector('[data-legend]').innerHTML = macros.map(m => `<span><i style="background:${colors[m.name]}"></i>${m.name} <b>${euro(m.eur)}</b> · ${(m.eur / s.totale * 100).toFixed(1).replace('.', ',')}% · ${(m.eur / consumo).toFixed(4).replace('.', ',')} €/${isGas ? 'Smc' : 'kWh'}</span>`).join('');

      const rows = isGas ? rowsGas(s) : rowsEE(s, res);
      root.querySelector('[data-rows]').innerHTML = rows.map(r => {
        const o = outcome(r.fatt, r.att);
        return `<tr><td>${r.voce}</td><td class="num">${euro(r.fatt)}</td><td class="num">${euro(r.att)}</td><td class="num">${euro(o.delta)}</td><td><span class="status ${o.ok ? 'ok' : 'ko'}">${o.ok ? '✓ OK' : '✕ Scostamento'}</span></td><td><span class="mono small">${r.tag}</span></td></tr>`;
      }).join('');

      root.querySelector('[data-issues]').innerHTML = s.criticita.map(c => `<div class="issue ${c.g.toLowerCase()}"><b class="mono small">${c.g.toUpperCase()}</b> · ${c.t}</div>`).join('');
      root.querySelector('[data-fissa]').textContent = isGas ? '—' : euro((23.04 + (res ? 0 : 95.0916)) / 12);
      root.querySelector('[data-res-note]').textContent = isGas ? '' : `Profilo: ${res ? 'residente' : 'non residente'} · delta fissa: 7,92 €/mese. Vendita, accise e IVA non ricalcolate.`;
      resSwitch.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.value === 'res') === res)));
      result.classList.toggle('show', loaded);
    }
    render();
  }

  // Progress bar di lettura
  const progress = document.querySelector('.reading-progress');
  if (progress && !reduce) {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();

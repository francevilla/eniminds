(function () {
  'use strict';

  // Mobile navigation
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Chiudi' : 'Menu';
    });
  }

  // Lead form: qualification + durable demo feedback (static build)
  var form = document.getElementById('lead-form');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var status = document.getElementById('form-status');
      var name = (form.elements.nome && form.elements.nome.value || '').trim().split(' ')[0];
      var slot = form.elements.slot && form.elements.slot.value;
      var interest = form.elements.interesse && form.elements.interesse.value;
      var messages = {
        assessment: 'Ti ricontattiamo entro 1 giorno lavorativo per confermare l\'assessment.',
        cer: 'Ti inviamo subito la checklist CER e ti contattiamo per il passo successivo.',
        incentivi: 'Ti contattiamo per verificare l\'eleggibilità e i documenti necessari.',
        esg: 'Ti contattiamo per capire obiettivi, perimetro e tempistiche del piano ESG.',
        condominio: 'Ti contattiamo per una prima valutazione del condominio.',
        altro: 'Ti ricontattiamo entro 1 giorno lavorativo.'
      };
      if (status) {
        status.innerHTML = '<strong>Grazie' + (name ? ' ' + name : '') + '.</strong> Richiesta registrata' +
          (slot ? ' per la fascia <strong>' + slot + '</strong>' : '') + '. ' +
          (messages[interest] || messages.altro) +
          ' Nella versione demo i dati non lasciano il browser.';
        status.classList.add('show');
        status.setAttribute('tabindex', '-1');
        status.focus();
      }
      form.reset();
    });
  }

  // Footer year
  var year = document.getElementById('year');
  if (year) { year.textContent = new Date().getFullYear(); }
})();
// Newsletter demo
(function () {
  var form = document.querySelector('form[data-newsletter]');
  if (!form) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var status = form.querySelector('.nl-status');
    if (status) {
      status.textContent = 'Grazie! Iscrizione registrata (demo, nessun invio reale).';
    }
    form.reset();
  });
})();

// Preselect the topic when a CTA carries data-interesse (or ?interesse=)
(function () {
  var select = document.getElementById('interesse');
  if (!select) return;
  function apply(value) {
    if (!value) return;
    var option = select.querySelector('option[value="' + value + '"]');
    if (option) { select.value = value; }
  }
  var params = new URLSearchParams(window.location.search);
  apply(params.get('interesse'));
  document.querySelectorAll('[data-interesse]').forEach(function (link) {
    link.addEventListener('click', function () {
      try { sessionStorage.setItem('numina-interesse', link.getAttribute('data-interesse')); } catch (e) {}
    });
  });
  try {
    var saved = sessionStorage.getItem('numina-interesse');
    if (saved) { apply(saved); sessionStorage.removeItem('numina-interesse'); }
  } catch (e) {}
})();

// Light reveal motion; content stays visible without JS and for reduced motion
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var targets = document.querySelectorAll('.section .card, .section .step, .section .package, .proof-item');
  if (!targets.length) return;
  targets.forEach(function (el) { el.style.opacity = '0'; el.style.transform = 'translateY(16px)'; el.style.transition = 'opacity .5s ease, transform .5s ease'; });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'none';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  targets.forEach(function (el) { observer.observe(el); });
})();

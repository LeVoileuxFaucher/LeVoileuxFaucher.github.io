/* ============================================================
   Portfolio — interactions (aucune dépendance)
   - bascule FR / EN via data-fr / data-en
   - filtre des cartes de projets
   ============================================================ */

(function () {
  'use strict';

  var STORAGE_KEY = 'tf-lang';
  var html = document.documentElement;

  /* ---------- langue ---------- */

  function applyLang(lang) {
    html.setAttribute('lang', lang);
    document.title = lang === 'fr'
      ? 'Tristan Faucher — Génie électrique, Université de Sherbrooke'
      : 'Tristan Faucher — Electrical Engineering, Université de Sherbrooke';

    document.querySelectorAll('[data-fr][data-en]').forEach(function (el) {
      var value = el.getAttribute('data-' + lang);
      if (value) el.textContent = value;
    });

    var btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.querySelector('.lang-current').textContent = lang.toUpperCase();
      btn.querySelector('.lang-other').textContent = lang === 'fr' ? 'EN' : 'FR';
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* stockage bloqué */ }

  var initial = saved || (navigator.language && navigator.language.slice(0, 2) === 'en' ? 'en' : 'fr');
  applyLang(initial);

  var toggle = document.getElementById('lang-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = html.getAttribute('lang') === 'fr' ? 'en' : 'fr';
      applyLang(next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* ignore */ }
    });
  }

  /* ---------- filtres ---------- */

  var chips = document.querySelectorAll('.chip');
  var cards = document.querySelectorAll('#project-grid .card');

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('is-active'); });
      chip.classList.add('is-active');

      var filter = chip.getAttribute('data-filter');
      cards.forEach(function (card) {
        var cats = (card.getAttribute('data-cat') || '').split(/\s+/);
        var show = filter === 'all' || cats.indexOf(filter) !== -1;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- année ---------- */

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();

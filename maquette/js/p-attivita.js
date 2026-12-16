// Attività : filtre de l'archive des initiatives par type et par année.
// Amélioration progressive : sans JavaScript, toute la liste reste visible
// et la barre de filtres (attribut hidden) n'apparaît pas.
(function () {
  var root = document.querySelector('#notizie .ev');
  if (!root) return;
  var bar = root.querySelector('.ev-filter');
  if (!bar) return;
  var fr = (document.documentElement.lang || '').indexOf('fr') === 0;
  var heads = Array.prototype.slice.call(root.querySelectorAll('.year-head[data-year]'));
  var count = bar.querySelector('.ev-filter__count');
  var empty = root.querySelector('.ev-empty');
  var state = { type: '', year: '' };

  function word(n) {
    return fr ? (n > 1 ? 'initiatives' : 'initiative') : (n === 1 ? 'iniziativa' : 'iniziative');
  }
  // Compteur des années repliables (menu.js, téléphone) : même mot que le compteur
  // des filtres (« initiatives »), il remplace au chargement le libellé « événements ».
  var evWord = word;

  function apply(announce) {
    var total = 0, firstShown = null, filtered = state.type || state.year;
    heads.forEach(function (h) {
      var list = h.nextElementSibling;
      var year = h.getAttribute('data-year');
      var n = 0;
      Array.prototype.forEach.call(list.children, function (li) {
        var ok = (!state.type || li.getAttribute('data-type') === state.type) && (!state.year || year === state.year);
        li.hidden = !ok;
        if (ok) n++;
      });
      h.hidden = list.hidden = n === 0;
      h.classList.remove('is-lead');
      if (n && !firstShown) { firstShown = h; h.classList.add('is-lead'); }
      total += n;
      // Téléphone : années repliables (menu.js) — compteur à jour, années ouvertes quand on filtre
      var c = h.querySelector('.year-toggle__count');
      if (c) c.textContent = n + ' ' + evWord(n);
      var b = h.querySelector('.year-toggle');
      if (b) {
        var open = filtered ? n > 0 : h === heads[0];
        h.classList.toggle('is-open', open);
        b.setAttribute('aria-expanded', String(open));
      }
    });
    empty.hidden = total > 0;
    if (announce !== false) count.textContent = total + ' ' + word(total);
  }

  bar.addEventListener('click', function (e) {
    var btn = e.target.closest('.ev-chip');
    if (!btn) return;
    var key = btn.hasAttribute('data-ev-type') ? 'type' : 'year';
    state[key] = btn.getAttribute(key === 'type' ? 'data-ev-type' : 'data-ev-year');
    Array.prototype.forEach.call(btn.parentNode.querySelectorAll('.ev-chip'), function (b) {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    apply();
  });

  root.querySelector('.ev-reset').addEventListener('click', function () {
    state.type = state.year = '';
    Array.prototype.forEach.call(bar.querySelectorAll('.ev-chip'), function (b) {
      var v = b.getAttribute('data-ev-type') !== null ? b.getAttribute('data-ev-type') : b.getAttribute('data-ev-year');
      b.setAttribute('aria-pressed', String(v === ''));
    });
    apply();
    bar.querySelector('.ev-chip').focus();
  });

  bar.hidden = false;
  apply(false);
})();

/* Pubblicazioni : filtre par type (collection, hors collection, essais, lettre).
   Sans JavaScript, les boutons restent de simples ancres vers chaque section. */
(function () {
  var bar = document.querySelector('.pub-filter');
  if (!bar) return;
  var links = [].slice.call(bar.querySelectorAll('a[data-filter]'));
  var sections = [].slice.call(document.querySelectorAll('section[data-type]'));

  function apply(type) {
    sections.forEach(function (s) { s.hidden = type !== 'all' && s.dataset.type !== type; });
    links.forEach(function (a) {
      if (a.dataset.filter === type) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      apply(a.dataset.filter);
      // Garde la barre de filtre en vue si l'on avait défilé plus bas
      var top = bar.getBoundingClientRect().top;
      if (top < 0) window.scrollTo({ top: window.scrollY + top, behavior: 'auto' });
    });
  });
})();

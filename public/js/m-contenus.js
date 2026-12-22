/* Téléphone — pages de contenu : la liste des vidéos montre 3 vidéos, puis un bouton
   « Mostra gli altri N video ». Sur ordinateur, le bouton est masqué (css/m-contenus.css). */
(function () {
  var lang = (document.documentElement.lang || 'it').slice(0, 2);
  var KEEP = 3;
  document.querySelectorAll('#video .docs').forEach(function (ul) {
    var n = ul.children.length - KEEP;
    if (n < 2) return;
    ul.classList.add('is-folded');
    var li = document.createElement('li');
    li.className = 'docs__more';
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'docs__more-btn';
    b.textContent = ({
      fr: 'Afficher les ' + n + ' autres vidéos',
      en: 'Show ' + n + ' more videos',
      es: 'Ver los otros ' + n + ' videos',
      pt: 'Ver os outros ' + n + ' vídeos'
    })[lang] || 'Mostra gli altri ' + n + ' video';
    b.addEventListener('click', function () {
      ul.classList.remove('is-folded');
      li.remove();
      var a = ul.children[KEEP] && ul.children[KEEP].querySelector('a');
      if (a) a.focus({ preventScroll: true });
    });
    li.appendChild(b);
    ul.appendChild(li);
  });
})();

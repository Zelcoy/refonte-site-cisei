/* CISEI — Il Centro sur téléphone
   « Chi siamo » : l'essentiel d'abord (mission, chiffres clés, aujourd'hui),
   l'historique 2001-2006 replié. Sur ordinateur, ordre d'origine. */
(() => {
  const text = document.querySelector('#chi-siamo .text');
  if (!text) return;
  const original = [...text.children];
  const ps = original.filter((el) => el.tagName === 'P');
  const facts = text.querySelector('.facts');
  if (ps.length < 4 || !facts) return;

  const isFr = (document.documentElement.lang || '').startsWith('fr');
  const fold = document.createElement('details');
  fold.className = 'm-fold';
  fold.innerHTML = `<summary>${isFr ? 'Notre histoire, de 2001 à 2006' : 'La nostra storia, dal 2001 al 2006'}</summary>`;

  const mq = window.matchMedia('(max-width: 860px)');
  const apply = () => {
    if (mq.matches) {
      // mission, chiffres clés, aujourd'hui, puis l'historique replié
      fold.append(ps[1], ps[2]);
      text.append(ps[0], facts, ps[3], fold);
    } else {
      original.forEach((el) => text.append(el));
      fold.remove();
    }
  };
  apply();
  mq.addEventListener('change', apply);
})();

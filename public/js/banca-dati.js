/* Pages des bases de données thématiques : la recherche garde le nom saisi dans l'adresse,
   puis affiche l'encart qui explique que la recherche n'est pas branchée dans la maquette. */
(() => {
  const form = document.querySelector('.db-search');
  if (form) {
    // passe avant le traitement commun des formulaires (menu.js), qui suit seulement le lien
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      const q = new URLSearchParams();
      const sur = form.querySelector('[name="cognome"]').value.trim();
      const first = form.querySelector('[name="nome"]').value.trim();
      if (!sur) { form.querySelector('[name="cognome"]').focus(); return; }
      q.set('cognome', sur);
      if (first) q.set('nome', first);
      location.href = `${form.getAttribute('action')}?${q}#risultati`;
    }, true);
  }
  const p = new URLSearchParams(location.search);
  const sur = p.get('cognome');
  if (!sur) return;
  const f = document.getElementById('d-cognome'); if (f) f.value = sur;
  const n = document.getElementById('d-nome'); if (n) n.value = p.get('nome') || '';
  const box = document.getElementById('risultati');
  if (!box) return;
  box.hidden = false;
  requestAnimationFrame(() => box.scrollIntoView({ block: 'start' }));
})();

/* Fiche : version gratuite construite à partir de la ligne cliquée dans les résultats.
   Sans paramètres, la page reste la fiche complète d'exemple (Giuseppe Davide Canepa). */
(() => {
  const p = new URLSearchParams(location.search);
  if (!p.get('n') || !document.querySelector('.record-title')) return;
  const fr = document.documentElement.lang === 'fr';
  const esc = (t) => String(t || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sur = esc(p.get('c') || 'Canepa'); const first = esc(p.get('n')); const age = esc(p.get('e'));
  const town = esc(p.get('o')); const ship = esc(p.get('s')); const year = esc(p.get('a'));
  const d = p.get('d') || 'us'; const id = esc(p.get('id') || ''); const q = esc(p.get('q') || sur);
  const female = ['Maria', 'Caterina', 'Rosa', 'Teresa', 'Giovanna', 'Benedetta', 'Luigia', 'Anna', 'Paola', 'Angela'].includes(p.get('n'));
  const dep = +year <= 1856;
  const L = fr ? {
    country: { us: 'États-Unis', br: 'Brésil', ar: 'Argentine', ca: 'Canada', au: 'Australie' },
    port: { us: 'New York', br: 'Santos', ar: 'Buenos Aires', ca: 'Canada', au: 'Australie' },
    gen: 'Gênes', res: `Résultats pour « ${q} »`, arch: 'Archives', card: 'Fiche n°', free: 'Fiche gratuite',
    sub: `Originaire de ${town} (Gênes) · ${female ? 'Partie' : 'Parti'} de Gênes en ${year}`,
    origin: 'Origine', board: 'Embarquement', cross: 'Traversée', arr: 'Arrivée', dest: 'Destination', ocean: 'Océan Atlantique',
    noShip: 'Navire non indiqué', liguria: 'Ligurie', locked: 'Réservé aux Amis',
    rows: [['Nom', sur], ['Prénoms', first], ['Âge à l\'embarquement', `${age} ans`], ['Commune d\'origine', `${town} (Gênes)`], ['Navire', ship || 'Non indiqué'], ['Port d\'embarquement', `Gênes, ${year}`], ['Port d\'arrivée', null], ['Date de naissance'], ['Profession'], ['Situation de famille'], ['Destination déclarée'], ['Personne à rejoindre'], ['Compagnons de voyage'], ['Source', null]],
    src: dep ? 'Registres des départs, port de Gênes' : { us: 'Manifestes des passagers, New York', br: 'Registres d\'arrivée, Memorial do Imigrante', ar: 'Registres d\'arrivée, CEMLA', ca: 'Registres d\'arrivée (fonds partiel)', au: 'Registres d\'arrivée (fonds partiel)' }[d],
    lockH: 'Le reste de la fiche est réservé aux Amis du CISEI',
    lockP: 'Date de naissance, profession, destination déclarée, compagnons de voyage et numérisation du document original.',
    join: 'Devenez Ami · 15 €', docH: 'Document original', antenati: `Portale Antenati — ${town}`,
    cite: `CISEI, Archives de l'émigration italienne, fiche ${id}, « ${sur}, ${first} », originaire de ${town}, ${female ? 'partie' : 'parti'} de Gênes en ${year}.`,
  } : {
    country: { us: 'Stati Uniti', br: 'Brasile', ar: 'Argentina', ca: 'Canada', au: 'Australia' },
    port: { us: 'New York', br: 'Santos', ar: 'Buenos Aires', ca: 'Canada', au: 'Australia' },
    gen: 'Genova', res: `Risultati per «${q}»`, arch: 'Archivio', card: 'Scheda n.', free: 'Scheda gratuita',
    sub: `Originari${female ? 'a' : 'o'} di ${town} (Genova) · Partit${female ? 'a' : 'o'} da Genova nel ${year}`,
    origin: 'Origine', board: 'Imbarco', cross: 'Traversata', arr: 'Arrivo', dest: 'Destinazione', ocean: 'Oceano Atlantico',
    noShip: 'Nave non indicata', liguria: 'Liguria', locked: 'Riservato agli Amici',
    rows: [['Cognome', sur], ['Nome', first], ['Età all\'imbarco', `${age} anni`], ['Comune di origine', `${town} (Genova)`], ['Nave', ship || 'Non indicata'], ['Porto d\'imbarco', `Genova, ${year}`], ['Porto d\'arrivo', null], ['Data di nascita'], ['Professione'], ['Stato civile'], ['Destinazione dichiarata'], ['Persona da raggiungere'], ['Compagni di viaggio'], ['Fonte', null]],
    src: dep ? 'Registri delle partenze, porto di Genova' : { us: 'Liste dei passeggeri, New York', br: 'Registri di arrivo, Memorial do Imigrante', ar: 'Registri di arrivo, CEMLA', ca: 'Registri di arrivo (fondo parziale)', au: 'Registri di arrivo (fondo parziale)' }[d],
    lockH: 'Il resto della scheda è riservato agli Amici del CISEI',
    lockP: 'Data di nascita, professione, destinazione dichiarata, compagni di viaggio e scansione del documento originale.',
    join: 'Diventa Amico · 15 €', docH: 'Documento originale', antenati: `Portale Antenati — ${town}`,
    cite: `CISEI, Archivio dell'emigrazione italiana, scheda ${id}, «${sur}, ${first}», ${female ? 'originaria' : 'originario'} di ${town}, ${female ? 'partita' : 'partito'} da Genova nel ${year}.`,
  };
  const lockSvg = '<svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  const portName = L.port[d] || L.port.us;

  document.title = document.title.replace(/^[^—–|-]+/, `${first} ${sur} `);
  const crumbs = document.querySelector('.record-top .crumbs');
  const back = crumbs.querySelector('a');
  back.href = `ricerca.html?cognome=${encodeURIComponent(p.get('q') || p.get('c') || 'Canepa')}`;
  back.lastChild.textContent = ' ' + L.res;
  crumbs.querySelectorAll(':scope > span')[1].textContent = `${L.arch} / ${L.country[d] || L.country.us} / ${year}`;

  const t = document.querySelector('.record-title');
  t.querySelector('.label').textContent = `${L.card} ${id} · ${L.free}`;
  t.querySelector('h1').textContent = `${p.get('n')} ${p.get('c') || 'Canepa'}`;
  t.querySelector('p').textContent = L.sub.replace(/&amp;/g, '&');

  const step = (s, strong, span, key) => `<li${key ? ' class="is-key"' : ''}><small>${s}</small><strong>${strong}</strong><span>${span}</span></li>`;
  document.querySelector('.journey').innerHTML = step(L.origin, town, L.liguria)
    + step(L.board, L.gen, year, true)
    + step(L.cross, L.ocean, ship || L.noShip)
    + step(L.arr, portName, year, true)
    + `<li class="is-locked"><small>${L.dest}</small><strong>${lockSvg} ${L.locked}</strong><span></span></li>`;

  const dl = document.querySelector('.record .data');
  dl.innerHTML = L.rows.map(([k, v], i) => {
    if (i === 6) v = portName;
    if (i === L.rows.length - 1) v = L.src;
    return v === undefined
      ? `<div class="is-locked"><dt>${k}</dt><dd>${lockSvg} ${L.locked}</dd></div>`
      : `<div><dt>${k}</dt><dd>${v}</dd></div>`;
  }).join('');

  // colonne de droite : le document original laisse place à l'invitation à devenir Ami
  const aside = document.querySelector('.record .aside');
  const cite = aside.querySelector('.cite');
  [...aside.children].forEach((el) => { if (el !== cite) el.remove(); });
  cite.querySelector('#citation').textContent = L.cite.replace(/&amp;/g, '&');
  cite.insertAdjacentHTML('beforebegin', `<h2 style="margin-bottom:4px">${L.docH}</h2><div class="lock lock--stack"><span class="lock__icon">${lockSvg.replace('icon--sm', 'icon--lg')}</span><div><h2>${L.lockH}</h2><p>${L.lockP}</p></div><a class="btn btn--primary" href="adesione.html">${L.join}</a></div>`);

  // compagnons et récit associé : propres à la fiche d'exemple
  document.querySelector('.companions')?.closest('section')?.remove();
  const next = document.querySelectorAll('.next a');
  if (next[0]) next[0].querySelector('span').textContent = L.antenati.replace(/&amp;/g, '&');
  if (next[1] && d !== 'us') next[1].remove();
})();

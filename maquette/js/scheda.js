/* Fiche (à charger avant menu.js).
   - Avec paramètres : version gratuite construite à partir de la ligne cliquée dans les résultats.
   - Sans paramètres : fiche complète d'exemple (Giuseppe Davide Canepa), telle que la voit un Ami.
   Dans les deux cas : retour à la recherche telle qu'on l'a laissée, fiche précédente / suivante,
   citation complète (adresse et date de consultation). */
(() => {
  if (!document.querySelector('.record-title')) return;
  const p = new URLSearchParams(location.search);
  const fr = document.documentElement.lang === 'fr';
  const free = !!p.get('n');
  const esc = (t) => String(t || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lockSvg = '<svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  const T = fr ? {
    res: (q) => `Résultats pour « ${q} »`, prev: 'Fiche précédente', next: 'Fiche suivante', of: (i, n) => `${i} sur ${n}`,
    full: 'Fiche complète · vue des Amis', consult: 'Consulté le', locale: 'fr-FR',
  } : {
    res: (q) => `Risultati per «${q}»`, prev: 'Scheda precedente', next: 'Scheda successiva', of: (i, n) => `${i} di ${n}`,
    full: 'Scheda completa · vista Amici', consult: 'Consultato il', locale: 'it-IT',
  };
  let id = p.get('id') || ((document.querySelector('.record-title .label')?.textContent.match(/[A-Z]{2}-\d{4}-\d+/) || [''])[0]);

  if (free) {
    const sur = esc(p.get('c') || 'Canepa'); const first = esc(p.get('n')); const age = esc(p.get('e'));
    const town = esc(p.get('o')); const ship = esc(p.get('s')); const year = esc(p.get('a'));
    const d = p.get('d') || 'us'; id = esc(id);
    const female = ['Maria', 'Caterina', 'Rosa', 'Teresa', 'Giovanna', 'Benedetta', 'Luigia', 'Anna', 'Paola', 'Angela'].includes(p.get('n'));
    const dep = +year <= 1856;
    const L = fr ? {
      country: { us: 'États-Unis', br: 'Brésil', ar: 'Argentine', ca: 'Canada', au: 'Australie' },
      port: { us: 'New York', br: 'Santos', ar: 'Buenos Aires', ca: 'Canada', au: 'Australie' },
      gen: 'Gênes', arch: 'Archives', card: 'Fiche n°', kind: 'Fiche gratuite',
      sub: `Originaire de ${town} (Gênes) · ${female ? 'Partie' : 'Parti'} de Gênes en ${year}`,
      origin: 'Origine', board: 'Embarquement', cross: 'Traversée', arr: 'Arrivée', dest: 'Destination', ocean: d === 'au' ? 'Océan Indien' : 'Océan Atlantique',
      noShip: 'Navire non indiqué', liguria: 'Ligurie', locked: 'Réservé aux Amis', print: 'Imprimer', unlock: 'Voir la fiche complète',
      rows: [['Nom', sur], ['Prénoms', first], ['Âge à l\'embarquement', `${age} ans`], ['Commune d\'origine', `${town} (Gênes)`], ['Navire', ship || 'Non indiqué'], ['Port d\'embarquement', `Gênes, ${year}`], ['Port d\'arrivée', null], ['Date de naissance'], ['Profession'], ['Situation de famille'], ['Destination déclarée'], ['Personne à rejoindre'], ['Compagnons de voyage'], ['Source', null]],
      src: dep ? 'Registres des départs, port de Gênes' : { us: 'Manifestes des passagers, New York', br: 'Registres d\'arrivée, Memorial do Imigrante', ar: 'Registres d\'arrivée, CEMLA', ca: 'Registres d\'arrivée (fonds partiel)', au: 'Registres d\'arrivée (fonds partiel)' }[d],
      lockH: 'Le reste de la fiche est réservé aux Amis du CISEI',
      lockP: 'Date de naissance, profession, destination déclarée, compagnons de voyage et numérisation du document original.',
      join: 'Devenez Ami · 15 €', docH: 'Document original',
      other: { br: ['Listes de passagers du port de Santos', 'Museu da Imigração de São Paulo'], ar: ['Arrivées en Argentine', 'CEMLA, Buenos Aires'] }, otherT: 'Autres arrivées',
      cite: `CISEI, Archives de l'émigration italienne, fiche ${id}, « ${sur}, ${first} », originaire de ${town}, ${female ? 'partie' : 'parti'} de Gênes en ${year}.`,
    } : {
      country: { us: 'Stati Uniti', br: 'Brasile', ar: 'Argentina', ca: 'Canada', au: 'Australia' },
      port: { us: 'New York', br: 'Santos', ar: 'Buenos Aires', ca: 'Canada', au: 'Australia' },
      gen: 'Genova', arch: 'Archivio', card: 'Scheda n.', kind: 'Scheda gratuita',
      sub: `Originari${female ? 'a' : 'o'} di ${town} (Genova) · Partit${female ? 'a' : 'o'} da Genova nel ${year}`,
      origin: 'Origine', board: 'Imbarco', cross: 'Traversata', arr: 'Arrivo', dest: 'Destinazione', ocean: d === 'au' ? 'Oceano Indiano' : 'Oceano Atlantico',
      noShip: 'Nave non indicata', liguria: 'Liguria', locked: 'Riservato agli Amici', print: 'Stampa', unlock: 'Vedi la scheda completa',
      rows: [['Cognome', sur], ['Nome', first], ['Età all\'imbarco', `${age} anni`], ['Comune di origine', `${town} (Genova)`], ['Nave', ship || 'Non indicata'], ['Porto d\'imbarco', `Genova, ${year}`], ['Porto d\'arrivo', null], ['Data di nascita'], ['Professione'], ['Stato civile'], ['Destinazione dichiarata'], ['Persona da raggiungere'], ['Compagni di viaggio'], ['Fonte', null]],
      src: dep ? 'Registri delle partenze, porto di Genova' : { us: 'Liste dei passeggeri, New York', br: 'Registri di arrivo, Memorial do Imigrante', ar: 'Registri di arrivo, CEMLA', ca: 'Registri di arrivo (fondo parziale)', au: 'Registri di arrivo (fondo parziale)' }[d],
      lockH: 'Il resto della scheda è riservato agli Amici del CISEI',
      lockP: 'Data di nascita, professione, destinazione dichiarata, compagni di viaggio e scansione del documento originale.',
      join: 'Diventa Amico · 15 €', docH: 'Documento originale',
      other: { br: ['Liste di passeggeri del porto di Santos', 'Museu da Imigração di San Paolo'], ar: ['Arrivi in Argentina', 'CEMLA, Buenos Aires'] }, otherT: 'Altri arrivi',
      cite: `CISEI, Archivio dell'emigrazione italiana, scheda ${id}, «${sur}, ${first}», ${female ? 'originaria' : 'originario'} di ${town}, ${female ? 'partita' : 'partito'} da Genova nel ${year}.`,
    };
    const un = (t) => t.replace(/&amp;/g, '&');
    const portName = L.port[d] || L.port.us;
    // la page Adhésion rappelle la fiche qu'on regardait et y ramène après l'adhésion
    const joinHref = 'adesione.html?fiche=1#aderisci';
    try { sessionStorage.setItem('cisei-join', JSON.stringify({ name: `${p.get('n')} ${p.get('c') || 'Canepa'}`, place: `${L.country[d] || L.country.us}, ${p.get('a')}`, sur: p.get('c') || 'Canepa', href: 'scheda.html' + location.search })); } catch (e) { /* stockage indisponible */ }

    document.title = document.title.replace(/^[^—–|-]+/, `${p.get('n')} ${p.get('c') || 'Canepa'} `);
    document.querySelectorAll('.record-top .crumbs > span')[1].textContent = `${L.arch} / ${L.country[d] || L.country.us} / ${year}`;

    const t = document.querySelector('.record-title');
    t.querySelector('.label').textContent = `${L.card} ${un(id)} · ${L.kind}`;
    t.querySelector('h1').textContent = `${p.get('n')} ${p.get('c') || 'Canepa'}`;
    t.querySelector('p').textContent = un(L.sub);
    // sur la fiche gratuite, l'action principale est de voir la fiche complète
    const printBtn = t.querySelector('.tools .btn--primary');
    if (printBtn) {
      printBtn.classList.replace('btn--primary', 'btn--line'); printBtn.classList.remove('btn--sm');
      printBtn.lastChild.textContent = ' ' + L.print;
      printBtn.insertAdjacentHTML('afterend', `<a class="btn btn--primary" href="${joinHref}">${lockSvg} ${L.unlock}</a>`);
    }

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
    cite.querySelector('#citation').textContent = un(L.cite);
    cite.insertAdjacentHTML('beforebegin', `<h2 style="margin-bottom:4px">${L.docH}</h2><div class="lock lock--stack"><span class="lock__icon">${lockSvg.replace('icon--sm', 'icon--lg')}</span><div><h2>${L.lockH}</h2><p>${L.lockP}</p></div><a class="btn btn--primary" href="${joinHref}">${L.join}</a></div>`);

    // compagnons et récit associé : propres à la fiche d'exemple
    document.querySelector('.companions')?.closest('section')?.remove();
    // « Poursuivre la recherche » : la base d'arrivées du pays concerné
    const next = document.querySelectorAll('.next a');
    if (next[0]) next[0].querySelector('span').textContent = `Portale Antenati — ${un(town)}`;
    const links = { br: 'https://museudaimigracao.org.br/acervo/passageiros', ar: 'https://cemla.com/qu%C3%A9-hacemos/' };
    if (next[1]) {
      if (L.other[d]) {
        next[1].href = links[d];
        next[1].querySelector('strong').textContent = L.otherT;
        next[1].querySelector('span').textContent = `${L.other[d][1]} — ${L.other[d][0]}`;
      } else if (d !== 'us') next[1].remove();
    }
  } else {
    // fiche complète : on précise que c'est la vue réservée aux Amis
    const label = document.querySelector('.record-title .label');
    if (label && id) label.textContent = label.textContent.replace(/\s*·.*$/, '') + ' · ' + T.full;
  }

  // retour à la recherche telle qu'on l'a laissée, et fiche précédente / suivante
  let st = null;
  try { st = JSON.parse(sessionStorage.getItem('cisei-res') || 'null'); sessionStorage.setItem('cisei-last', id); } catch (e) { /* stockage indisponible */ }
  const crumbs = document.querySelector('.record-top .crumbs');
  const back = crumbs?.querySelector('a');
  const q = (st && st.q) || p.get('q') || p.get('c') || 'Canepa';
  if (back) {
    back.href = 'ricerca.html' + (st ? st.back : `?cognome=${encodeURIComponent(q)}`);
    back.lastChild.textContent = ' ' + T.res(q);
  }
  const i = st ? st.items.findIndex(([x]) => x === id) : -1;
  if (crumbs && i > -1 && st.items.length > 1) {
    const prev = st.items[i - 1]; const nxt = st.items[i + 1];
    const arrow = (dir) => `<svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="${dir < 0 ? 'm15 6-6 6 6 6' : 'm9 6 6 6-6 6'}"/></svg>`;
    const a = (it, label, dir) => (it ? `<a href="${esc(it[1])}" aria-label="${label}" title="${label}">${arrow(dir)}</a>` : `<span aria-hidden="true">${arrow(dir)}</span>`);
    const nav = document.createElement('nav');
    nav.className = 'record-pager';
    nav.setAttribute('aria-label', fr ? 'Parcourir les résultats' : 'Scorri i risultati');
    nav.innerHTML = `${a(prev, T.prev, -1)}<span>${T.of(i + 1, st.items.length)}</span>${a(nxt, T.next, 1)}`;
    const row = document.createElement('div');
    row.className = 'record-nav';
    crumbs.before(row);
    row.append(crumbs, nav);
    // flèches du clavier pour passer d'une fiche à l'autre
    document.addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || /input|textarea|select/i.test(e.target.tagName)) return;
      const it = e.key === 'ArrowLeft' ? prev : e.key === 'ArrowRight' ? nxt : null;
      if (it) location.href = it[1];
    });
  }

  // citation : adresse de la fiche et date de consultation
  const c = document.getElementById('citation');
  if (c && id) {
    const date = new Date().toLocaleDateString(T.locale, { day: 'numeric', month: 'long', year: 'numeric' });
    c.textContent = `${c.textContent.trim()} ${T.consult} ${date}, www.ciseionline.it/archivio/scheda/${id.replace(/&amp;/g, '&')}.`;
  }
})();

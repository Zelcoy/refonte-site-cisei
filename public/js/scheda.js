/* Fiche (à charger avant menu.js).
   - Sans paramètres : fiche complète d'exemple, telle que la voit un Ami.
   - Avec paramètres (ligne cliquée dans les résultats) : fiche en forme abrégée, avec une seule
     invitation à voir la fiche complète.
   Dans les deux cas, le lien du haut ramène à la recherche telle qu'on l'a laissée. */
(() => {
  if (!document.querySelector('.record-title')) return;
  const p = new URLSearchParams(location.search);
  const fr = document.documentElement.lang === 'fr';
  const esc = (t) => String(t || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lockSvg = '<svg class="icon icon--lg" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';

  if (p.get('n')) {
    const sur = p.get('c') || 'Canepa'; const first = p.get('n'); const year = p.get('a') || ''; const ship = p.get('s') || '';
    const d = ['us', 'br', 'ar', 'ca', 'au'].includes(p.get('d')) ? p.get('d') : 'us';
    const female = ['Maria', 'Caterina', 'Rosa', 'Teresa', 'Giovanna', 'Benedetta', 'Luigia', 'Anna', 'Paola', 'Angela'].includes(first);
    const country = fr
      ? { us: 'États-Unis', br: 'Brésil', ar: 'Argentine', ca: 'Canada', au: 'Australie' }
      : { us: 'Stati Uniti', br: 'Brasile', ar: 'Argentina', ca: 'Canada', au: 'Australia' };
    const port = { us: 'New York', br: 'Santos', ar: 'Buenos Aires' }[d];
    const arrival = port ? `${port} (${country[d]})` : country[d];
    const L = fr ? {
      label: 'Fiche en forme abrégée',
      sub: `${female ? 'Partie' : 'Parti'} de Gênes en ${year} · ${female ? 'Arrivée' : 'Arrivé'} ${port ? 'à ' + arrival : 'au ' + country[d]}`,
      rows: [['Nom', sur], ['Prénom', first], ['Départ', `Gênes, ${year}`], ['Arrivée', arrival], ['Navire', ship || 'Non indiqué']],
      lockH: 'La fiche complète est réservée aux Amis du CISEI',
      lockP: 'La consultation est libre sous forme abrégée.',
      unlock: 'Voir la fiche complète',
      other: { us: ['Statue of Liberty — Ellis Island Foundation', 'https://www.statueofliberty.org/discover/passenger-ship-search/'], br: ['Museu da Imigração — Memorial do Imigrante', 'https://museudaimigracao.org.br'], ar: ['CEMLA, Buenos Aires', 'https://cemla.com'] },
    } : {
      label: 'Scheda in forma sintetica',
      sub: `Partit${female ? 'a' : 'o'} da Genova nel ${year} · Arrivat${female ? 'a' : 'o'} ${port ? 'a ' + arrival : 'in ' + country[d]}`,
      rows: [['Cognome', sur], ['Nome', first], ['Partenza', `Genova, ${year}`], ['Arrivo', arrival], ['Nave', ship || 'Non indicata']],
      lockH: 'La scheda completa è riservata agli Amici del CISEI',
      lockP: 'Le informazioni sono liberamente accessibili in forma sintetica.',
      unlock: 'Vedi la scheda completa',
      other: { us: ['Statue of Liberty — Ellis Island Foundation', 'https://www.statueofliberty.org/discover/passenger-ship-search/'], br: ['Museu da Imigração — Memorial do Imigrante', 'https://museudaimigracao.org.br'], ar: ['CEMLA, Buenos Aires', 'https://cemla.com'] },
    };
    // la page Adhésion rappelle la fiche qu'on regardait et y ramène après l'adhésion
    const joinHref = 'adesione.html?fiche=1#aderisci';
    try { sessionStorage.setItem('cisei-join', JSON.stringify({ name: `${first} ${sur}`, place: `${country[d]}, ${year}`, sur, href: 'scheda.html' + location.search })); } catch (e) { /* stockage indisponible */ }

    document.title = document.title.replace(/^[^—–|]+/, `${first} ${sur} `);
    const t = document.querySelector('.record-title');
    t.querySelector('.label').textContent = L.label;
    t.querySelector('h1').textContent = `${first} ${sur}`;
    t.querySelector('p').textContent = L.sub;

    document.querySelector('.record .data').innerHTML = L.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');

    // colonne de droite : une seule invitation à devenir Ami
    const aside = document.querySelector('.record .aside');
    aside.innerHTML = `<div class="lock lock--stack"><span class="lock__icon">${lockSvg}</span><div><h2>${L.lockH}</h2><p>${L.lockP}</p></div><a class="btn btn--primary" href="${joinHref}">${L.unlock}</a></div>`;

    // « Continua la ricerca » : la base d'arrivées du pays concerné, s'il y en a une
    const other = document.querySelector('.next a[href*="statueofliberty"]');
    if (other) {
      if (L.other[d]) { other.href = L.other[d][1]; other.querySelector('span').textContent = L.other[d][0]; } else other.remove();
    }
  }

  // retour à la recherche telle qu'on l'a laissée
  let st = null;
  try { st = JSON.parse(sessionStorage.getItem('cisei-res') || 'null'); } catch (e) { /* stockage indisponible */ }
  const back = document.querySelector('.record-top .crumbs a');
  const q = (st && st.q) || p.get('c') || 'Canepa';
  if (back) {
    back.href = 'ricerca.html' + (st && st.back ? st.back : `?cognome=${encodeURIComponent(q)}`);
    back.lastChild.textContent = fr ? ` Résultats pour « ${q} »` : ` Risultati per «${q}»`;
  }
})();

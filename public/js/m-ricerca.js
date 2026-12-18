/* Archivio (ricerca) et fiche (scheda).
   Recherche : même formulaire que l'original (cognome obligatoire, nome facultatif, une destination).
   Sans paramètre d'adresse, la page s'ouvre vide (formulaire et présentation) ; les résultats
   d'exemple n'apparaissent qu'après une recherche (?cognome=…&nome=…&dest=…). */
(() => {
  const fr = document.documentElement.lang === 'fr';
  const esc = (t) => String(t || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = (t) => (t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

  const resBox = document.getElementById('res');
  if (resBox) {
    const L = fr ? {
      gen: 'Gênes',
      found: (n) => `${n} fiche${n > 1 ? 's' : ''} trouvée${n > 1 ? 's' : ''} `,
      q: (t) => `« ${t} »`,
      range: (a, b, n) => `Fiches ${a}–${b} sur ${n}`,
      prev: 'Page précédente', next: 'Page suivante', noShip: 'Non indiqué',
      none: 'Aucune fiche pour',
      widen: 'Essayez de retirer le prénom ou la destination.',
      help: 'Pour toute information complémentaire, vous pouvez écrire au secrétariat du Centre.',
      only: (t) => `Rechercher seulement « ${t} »`, mail: 'Écrire au secrétariat', guide: 'Comment rechercher',
      title: (t) => `Recherche « ${t} » — Archives du CISEI`,
    } : {
      gen: 'Genova',
      found: (n) => `${n} sched${n === 1 ? 'a trovata' : 'e trovate'} `,
      q: (t) => `«${t}»`,
      range: (a, b, n) => `Schede ${a}–${b} di ${n}`,
      prev: 'Pagina precedente', next: 'Pagina successiva', noShip: 'Non indicata',
      none: 'Nessuna scheda per',
      widen: 'Prova a togliere il nome o la destinazione.',
      help: 'Per ulteriori informazioni puoi scrivere alla segreteria del Centro.',
      only: (t) => `Cerca solo «${t}»`, mail: 'Scrivi alla segreteria', guide: 'Come cercare',
      title: (t) => `Ricerca «${t}» — Archivio CISEI`,
    };
    const country = fr
      ? { br: 'Brésil', us: 'États-Unis', ar: 'Argentine', ca: 'Canada', au: 'Australie' }
      : { br: 'Brasile', us: 'Stati Uniti', ar: 'Argentina', ca: 'Canada', au: 'Australia' };
    const port = { us: 'New York', br: 'Santos', ar: 'Buenos Aires' };

    // ---------------------------------------------------------------
    // Données d'exemple : des « Canepa » dans les périodes des sources
    // citées par la page Archivio (New York 1820–1912, Santos 1888–1912,
    // Buenos Aires 1926–1950). Seul ce nom donne des résultats.
    // ---------------------------------------------------------------
    const fixed = [['Luigi', 1904, 'Prinzess Irene'], ['Maria', 1902, 'Kaiser Wilhelm II'], ['Angela', 1904, 'Prinzess Irene'],
      ['Giovanni Battista', 1906, 'Lombardia'], ['Caterina', 1908, 'Duca degli Abruzzi']]
      .map(([first, year, ship]) => ({ first, year, ship, dest: 'us' }));
    const plan = { us: [33, 1840, 1912], br: [16, 1888, 1912], ar: [22, 1926, 1950], ca: [4, 1900, 1929], au: [3, 1920, 1950] };
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const pick = (a) => a[Math.floor(rnd() * a.length)];
    const firsts = ['Giovanni', 'Giuseppe', 'Antonio', 'Francesco', 'Angelo', 'Domenico', 'Stefano', 'Lorenzo', 'Pietro', 'Agostino', 'Emanuele', 'Bartolomeo', 'Rosa', 'Teresa', 'Giovanna', 'Benedetta', 'Luigia', 'Anna', 'Paola', 'Rosa Maria', 'Nicolò', 'Battista', 'Margherita'];
    const ships = [
      [1880, 1899, ['Nord America', 'Sicilia', 'Liguria', 'Città di Napoli', 'Kaiser Wilhelm II']],
      [1900, 1919, ['Prinzess Irene', 'Lombardia', 'Duca degli Abruzzi', 'Kaiser Wilhelm II', 'Liguria']],
      [1920, 1950, ['Principessa Mafalda', 'Giulio Cesare', 'Conte Biancamano', 'Conte Grande', 'Augustus', 'Saturnia']],
    ];
    const shipFor = (y) => { const s = ships.find(([a, b]) => y >= a && y <= b); return s && rnd() > 0.2 ? pick(s[2]) : ''; };
    const data = [...fixed];
    let k = 0;
    Object.entries(plan).forEach(([dest, [n, lo, hi]]) => {
      for (let i = 0; i < n; i += 1) {
        const year = lo + Math.floor(rnd() * (hi - lo + 1));
        k += 1;
        data.push({ first: firsts[(k * 7) % firsts.length], year, ship: shipFor(year), dest });
      }
    });
    data.forEach((r) => { r.sur = 'Canepa'; });
    // ordre fixe et lisible : par prénom, puis par année
    data.sort((a, b) => a.first.localeCompare(b.first, 'it') || a.year - b.year);

    // ---------------------------------------------------------------
    // Paramètres de la recherche
    // ---------------------------------------------------------------
    const names = { br: ['brasile', 'bresil'], us: ['stati uniti', 'etats-unis', 'usa'], ar: ['argentina', 'argentine'], ca: ['canada'], au: ['australia', 'australie'] };
    const parseDest = (v) => {
      const t = norm(v);
      if (names[t]) return t;
      return Object.keys(names).find((k) => names[k].includes(t)) || '';
    };
    const params = new URLSearchParams(location.search);
    const q = { cognome: (params.get('cognome') || '').trim(), nome: (params.get('nome') || '').trim(), dest: parseDest(params.get('dest')) };

    // le formulaire reprend la recherche ; aucune destination n'est choisie si l'adresse n'en donne pas
    const inCog = document.getElementById('r-cognome');
    const inNome = document.getElementById('r-nome');
    const sel = document.getElementById('r-dest');
    if (inCog) inCog.value = q.cognome;
    if (inNome) inNome.value = q.nome;
    if (sel && sel.value !== q.dest) { sel.value = q.dest; sel.dispatchEvent(new Event('change', { bubbles: true })); }

    const intro = document.getElementById('archive-intro');
    if (!q.cognome) {
      // page vide : formulaire et présentation ; arrivée avec une destination seule → on invite à saisir le nom
      if (q.dest && inCog) inCog.focus({ preventScroll: true });
      return;
    }

    // ---------------------------------------------------------------
    // Résultats
    // ---------------------------------------------------------------
    if (intro) intro.hidden = true;
    resBox.hidden = false;
    document.title = L.title(q.cognome + (q.nome ? ' ' + q.nome : ''));
    const byName = norm(q.cognome) === 'canepa';
    const res = data.filter((r) => byName && (!q.nome || norm(r.first).startsWith(norm(q.nome))) && (!q.dest || r.dest === q.dest));
    const n = res.length;

    const st = new URLSearchParams({ cognome: q.cognome });
    if (q.nome) st.set('nome', q.nome);
    if (q.dest) st.set('dest', q.dest);
    const PAGE = 20;
    const pages = Math.max(1, Math.ceil(n / PAGE));
    const page = Math.min(pages, Math.max(1, parseInt(params.get('p'), 10) || 1));
    const back = '?' + st + (page > 1 ? '&p=' + page : '');
    try { sessionStorage.setItem('cisei-res', JSON.stringify({ back, q: q.cognome })); } catch (e) { /* stockage indisponible */ }

    const title = document.getElementById('res-title');
    const who = q.cognome + (q.nome ? ' ' + q.nome : '');
    title.innerHTML = `${L.found(n)}<span class="res-q">${fr ? 'pour' : 'per'} <em>${esc(L.q(who))}</em>${q.dest ? ` · <span class="nw">${country[q.dest]}</span>` : ''}</span>`;
    const live = document.getElementById('res-live');
    if (live) live.textContent = title.textContent;

    const list = resBox.querySelector('.list');
    const pager = resBox.querySelector('.pager');
    const note = resBox.querySelector('.res-note');

    if (!n) {
      list.hidden = true; pager.hidden = true; if (note) note.hidden = true;
      const narrowed = q.nome || q.dest;
      const empty = document.createElement('div');
      empty.className = 'empty';
      title.innerHTML = `${L.none} <em>${esc(L.q(who))}</em>${q.dest ? `<span class="res-q"> · <span class="nw">${country[q.dest]}</span></span>` : ''}`;
      if (live) live.textContent = title.textContent;
      empty.innerHTML = `${narrowed ? `<p>${L.widen}</p>` : ''}<p>${L.help}</p>`
        + `<div class="empty__links">${narrowed ? `<a class="btn btn--primary" href="ricerca.html?cognome=${encodeURIComponent(q.cognome)}">${esc(L.only(q.cognome))}</a>` : ''}`
        + `<a class="btn ${narrowed ? 'btn--line' : 'btn--primary'}" href="mailto:segreteria@ciseionline.it">${L.mail}</a>`
        + `<a class="link" href="guida.html">${L.guide}</a></div>`;
      list.before(empty);
      resBox.querySelector('.results__head .tag')?.remove();
      return;
    }

    const href = (r) => (r === fixed[0] ? 'scheda.html' : 'scheda.html?' + new URLSearchParams({ c: r.sur, n: r.first, a: r.year, d: r.dest, s: r.ship }));
    const rowHTML = (r) => `<li><a class="row" href="${esc(href(r))}"><span class="row__name"><mark>${esc(r.sur)}</mark>, ${esc(r.first)}</span>`
      + `<span class="row__meta tabular">${r.year}</span>`
      + `<span class="row__meta">${L.gen} → ${port[r.dest] || country[r.dest]}${port[r.dest] ? `<small>${country[r.dest]}</small>` : ''}</span>`
      + `<span class="row__meta${r.ship ? '' : ' is-empty'}">${r.ship ? esc(r.ship) : L.noShip}</span>`
      + '<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a></li>';
    const from = (page - 1) * PAGE;
    const to = Math.min(page * PAGE, n);
    list.insertAdjacentHTML('beforeend', res.slice(from, to).map(rowHTML).join(''));

    if (pages === 1) pager.hidden = true;
    pager.querySelector('p').textContent = L.range(from + 1, to, n);
    const nav = pager.querySelector('nav');
    if (pages > 1) {
      const url = (p) => 'ricerca.html?' + st + (p > 1 ? '&p=' + p : '');
      const a = (label, p, extra = '') => `<a href="${esc(url(p))}" ${extra}>${label}</a>`;
      let h = page > 1 ? a('‹', page - 1, `aria-label="${L.prev}"`) : `<a aria-label="${L.prev}" aria-disabled="true">‹</a>`;
      for (let i = 1; i <= pages; i += 1) h += a(i, i, i === page ? 'aria-current="page"' : '');
      h += page < pages ? a('›', page + 1, `aria-label="${L.next}"`) : `<a aria-label="${L.next}" aria-disabled="true">›</a>`;
      nav.innerHTML = h;
    } else nav.hidden = true;
  }

  // Fiche : les données absentes sont atténuées
  document.querySelectorAll('.data dd').forEach((dd) => {
    if (/^non (indicat|indiqu)/i.test(dd.textContent.trim())) dd.classList.add('is-empty');
  });
})();

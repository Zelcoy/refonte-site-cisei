/* Archivio, scheda : petits ajustements pour le téléphone (les styles sont dans css/m-ricerca.css) */
(() => {
  const fr = document.documentElement.lang === 'fr';

  // Résultats : le conseil sur les variantes devient une ligne courte « Prova anche : … »
  const tip = document.querySelector('.tip--inline');
  if (tip) {
    const links = [...tip.querySelectorAll('a')];
    if (links.length) {
      const p = document.createElement('p');
      p.className = 'variants';
      const label = document.createElement('span');
      label.textContent = fr ? 'Essayez aussi :' : 'Prova anche:';
      p.append(label);
      links.forEach((a) => p.append(a.cloneNode(true)));
      tip.after(p);
    }
  }

  // Résultats : nombre de filtres actifs dans le bouton « Filtri »
  const toggle = document.querySelector('.filters-toggle');
  const filters = document.getElementById('filters');
  if (toggle && filters) {
    const badge = document.createElement('span');
    badge.className = 'filters-toggle__n';
    toggle.append(badge);
    const upd = () => {
      const n = filters.querySelectorAll('input[type="checkbox"]:checked').length;
      badge.textContent = n ? String(n) : '';
      badge.hidden = !n;
    };
    filters.addEventListener('change', upd);
    upd();
  }

  // ------------------------------------------------------------------
  // Résultats (données d'exemple) : 128 « Canepa » répartis par destination
  // et par décennie selon les périodes des sources. Filtres, compteurs,
  // tri, pagination et état « aucun résultat » partent de ces données.
  // ------------------------------------------------------------------
  const firstList = document.querySelector('.results .list');
  if (filters && firstList) {
    const L = fr ? {
      gen: 'Gênes', noShip: 'Navire non indiqué', found: (n) => `${n} personne${n > 1 ? 's' : ''} trouvée${n > 1 ? 's' : ''}`,
      range: (a, b, n) => `Résultats ${a}–${b} sur ${n}`, more: (k) => `Voir ${k} résultats de plus`, shown: (b, n) => `${b} sur ${n} affichés`,
      prev: 'Page précédente', next: 'Page suivante', remove: 'Retirer le filtre',
      none: (q) => `Aucun résultat pour «\u00a0${q}\u00a0»`, noneF: 'Aucun résultat avec ces filtres',
      noneP: 'Les noms étaient souvent transcrits à l’oreille par les employés : une autre orthographe peut tout changer.',
      tips: ['Vérifiez l’orthographe, ou essayez une variante : lettre doublée ou non, accent, K à la place de C', 'Retirez le prénom ou la destination', 'Élargissez la période de recherche'],
      tipsF: ['Retirez un ou plusieurs filtres', 'Les fonds du Canada et de l’Australie sont encore partiels'],
      guide: 'Comment rechercher un ancêtre', example: 'Voir un exemple : Canepa', reset: 'Retirer tous les filtres',
      andVar: ' et variantes', varChip: 'Variantes du nom', range2: (a, b, n) => `résultats ${a} à ${b} sur ${n}`,
    } : {
      gen: 'Genova', noShip: 'Nave non indicata', found: (n) => `${n} person${n === 1 ? 'a trovata' : 'e trovate'}`,
      range: (a, b, n) => `Risultati ${a}–${b} di ${n}`, more: (k) => `Mostra altri ${k} risultati`, shown: (b, n) => `${b} di ${n} visualizzati`,
      prev: 'Pagina precedente', next: 'Pagina successiva', remove: 'Rimuovi filtro',
      none: (q) => `Nessun risultato per «${q}»`, noneF: 'Nessun risultato con questi filtri',
      noneP: 'I cognomi venivano spesso trascritti a orecchio dagli impiegati: un’altra grafia può cambiare tutto.',
      tips: ['Controlla l’ortografia o prova una variante: doppie, accenti, K al posto di C', 'Togli il nome o la destinazione', 'Allarga il periodo di ricerca'],
      tipsF: ['Togli uno o più filtri', 'I fondi di Canada e Australia sono ancora parziali'],
      guide: 'Come cercare un antenato', example: 'Vedi un esempio: Canepa', reset: 'Togli tutti i filtri',
      andVar: ' e varianti', varChip: 'Varianti del cognome', range2: (a, b, n) => `risultati da ${a} a ${b} di ${n}`,
    };
    const norm = (t) => (t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
    const port = { us: 'New York', br: 'Santos', ar: 'Buenos Aires', ca: 'Canada', au: 'Australia' };
    if (fr) port.au = 'Australie';
    const decades = [[1833, 1879], [1880, 1889], [1890, 1899], [1900, 1909], [1910, 1919], [1920, 1929], [1930, 1950]];
    // nombre de personnes par destination et par décennie (total 128)
    const matrix = { us: [6, 9, 13, 22, 11, 1, 0], ar: [0, 0, 0, 0, 0, 9, 22], br: [0, 5, 10, 7, 2, 0, 0], ca: [0, 0, 0, 3, 2, 2, 0], au: [0, 0, 0, 0, 0, 1, 3] };
    const limits = { us: [1833, 1912], br: [1888, 1912], ar: [1926, 1950], ca: [1900, 1929], au: [1920, 1950] };

    // les six fiches écrites à la main restent en tête
    const fixed = [
      ['Giuseppe Davide', 23, 'Leivi', '', 1920], ['Maria', 19, 'Chiavari', 'Kaiser Wilhelm II', 1902], ['Luigi', 31, 'Rapallo', 'Prinzess Irene', 1904],
      ['Angela', 8, 'Rapallo', 'Prinzess Irene', 1904], ['Giovanni Battista', 42, 'Sestri Levante', 'Lombardia', 1906], ['Caterina', 27, 'Lavagna', 'Duca degli Abruzzi', 1908],
    ].map(([first, age, town, ship, year]) => ({ first, age, town, ship, year, dest: 'us' }));
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const pick = (a) => a[Math.floor(rnd() * a.length)];
    const firsts = ['Giovanni', 'Giuseppe', 'Luigi', 'Antonio', 'Francesco', 'Angelo', 'Domenico', 'Stefano', 'Lorenzo', 'Pietro', 'Agostino', 'Emanuele', 'Maria', 'Caterina', 'Rosa', 'Teresa', 'Giovanna', 'Benedetta', 'Luigia', 'Anna', 'Paola', 'Angela'];
    const towns = ['Leivi', 'Chiavari', 'Rapallo', 'Lavagna', 'Sestri Levante', 'Recco', 'Camogli', 'San Colombano Certenoli', 'Borzonasca', 'Zoagli', 'Cicagna', 'Santa Margherita Ligure'];
    const shipsOld = ['Kaiser Wilhelm II', 'Prinzess Irene', 'Lombardia', 'Duca degli Abruzzi', 'Liguria', 'Sicilia', 'Nord America', 'Città di Napoli'];
    const shipsNew = ['Conte Biancamano', 'Principessa Mafalda', 'Giulio Cesare', 'Conte Grande', 'Augustus', 'Saturnia'];
    const data = [];
    Object.entries(matrix).forEach(([dest, row]) => row.forEach((n, d) => {
      for (let i = 0; i < n; i += 1) {
        const f = dest === 'us' && fixed.find((x) => !x.used && x.year >= decades[d][0] && x.year <= decades[d][1]);
        if (f) { f.used = true; data.push(f); continue; }
        const lo = Math.max(decades[d][0], limits[dest][0]); const hi = Math.min(decades[d][1], limits[dest][1]);
        const year = lo + Math.floor(rnd() * (hi - lo + 1));
        data.push({ first: pick(firsts), age: 1 + Math.floor(rnd() * 58), town: pick(towns), ship: rnd() < 0.2 ? '' : pick(year < 1920 ? shipsOld : shipsNew), year, dest });
      }
    }));
    data.forEach((r) => { r.sur = 'Canepa'; });
    // variantes d'orthographe relevées par les employés (données d'exemple)
    const family = ['Canepa', 'Kanepa', 'Canapa', 'Cannepa'];
    [['Kanepa', 'us', [1891, 1909], 5], ['Canapa', 'us', [1896, 1912], 2], ['Canapa', 'br', [1890, 1905], 2], ['Cannepa', 'us', [1880, 1910], 2], ['Cannepa', 'ar', [1927, 1949], 1]].forEach(([sur, d, [lo, hi], n]) => {
      for (let i = 0; i < n; i += 1) {
        const year = lo + Math.floor(rnd() * (hi - lo + 1));
        data.push({ sur, first: pick(firsts), age: 1 + Math.floor(rnd() * 58), town: pick(towns), ship: rnd() < 0.2 ? '' : pick(year < 1920 ? shipsOld : shipsNew), year, dest: d });
      }
    });
    const pref = { us: 'CG', br: 'MI', ar: 'CM', ca: 'CA', au: 'AU' };
    data.forEach((r, i) => { r.id = `${r.year <= 1856 ? 'GE' : pref[r.dest]}-${r.year}-${String(10000 + ((i * 7919) % 89999)).padStart(5, '0')}`; });
    fixed[0].id = 'CG-1920-04471';
    data.forEach((r) => { r.dec = decades.findIndex(([a, b]) => r.year >= a && r.year <= b); r.fixed = fixed.includes(r); });

    const box = (sel) => [...filters.querySelectorAll(sel)];
    const destBoxes = box('[data-dest]'); const decBoxes = box('[data-dec]'); const srcBoxes = box('[data-reg]'); const varBox = filters.querySelector('[data-var]');
    const nameOf = (b) => b.parentElement.textContent.replace(/\d+\s*$/, '').trim();
    const setCount = (b, n) => { const c = b.parentElement.querySelector('.count'); if (c) c.textContent = n; };
    const srcOk = (r, codes) => !codes.length || codes.some((c) => (c === 'dep' ? r.year <= 1856 : r.year > 1856));

    const q = { cognome: 'Canepa', nome: '' };
    const params = new URLSearchParams(location.search);
    const inCog = document.getElementById('r-cognome'); const inNome = document.getElementById('r-nome');
    if (params.get('cognome')?.trim()) q.cognome = params.get('cognome').trim();
    if (params.get('nome')?.trim()) q.nome = params.get('nome').trim();
    const dest = params.get('dest');
    const fromUrl = params.has('f');
    if (fromUrl) {
      const f = params.get('f').split(',');
      if (varBox) varBox.checked = f.includes('v');
      destBoxes.forEach((b) => { b.checked = f.includes(b.dataset.dest); });
      decBoxes.forEach((b) => { b.checked = f.includes('d' + b.dataset.dec); });
      srcBoxes.forEach((b) => { b.checked = f.includes(b.dataset.reg); });
    } else if (dest) {
      const hit = destBoxes.find((b) => norm(nameOf(b)) === norm(dest));
      destBoxes.forEach((b) => { b.checked = b === hit; });
    }

    const title = document.getElementById('res-title');
    const chipsBox = document.querySelector('.chips');
    const sel = document.getElementById('r-dest');
    const sortSel = document.querySelector('.sort select');
    const lock = document.querySelector('.results .lock');
    const lists = [...document.querySelectorAll('.results .list')];
    const head = firstList.querySelector('.row--head');
    const pager = document.querySelector('.results .pager');
    const pagerP = pager.querySelector('p'); const pagerNav = pager.querySelector('nav');
    const moreBtn = document.createElement('button');
    moreBtn.type = 'button'; moreBtn.className = 'btn btn--line pager__more';
    pager.append(moreBtn);
    const empty = document.createElement('div');
    empty.className = 'empty'; empty.hidden = true;
    (document.querySelector('.tip--inline') || chipsBox).after(empty);
    const mq = window.matchMedia('(max-width: 860px)');
    const PAGE = 20;
    const p0 = Math.max(1, +params.get('p') || 1);
    if (sortSel && params.get('t')) sortSel.selectedIndex = +params.get('t') || 0;
    let page = 1; let shown = PAGE;

    const href = (r) => (r === fixed[0] ? 'scheda.html' : 'scheda.html?' + new URLSearchParams({ id: r.id, c: r.sur, n: r.first, e: r.age, o: r.town, s: r.ship, a: r.year, d: r.dest, q: q.cognome }));
    const rowHTML = (r) => `<li><a class="row" href="${href(r).replace(/&/g, '&amp;')}"><span class="row__name"><mark>${r.sur}</mark>, ${r.first}</span><span class="row__meta tabular">${r.age}</span><span class="row__meta">${r.town}<small>${L.gen}</small></span><span class="row__meta">${r.ship || L.noShip}<small>${L.gen} → ${port[r.dest]}</small></span><span class="row__meta tabular">${r.year}</span><svg class="icon"><use href="#i-arrow"/></svg></a></li>`;

    let announce = false;
    const render = () => {
      const dsel = destBoxes.filter((b) => b.checked).map((b) => b.dataset.dest);
      const ksel = decBoxes.filter((b) => b.checked).map((b) => +b.dataset.dec);
      const ssel = srcBoxes.filter((b) => b.checked).map((b) => b.dataset.reg);
      const nameOk = family.some((f) => norm(f) === norm(q.cognome));
      const withVar = !!varBox?.checked;
      const byFirst = (r) => !q.nome || norm(r.first).startsWith(norm(q.nome));
      const exact = (r) => norm(r.sur) === norm(q.cognome);
      const base = nameOk ? data.filter((r) => (withVar || exact(r)) && byFirst(r)) : [];
      const okD = (r) => !dsel.length || dsel.includes(r.dest);
      const okK = (r) => !ksel.length || ksel.includes(r.dec);
      const okS = (r) => srcOk(r, ssel);
      // compteurs de chaque groupe : calculés avec les filtres des autres groupes
      destBoxes.forEach((b) => setCount(b, base.filter((r) => r.dest === b.dataset.dest && okK(r) && okS(r)).length));
      decBoxes.forEach((b) => setCount(b, base.filter((r) => r.dec === +b.dataset.dec && okD(r) && okS(r)).length));
      srcBoxes.forEach((b) => setCount(b, base.filter((r) => srcOk(r, [b.dataset.reg]) && okD(r) && okK(r)).length));
      if (varBox) setCount(varBox, nameOk ? data.filter((r) => !exact(r) && byFirst(r) && okD(r) && okK(r) && okS(r)).length : 0);
      const res = base.filter((r) => okD(r) && okK(r) && okS(r));
      const how = sortSel ? sortSel.selectedIndex : 0;
      // 0 = pertinence : les fiches complètes d'exemple d'abord, puis par année
      res.sort((a, b) => (how === 0 && ((b.fixed - a.fixed) || (a.fixed && b.fixed && fixed.indexOf(a) - fixed.indexOf(b)) || (exact(b) - exact(a)))) || (how === 2 ? a.first.localeCompare(b.first) : how === 3 ? a.age - b.age : a.year - b.year));
      const n = res.length;
      // l'adresse garde la recherche (retour depuis une fiche, lien partagé)
      const st = new URLSearchParams({ cognome: q.cognome });
      if (q.nome) st.set('nome', q.nome);
      st.set('f', [varBox?.checked ? 'v' : '', ...dsel, ...ksel.map((k) => 'd' + k), ...ssel].filter(Boolean).join(','));
      const pg = mq.matches ? Math.ceil(shown / PAGE) : page;
      if (pg > 1) st.set('p', pg);
      if (how) st.set('t', how);
      history.replaceState(null, '', '?' + st);
      try { sessionStorage.setItem('cisei-res', JSON.stringify({ back: '?' + st, q: q.cognome, items: res.map((r) => [r.id, href(r)]) })); } catch (e) { /* stockage indisponible */ }

      // titre, étiquettes, champ Destination, bouton du panneau
      title.firstChild.textContent = L.found(n) + ' ';
      const em = title.querySelector('.res-q em'); if (em) em.textContent = (fr ? `«\u00a0${q.cognome}\u00a0»` : `«${q.cognome}»`) + (withVar && nameOk ? L.andVar : '');
      document.title = document.title.replace(/[«"][^»"]*[»"]/, fr ? `« ${q.cognome} »` : `«${q.cognome}»`);
      chipsBox.innerHTML = '';
      // liens du conseil : les autres orthographes que celle cherchée
      const others = family.filter((f) => norm(f) !== norm(q.cognome));
      document.querySelectorAll('.tip, .variants').forEach((t) => t.querySelectorAll('a').forEach((a, i) => { if (others[i]) { a.textContent = others[i]; a.href = `ricerca.html?cognome=${others[i]}`; } }));
      [varBox, ...destBoxes, ...decBoxes, ...srcBoxes].filter((b) => b?.checked).forEach((b) => {
        const c = document.createElement('span');
        c.className = 'chip';
        const nm = b === varBox ? L.varChip : nameOf(b);
        c.innerHTML = `${nm} <button type="button" aria-label="${L.remove} ${nm}"><svg class="icon icon--sm"><use href="#i-close"/></svg></button>`;
        c.querySelector('button').addEventListener('click', () => { b.checked = false; filters.dispatchEvent(new Event('change', { bubbles: true })); });
        chipsBox.append(c);
      });
      if (sel) {
        const want = dsel.length === 1 ? norm(nameOf(destBoxes.find((b) => b.checked))) : '';
        const opt = [...sel.options].find((o) => norm(o.textContent) === want);
        if (!opt && want) { const o = new Option(nameOf(destBoxes.find((b) => b.checked))); sel.add(o); o.selected = true; } else sel.value = (opt || sel.options[0]).value;
      }
      document.querySelectorAll('.sheet-foot .btn').forEach((btn) => { btn.textContent = btn.textContent.replace(/\d+/, n); });
      document.querySelector('.page-top .search')?.dispatchEvent(new Event('change'));

      // annonce pour les lecteurs d'écran (pas au premier affichage)
      const live = document.getElementById('res-live');
      if (live && announce) live.textContent = n ? L.found(n) : (nameOk && base.length ? L.noneF : L.none(q.cognome));
      // état « aucun résultat »
      empty.hidden = n > 0;
      [lock, pager, ...lists].forEach((el) => { el.hidden = n === 0; });
      document.querySelectorAll('.variants, .tip--inline').forEach((el) => { el.hidden = n === 0; });
      if (!n) {
        const byName = !nameOk || !base.length;
        empty.innerHTML = `<h2>${byName ? L.none(q.cognome + (q.nome ? ' ' + q.nome : '')) : L.noneF}</h2>${byName ? `<p>${L.noneP}</p>` : ''}<ul>${(byName ? L.tips : L.tipsF).map((t) => `<li>${t}</li>`).join('')}</ul><div class="empty__links">${byName ? `<a class="btn btn--primary" href="guida.html">${L.guide}</a><a class="link" href="ricerca.html">${L.example}</a>` : `<button type="button" class="btn btn--primary">${L.reset}</button>`}</div>`;
        empty.querySelector('button')?.addEventListener('click', () => { [varBox, ...destBoxes, ...decBoxes, ...srcBoxes].forEach((b) => { if (b) b.checked = false; }); filters.dispatchEvent(new Event('change', { bubbles: true })); });
        return;
      }

      // page courante (ordinateur) ou « voir plus » (téléphone)
      const pages = Math.ceil(n / PAGE);
      page = Math.min(page, pages);
      const from = mq.matches ? 0 : (page - 1) * PAGE;
      const to = mq.matches ? Math.min(shown, n) : Math.min(page * PAGE, n);
      const slice = res.slice(from, to);
      lists[0].innerHTML = ''; lists[0].append(head);
      lists[0].insertAdjacentHTML('beforeend', slice.slice(0, 3).map(rowHTML).join(''));
      lists[1].innerHTML = slice.slice(3).map(rowHTML).join('');
      lists[1].hidden = slice.length <= 3;
      pagerP.textContent = mq.matches ? L.shown(to, n) : L.range(from + 1, to, n);
      pagerNav.innerHTML = '';
      if (pages > 1) {
        const a = (label, p, extra = '') => `<a href="#" data-p="${p}" ${extra}>${label}</a>`;
        let h = a('‹', page - 1, `aria-label="${L.prev}"${page === 1 ? ' aria-disabled="true"' : ''}`);
        for (let i = 1; i <= pages; i += 1) h += a(i, i, i === page ? 'aria-current="page"' : '');
        h += a('›', page + 1, `aria-label="${L.next}"${page === pages ? ' aria-disabled="true"' : ''}`);
        pagerNav.innerHTML = h;
      }
      const left = n - to;
      moreBtn.hidden = !mq.matches || left <= 0;
      moreBtn.textContent = L.more(Math.min(PAGE, left));
    };

    pagerNav.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-p]');
      if (!a) return;
      e.preventDefault();
      if (a.getAttribute('aria-disabled') === 'true') return;
      page = +a.dataset.p; render();
      { const t = pagerP.textContent.match(/\d+/g); const live = document.getElementById('res-live'); if (live && t) live.textContent = L.range2(...t); }
      title.scrollIntoView({ block: 'start' });
    });
    moreBtn.addEventListener('click', () => {
      const before = shown; shown += PAGE; render();
      document.querySelectorAll('.results .list:last-of-type li')[Math.max(0, before - 3)]?.querySelector('a')?.focus({ preventScroll: true });
    });
    filters.addEventListener('change', () => { page = 1; shown = PAGE; render(); });
    sortSel?.addEventListener('change', () => { page = 1; render(); });
    mq.addEventListener('change', () => { shown = PAGE; render(); });
    filters.querySelector('.filters__head a')?.addEventListener('click', (e) => {
      e.preventDefault();
      [varBox, ...destBoxes, ...decBoxes, ...srcBoxes].forEach((b) => { if (b) b.checked = false; });
      filters.dispatchEvent(new Event('change', { bubbles: true }));
    });
    // nouvelle recherche depuis la barre du haut
    document.querySelector('.page-top .search')?.addEventListener('submit', (e) => {
      e.preventDefault();
      q.cognome = inCog.value.trim() || 'Canepa'; q.nome = inNome.value.trim();
      const d = sel.selectedIndex ? norm(sel.value) : '';
      destBoxes.forEach((b) => { b.checked = !!d && norm(nameOf(b)) === d; });
      page = 1; shown = PAGE; render();
      document.querySelector('.page-top')?.classList.add('is-collapsed');
    });
    inCog.value = q.cognome; inNome.value = q.nome;
    render();
    filters.dispatchEvent(new Event('change', { bubbles: true }));
    // retour depuis une fiche : on rouvre la page qui contient la dernière fiche consultée
    let last = null; let pl = p0;
    try {
      last = sessionStorage.getItem('cisei-last'); sessionStorage.removeItem('cisei-last');
      const k = fromUrl && last ? JSON.parse(sessionStorage.getItem('cisei-res') || '{"items":[]}').items.findIndex(([x]) => x === last) : -1;
      if (k > -1) pl = Math.floor(k / PAGE) + 1;
    } catch (e) { /* rien */ }
    if (pl > 1) { page = pl; shown = pl * PAGE; render(); }
    announce = true;
    const lastRow = fromUrl && last && [...document.querySelectorAll('.results a.row')].find((a) => a.getAttribute('href').includes(last) || (last === 'CG-1920-04471' && a.getAttribute('href') === 'scheda.html'));
    if (lastRow) {
      lastRow.classList.add('is-last');
      requestAnimationFrame(() => { lastRow.scrollIntoView({ block: 'center' }); lastRow.focus({ preventScroll: true }); });
    }
  }

  // Fiche : les données absentes du registre sont atténuées
  document.querySelectorAll('.data dd').forEach((dd) => {
    if (/^non (indicat|indiqu)/i.test(dd.textContent.trim())) dd.classList.add('is-empty');
  });
})();

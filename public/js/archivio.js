/* Archivio : pages Recherche (ricerca.html) et Fiche (scheda.html), it, fr, en, es, pt.
   Au chargement, on interroge api/stato.php :
   - s'il répond {ok:true}, l'API est là : mode réel (recherche et fiches lues dans la banca dati) ;
   - sinon (site statique, lien en ligne) : mode démo, la page statique reste telle quelle
     (quatre fiches réelles d'exemple, et la fiche BRA 516278).
   Les données sont toujours écrites avec textContent, jamais avec innerHTML.
   À charger après menu.js (le menu déroulant « Destinazione » est construit par menu.js).
   menu.js intercepte tous les formulaires et suit `action` sans paramètres : le formulaire de recherche
   porte onsubmit="event.stopImmediatePropagation()" pour garder l'envoi GET natif (?cognome=…&dest=…). */
(() => {
  const res = document.getElementById('res');
  const record = document.querySelector('.record');
  if (!res && !record) return;

  // Langue de la page : 2 premières lettres de <html lang> (« pt-BR » → « pt »).
  // L'italien est à la racine de public/, toute autre langue dans un sous-dossier (fr/, en/, es/, pt/).
  const lg = (document.documentElement.lang || 'it').slice(0, 2).toLowerCase();
  const API = lg === 'it' ? 'api/' : '../api/';
  const PER = 15;
  const NS = 'http://www.w3.org/2000/svg';

  // Textes : ceux du site d'origine (tabelle.asp, Dettagli_*.asp) ; l'italien fait foi,
  // les autres langues en sont traduites. Langue inconnue → italien.
  const TEXTS = {
  fr: {
    none: 'Aucun nom ne correspond aux critères de recherche',
    one: 'La base de données contient un nom qui correspond aux critères de recherche',
    many: (n) => `La base de données contient ${n} noms qui correspondent aux critères de recherche`,
    esito: 'Résultat de la recherche',
    loading: 'Recherche en cours…',
    error: 'La recherche n’a pas abouti. Réessayez dans quelques instants.',
    prev: '‹ Précédents', next: 'Suivants ›',
    page: (p, n) => `Page ${p} sur ${n}`,
    range: (a, b, n) => `Noms ${a} à ${b} sur ${n}`,
    pages: 'Pages des résultats',
    edit: 'Modifier',
    only: (t) => `Rechercher seulement « ${t} »`,
    newSearch: 'Nouvelle recherche',
    open: (t) => `Fiche de ${t}`,
    q: (t) => `« ${t} »`,
    title: (t) => `Recherche « ${t} » — Archives du CISEI`,
    dest: { br: 'Brésil', cg: 'USA', ar: 'Argentine', ca: 'Canada', au: 'Australie' },
    ficheLoading: 'Chargement de la fiche…',
    ficheError: 'Cette fiche n’est pas disponible.',
    ficheDemo: 'Version de démonstration : la fiche affichée est la fiche d’exemple.',
    family: 'Groupe familial enregistré',
    capo: 'chef de famille',
    years: (n) => `${n} ans`,
    source: 'Source',
    back: (t) => ` Résultats pour « ${t} »`,
    ficheTitle: (t) => `${t} — Fiche · Archives du CISEI`,
    age: 'Âge',
  },
  en: {
    none: 'No names match your search criteria',
    one: 'The database contains one name that matches your search criteria',
    many: (n) => `The database contains ${n} names that match your search criteria`,
    esito: 'Search results',
    loading: 'Searching…',
    error: 'The search could not be completed. Please try again in a moment.',
    prev: '‹ Previous', next: 'Next ›',
    page: (p, n) => `Page ${p} of ${n}`,
    range: (a, b, n) => `Names ${a}–${b} of ${n}`,
    pages: 'Results pages',
    edit: 'Edit',
    only: (t) => `Search only “${t}”`,
    newSearch: 'New search',
    open: (t) => `Record for ${t}`,
    q: (t) => `“${t}”`,
    title: (t) => `Search “${t}” — CISEI Archive`,
    dest: { br: 'Brazil', cg: 'USA', ar: 'Argentina', ca: 'Canada', au: 'Australia' },
    ficheLoading: 'Loading record…',
    ficheError: 'This record is not available.',
    ficheDemo: 'Demo version: the sample record is shown.',
    family: 'Family group on record',
    capo: 'head of household',
    years: (n) => `age ${n}`,
    source: 'Source',
    back: (t) => ` Results for “${t}”`,
    ficheTitle: (t) => `${t} — Record · CISEI Archive`,
    age: 'Age',
  },
  es: {
    none: 'Ningún nombre coincide con los criterios de búsqueda',
    one: 'La base de datos contiene un nombre que coincide con los criterios de búsqueda',
    many: (n) => `La base de datos contiene ${n} nombres que coinciden con los criterios de búsqueda`,
    esito: 'Resultado de la búsqueda',
    loading: 'Buscando…',
    error: 'No se pudo completar la búsqueda. Vuelva a intentarlo en unos instantes.',
    prev: '‹ Anteriores', next: 'Siguientes ›',
    page: (p, n) => `Página ${p} de ${n}`,
    range: (a, b, n) => `Nombres ${a}-${b} de ${n}`,
    pages: 'Páginas de resultados',
    edit: 'Modificar',
    only: (t) => `Buscar solo «${t}»`,
    newSearch: 'Nueva búsqueda',
    open: (t) => `Ficha de ${t}`,
    q: (t) => `«${t}»`,
    title: (t) => `Búsqueda «${t}» — Archivo CISEI`,
    dest: { br: 'Brasil', cg: 'Estados Unidos', ar: 'Argentina', ca: 'Canadá', au: 'Australia' },
    ficheLoading: 'Cargando la ficha…',
    ficheError: 'Esta ficha no está disponible.',
    ficheDemo: 'Versión de demostración: se muestra la ficha de ejemplo.',
    family: 'Grupo familiar registrado',
    capo: 'jefe de familia',
    years: (n) => `${n} años`,
    source: 'Fuente',
    back: (t) => ` Resultados para «${t}»`,
    ficheTitle: (t) => `${t} — Ficha · Archivo CISEI`,
    age: 'Edad',
  },
  pt: {
    none: 'Nenhum nome corresponde aos critérios de pesquisa',
    one: 'O banco de dados contém um nome que corresponde aos critérios de pesquisa',
    many: (n) => `O banco de dados contém ${n} nomes que correspondem aos critérios de pesquisa`,
    esito: 'Resultado da pesquisa',
    loading: 'Pesquisando…',
    error: 'Não foi possível concluir a pesquisa. Tente novamente em alguns instantes.',
    prev: '‹ Anteriores', next: 'Próximos ›',
    page: (p, n) => `Página ${p} de ${n}`,
    range: (a, b, n) => `Nomes ${a}-${b} de ${n}`,
    pages: 'Páginas de resultados',
    edit: 'Editar',
    only: (t) => `Pesquisar apenas “${t}”`,
    newSearch: 'Nova pesquisa',
    open: (t) => `Ficha de ${t}`,
    q: (t) => `“${t}”`,
    title: (t) => `Pesquisa “${t}” — Arquivo CISEI`,
    dest: { br: 'Brasil', cg: 'Estados Unidos', ar: 'Argentina', ca: 'Canadá', au: 'Austrália' },
    ficheLoading: 'Carregando a ficha…',
    ficheError: 'Esta ficha não está disponível.',
    ficheDemo: 'Versão de demonstração: é exibida a ficha de exemplo.',
    family: 'Grupo familiar registrado',
    capo: 'chefe de família',
    years: (n) => `${n} anos`,
    source: 'Fonte',
    back: (t) => ` Resultados para “${t}”`,
    ficheTitle: (t) => `${t} — Ficha · Arquivo CISEI`,
    age: 'Idade',
  },
  it: {
    none: 'Nessun nominativo corrisponde ai criteri di ricerca',
    one: 'È presente nella banca dati un nominativo che corrisponde ai criteri di ricerca',
    many: (n) => `Sono presenti nella banca dati ${n} nominativi che corrispondono ai criteri di ricerca`,
    esito: 'Esito della ricerca',
    loading: 'Ricerca in corso…',
    error: 'La ricerca non è riuscita. Riprova tra qualche istante.',
    prev: '‹ Precedenti', next: 'Successivi ›',
    page: (p, n) => `Pagina ${p} di ${n}`,
    range: (a, b, n) => `Nominativi ${a}–${b} di ${n}`,
    pages: 'Pagine dei risultati',
    edit: 'Modifica',
    only: (t) => `Cerca solo «${t}»`,
    newSearch: 'Nuova ricerca',
    open: (t) => `Scheda di ${t}`,
    q: (t) => `«${t}»`,
    title: (t) => `Ricerca «${t}» — Archivio CISEI`,
    dest: { br: 'Brasile', cg: 'Usa', ar: 'Argentina', ca: 'Canada', au: 'Australia' },
    ficheLoading: 'Caricamento della scheda…',
    ficheError: 'Questa scheda non è disponibile.',
    ficheDemo: 'Versione dimostrativa: è mostrata la scheda di esempio.',
    family: 'Gruppo familiare registrato',
    capo: 'capofamiglia',
    years: (n) => `anni ${n}`,
    source: 'Fonte',
    back: (t) => ` Risultati per «${t}»`,
    ficheTitle: (t) => `${t} — Scheda · Archivio CISEI`,
    age: 'Età',
  },
  };
  // langue envoyée à l'API (it, fr, en, es, pt) ; une langue sans textes retombe sur l'italien
  const LANG = TEXTS[lg] ? lg : 'it';
  const T = TEXTS[LANG];
  // Milliers selon le lexique : 4.011.131 (it, es, pt), 4 011 131 (fr), 4,011,131 (en).
  // es-AR plutôt que es-419 (qui groupe avec une virgule) ou es-ES (qui ne groupe pas 1234).
  const NUM = { it: 'it-IT', fr: 'fr-FR', en: 'en-US', es: 'es-AR', pt: 'pt-BR' }[LANG];
  const fmt = (n) => n.toLocaleString(NUM);

  // ---------------------------------------------------------------
  // Outils
  // ---------------------------------------------------------------
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = String(text);
    return n;
  };
  const icon = (id, cls = 'icon') => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('class', cls);
    s.setAttribute('aria-hidden', 'true');
    const u = document.createElementNS(NS, 'use');
    u.setAttribute('href', '#' + id);
    s.append(u);
    return s;
  };
  const str = (v) => (v == null ? '' : String(v).trim());
  const norm = (t) => str(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  // « TIRABASSI VENERIO » → « Tirabassi Venerio » (titre de la fiche seulement)
  const titleCase = (t) => str(t).toLowerCase().replace(/(^|[\s'’\-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());

  const getJSON = async (url, ms = 10000) => {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), ms);
    try {
      const r = await fetch(url, { headers: { Accept: 'application/json' }, signal: ctl.signal, cache: 'no-store' });
      const data = await r.json(); // un .php servi en texte brut (site statique) échoue ici
      if (!data || typeof data !== 'object') throw new Error('json');
      if (!r.ok && data.ok !== false) throw new Error('HTTP ' + r.status);
      return data;
    } finally { clearTimeout(timer); }
  };
  const mqTouch = matchMedia('(max-width: 1100px), (pointer: coarse)'); // téléphone et tablette
  const apiReady = getJSON(API + 'stato.php', 6000).then((d) => d.ok === true).catch(() => false);

  // Le sélecteur de langue garde la recherche ou la fiche en cours
  const syncLang = () => {
    document.querySelectorAll('.lang-switch__menu a[hreflang]:not([aria-current])').forEach((a) => {
      a.setAttribute('href', a.getAttribute('href').split('?')[0] + location.search);
    });
  };
  syncLang();

  // Valeurs « dest » du site d'origine ; on accepte aussi les anciens libellés de la maquette
  const DEST = ['tutti', 'br', 'cg', 'ar', 'ca', 'au'];
  const ALIAS = {
    '': 'tutti', al: 'tutti', tutte: 'tutti', tous: 'tutti', 'tutte le destinazioni': 'tutti', 'toutes les destinations': 'tutti',
    all: 'tutti', 'all destinations': 'tutti', todos: 'tutti', todas: 'tutti', 'todos los destinos': 'tutti', 'todos os destinos': 'tutti',
    us: 'cg', usa: 'cg', 'stati uniti': 'cg', 'etats-unis': 'cg', 'united states': 'cg', 'estados unidos': 'cg', eua: 'cg', 'ee. uu.': 'cg',
    brasile: 'br', bresil: 'br', brazil: 'br', brasil: 'br',
    argentina: 'ar', argentine: 'ar', canada: 'ca', australia: 'au', australie: 'au',
  };
  const normDest = (v) => { const t = norm(v); return DEST.includes(t) ? t : (ALIAS[t] || 'tutti'); };

  // ===============================================================
  // Recherche (ricerca.html)
  // ===============================================================
  if (res) {
    const form = document.querySelector('.page-top .search');
    const inCog = document.getElementById('r-cognome');
    const inNome = document.getElementById('r-nome');
    const sel = document.getElementById('r-dest');
    const intro = document.getElementById('archive-intro');
    const head = res.querySelector('.results__head');
    const demoTag = document.getElementById('res-demo');
    const titleEl = document.getElementById('res-title');
    const countEl = document.getElementById('res-count');
    const status = document.getElementById('res-status');
    const live = document.getElementById('res-live');
    const table = res.querySelector('.esito-wrap');
    const tbody = res.querySelector('.esito tbody');
    const pager = res.querySelector('.pager');
    const baseTitle = document.title;
    const pageTop = form && form.closest('.page-top');
    const exampleTitle = titleEl.textContent;
    titleEl.tabIndex = -1;

    // Téléphone : après une recherche, le formulaire se replie en une ligne (nom, destination, « Modifica »)
    // pour que les résultats soient visibles tout de suite. L'affichage est réglé dans m-ricerca.css.
    const recap = el('button', 'recap');
    recap.type = 'button';
    const recapWho = el('strong');
    const recapDest = el('small');
    const recapText = el('span', 'recap__text');
    recapText.append(recapWho, recapDest);
    recap.append(recapText, el('span', 'recap__edit', T.edit));
    if (form) {
      form.before(recap);
      form.addEventListener('focusin', () => pageTop.classList.remove('is-recap'));
    }
    const openForm = () => {
      if (pageTop) pageTop.classList.remove('is-recap');
      inCog.focus();
    };
    recap.addEventListener('click', openForm);
    const closeForm = (q) => {
      if (!form) return;
      recapWho.textContent = who(q);
      const lab = form.querySelector('label[id], label[for="r-dest"]');
      recapDest.textContent = [lab && lab.textContent, sel && sel.options[sel.selectedIndex].textContent].filter(Boolean).join(lg === 'fr' ? ' : ' : ': ');
      if (mqTouch.matches && form.contains(document.activeElement)) document.activeElement.blur(); // referme le clavier
      if (!form.contains(document.activeElement)) pageTop.classList.add('is-recap');
    };

    // Tableau affiché en grille ou en blocs sur petit écran : on redit les rôles aux lecteurs d'écran
    const setRoles = () => {
      const tb = table.querySelector('table');
      tb.setAttribute('role', 'table');
      tb.querySelectorAll('thead, tbody').forEach((n) => n.setAttribute('role', 'rowgroup'));
      tb.querySelectorAll('tr').forEach((n) => n.setAttribute('role', 'row'));
      tb.querySelectorAll('th').forEach((n) => n.setAttribute('role', 'columnheader'));
      tb.querySelectorAll('td').forEach((n) => n.setAttribute('role', 'cell'));
    };
    setRoles();

    // Retour depuis une fiche : on retrouve la ligne qu'on avait ouverte
    const nav0 = performance.getEntriesByType('navigation')[0];
    let returning = /\/scheda\.html/.test(document.referrer) || !!(nav0 && nav0.type === 'back_forward');
    tbody.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (a) try { sessionStorage.setItem('cisei-voce', a.getAttribute('href')); } catch (err) { /* stockage indisponible */ }
    });
    const findLast = () => {
      if (!returning) return;
      returning = false;
      let href = null;
      try { href = sessionStorage.getItem('cisei-voce'); } catch (err) { /* stockage indisponible */ }
      const a = href && [...tbody.querySelectorAll('a')].find((n) => n.getAttribute('href') === href);
      if (!a) return;
      const tr = a.closest('tr');
      tr.classList.add('is-last');
      requestAnimationFrame(() => tr.scrollIntoView({ behavior: 'instant', block: 'center' }));
    };

    const readURL = () => {
      const p = new URLSearchParams(location.search);
      return {
        cognome: str(p.get('cognome')),
        nome: str(p.get('nome')),
        dest: normDest(p.get('dest')),
        pagina: Math.max(1, parseInt(p.get('pagina'), 10) || 1),
      };
    };
    const qs = (q, pagina = q.pagina) => {
      const s = new URLSearchParams({ cognome: q.cognome });
      if (q.nome) s.set('nome', q.nome);
      if (q.dest !== 'tutti') s.set('dest', q.dest);
      if (pagina > 1) s.set('pagina', String(pagina));
      return s.toString();
    };
    const fillForm = (q) => {
      if (inCog) inCog.value = q.cognome;
      if (inNome) inNome.value = q.nome;
      if (sel && sel.value !== q.dest) {
        sel.value = q.dest;
        if (sel.value !== q.dest) sel.selectedIndex = 0;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }
    };
    const who = (q) => q.cognome + (q.nome ? ' ' + q.nome : '');
    const setStatus = (text, isError) => {
      status.textContent = text || '';
      status.hidden = !text;
      status.classList.toggle('is-error', !!isError);
    };

    const q0 = readURL();
    fillForm(q0);

    // -------- Mode démo : la page statique, avec ses quatre fiches réelles d'exemple --------
    const demo = (q) => {
      const on = q.cognome.length >= 2;
      if (intro) intro.hidden = on;
      res.hidden = !on;
      if (on) {
        titleEl.textContent = exampleTitle;
        table.hidden = false;
        countEl.hidden = false;
        setStatus('');
        closeForm(q);
      }
      if (on && live) live.textContent = countEl ? countEl.textContent : '';
    };

    // -------- Mode réel --------
    let token = 0;
    let shown = false;

    const go = (q, push) => {
      if (push) history.pushState(null, '', 'ricerca.html' + (q.cognome ? '?' + qs(q) : ''));
      syncLang();
      search(q);
    };

    const pageLink = (q, p, label, rel) => {
      const a = el('a', 'pager__step', label);
      if (p) {
        a.href = 'ricerca.html?' + qs(q, p);
        a.rel = rel;
        a.addEventListener('click', (e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
          e.preventDefault();
          go({ ...q, pagina: p }, true);
          toResults();
        });
      } else a.setAttribute('aria-disabled', 'true');
      return a;
    };

    const setTitle = (q) => {
      titleEl.textContent = T.q(who(q));
      if (q.dest !== 'tutti' && T.dest[q.dest]) {
        const s = el('span', 'res-q');
        s.append(' · ', el('span', 'nw', T.dest[q.dest]));
        titleEl.append(s);
      }
    };

    // Avant la première réponse : le nom cherché et « Recherche en cours… », jamais les fiches d'exemple
    const waiting = (q) => {
      if (intro) intro.hidden = true;
      res.hidden = false;
      setTitle(q);
      table.hidden = true;
      pager.hidden = true;
      countEl.hidden = true;
      res.querySelector('.empty')?.remove();
      setStatus(T.loading);
      closeForm(q);
    };

    // Début des résultats en haut de l'écran, et le lecteur d'écran sur leur titre
    const toResults = () => {
      titleEl.focus({ preventScroll: true });
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior = calm ? 'instant' : 'smooth';
      if (!mqTouch.matches) { res.scrollIntoView({ behavior, block: 'start' }); return; }
      const bar = document.querySelector('.site-header');
      window.scrollTo({ top: res.getBoundingClientRect().top + scrollY - (bar ? bar.offsetHeight : 0) - 20, behavior });
    };

    const render = (q, d) => {
      const total = Math.max(0, parseInt(d.totale, 10) || 0);
      const pagina = Math.max(1, parseInt(d.pagina, 10) || 1);
      const per = Math.max(1, parseInt(d.per_pagina, 10) || PER);
      const pagine = Math.max(1, parseInt(d.pagine, 10) || Math.ceil(total / per) || 1);
      const rows = Array.isArray(d.risultati) ? d.risultati : [];

      if (demoTag) demoTag.remove();
      head.querySelector('.label').textContent = T.esito;
      setTitle(q);
      const sentence = total === 0 ? T.none : total === 1 ? T.one : T.many(fmt(total));
      countEl.textContent = sentence;
      if (live) live.textContent = sentence;
      document.title = T.title(who(q));

      res.querySelector('.empty')?.remove();
      if (!total) {
        table.hidden = true;
        pager.hidden = true;
        const box = el('div', 'empty');
        const links = el('div', 'empty__links');
        if (q.nome || q.dest !== 'tutti') {
          const only = { cognome: q.cognome, nome: '', dest: 'tutti', pagina: 1 };
          const a = el('a', 'btn btn--primary', T.only(q.cognome));
          a.href = 'ricerca.html?' + qs(only);
          a.addEventListener('click', (e) => { e.preventDefault(); fillForm(only); go(only, true); });
          links.append(a);
        }
        const again = el('a', 'link', T.newSearch);
        again.href = '#r-cognome';
        again.addEventListener('click', (e) => { e.preventDefault(); openForm(); inCog.select(); });
        links.append(again);
        box.append(el('p', null, T.none), links);
        countEl.hidden = true;
        table.before(box);
        return;
      }
      countEl.hidden = false;

      // Tableau : N. | Nominativo | Età | Data viaggio | Luogo registrazione | Scheda
      const from = (pagina - 1) * per;
      const frag = document.createDocumentFragment();
      rows.forEach((r, i) => {
        const tr = el('tr');
        const cog = str(r.cognome).toUpperCase();
        const nom = str(r.nome).toUpperCase();
        const n = el('td', 'esito__n tabular', from + i + 1);
        const name = el('td', 'esito__nome');
        name.append(el('span', 'esito__cog', cog));
        if (nom) name.append(' ', nom);
        const eta = el('td', 'esito__eta tabular', str(r.eta));
        eta.dataset.label = T.age;
        const data = el('td', 'esito__data tabular', str(r.data_viaggio));
        const luogo = el('td', 'esito__luogo', str(r.luogo_registrazione));
        const go2 = el('td', 'esito__go');
        if (r.fonte && r.src_id != null) {
          const a = el('a');
          a.href = 'scheda.html?' + new URLSearchParams({ fonte: str(r.fonte), id: str(r.src_id) });
          a.setAttribute('aria-label', T.open(`${cog} ${nom}`.trim()));
          a.append(icon('i-arrow'));
          go2.append(a);
        }
        tr.append(n, name, eta, data, luogo, go2);
        frag.append(tr);
      });
      tbody.replaceChildren(frag);
      setRoles();
      table.hidden = false;

      // Pagination : 15 par page, « Precedenti / Successivi » comme l'original
      if (pagine > 1) {
        pager.hidden = false;
        pager.querySelector('p').textContent = T.range(fmt(from + 1), fmt(from + rows.length), fmt(total));
        const nav = pager.querySelector('nav');
        nav.setAttribute('aria-label', T.pages);
        nav.replaceChildren(
          pageLink(q, pagina > 1 ? pagina - 1 : 0, T.prev, 'prev'),
          el('span', 'pager__where', T.page(pagina, pagine)),
          pageLink(q, pagina < pagine ? pagina + 1 : 0, T.next, 'next'),
        );
      } else pager.hidden = true;

      try { sessionStorage.setItem('cisei-res', JSON.stringify({ back: '?' + qs({ ...q, pagina }), q: q.cognome })); } catch (e) { /* stockage indisponible */ }
    };

    const search = async (q) => {
      const mine = ++token;
      if (q.cognome.length < 2) {
        res.hidden = true;
        if (intro) intro.hidden = false;
        if (pageTop) pageTop.classList.remove('is-recap');
        document.title = baseTitle;
        return;
      }
      res.querySelector('.res-retry')?.remove();
      res.setAttribute('aria-busy', 'true');
      res.classList.toggle('is-loading', shown);
      if (shown) {
        if (intro) intro.hidden = true;
        res.hidden = false;
        setStatus(T.loading);
        closeForm(q);
      } else waiting(q);
      try {
        const d = await getJSON(API + 'recherche.php?' + new URLSearchParams({
          cognome: q.cognome, nome: q.nome, dest: q.dest, pagina: String(q.pagina), lang: LANG,
        }));
        if (mine !== token) return;
        if (d.ok !== true) throw new Error(str(d.errore));
        setStatus('');
        render(q, d);
        shown = true;
        findLast();
      } catch (err) {
        if (mine !== token) return;
        if (demoTag) demoTag.remove();
        head.querySelector('.label').textContent = T.esito;
        setTitle(q);
        shown = false;
        countEl.hidden = true;
        table.hidden = true;
        pager.hidden = true;
        res.querySelector('.empty')?.remove();
        setStatus(err && err.message && !/^(HTTP|json|Failed|NetworkError|Load failed|The )/i.test(err.message) && err.name !== 'AbortError' ? err.message : T.error, true);
        // relancer la même recherche : bouton au libellé du formulaire (« Cerca »)
        const again = el('button', 'btn btn--primary res-retry', form ? form.querySelector('[type="submit"]').textContent.trim() : T.newSearch);
        again.type = 'button';
        again.addEventListener('click', () => search(q));
        status.after(again);
      } finally {
        if (mine === token) { res.removeAttribute('aria-busy'); res.classList.remove('is-loading'); }
      }
    };

    if (q0.cognome.length >= 2) waiting(q0);
    apiReady.then((ok) => {
      if (!ok) { demo(q0); return; }
      res.classList.add('is-live');
      if (form) {
        // phase de capture : passe avant le gestionnaire générique de menu.js (qui enverrait sans paramètres)
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          e.stopImmediatePropagation();
          const q = { cognome: str(inCog.value), nome: str(inNome && inNome.value), dest: normDest(sel && sel.value), pagina: 1 };
          go(q, true);
          if (q.cognome.length >= 2 && mqTouch.matches) {
            titleEl.focus({ preventScroll: true });
            window.scrollTo({ top: 0, behavior: 'instant' });
          }
        }, true);
      }
      window.addEventListener('popstate', () => { const q = readURL(); fillForm(q); syncLang(); search(q); });
      search(q0);
    });
  }

  // ===============================================================
  // Fiche (scheda.html)
  // ===============================================================
  if (record) {
    const main = document.getElementById('record-main');
    const status = document.getElementById('record-status');
    const p = new URLSearchParams(location.search);
    const fonte = str(p.get('fonte')).toLowerCase();
    const id = str(p.get('id'));
    // la fiche statique de démo : BRA, Venerio Tirabassi (src_id = r_ID de l'original)
    const STATIC = { fonte: 'bra', ids: ['516278'] };
    const isStatic = fonte === STATIC.fonte && STATIC.ids.includes(id);
    const asked = /^[a-z0-9]{1,8}$/.test(fonte) && /^\d{1,9}$/.test(id);

    const markEmpty = () => record.querySelectorAll('.data dd').forEach((dd) => {
      const t = dd.textContent.trim().toLowerCase();
      dd.classList.toggle('is-empty', t === '' || t === 'nd' || t === 'n.d.');
    });
    const setStatus = (text, isError) => {
      if (!status) return;
      status.textContent = text || '';
      status.hidden = !text;
      status.classList.toggle('is-error', !!isError);
    };
    // lien de retour : la recherche telle qu'on l'a laissée
    const setBack = (cognome) => {
      const back = document.querySelector('.record-top .crumbs a');
      if (!back) return;
      let st = null;
      try { st = JSON.parse(sessionStorage.getItem('cisei-res') || 'null'); } catch (e) { /* stockage indisponible */ }
      const q = (st && st.q) || cognome;
      if (!q) return;
      back.href = 'ricerca.html' + (st && st.back ? st.back : '?' + new URLSearchParams({ cognome: q }));
      back.lastChild.textContent = T.back(q);
      // le même retour au pied de la fiche (téléphone et tablette, voir m-ricerca.css)
      const foot = document.querySelector('.record-next .wrap');
      if (!foot) return;
      let b = foot.querySelector('.record-next__back');
      if (!b) { b = el('a', 'record-next__back'); foot.prepend(b); }
      b.href = back.href;
      b.replaceChildren(icon('i-back', 'icon icon--sm'), T.back(q).trim());
    };
    markEmpty();
    setBack('');
    // étiquette « Scheda di esempio » et son séparateur dans le fil d'Ariane
    const dropDemo = () => {
      const tag = document.getElementById('record-demo');
      if (!tag) return;
      const sep = tag.previousElementSibling;
      if (sep && sep.getAttribute('aria-hidden') === 'true') sep.remove();
      tag.remove();
    };

    const renderFiche = (d) => {
      // « nd » / « n.d. » = non disponible dans le registre : on ne l'affiche pas dans le nom
      const absent = (v) => /^(n\.?\s?d\.?|n\/d|\?+|-+)$/i.test(v);
      const cognome = str(d.titolo && d.titolo.cognome);
      const nome = str(d.titolo && d.titolo.nome);
      const full = titleCase([nome, cognome].filter((v) => v && !absent(v)).join(' '));
      const f = d.fonte || {};

      dropDemo();
      document.title = T.ficheTitle(full);
      const t = document.querySelector('.record-title');
      t.querySelector('h1').textContent = full;
      t.querySelector('p').textContent = [str(f.luogo_registrazione), str(f.periodo)].filter(Boolean).join(' · ');

      // sections : titre, puis libellés et valeurs tels que l'API les donne
      const keep = main.querySelector('.record__fix');
      const frag = document.createDocumentFragment();
      (Array.isArray(d.sezioni) ? d.sezioni : []).forEach((s) => {
        const campi = Array.isArray(s.campi) ? s.campi : [];
        if (!campi.length) return;
        if (str(s.titolo)) frag.append(el('h2', null, str(s.titolo)));
        const dl = el('dl', 'data');
        campi.forEach((c) => {
          const row = el('div');
          row.append(el('dt', null, str(c.etichetta)), el('dd', null, str(c.valore)));
          dl.append(row);
        });
        frag.append(dl);
      });

      // gruppo familiare, s'il existe
      const fam = Array.isArray(d.famiglia) ? d.famiglia : [];
      if (fam.length) {
        frag.append(el('h2', null, T.family));
        const ul = el('ul', 'famiglia');
        fam.forEach((m) => {
          const li = el('li');
          const label = `${str(m.cognome).toUpperCase()} ${str(m.nome).toUpperCase()}`.trim();
          const same = str(m.fonte) === str(f.code) && str(m.src_id) === id;
          let nameEl;
          if (m.fonte && m.src_id != null && !same) {
            nameEl = el('a', 'famiglia__nome', label);
            nameEl.href = 'scheda.html?' + new URLSearchParams({ fonte: str(m.fonte), id: str(m.src_id) });
          } else {
            nameEl = el('strong', 'famiglia__nome', label);
            if (same) nameEl.setAttribute('aria-current', 'page');
          }
          const meta = [str(m.parentela), str(m.eta) ? T.years(str(m.eta)) : ''].filter(Boolean).join(' · ');
          li.append(nameEl);
          if (meta) li.append(el('span', 'famiglia__meta', meta));
          ul.append(li);
        });
        frag.append(ul);
      }
      main.replaceChildren(frag);
      if (keep) main.append(keep);
      if (status) main.prepend(status);
      markEmpty();

      // mention de la source
      const cite = document.querySelector('.aside .cite');
      if (cite) {
        // « Fonte: … » : le mot est déjà dans l'intitulé du bloc
        const src = (str(f.fonte) || [str(f.nome), str(f.luogo_registrazione), str(f.periodo)].filter(Boolean).join(', '))
          .replace(/^(fonte|source|fuente)\s*:?\s*/i, '');
        cite.replaceChildren(el('strong', null, T.source), el('p', null, src));
        // description d'archive (titre, puis libellés et valeurs) si l'API la donne
        const arch = d.archivio && typeof d.archivio === 'object' ? d.archivio : null;
        const voci = arch && Array.isArray(arch.voci) ? arch.voci.filter((v) => str(v.valore)) : [];
        if (arch && (str(arch.titolo) || voci.length)) {
          const dl = el('dl', 'cite__desc');
          if (str(arch.titolo)) dl.append(el('dt', 'cite__desc-title', str(arch.titolo)));
          voci.forEach((v) => dl.append(el('dt', null, str(v.etichetta)), el('dd', null, str(v.valore))));
          cite.append(dl);
        }
      }
      setBack(cognome);
    };

    // le titre aussi est masqué : c'est encore celui de la fiche d'exemple
    const top = document.querySelector('.record-top');
    const setLoading = (on) => [record, top].forEach((n) => n && n.classList.toggle('is-loading', on));
    if (asked && !isStatic) {
      // une autre fiche que l'exemple : on la masque le temps de savoir si l'API répond
      setLoading(true);
      setStatus(T.ficheLoading);
    }
    apiReady.then(async (ok) => {
      if (!asked) { setLoading(false); setStatus(''); return; }
      if (!ok) {
        setLoading(false);
        setStatus(isStatic ? '' : T.ficheDemo);
        return;
      }
      setLoading(true);
      record.setAttribute('aria-busy', 'true');
      setStatus(T.ficheLoading);
      try {
        const d = await getJSON(API + 'scheda.php?' + new URLSearchParams({ fonte, id, lang: LANG }));
        if (d.ok !== true) throw new Error(str(d.errore));
        setStatus('');
        renderFiche(d);
      } catch (err) {
        dropDemo();
        const t = document.querySelector('.record-title');
        t.querySelector('h1').textContent = T.ficheError;
        t.querySelector('p').textContent = '';
        main.replaceChildren(...[status].filter(Boolean));
        const cite = document.querySelector('.aside .cite');
        if (cite) cite.remove();
        const msg = err && err.message && !/^(HTTP|json|Failed|NetworkError|Load failed|The )/i.test(err.message) && err.name !== 'AbortError' ? err.message : '';
        setStatus(msg, true); // sans détail, le titre suffit
        record.hidden = !msg;
        // pas de recherche en mémoire : le retour ne doit pas mener à la fiche d'exemple
        let kept = null;
        try { kept = sessionStorage.getItem('cisei-res'); } catch (e) { /* stockage indisponible */ }
        const back = document.querySelector('.record-top .crumbs a');
        if (!kept && back) { back.href = 'ricerca.html'; back.lastChild.textContent = ' ' + T.newSearch; }
      } finally {
        setLoading(false);
        record.removeAttribute('aria-busy');
      }
    });
  }
})();

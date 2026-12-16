// Interactions de la maquette CISEI
(() => {
  // En-tête : fond plein après le défilement
  const header = document.querySelector('.site-header');
  if (header && !header.classList.contains('site-header--solid')) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Barre de progression de lecture (page récit)
  const progress = document.querySelector('.progress');
  const article = document.querySelector('.article');
  if (progress && article) {
    const update = () => {
      const r = article.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      progress.style.transform = `scaleX(${ratio})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  // Boutons qui ouvrent / ferment un panneau (menu mobile, filtres)
  // Sur téléphone : voile sombre derrière le panneau, page bloquée, fermeture au toucher du voile ou avec Échap
  const mqMobile = window.matchMedia('(max-width: 860px)');
  const scrim = document.createElement('div');
  scrim.className = 'scrim';
  document.body.appendChild(scrim);
  const panels = [];
  const syncScrim = () => {
    const anyOpen = panels.some((p) => p.target.classList.contains('is-open'));
    scrim.classList.toggle('is-on', anyOpen && mqMobile.matches);
    document.body.classList.toggle('is-locked', anyOpen && mqMobile.matches);
  };
  const setPanel = (p, open) => {
    p.target.classList.toggle('is-open', open);
    p.btn.setAttribute('aria-expanded', String(open));
    const label = p.btn.querySelector('[data-label-open]');
    if (label) label.textContent = open ? label.dataset.labelClose : label.dataset.labelOpen;
    const use = p.btn.querySelector('use[data-toggle]');
    if (use) use.setAttribute('href', open ? '#i-close' : '#i-menu');
    syncScrim();
  };
  document.querySelectorAll('.menu-btn, .filters-toggle').forEach((btn) => {
    const target = document.getElementById(btn.getAttribute('aria-controls'));
    if (!target) return;
    const p = { btn, target };
    panels.push(p);
    btn.addEventListener('click', () => setPanel(p, !target.classList.contains('is-open')));
  });
  const closePanels = () => panels.forEach((p) => p.target.classList.contains('is-open') && setPanel(p, false));
  scrim.addEventListener('click', closePanels);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePanels(); });
  mqMobile.addEventListener('change', syncScrim);

  // Apparition douce des blocs au défilement (le contenu reste visible si le script échoue)
  const items = document.querySelectorAll('[data-reveal]');
  const showAll = () => items.forEach((el) => el.classList.add('is-visible'));
  if ('IntersectionObserver' in window && items.length) {
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { threshold: 0.01 });
    items.forEach((el) => io.observe(el));
    setTimeout(showAll, 2500);
  }

  // Formulaires : pas d'envoi réel dans la maquette, on suit seulement le lien de destination
  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const target = form.getAttribute('action');
      if (target) window.location.href = target;
    });
  });

  // Copier la citation (fiche)
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = document.getElementById(btn.dataset.copy)?.textContent.trim();
      if (!text) return;
      try { await navigator.clipboard.writeText(text); } catch (e) { /* maquette */ }
      const old = btn.lastChild.textContent;
      btn.lastChild.textContent = ' ' + (btn.dataset.copied || 'Copiato');
      setTimeout(() => { btn.lastChild.textContent = old; }, 1800);
    });
  });

  // Menus déroulants personnalisés (remplacent l'affichage natif des <select>)
  const chevron = '<svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const tick = '<svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
  let uid = 0;
  document.querySelectorAll('.search select, .sort select, .field select').forEach((select) => {
    const id = 'cs' + (++uid);
    const wrap = document.createElement('div');
    wrap.className = 'cselect';
    select.parentNode.insertBefore(wrap, select);
    wrap.appendChild(select);
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    const label = select.id ? document.querySelector('label[for="' + select.id + '"]') : null;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cselect__btn';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', id);
    if (label) { label.id = label.id || id + '-label'; label.htmlFor = ''; btn.setAttribute('aria-labelledby', label.id + ' ' + id + '-value'); label.addEventListener('click', () => (mqMobile.matches ? select : btn).focus()); }
    const list = document.createElement('ul');
    list.className = 'cselect__list';
    list.id = id;
    list.setAttribute('role', 'listbox');
    list.tabIndex = -1;
    const opts = [...select.options].map((o, i) => {
      const li = document.createElement('li');
      li.className = 'cselect__opt';
      li.setAttribute('role', 'option');
      li.id = id + '-' + i;
      li.innerHTML = '<span>' + o.textContent + '</span>' + tick;
      li.addEventListener('click', () => { choose(i); close(); btn.focus(); });
      li.addEventListener('mousemove', () => setActive(i));
      list.appendChild(li);
      return li;
    });
    wrap.appendChild(btn);
    wrap.appendChild(list);
    let active = select.selectedIndex;
    const render = () => {
      btn.innerHTML = '<span id="' + id + '-value">' + select.options[select.selectedIndex].textContent + '</span>' + chevron;
      opts.forEach((li, i) => li.setAttribute('aria-selected', String(i === select.selectedIndex)));
    };
    const setActive = (i) => { active = i; opts.forEach((li, j) => li.classList.toggle('is-active', j === i)); list.setAttribute('aria-activedescendant', opts[i].id); };
    const choose = (i) => { select.selectedIndex = i; select.dispatchEvent(new Event('change', { bubbles: true })); render(); };
    const open = () => {
      document.querySelectorAll('.cselect.is-open').forEach((w) => w !== wrap && w.dispatchEvent(new Event('cselect:close')));
      const r = btn.getBoundingClientRect();
      wrap.classList.toggle('is-up', window.innerHeight - r.bottom < list.offsetHeight + 40 && r.top > list.offsetHeight + 40);
      wrap.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); setActive(select.selectedIndex); list.focus({ preventScroll: true });
    };
    const close = () => { wrap.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); };
    wrap.addEventListener('cselect:close', close);
    btn.addEventListener('click', () => (wrap.classList.contains('is-open') ? close() : open()));
    btn.addEventListener('keydown', (e) => { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); open(); } });
    list.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(Math.min(opts.length - 1, active + 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(Math.max(0, active - 1)); }
      else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
      else if (e.key === 'End') { e.preventDefault(); setActive(opts.length - 1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(active); close(); btn.focus(); }
      else if (e.key === 'Escape' || e.key === 'Tab') { close(); btn.focus(); }
    });
    document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) close(); });
    // Sur téléphone, le vrai <select> recouvre le bouton : c'est le sélecteur du système qui s'ouvre
    select.addEventListener('change', render);
    const syncNative = () => {
      const m = mqMobile.matches;
      select.tabIndex = m ? 0 : -1;
      if (m) select.removeAttribute('aria-hidden'); else select.setAttribute('aria-hidden', 'true');
      btn.tabIndex = m ? -1 : 0;
      if (m) btn.setAttribute('aria-hidden', 'true'); else btn.removeAttribute('aria-hidden');
      if (label && select.id) label.htmlFor = m ? select.id : '';
      if (m) close();
    };
    syncNative();
    mqMobile.addEventListener('change', syncNative);
    render();
  });

  // Sélecteur de langue : menu déroulant avec drapeaux
  document.querySelectorAll('.lang-switch').forEach((sw) => {
    const btn = sw.querySelector('.lang-switch__btn');
    const items = [...sw.querySelectorAll('.lang-switch__menu a')];
    const setOpen = (open) => {
      sw.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (open) (sw.querySelector('[aria-current]') || items[0]).focus({ preventScroll: true });
    };
    btn.addEventListener('click', (e) => { e.stopPropagation(); setOpen(!sw.classList.contains('is-open')); });
    sw.addEventListener('keydown', (e) => {
      const i = items.indexOf(document.activeElement);
      if (e.key === 'Escape') { setOpen(false); btn.focus(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); if (!sw.classList.contains('is-open')) setOpen(true); else items[Math.min(items.length - 1, i + 1)].focus(); }
      else if (e.key === 'ArrowUp' && i > -1) { e.preventDefault(); items[Math.max(0, i - 1)].focus(); }
    });
    document.addEventListener('click', (e) => { if (!sw.contains(e.target)) setOpen(false); });
  });

  // En-tête : se masque en descendant, réapparaît en remontant
  if (header) {
    let last = window.scrollY;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const nav = document.getElementById('nav');
      const menuOpen = (nav && nav.classList.contains('is-open')) || document.querySelector('.lang-switch.is-open');
      header.classList.toggle('is-hidden', !menuOpen && y > 400 && y > last + 4);
      if (y < last - 4 || y < 400) header.classList.remove('is-hidden');
      document.body.classList.toggle('header-hidden', header.classList.contains('is-hidden'));
      last = y;
    }, { passive: true });
  }

  // Sous-menu de page : met en évidence la section visible
  const subLinks = [...document.querySelectorAll('.subnav a[href^="#"]')];
  if (subLinks.length) {
    const secs = subLinks.map((a) => [document.getElementById(a.getAttribute('href').slice(1)), a]).filter(([sec]) => sec);
    let current = null, ticking = false;
    const spy = () => {
      ticking = false;
      const line = window.innerHeight * 0.4;
      let hit = secs[0];
      secs.forEach((pair) => { if (pair[0].getBoundingClientRect().top <= line) hit = pair; });
      const a = hit && hit[1];
      if (!a || a === current) return;
      current = a;
      subLinks.forEach((l) => l.classList.toggle('is-active', l === a));
      if (!mqMobile.matches) {
        const ul = a.closest('ul');
        const r = a.getBoundingClientRect(), ur = ul.getBoundingClientRect();
        ul.scrollBy({ left: r.left - ur.left - (ur.width - r.width) / 2, behavior: 'smooth' });
      }
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(spy, 50));
    spy();
  }

  // Bouton « retour en haut »
  const toTop = document.createElement('button');
  toTop.className = 'to-top';
  toTop.type = 'button';
  toTop.setAttribute('aria-label', document.documentElement.lang === 'fr' ? 'Revenir en haut de la page' : 'Torna in cima alla pagina');
  toTop.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  document.body.appendChild(toTop);
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (!mqMobile.matches) toTop.classList.toggle('is-visible', y > 900);
    else if (y <= 1200 || y > lastY + 2) toTop.classList.remove('is-visible');
    else if (y < lastY - 2) toTop.classList.add('is-visible');
    lastY = y;
  }, { passive: true });

  // Défilement doux vers les ancres de la page
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.style.scrollBehavior = 'smooth';

  // Photos : apparition en fondu une fois chargées
  document.querySelectorAll('.photo img').forEach((img) => {
    if (img.complete) return;
    img.classList.add('is-loading');
    img.addEventListener('load', () => img.classList.remove('is-loading'), { once: true });
    img.addEventListener('error', () => img.classList.remove('is-loading'), { once: true });
  });

  // Partager : feuille de partage du système, sinon copie du lien
  document.querySelectorAll('[data-share]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const fr = document.documentElement.lang === 'fr';
      try {
        if (navigator.share) { await navigator.share({ title: document.title, url: location.href }); return; }
        await navigator.clipboard.writeText(location.href);
      } catch (e) { /* refus ou indisponible */ }
      const label = btn.lastChild;
      const old = label.textContent;
      label.textContent = fr ? ' Lien copié' : ' Link copiato';
      setTimeout(() => { label.textContent = old; }, 1800);
    });
  });

  // Sélecteur de langue : barre du haut sur ordinateur, à côté du bouton menu sur mobile
  const langSw = document.querySelector('.lang-switch');
  const utilNav = document.querySelector('.utility nav');
  const menuBtn = document.querySelector('.bar .menu-btn');
  if (langSw && utilNav && menuBtn) {
    const mq = window.matchMedia('(max-width: 860px)');
    const place = () => { if (mq.matches) menuBtn.before(langSw); else utilNav.appendChild(langSw); };
    place();
    mq.addEventListener('change', place);
  }

  // Langue du navigateur : redirection à la première visite de l'accueil,
  // sinon proposition discrète. Le choix du visiteur est retenu.
  const KEY = 'cisei-lang';
  const OFFER = {
    it: { text: 'Questo sito è disponibile anche in italiano.', go: "Passa all'italiano", no: 'No, grazie' },
    fr: { text: 'Ce site existe aussi en français.', go: 'Passer en français', no: 'Non merci' },
  };
  const store = (l) => { try { localStorage.setItem(KEY, l); } catch (e) { /* stockage indisponible */ } };
  const stored = () => { try { return localStorage.getItem(KEY); } catch (e) { return 'x'; } };
  document.querySelectorAll('.lang-switch__menu a[hreflang]').forEach((a) => {
    a.addEventListener('click', () => store(a.getAttribute('hreflang')));
  });
  const detectLang = (langs) => {
    if (!langSw || stored()) return;
    const current = document.documentElement.lang;
    const links = {};
    langSw.querySelectorAll('.lang-switch__menu a[hreflang]').forEach((a) => { links[a.getAttribute('hreflang')] = a; });
    const wanted = (langs || []).map((l) => String(l).slice(0, 2).toLowerCase()).find((l) => links[l]);
    if (!wanted || wanted === current) return;
    const target = links[wanted].href;
    const isHome = /\/(index\.html)?$/.test(location.pathname);
    if (isHome) { store(wanted); location.replace(target); return; }
    const t = OFFER[wanted];
    if (!t) return;
    const box = document.createElement('div');
    box.className = 'lang-offer';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', t.text);
    box.lang = wanted;
    box.innerHTML = `<span class="flag flag--${wanted}" aria-hidden="true"></span><p>${t.text}</p><a class="btn btn--primary btn--sm" href="${target}">${t.go}</a><button type="button" class="lang-offer__close">${t.no}</button>`;
    box.querySelector('a').addEventListener('click', () => store(wanted));
    box.querySelector('button').addEventListener('click', () => { store(current); box.classList.remove('is-visible'); setTimeout(() => box.remove(), 400); });
    document.body.appendChild(box);
    requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('is-visible')));
  };
  window.ciseiDetectLang = detectLang; // permet de tester avec d'autres langues
  detectLang(navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]);

  const isFr = document.documentElement.lang === 'fr';

  // Pied de page : rubriques repliables sur mobile
  document.querySelectorAll('.footer-main > div > h3').forEach((h) => {
    const col = h.parentElement;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'footer-toggle';
    b.setAttribute('aria-expanded', 'false');
    b.textContent = h.textContent;
    h.textContent = '';
    h.appendChild(b);
    b.addEventListener('click', () => b.setAttribute('aria-expanded', String(col.classList.toggle('is-open'))));
  });

  // Activités : sur téléphone, une ligne repliable par année (« 2017 · 5 »), la plus récente ouverte
  document.querySelectorAll('.year-head').forEach((h, i, all) => {
    const list = h.nextElementSibling;
    if (all.length < 2 || !list || !list.matches('.timeline')) return;
    const n = list.children.length;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'year-toggle';
    b.innerHTML = `<span>${h.textContent}</span><span class="year-toggle__count">${n} ${isFr ? (n > 1 ? 'événements' : 'événement') : (n > 1 ? 'eventi' : 'evento')}</span>`;
    h.textContent = '';
    h.appendChild(b);
    h.classList.add('is-foldable');
    const open = i === 0;
    h.classList.toggle('is-open', open);
    b.setAttribute('aria-expanded', String(open));
    b.addEventListener('click', () => b.setAttribute('aria-expanded', String(h.classList.toggle('is-open'))));
  });

  // Organes et partenaires : sur téléphone, rubriques repliables avec le nombre de membres
  document.querySelectorAll('#organi .group, #partner .group').forEach((g) => {
    const items = g.querySelectorAll('.logo-card, .person').length;
    if (!items) return;
    const title = [g.querySelector(':scope > h3'), g.querySelector(':scope > p')].filter(Boolean).map((e) => e.textContent.trim()).join(' · ');
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'group__toggle';
    b.setAttribute('aria-expanded', 'false');
    b.innerHTML = `<strong>${title}</strong><span>${items}</span>`;
    g.prepend(b);
    g.classList.add('is-foldable');
    b.addEventListener('click', () => b.setAttribute('aria-expanded', String(g.classList.toggle('is-open'))));
  });

  // Cartes de formules : toute la carte est cliquable (même destination que son bouton)
  document.querySelectorAll('.tier').forEach(card => {
    const link = card.querySelector('a[href]');
    if (link) card.addEventListener('click', e => { if (!e.target.closest('a')) link.click(); });
  });

  const T = isFr
    ? { search: 'Rechercher un ancêtre', other: 'Version italienne', edit: 'Modifier', all: 'Tous', show: (n) => `Voir les ${n} résultats`, close: 'Fermer les filtres', total: 'Total', months: '12 mois', required: 'Champ obligatoire', email: 'Adresse e-mail non valide', consent: 'Merci d’accepter la politique de confidentialité', confirm: 'Confirmer l’adhésion', done: 'Adhésion enregistrée (maquette)' }
    : { search: 'Cerca un antenato', other: 'Versione francese', edit: 'Modifica', all: 'Tutti', show: (n) => `Mostra ${n} risultati`, close: 'Chiudi i filtri', total: 'Totale', months: '12 mesi', required: 'Campo obbligatorio', email: 'Indirizzo email non valido', consent: 'Accetta l’informativa sulla privacy per continuare', confirm: "Conferma l'adesione", done: 'Adesione registrata (maquette)' };
  const svg = (id, cls = 'icon icon--sm') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  // Menu mobile : « Cerca un antenato » en premier, liens de service à la fin
  const navEl = document.getElementById('nav');
  if (navEl) {
    const archive = navEl.querySelector('a[href$="ricerca.html"]');
    if (archive) {
      const s = document.createElement('a');
      s.className = 'nav__search';
      s.href = archive.getAttribute('href');
      s.innerHTML = svg('search') + T.search;
      navEl.prepend(s);
    }
    const util = document.querySelector('.utility nav');
    if (util) {
      const extra = document.createElement('div');
      extra.className = 'nav__extra';
      util.querySelectorAll(':scope > a').forEach((a) => {
        if (navEl.querySelector(`:scope > a[href="${a.getAttribute('href')}"]`)) return;
        extra.appendChild(a.cloneNode(true));
      });
      if (extra.children.length) navEl.appendChild(extra);
    }
  }

  // Langue sur téléphone : un lien direct vers l'autre version
  if (langSw && menuBtn) {
    const other = langSw.querySelector('.lang-switch__menu a[hreflang]:not([aria-current])');
    if (other) {
      const code = other.getAttribute('hreflang');
      const d = document.createElement('a');
      d.className = 'lang-direct';
      d.href = other.getAttribute('href');
      d.hreflang = code;
      d.lang = code;
      d.setAttribute('aria-label', T.other);
      d.innerHTML = `<span class="flag flag--${code}" aria-hidden="true"></span>${code.toUpperCase()}`;
      d.addEventListener('click', () => store(code));
      menuBtn.before(d);
    }
  }

  // Sous-menu de page sur téléphone : bouton « In questa pagina » qui déplie la liste des sections
  document.querySelectorAll('.subnav').forEach((sub) => {
    const ul = sub.querySelector('ul');
    if (!ul) return;
    const t = document.createElement('button');
    t.type = 'button';
    t.className = 'subnav__toggle';
    t.setAttribute('aria-expanded', 'false');
    const first = ul.querySelector('a');
    t.innerHTML = `<small>${isFr ? 'Dans cette page' : 'In questa pagina'}</small><strong class="subnav__current">${first ? first.textContent : ''}</strong>`;
    ul.before(t);
    const set = (open) => { sub.classList.toggle('is-open', open); t.setAttribute('aria-expanded', String(open)); };
    t.addEventListener('click', () => set(!sub.classList.contains('is-open')));
    ul.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('click', (e) => { if (!sub.contains(e.target)) set(false); });
    new MutationObserver(() => { const a = ul.querySelector('a.is-active'); if (a) t.querySelector('strong').textContent = a.textContent; }).observe(ul, { subtree: true, attributes: true, attributeFilter: ['class'] });
  });

  // Sous-menu de page : un dégradé signale les liens cachés à droite
  document.querySelectorAll('.subnav ul').forEach((ul) => {
    const sub = ul.closest('.subnav');
    const upd = () => sub.classList.toggle('has-more', ul.scrollWidth - ul.clientWidth - ul.scrollLeft > 8);
    ul.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    upd();
  });

  // Archivio : sur téléphone, la recherche se replie en une ligne de résumé
  const filters = document.getElementById('filters');
  const topSearch = document.querySelector('.page-top .search');
  if (topSearch && filters) {
    const pageTop = topSearch.closest('.page-top');
    const sum = document.createElement('button');
    sum.type = 'button';
    sum.className = 'search-summary';
    const fill = () => {
      const inputs = [...topSearch.querySelectorAll('input')].map((i) => i.value.trim()).filter(Boolean);
      const selects = [...topSearch.querySelectorAll('select')].map((x) => x.options[x.selectedIndex].textContent);
      sum.innerHTML = svg('search', 'icon') + `<span class="search-summary__text"><strong>${inputs.join(' ') || T.all}</strong><small>${selects.join(' · ')}</small></span><span class="search-summary__edit">${T.edit}</span>`;
    };
    fill();
    topSearch.addEventListener('change', fill);
    topSearch.before(sum);
    pageTop.classList.add('is-collapsed');
    sum.addEventListener('click', () => { pageTop.classList.remove('is-collapsed'); topSearch.querySelector('input')?.focus(); });

    // Filtres : bouton de fermeture et bouton « Mostra N risultati » en bas du panneau
    const n = (document.getElementById('res-title')?.textContent.match(/\d+/) || [''])[0];
    const head = filters.querySelector('.filters__head');
    const fp = panels.find((p) => p.target === filters);
    if (head && fp) {
      const x = document.createElement('button');
      x.type = 'button';
      x.className = 'filters__close';
      x.setAttribute('aria-label', T.close);
      x.innerHTML = svg('close');
      const right = document.createElement('div');
      right.style.cssText = 'display:flex;align-items:center';
      right.append(head.querySelector('a'), x);
      head.appendChild(right);
      x.addEventListener('click', () => setPanel(fp, false));
      const foot = document.createElement('div');
      foot.className = 'sheet-foot';
      foot.innerHTML = `<button type="button" class="btn btn--primary">${T.show(n)}</button>`;
      foot.firstChild.addEventListener('click', () => { setPanel(fp, false); document.getElementById('res-title')?.scrollIntoView({ block: 'start' }); });
      filters.appendChild(foot);
    }
    // Le conseil sur les variantes du nom reste visible sous les filtres actifs
    const tip = filters.querySelector('.tip');
    const chips = document.querySelector('.chips');
    if (tip && chips) { const c = tip.cloneNode(true); c.classList.add('tip--inline'); chips.after(c); }
  }

  // Adhésion : le bouton d'une formule la présélectionne ; total et bouton suivent le choix
  const joinForm = document.querySelector('.join .form');
  if (joinForm) {
    const radios = [...joinForm.querySelectorAll('input[name="plan"]')];
    const submit = joinForm.querySelector('.form__foot .btn');
    const foot = joinForm.querySelector('.form__foot');
    const tot = document.createElement('p');
    tot.className = 'form__total';
    foot.prepend(tot);
    const sumDd = document.querySelectorAll('.summary dd');
    let update = () => {
      const r = radios.find((x) => x.checked) || radios[0];
      const l = r.closest('label');
      const name = l.querySelector('strong').textContent.trim();
      const price = l.querySelector('b').textContent.trim();
      tot.innerHTML = `<span>${T.total} · ${name}, ${T.months}</span><b>${price}</b>`;
      submit.firstChild.textContent = `${T.confirm} · ${price} `;
      if (sumDd.length) { sumDd[0].textContent = name; sumDd[sumDd.length - 1].textContent = price; }
    };
    // Téléphone : barre fine en bas tant que ni le bouton du haut ni le formulaire ne sont visibles
    const heroCta = document.querySelector('.join-top .actions');
    const bar = document.createElement('div');
    bar.className = 'bottom-bar join-bar';
    bar.innerHTML = `<p></p><a class="btn btn--primary" href="#aderisci">${isFr ? 'Adhérer' : 'Aderisci'}</a>`;
    document.body.appendChild(bar);
    const barText = bar.querySelector('p');
    if (heroCta && 'IntersectionObserver' in window) {
      const seen = new Map();
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => seen.set(e.target, e.isIntersecting));
        const show = ![...seen.values()].some(Boolean) && window.scrollY > 300;
        bar.classList.toggle('is-visible', show);
        document.body.classList.toggle('has-bottom-bar', show);
      });
      io.observe(heroCta);
      io.observe(joinForm);
    }
    const update0 = update;
    update = () => {
      update0();
      const r = radios.find((x) => x.checked) || radios[0];
      const l = r.closest('label');
      barText.innerHTML = `<strong>${l.querySelector('strong').textContent.trim()}</strong> · ${l.querySelector('b').textContent.trim()} ${isFr ? '/ an' : "/ anno"}`;
    };
    radios.forEach((r) => r.addEventListener('change', update));
    document.querySelectorAll('.plans .plan').forEach((plan, i) => {
      const b = plan.querySelector('a[href="#aderisci"]');
      if (b && radios[i]) b.addEventListener('click', () => { radios[i].checked = true; update(); });
    });
    update();

    // Venue d'une fiche gratuite : on rappelle la fiche à débloquer et on préremplit le nom recherché
    const J = isFr
      ? { unlock: (n, p) => `Après votre adhésion, vous pourrez consulter la fiche complète de <strong>${n}</strong> (${p}).`, back: 'Revenir à la fiche', welcome: 'Bienvenue parmi les Amis du CISEI', mock: 'Aucune donnée n’a été envoyée.', recap: (plan, price, mail) => `Votre demande d’adhésion <strong>${plan} · ${price}</strong> est enregistrée. Le Centre vous écrira à <strong>${mail}</strong>.`, online: 'Votre adhésion sera active dès la confirmation du paiement.', offline: 'Votre adhésion sera active dès que le Centre aura reçu votre paiement : les modalités vous sont envoyées par e-mail.', passport: 'Vous recevrez ensuite votre Passeport CISEI, valable un an.', toRecord: (n) => `Revenir à la fiche de ${n}`, toSearch: 'Retour à la recherche', home: 'Retour à l’accueil' }
      : { unlock: (n, p) => `Dopo l’adesione potrai consultare la scheda completa di <strong>${n}</strong> (${p}).`, back: 'Torna alla scheda', welcome: 'Ti diamo il benvenuto tra gli Amici del CISEI', mock: 'Nessun dato è stato inviato.', recap: (plan, price, mail) => `La tua richiesta di adesione <strong>${plan} · ${price}</strong> è registrata. Il Centro ti scriverà a <strong>${mail}</strong>.`, online: 'L’adesione sarà attiva appena confermato il pagamento.', offline: 'L’adesione sarà attiva appena il Centro avrà ricevuto il pagamento: le modalità ti arrivano per email.', passport: 'Riceverai poi il tuo Passaporto CISEI, valido un anno.', toRecord: (n) => `Torna alla scheda di ${n}`, toSearch: 'Torna alla ricerca', home: 'Torna alla home' };
    const store = (k) => { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } };
    const escH = (t) => String(t || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const fromRec = new URLSearchParams(location.search).has('fiche') ? store('cisei-join') : null;
    const res = store('cisei-res');
    const cerca = joinForm.querySelector('#f-cerca');
    if (cerca && !cerca.value) cerca.value = (fromRec && fromRec.sur) || (res && res.q) || '';
    if (fromRec) {
      const note = document.createElement('div');
      note.className = 'join-from';
      note.innerHTML = `${svg('file', 'icon')}<p>${J.unlock(escH(fromRec.name), escH(fromRec.place))}</p><a class="link" href="${escH(fromRec.href)}">${J.back}</a>`;
      joinForm.closest('.join').before(note);
    }

    // Champs obligatoires : message sous le champ, au lieu d'un échec silencieux
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      joinForm.querySelectorAll('.field__error, .consent__error').forEach((el) => el.remove());
      joinForm.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
      let first = null;
      joinForm.querySelectorAll('[required]').forEach((f) => {
        let msg = '';
        if (f.type === 'checkbox') { if (!f.checked) msg = T.consent; }
        else if (!f.value.trim()) msg = T.required;
        else if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value)) msg = T.email;
        if (!msg) return;
        const box = f.type === 'checkbox' ? f.closest('label') : f.closest('.field');
        box.classList.add('is-invalid');
        const err = document.createElement('small');
        err.className = f.type === 'checkbox' ? 'consent__error' : 'field__error';
        err.textContent = msg;
        if (f.type === 'checkbox') box.appendChild(err); else f.after(err);
        first = first || f;
      });
      if (first) { first.focus(); first.closest('.field, label').scrollIntoView({ block: 'center' }); return; }
      // Écran de confirmation à la place du formulaire
      const r = radios.find((x) => x.checked) || radios[0];
      const l = r.closest('label');
      const offline = !!joinForm.querySelector('input[name="pay"]:checked[data-offline]');
      const links = [];
      if (fromRec) links.push(`<a class="btn btn--primary" href="${escH(fromRec.href)}">${escH(J.toRecord(fromRec.name))}</a>`);
      if (res && res.back) links.push(`<a class="btn ${links.length ? 'btn--line' : 'btn--primary'}" href="ricerca.html${escH(res.back)}">${J.toSearch}</a>`);
      if (!links.length) links.push(`<a class="btn btn--primary" href="index.html">${J.home}</a>`);
      const done = document.createElement('div');
      done.className = 'join-done';
      done.setAttribute('role', 'status');
      done.innerHTML = `<span class="join-done__icon">${svg('check', 'icon icon--lg')}</span><h3 tabindex="-1">${J.welcome}</h3><p>${J.recap(escH(l.querySelector('strong').textContent.trim()), escH(l.querySelector('b').textContent.trim()), escH(joinForm.querySelector('#f-email').value.trim()))}</p><p>${offline ? J.offline : J.online} ${J.passport}</p><div class="actions">${links.join('')}</div><p class="join-done__mock"><span class="tag tag--warn">Maquette</span> ${J.mock}</p>`;
      joinForm.replaceWith(done);
      bar.remove(); document.body.classList.remove('has-bottom-bar');
      document.querySelector('.join-from')?.remove();
      done.scrollIntoView({ block: 'start' });
      done.querySelector('h3').focus({ preventScroll: true });
    });
  }

  // Fiche : sur téléphone, actions toujours à portée du pouce en bas de l'écran
  const recordTools = document.querySelector('.record-title .tools');
  const citation = document.getElementById('citation');
  if (recordTools && citation) {
    const id = (document.querySelector('.record-title .label')?.textContent.match(/[A-Z]{2}-\d{4}-\d+/) || [location.pathname])[0];
    const L = isFr
      ? { share: 'Partager', copy: 'Copier la référence', save: 'Enregistrer', saved: 'Enregistrée', copied: 'Copiée', linked: 'Lien copié' }
      : { share: 'Condividi', copy: 'Copia riferimento', save: 'Salva', saved: 'Salvata', copied: 'Copiato', linked: 'Link copiato' };
    const rb = document.createElement('div');
    rb.className = 'bottom-bar record-bar is-visible';
    rb.setAttribute('role', 'toolbar');
    rb.setAttribute('aria-label', isFr ? 'Actions sur la fiche' : 'Azioni sulla scheda');
    rb.innerHTML = `<button type="button" data-a="share">${svg('share', 'icon')}<span>${L.share}</span></button><button type="button" data-a="copy">${svg('copy', 'icon')}<span>${L.copy}</span></button><button type="button" data-a="save" aria-pressed="false"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg><span>${L.save}</span></button>`;
    document.body.appendChild(rb);
    document.body.classList.add('has-record-bar');
    const flash = (b, txt) => { const sp = b.querySelector('span'); const old = sp.textContent; sp.textContent = txt; setTimeout(() => { sp.textContent = old; }, 1800); };
    const KEYS = 'cisei-saved';
    const getSaved = () => { try { return JSON.parse(localStorage.getItem(KEYS) || '[]'); } catch (e) { return []; } };
    const saveBtn = rb.querySelector('[data-a="save"]');
    const renderSave = () => { const on = getSaved().includes(id); saveBtn.setAttribute('aria-pressed', String(on)); saveBtn.querySelector('span').textContent = on ? L.saved : L.save; };
    renderSave();
    rb.addEventListener('click', async (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.a === 'share') {
        try { if (navigator.share) { await navigator.share({ title: document.title, url: location.href }); return; } await navigator.clipboard.writeText(location.href); } catch (err) { /* refus */ }
        flash(b, L.linked);
      } else if (b.dataset.a === 'copy') {
        try { await navigator.clipboard.writeText(citation.textContent.trim()); } catch (err) { /* maquette */ }
        flash(b, L.copied);
      } else {
        const list = getSaved();
        const i = list.indexOf(id);
        if (i > -1) list.splice(i, 1); else list.push(id);
        try { localStorage.setItem(KEYS, JSON.stringify(list)); } catch (err) { /* stockage indisponible */ }
        renderSave();
      }
    });
  }
})();

// Interactions de la maquette CISEI
(() => {
  // Langue de la page : 2 premières lettres de <html lang> (« pt-BR » → « pt ») ;
  // pick({ it, fr, en, es, pt }) rend le texte de cette langue, sinon l'italien.
  const lg = (document.documentElement.lang || 'it').slice(0, 2).toLowerCase();
  const pick = (o) => (lg in o ? o[lg] : o.it);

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
  const mqMenu = window.matchMedia('(max-width: 1100px)'); // menu à trois barres et listes du système : téléphone et tablette
  const scrim = document.createElement('div');
  scrim.className = 'scrim';
  document.body.appendChild(scrim);
  const panels = [];
  const syncScrim = () => {
    const anyOpen = panels.some((p) => p.target.classList.contains('is-open'));
    scrim.classList.toggle('is-on', anyOpen && mqMenu.matches);
    document.body.classList.toggle('is-locked', anyOpen && mqMenu.matches);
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
  mqMenu.addEventListener('change', () => { closePanels(); syncScrim(); });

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
      btn.lastChild.textContent = ' ' + (btn.dataset.copied || pick({ it: 'Copiato', fr: 'Copié', en: 'Copied', es: 'Copiado', pt: 'Copiado' }));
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
    if (label) { label.id = label.id || id + '-label'; label.htmlFor = ''; btn.setAttribute('aria-labelledby', label.id + ' ' + id + '-value'); label.addEventListener('click', () => (mqMenu.matches ? select : btn).focus()); }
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
      const m = mqMenu.matches;
      select.tabIndex = m ? 0 : -1;
      if (m) select.removeAttribute('aria-hidden'); else select.setAttribute('aria-hidden', 'true');
      btn.tabIndex = m ? -1 : 0;
      if (m) btn.setAttribute('aria-hidden', 'true'); else btn.removeAttribute('aria-hidden');
      if (label && select.id) label.htmlFor = m ? select.id : '';
      if (m) close();
    };
    syncNative();
    mqMenu.addEventListener('change', syncNative);
    render();
    // Retour arrière : le navigateur remet l'ancien choix après coup, on réaffiche le bon
    window.addEventListener('pageshow', render);
  });

  // Lien direct vers une section : les polices arrivent après le saut et décalent la page, on refait le saut
  const cible = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (cible && document.fonts && performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
    let bouge = false;
    ['wheel', 'touchstart', 'keydown'].forEach((ev) => addEventListener(ev, () => { bouge = true; }, { once: true, passive: true }));
    addEventListener('load', () => document.fonts.ready.then(() => { if (!bouge) cible.scrollIntoView({ behavior: 'instant', block: 'start' }); }));
  }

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

  // Accueil : la ligne de pied de page est posée sur la photo, qui réserve exactement sa hauteur
  const piedPhoto = document.querySelector('.site-footer--photo .footer-pro');
  if (piedPhoto) {
    const mesurer = () => document.documentElement.style.setProperty('--pied', `${Math.ceil(piedPhoto.getBoundingClientRect().height)}px`);
    mesurer();
    if ('ResizeObserver' in window) new ResizeObserver(mesurer).observe(piedPhoto);
    else window.addEventListener('resize', mesurer);
  }

  // Bouton « retour en haut »
  const toTop = document.createElement('button');
  toTop.className = 'to-top';
  toTop.type = 'button';
  toTop.setAttribute('aria-label', pick({ it: 'Torna in cima alla pagina', fr: 'Revenir en haut de la page', en: 'Back to top', es: 'Volver arriba', pt: 'Voltar ao topo' }));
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
      try {
        if (navigator.share) { await navigator.share({ title: document.title, url: location.href }); return; }
        await navigator.clipboard.writeText(location.href);
      } catch (e) { /* refus ou indisponible */ }
      const label = btn.lastChild;
      const old = label.textContent;
      label.textContent = ' ' + pick({ it: 'Link copiato', fr: 'Lien copié', en: 'Link copied', es: 'Enlace copiado', pt: 'Link copiado' });
      setTimeout(() => { label.textContent = old; }, 1800);
    });
  });

  const menuBtn = document.querySelector('.bar .menu-btn');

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
  const EVENTS = pick({ it: ['evento', 'eventi'], fr: ['événement', 'événements'], en: ['event', 'events'], es: ['evento', 'eventos'], pt: ['evento', 'eventos'] });
  document.querySelectorAll('.year-head').forEach((h, i, all) => {
    const list = h.nextElementSibling;
    if (all.length < 2 || !list || !list.matches('.timeline')) return;
    const n = list.children.length;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'year-toggle';
    b.innerHTML = `<span>${h.textContent}</span><span class="year-toggle__count">${n} ${EVENTS[(lg === 'fr' ? n > 1 : n !== 1) ? 1 : 0]}</span>`;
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

  const T = pick({
    fr: { search: 'Rechercher un ancêtre', other: 'Version italienne', edit: 'Modifier', all: 'Tous', show: (n) => `Voir les ${n} résultats`, close: 'Fermer les filtres', total: 'Total', months: '12 mois', required: 'Champ obligatoire', email: 'Adresse e-mail non valide', consent: 'Merci d’accepter la politique de confidentialité', confirm: 'Confirmer l’adhésion', done: 'Adhésion enregistrée (maquette)', join: 'Adhérer', perYear: '/ an', mockTag: 'Maquette' },
    it: { search: 'Cerca un antenato', other: 'Versione francese', edit: 'Modifica', all: 'Tutti', show: (n) => `Mostra ${n} risultati`, close: 'Chiudi i filtri', total: 'Totale', months: '12 mesi', required: 'Campo obbligatorio', email: 'Indirizzo email non valido', consent: 'Accetta l’informativa sulla privacy per continuare', confirm: "Conferma l'adesione", done: 'Adesione registrata (maquette)', join: 'Aderisci', perYear: '/ anno', mockTag: 'Maquette' },
    en: { search: 'Search for an ancestor', other: 'Italian version', edit: 'Edit', all: 'All', show: (n) => `Show ${n} results`, close: 'Close filters', total: 'Total', months: '12 months', required: 'Required field', email: 'Invalid email address', consent: 'Please accept the privacy policy to continue', confirm: 'Confirm membership', done: 'Membership recorded (mockup)', join: 'Join', perYear: '/ year', mockTag: 'Mockup' },
    es: { search: 'Buscar un antepasado', other: 'Versión italiana', edit: 'Modificar', all: 'Todos', show: (n) => `Ver ${n} resultados`, close: 'Cerrar los filtros', total: 'Total', months: '12 meses', required: 'Campo obligatorio', email: 'Dirección de correo electrónico no válida', consent: 'Acepte la política de privacidad para continuar', confirm: 'Confirmar la adhesión', done: 'Adhesión registrada (maqueta)', join: 'Hágase socio', perYear: 'al año', mockTag: 'Maqueta' },
    pt: { search: 'Pesquisar um antepassado', other: 'Versão italiana', edit: 'Editar', all: 'Todos', show: (n) => `Ver ${n} resultados`, close: 'Fechar os filtros', total: 'Total', months: '12 meses', required: 'Campo obrigatório', email: 'Endereço de e-mail inválido', consent: 'Aceite a política de privacidade para continuar', confirm: 'Confirmar a adesão', done: 'Adesão registrada (protótipo)', join: 'Associe-se', perYear: 'por ano', mockTag: 'Protótipo' },
  });
  const svg = (id, cls = 'icon icon--sm') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  // Menu mobile : « Cerca un antenato » en premier, liens de service à la fin
  const navEl = document.getElementById('nav');
  if (navEl) {
    const archive = navEl.querySelector('a[href$="ricerca.html"]');
    if (archive) {
      const s = document.createElement('a');
      s.className = 'nav__search';
      s.href = archive.getAttribute('href');
      // loupe dessinée ici : son symbole n'existe pas dans toutes les pages
      s.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' + T.search;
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

  // Sous-menu de page sur téléphone : bouton « In questa pagina » qui déplie la liste des sections
  document.querySelectorAll('.subnav').forEach((sub) => {
    const ul = sub.querySelector('ul');
    if (!ul) return;
    const t = document.createElement('button');
    t.type = 'button';
    t.className = 'subnav__toggle';
    t.setAttribute('aria-expanded', 'false');
    const first = ul.querySelector('a');
    t.innerHTML = `<small>${pick({ it: 'In questa pagina', fr: 'Dans cette page', en: 'On this page', es: 'En esta página', pt: 'Nesta página' })}</small><strong class="subnav__current">${first ? first.textContent : ''}</strong>`;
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
    bar.innerHTML = `<p></p><a class="btn btn--primary" href="#aderisci">${T.join}</a>`;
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
      barText.innerHTML = `<strong>${l.querySelector('strong').textContent.trim()}</strong> · ${l.querySelector('b').textContent.trim()} ${T.perYear}`;
    };
    radios.forEach((r) => r.addEventListener('change', update));
    document.querySelectorAll('.plans .plan').forEach((plan, i) => {
      const b = plan.querySelector('a[href="#aderisci"]');
      if (b && radios[i]) b.addEventListener('click', () => { radios[i].checked = true; update(); });
    });
    update();

    // Venue d'une fiche gratuite : on rappelle la fiche à débloquer et on préremplit le nom recherché
    const J = pick({
      fr: { unlock: (n, p) => `Après votre adhésion, vous pourrez consulter la fiche complète de <strong>${n}</strong> (${p}).`, back: 'Revenir à la fiche', welcome: 'Bienvenue parmi les Amis du CISEI', mock: 'Aucune donnée n’a été envoyée.', recap: (plan, price, mail) => `Votre demande d’adhésion <strong>${plan} · ${price}</strong> est enregistrée. Le Centre vous écrira à <strong>${mail}</strong>.`, online: 'Votre adhésion sera active dès la confirmation du paiement.', offline: 'Votre adhésion sera active dès que le Centre aura reçu votre paiement : les modalités vous sont envoyées par e-mail.', passport: 'Vous recevrez ensuite votre Passeport CISEI, valable un an.', toRecord: (n) => `Revenir à la fiche de ${n}`, toSearch: 'Retour à la recherche', home: 'Retour à l’accueil' },
      it: { unlock: (n, p) => `Dopo l’adesione potrai consultare la scheda completa di <strong>${n}</strong> (${p}).`, back: 'Torna alla scheda', welcome: 'Ti diamo il benvenuto tra gli Amici del CISEI', mock: 'Nessun dato è stato inviato.', recap: (plan, price, mail) => `La tua richiesta di adesione <strong>${plan} · ${price}</strong> è registrata. Il Centro ti scriverà a <strong>${mail}</strong>.`, online: 'L’adesione sarà attiva appena confermato il pagamento.', offline: 'L’adesione sarà attiva appena il Centro avrà ricevuto il pagamento: le modalità ti arrivano per email.', passport: 'Riceverai poi il tuo Passaporto CISEI, valido un anno.', toRecord: (n) => `Torna alla scheda di ${n}`, toSearch: 'Torna alla ricerca', home: 'Torna alla home' },
      en: { unlock: (n, p) => `Once you join, you’ll be able to view the full record for <strong>${n}</strong> (${p}).`, back: 'Back to the record', welcome: 'Welcome to the Friends of CISEI', mock: 'No data has been sent.', recap: (plan, price, mail) => `Your <strong>${plan} · ${price}</strong> membership request has been recorded. The Center will write to you at <strong>${mail}</strong>.`, online: 'Your membership will be active as soon as your payment is confirmed.', offline: 'Your membership will be active as soon as the Center receives your payment. You’ll get the payment instructions by email.', passport: 'You will then receive your CISEI Passport, valid for one year.', toRecord: (n) => `Back to the record for ${n}`, toSearch: 'Back to search', home: 'Back to home' },
      es: { unlock: (n, p) => `Después de su adhesión podrá consultar la ficha completa de <strong>${n}</strong> (${p}).`, back: 'Volver a la ficha', welcome: 'Le damos la bienvenida a los Amigos del CISEI', mock: 'No se envió ningún dato.', recap: (plan, price, mail) => `Su solicitud de adhesión <strong>${plan} · ${price}</strong> quedó registrada. El Centro le escribirá a <strong>${mail}</strong>.`, online: 'Su adhesión estará activa en cuanto se confirme el pago.', offline: 'Su adhesión estará activa en cuanto el Centro reciba el pago: recibirá las instrucciones por correo electrónico.', passport: 'Luego recibirá su Pasaporte CISEI, válido por un año.', toRecord: (n) => `Volver a la ficha de ${n}`, toSearch: 'Volver a la búsqueda', home: 'Volver al inicio' },
      pt: { unlock: (n, p) => `Depois da adesão, você poderá consultar a ficha completa de <strong>${n}</strong> (${p}).`, back: 'Voltar à ficha', welcome: 'Damos as boas-vindas a você entre os Amigos do CISEI', mock: 'Nenhum dado foi enviado.', recap: (plan, price, mail) => `Sua solicitação de adesão <strong>${plan} · ${price}</strong> foi registrada. O Centro vai escrever para você em <strong>${mail}</strong>.`, online: 'Sua adesão estará ativa assim que o pagamento for confirmado.', offline: 'Sua adesão estará ativa assim que o Centro receber o pagamento: você vai receber as instruções por e-mail.', passport: 'Depois, você receberá seu Passaporte CISEI, válido por um ano.', toRecord: (n) => `Voltar à ficha de ${n}`, toSearch: 'Voltar à pesquisa', home: 'Voltar ao início' },
    });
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
      done.innerHTML = `<span class="join-done__icon">${svg('check', 'icon icon--lg')}</span><h3 tabindex="-1">${J.welcome}</h3><p>${J.recap(escH(l.querySelector('strong').textContent.trim()), escH(l.querySelector('b').textContent.trim()), escH(joinForm.querySelector('#f-email').value.trim()))}</p><p>${offline ? J.offline : J.online} ${J.passport}</p><div class="actions">${links.join('')}</div><p class="join-done__mock"><span class="tag tag--warn">${T.mockTag}</span> ${J.mock}</p>`;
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
    const L = pick({
      fr: { share: 'Partager', copy: 'Copier la référence', save: 'Enregistrer', saved: 'Enregistrée', copied: 'Copiée', linked: 'Lien copié', bar: 'Actions sur la fiche' },
      it: { share: 'Condividi', copy: 'Copia riferimento', save: 'Salva', saved: 'Salvata', copied: 'Copiato', linked: 'Link copiato', bar: 'Azioni sulla scheda' },
      en: { share: 'Share', copy: 'Copy reference', save: 'Save', saved: 'Saved', copied: 'Copied', linked: 'Link copied', bar: 'Record actions' },
      es: { share: 'Compartir', copy: 'Copiar referencia', save: 'Guardar', saved: 'Guardada', copied: 'Copiada', linked: 'Enlace copiado', bar: 'Acciones de la ficha' },
      pt: { share: 'Compartilhar', copy: 'Copiar referência', save: 'Salvar', saved: 'Salva', copied: 'Copiada', linked: 'Link copiado', bar: 'Ações da ficha' },
    });
    const rb = document.createElement('div');
    rb.className = 'bottom-bar record-bar is-visible';
    rb.setAttribute('role', 'toolbar');
    rb.setAttribute('aria-label', L.bar);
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

// Changement de langue : on reste sur la même recherche, la même fiche, la même section
// (calculé au moment du clic : la recherche ou la section ont pu changer depuis le chargement)
document.querySelectorAll('.lang-switch__menu a[hreflang]').forEach((a) => {
  if (a.hasAttribute('aria-current')) {
    a.addEventListener('click', (e) => { e.preventDefault(); const sw = a.closest('.lang-switch'); sw.classList.remove('is-open'); sw.querySelector('.lang-switch__btn').setAttribute('aria-expanded', 'false'); sw.querySelector('.lang-switch__btn').focus(); });
    return;
  }
  const base = a.getAttribute('href').split(/[?#]/)[0];
  const sync = () => { a.href = base + location.search + location.hash; };
  ['pointerdown', 'focus', 'click'].forEach((ev) => a.addEventListener(ev, sync));
});

// Contact : boutons « Copier » pour le téléphone, les e-mails et l'adresse
(() => {
  const grid = document.querySelector('.contact-grid');
  if (!grid) return;
  const lg = (document.documentElement.lang || 'it').slice(0, 2).toLowerCase();
  const TEXTS = {
    fr: { tel: 'Copier le numéro', mail: "Copier l'adresse e-mail", addr: "Copier l'adresse", done: 'Copié', said: 'copié dans le presse-papiers', sep: ' : ' },
    it: { tel: 'Copia il numero', mail: "Copia l'indirizzo e-mail", addr: "Copia l'indirizzo", done: 'Copiato', said: 'copiato negli appunti', sep: ' : ' },
    en: { tel: 'Copy phone number', mail: 'Copy email address', addr: 'Copy address', done: 'Copied', said: 'copied to clipboard', sep: ': ' },
    es: { tel: 'Copiar el número', mail: 'Copiar la dirección de correo electrónico', addr: 'Copiar la dirección', done: 'Copiado', said: 'copiado al portapapeles', sep: ': ' },
    pt: { tel: 'Copiar o número', mail: 'Copiar o endereço de e-mail', addr: 'Copiar o endereço', done: 'Copiado', said: 'copiado para a área de transferência', sep: ': ' },
  };
  const L = TEXTS[lg] || TEXTS.it;
  const ICON_COPY = '<svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';
  const ICON_OK = '<svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const live = document.createElement('p');
  live.className = 'sr-only';
  live.setAttribute('aria-live', 'polite');
  document.body.appendChild(live);
  // Presse-papiers : API moderne, sinon ancienne méthode (pages intégrées, navigateurs anciens)
  const write = (text) => {
    const legacy = () => {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      return ok ? Promise.resolve() : Promise.reject(new Error('copy'));
    };
    return navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(text).catch(legacy) : legacy();
  };
  const copy = (btn, text) => {
    write(text).then(() => {
      btn.classList.add('is-done');
      const old = btn.innerHTML;
      btn.innerHTML = btn.classList.contains('copy-btn--text') ? `${ICON_OK}<span>${L.done}</span>` : `${ICON_OK}<span class="copy-btn__tip">${L.done}</span>`;
      live.textContent = `${text} ${L.said}`;
      clearTimeout(btn._t);
      btn._t = setTimeout(() => { btn.classList.remove('is-done'); btn.innerHTML = old; }, 1800);
    });
  };
  grid.querySelectorAll('.contact-list a[href^="tel:"], .contact-list a[href^="mailto:"]').forEach((a) => {
    const isTel = a.getAttribute('href').startsWith('tel:');
    const text = a.textContent.trim();
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'copy-btn';
    b.setAttribute('aria-label', `${isTel ? L.tel : L.mail}${L.sep}${text}`);
    b.title = isTel ? L.tel : L.mail;
    b.innerHTML = ICON_COPY;
    b.addEventListener('click', () => copy(b, text));
    a.after(b);
    a.closest('li').classList.add('has-copy');
  });
  const addr = grid.querySelector('.contact-card address');
  if (addr) {
    const text = addr.innerText.trim();
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'copy-btn copy-btn--text';
    b.innerHTML = `${ICON_COPY}<span>${L.addr}</span>`;
    b.addEventListener('click', () => copy(b, text));
    const dir = addr.parentElement.querySelector('.m-dir');
    const row = document.createElement('div');
    row.className = 'addr-actions';
    (dir || addr).after(row);
    if (dir) row.appendChild(dir);
    row.appendChild(b);
  }
})();

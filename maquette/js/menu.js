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
  document.querySelectorAll('.menu-btn, .filters-toggle').forEach((btn) => {
    const target = document.getElementById(btn.getAttribute('aria-controls'));
    if (!target) return;
    btn.addEventListener('click', () => {
      const open = target.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
      const label = btn.querySelector('[data-label-open]');
      if (label) label.textContent = open ? label.dataset.labelClose : label.dataset.labelOpen;
      const use = btn.querySelector('use[data-toggle]');
      if (use) use.setAttribute('href', open ? '#i-close' : '#i-menu');
    });
  });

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
    if (label) { label.id = label.id || id + '-label'; label.htmlFor = ''; btn.setAttribute('aria-labelledby', label.id + ' ' + id + '-value'); label.addEventListener('click', () => btn.focus()); }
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
      last = y;
    }, { passive: true });
  }

  // Sous-menu de page : met en évidence la section visible
  const subLinks = [...document.querySelectorAll('.subnav a[href^="#"]')];
  if (subLinks.length && 'IntersectionObserver' in window) {
    const map = new Map(subLinks.map((a) => [document.getElementById(a.getAttribute('href').slice(1)), a]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { subLinks.forEach((a) => a.classList.remove('is-active')); map.get(e.target)?.classList.add('is-active'); }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    map.forEach((_, sec) => sec && spy.observe(sec));
  }

  // Bouton « retour en haut »
  const toTop = document.createElement('button');
  toTop.className = 'to-top';
  toTop.type = 'button';
  toTop.setAttribute('aria-label', document.documentElement.lang === 'fr' ? 'Revenir en haut de la page' : 'Torna in cima alla pagina');
  toTop.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  document.body.appendChild(toTop);
  window.addEventListener('scroll', () => toTop.classList.toggle('is-visible', window.scrollY > 900), { passive: true });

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

  // Activités : seules les actualités les plus récentes sont dépliées sur mobile
  document.querySelectorAll('.year-head:first-of-type').forEach((first) => {
    const box = first.parentElement;
    if (box.querySelectorAll(':scope > .year-head').length < 2) return;
    box.classList.add('is-folded');
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'btn btn--line btn--sm year-more';
    more.textContent = isFr ? 'Afficher les années précédentes' : 'Mostra gli anni precedenti';
    const list = first.nextElementSibling;
    (list || first).after(more);
    more.addEventListener('click', () => { box.classList.remove('is-folded'); more.remove(); });
  });

  // Collections défilantes : petits points indiquant la position
  const railSel = '.books, .cards-grid, .tiers, .plans, .cards, .acts, .benefits, .team';
  const mqRail = window.matchMedia('(max-width: 860px)');
  document.querySelectorAll(railSel).forEach((rail) => {
    const n = rail.children.length;
    if (n < 2) return;
    const dots = document.createElement('div');
    dots.className = 'rail-dots';
    dots.setAttribute('aria-hidden', 'true');
    dots.innerHTML = '<span></span>'.repeat(n);
    rail.after(dots);
    const show = () => { dots.style.display = mqRail.matches ? '' : 'none'; };
    show();
    mqRail.addEventListener('change', show);
    const update = () => {
      const w = rail.children[0].getBoundingClientRect().width + 14;
      const i = Math.min(n - 1, Math.round(rail.scrollLeft / w));
      [...dots.children].forEach((d, k) => d.classList.toggle('is-active', k === i));
    };
    rail.addEventListener('scroll', update, { passive: true });
    update();
  });
  // Cartes de formules : un fond blanc glisse vers la carte survolée, revient sur « Amico » ensuite.
  // La carte entière est cliquable (même destination que son bouton).
  document.querySelectorAll('.tier').forEach(card => {
    const link = card.querySelector('a[href]');
    if (!link) return;
    card.addEventListener('click', e => { if (!e.target.closest('a')) link.click(); });
  });
  const mqSpot = window.matchMedia('(hover: hover) and (min-width: 861px)');
  document.querySelectorAll('.tiers').forEach(group => {
    const cards = [...group.querySelectorAll('.tier')];
    const home = group.querySelector('.tier--featured') || cards[0];
    let spot = null, lit = home;
    const place = (card, instant) => {
      if (!spot) return;
      lit = card;
      cards.forEach(c => c.classList.toggle('is-lit', c === card));
      if (instant) spot.style.transition = 'none';
      spot.style.width = card.offsetWidth + 'px';
      spot.style.height = card.offsetHeight + 'px';
      spot.style.transform = `translate(${card.offsetLeft}px, ${card.offsetTop}px)`;
      if (instant) { spot.offsetWidth; spot.style.transition = ''; }
    };
    const on = () => {
      if (spot) return;
      spot = document.createElement('div');
      spot.className = 'tier-spot';
      spot.setAttribute('aria-hidden', 'true');
      group.prepend(spot);
      group.classList.add('has-spot');
      place(home, true);
    };
    const off = () => {
      if (!spot) return;
      spot.remove(); spot = null;
      group.classList.remove('has-spot');
      cards.forEach(c => c.classList.remove('is-lit'));
    };
    const sync = () => (mqSpot.matches ? on() : off());
    sync();
    mqSpot.addEventListener('change', sync);
    cards.forEach(c => c.addEventListener('mouseenter', () => place(c)));
    group.addEventListener('mouseleave', () => place(home));
    window.addEventListener('resize', () => place(lit, true));
    window.addEventListener('load', () => place(lit, true));
  });
})();

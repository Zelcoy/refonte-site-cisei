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
  document.querySelectorAll('[aria-controls]').forEach((btn) => {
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
})();

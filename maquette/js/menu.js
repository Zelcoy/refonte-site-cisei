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

  // Apparition douce des blocs au défilement
  const items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-visible'));
  }

  // Copier la citation (fiche)
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = document.getElementById(btn.dataset.copy)?.textContent.trim();
      if (!text) return;
      try { await navigator.clipboard.writeText(text); } catch (e) { /* maquette */ }
      const old = btn.lastChild.textContent;
      btn.lastChild.textContent = ' Copiato';
      setTimeout(() => { btn.lastChild.textContent = old; }, 1800);
    });
  });
})();

/* CISEI — aperçu : charge la vraie page du site et y applique les changements faits
   dans l'espace d'administration (ajouts, modifications, suppressions).
   La page du site elle-même n'est jamais modifiée : tout se passe dans la fenêtre d'aperçu. */
window.CISEI_ANTEPRIMA = (() => {
  'use strict';

  const PAGE = {
    attivita: 'attivita.html', racconti: 'storie.html', libri: 'pubblicazioni.html', lettere: 'pubblicazioni.html',
    equipe: 'centro.html', organizzazione: 'organizzazione.html', trasparenza: 'trasparenza.html',
  };
  // Les éléments de chaque page, dans le même ordre que donnees.js.
  const SEL = {
    attivita: '.ev-list > li', racconti: '.story-card', libri: '.books .book', lettere: '.nl-list > li',
    equipe: '#staff .member', trasparenza: '.docs > li',
    organizzazione: '#assemblea .org-list > li, #consiglio .person, #comitato .names > li',
  };
  const COUNT = {
    it: ['iniziativa', 'iniziative'], fr: ['initiative', 'initiatives'], en: ['event', 'events'],
    es: ['iniciativa', 'iniciativas'], pt: ['iniciativa', 'iniciativas'],
  };
  const PDF = { it: 'Documento (PDF)', fr: 'Document (PDF, en italien)', en: 'Document (PDF, in Italian)', es: 'Documento (PDF, en italiano)', pt: 'Documento (PDF, em italiano)' };
  const VIDEO = { it: 'Guarda il video', fr: 'Voir la vidéo', en: 'Watch the video', es: 'Ver el video', pt: 'Ver o vídeo' };
  const LINK = { it: 'Scopri il libro', fr: 'Découvrir le livre', en: 'About the book', es: 'Ver el libro', pt: 'Ver o livro' };

  const initials = (n) => String(n || '').split(/\s+/).filter((w) => /^[A-ZÀ-Ý]/.test(w)).slice(0, 2).map((w) => w[0]).join('');
  const same = (a, b) => (a || '') === (b || '');

  /* Adresse de la page à ouvrir : la page du récit pour un récit, sinon la page de la rubrique. */
  function url(sec, rec, lang) {
    const file = sec === 'racconti' && rec ? (rec.o ? rec.o.it.href : 'racconto-03.html') : PAGE[sec];
    return '../' + (lang === 'it' ? '' : lang + '/') + file;
  }

  /* Lecture d'un contenu dans une langue : g(k) = ce que voit le visiteur, ch(k) = différent du site actuel. */
  function reader(rec, lang, isTr) {
    const { v, tr, o } = rec;
    const italian = lang !== 'it' && ['none', 'wait', 'new'].includes(tr[lang]);
    const own = (k) => lang !== 'it' && (isTr(k) || k === 'when');
    const g = (k) => (own(k) && (!italian || k === 'when') ? v[lang][k] || v.it[k] : v.it[k]) || '';
    const ch = (k) => !o || !same(g(k), own(k) ? o[lang][k] : o.it[k]);
    return { g, ch };
  }

  function apply(doc, ctx) {
    const { sec, lang, records, cur, isTr, mention } = ctx;
    const el = (html) => { const d = doc.createElement('template'); d.innerHTML = html; return d.content.firstElementChild; };
    const fix = (u) => (/^(https?|blob|data):/.test(u) ? u : (lang === 'it' ? '' : '../') + u);
    const safe = (u) => (/^(https?:|blob:|img\/)/.test(u) ? fix(u) : '#');
    // Écrit un texte dans un morceau de la page ; le crée s'il manque, l'enlève s'il est vide.
    const put = (box, sel, text, make, after) => {
      let n = box.querySelector(sel);
      if (!text) { n?.remove(); return null; }
      if (!n) { n = el(make); if (after) after.after(n); else box.append(n); }
      n.textContent = text;
      return n;
    };
    const docLink = (cls, ic, text, href) => {
      const a = el(`<a class="${cls}" target="_blank" rel="noopener"><svg class="icon icon--sm" aria-hidden="true"><use href="#${ic}"/></svg><span></span></a>`);
      a.href = safe(href); a.lastElementChild.textContent = text;
      return a;
    };

    const style = doc.createElement('style');
    style.textContent = `
      .cisei-cur { outline: 2px solid #0a7fc4 !important; outline-offset: 10px; border-radius: 6px; }
      .cisei-mention { display: block; margin: 6px 0 8px !important; padding: 7px 11px !important; border-left: 3px solid #0a7fc4; background: #e6f3fb; color: #0b1f2e !important; font-family: "Source Sans 3", sans-serif !important; font-size: 14px !important; font-weight: 400; line-height: 1.45 !important; letter-spacing: 0; text-transform: none; }
      .cisei-mention u { font-weight: 700; }
      .cisei-photo { display: block; width: 100%; max-width: 520px; margin: 14px 0 4px; border-radius: 6px; }
      .ev-what > p { white-space: pre-line; }
      .js-reveal [data-reveal] { opacity: 1 !important; transform: none !important; }`;
    doc.head.append(style);

    const addMention = (rec, anchor) => {
      const m = lang === 'it' ? '' : mention(rec.tr[lang], lang);
      if (!m || !anchor) return;
      const n = el('<span class="cisei-mention"></span>');
      n.textContent = m[0];
      if (m[1]) { const u = doc.createElement('u'); u.textContent = m[1]; n.append(' ', u); }
      anchor.after(n);
    };

    /* ---- Une fonction par rubrique : écrit dans la page ce qui a changé ---- */
    const PATCH = {
      attivita(n, { g, ch }) {
        const what = n.querySelector('.ev-what');
        if (ch('when') || ch('date')) { const tm = n.querySelector('time'); tm.dateTime = g('date'); tm.textContent = g('when'); }
        if (ch('type')) n.querySelector('.ev-type').textContent = g('type');
        if (ch('title')) what.querySelector('h4').textContent = g('title');
        if (ch('text')) put(what, ':scope > p', g('text'), '<p></p>', what.querySelector('h4'));
        if (ch('pdf')) { what.querySelector('.ev-doc')?.remove(); if (g('pdf')) what.append(docLink('ev-doc', 'i-file', PDF[lang], g('pdf'))); }
        if (g('photo')) { const im = el('<img class="cisei-photo" alt="">'); im.src = safe(g('photo')); what.append(im); }
        if (g('video')) { const a = docLink('ev-doc', 'i-play', VIDEO[lang], g('video')); a.style.marginRight = '18px'; what.append(a); }
        return what.querySelector('h4');
      },
      racconti(n, { g, ch }) {
        if (ch('title')) n.querySelector('h3').textContent = g('title');
        if (ch('sub')) put(n.querySelector('.story-card__body'), 'p', g('sub'), '<p></p>', n.querySelector('h3'));
        return n.querySelector('h3');
      },
      libri(n, { g, ch }) {
        const h3 = n.querySelector('h3');
        if (ch('title')) (h3.querySelector('i') || h3).textContent = g('title');
        if (ch('sub')) put(h3, '.book__sub', g('sub'), '<span class="book__sub"></span>');
        if (ch('meta')) put(n, '.meta-line', g('meta'), '<p class="meta-line"></p>', h3);
        if (ch('cover')) {
          n.querySelector('.book__cover')?.remove();
          n.classList.toggle('book--text', !g('cover'));
          if (g('cover')) { const c = el('<div class="book__cover book__cover--img"><img alt=""></div>'); c.firstChild.src = safe(g('cover')); n.prepend(c); }
        }
        if (g('link')) { const a = docLink('link', 'i-external', LINK[lang], g('link')); n.append(a); }
        if (g('pdf')) { const a = docLink('link', 'i-file', PDF[lang], g('pdf')); n.append(a); }
        return h3;
      },
      lettere(n, { g, ch }) {
        if (ch('num')) n.querySelector('.nl-list__num').lastChild.textContent = g('num');
        if (ch('when')) n.querySelector('.nl-list__date').textContent = g('when');
        if (ch('title')) n.querySelector('strong').textContent = g('title');
        if (ch('pdf')) n.querySelector('a').href = safe(g('pdf'));
        return n.querySelector('strong');
      },
      equipe(n, { g, ch }) {
        if (ch('name')) { n.querySelector('h3').textContent = g('name'); const i = n.querySelector('.member__ini'); if (i) i.textContent = initials(g('name')); }
        if (ch('role')) put(n, 'small', g('role'), '<small></small>', n.querySelector('h3'));
        if (ch('text')) put(n, 'p', g('text'), '<p></p>');
        if (ch('photo')) {
          n.querySelector('.member__photo, .member__ini')?.remove();
          const p = g('photo') ? el('<img class="member__photo" alt="">') : el('<span class="person__ini member__ini" aria-hidden="true"></span>');
          if (g('photo')) p.src = safe(g('photo')); else p.textContent = initials(g('name'));
          n.prepend(p);
        }
        return n.querySelector('small') || n.querySelector('h3');
      },
      organizzazione(n, { g, ch }) {
        const strong = n.querySelector('strong');
        if (strong) {
          if (ch('name')) { strong.textContent = g('name'); n.querySelector('.person__ini').textContent = initials(g('name')); }
          if (ch('role')) put(strong.parentElement, 'span', g('role'), '<span></span>');
        } else if (ch('name')) n.textContent = g('name');
        return null;
      },
      trasparenza(n, { g, ch }) {
        if (ch('title')) n.querySelector('strong').textContent = g('title');
        if (ch('pdf')) { n.querySelector('a').href = safe(g('pdf')); const s = n.querySelector('small'); if (s) s.textContent = lang === 'it' ? 'PDF' : PDF[lang].replace(/^.*\(|\)$/g, ''); }
        return null;
      },
    };

    /* ---- Où ranger un nouvel élément, et sous quelle forme ---- */
    const years = () => [...doc.querySelectorAll('.ev-year')];
    const yearOf = (d) => Number(d.querySelector('.ev-year__title').textContent);
    const placeActivity = (n, date) => {
      const y = Number(String(date).slice(0, 4)) || new Date().getFullYear();
      let d = years().find((x) => yearOf(x) === y);
      if (!d) {
        d = el('<details class="ev-year"><summary><h3 class="ev-year__title"></h3><span class="ev-year__count">0</span></summary><ol class="ev-list"></ol></details>');
        d.querySelector('.ev-year__title').textContent = y;
        const next = years().find((x) => yearOf(x) < y);
        if (next) next.before(d); else doc.querySelector('.ev-years').append(d);
      }
      const ol = d.querySelector('.ev-list');
      const next = [...ol.children].find((x) => x !== n && (x.querySelector('time')?.dateTime || '') < date);
      if (next) next.before(n); else ol.append(n);
    };
    const ADD = {
      attivita: (r) => { const n = el('<li><p class="ev-when"><time></time><span class="ev-type"></span></p><div class="ev-what"><h4></h4></div></li>'); placeActivity(n, r.g('date')); return n; },
      racconti: (r, first) => { const n = first.cloneNode(true); doc.querySelector('.cards-grid').append(n); return n; },
      libri: () => { const n = el('<article class="book book--text"><h3><i></i></h3></article>'); doc.querySelector('.books').append(n); return n; },
      lettere: (r, first) => { const n = first.cloneNode(true); n.querySelector('.nl-list__file').firstChild.textContent = 'PDF'; n.querySelector('a').removeAttribute('aria-label'); doc.querySelector('.nl-list').prepend(n); return n; },
      equipe: () => { const n = el('<article class="member"><span class="person__ini member__ini" aria-hidden="true"></span><h3></h3></article>'); doc.querySelector('#staff .team').append(n); return n; },
      trasparenza: (r, first) => { const n = first.cloneNode(true); doc.querySelector('.docs').prepend(n); return n; },
      organizzazione: (r, first, rec) => {
        const boxes = [...doc.querySelectorAll('#assemblea .org-list'), doc.querySelector('#consiglio .people'), doc.querySelector('#comitato .names')];
        const box = boxes[Math.max(0, ctx.groups.indexOf(rec.v.it.group))];
        const n = box.classList.contains('people') ? el('<li class="person"><span class="person__ini" aria-hidden="true"></span><span><strong></strong></span></li>') : el('<li></li>');
        box.append(n);
        return n;
      },
    };

    let target = null;
    if (sec === 'racconti' && cur) target = story(cur);
    else {
      const nodes = [...doc.querySelectorAll(SEL[sec])];
      const model = nodes[0]?.cloneNode(true);
      for (const rec of records) {
        let n = rec.o ? nodes[rec.id] : null;
        if (rec.hidden) { n?.remove(); continue; }
        // Une personne changée de groupe quitte l'ancienne liste et rejoint la nouvelle.
        const moved = n && sec === 'organizzazione' && rec.v.it.group !== rec.o.it.group;
        if (moved) { n.remove(); n = null; }
        const r = reader(moved ? { ...rec, o: null } : rec, lang, isTr);
        if (!n) n = ADD[sec](r, model, rec);
        else if (sec === 'attivita' && r.ch('date')) placeActivity(n, r.g('date'));
        const anchor = PATCH[sec](n, r);
        if (anchor) addMention(rec, anchor);
        if (rec === cur) target = n;
      }
      recount();
    }

    /* Page d'un récit */
    function story(rec) {
      const { g, ch } = reader(rec, lang, isTr);
      const q = (s) => doc.querySelector(s);
      if (!rec.o) {
        doc.querySelectorAll('.story-hero .meta, .story-hero__credit, .article > .notice, .chrono, .story-box, .byline-box, .next-story, .pull').forEach((n) => n.remove());
        if (!g('photo')) q('.story-hero__media picture')?.remove();
      }
      if (ch('title')) { q('.story-hero h1').textContent = g('title'); q('.story-hero .crumbs').lastElementChild.textContent = g('title'); }
      if (ch('sub')) put(q('.story-hero .wrap'), '.story-hero__sub', g('sub'), '<p class="story-hero__sub"></p>', q('.story-hero h1'));
      if (g('photo')) { const im = el('<img alt="">'); im.src = safe(g('photo')); q('.story-hero__media picture')?.replaceWith(im); q('.story-hero__credit')?.remove(); }
      if (ch('text')) {
        const paras = g('text').split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
        const now = [...doc.querySelectorAll('.prose p')];
        if (rec.o && now.length === paras.length) now.forEach((p, i) => { if (p.textContent.replace(/\s+/g, ' ').trim() !== paras[i]) p.textContent = paras[i]; });
        else {
          const [first, ...rest] = doc.querySelectorAll('.prose');
          rest.forEach((x) => x.remove()); q('.pull')?.remove();
          first.replaceChildren(...paras.map((s) => { const p = doc.createElement('p'); p.textContent = s; return p; }));
        }
      }
      if (g('pdf')) q('.prose').append(docLink('link', 'i-file', PDF[lang], g('pdf')));
      const hook = doc.createElement('span');
      q('.article').prepend(hook); addMention(rec, hook); hook.remove();
      return null;
    }

    /* Les nombres affichés par le site (« 3 initiatives », « 7 membres ») suivent les changements. */
    function recount() {
      const num = (n, c) => { if (n) n.textContent = n.textContent.replace(/\d+/, c); };
      if (sec === 'attivita') {
        years().forEach((d) => {
          const c = d.querySelectorAll('.ev-list > li').length;
          if (!c) d.remove(); else d.querySelector('.ev-year__count').textContent = `${c} ${COUNT[lang][c > 1 ? 1 : 0]}`;
        });
      }
      if (sec === 'organizzazione') {
        doc.querySelectorAll('.org-group').forEach((x) => num(x.querySelector('.org-sub span'), x.querySelectorAll('.org-list > li').length));
        num(doc.querySelector('#assemblea .org-count'), doc.querySelectorAll('#assemblea .org-list > li').length);
        num(doc.querySelector('#consiglio .org-count'), doc.querySelectorAll('#consiglio .person').length);
        num(doc.querySelector('#comitato .org-count'), doc.querySelectorAll('#comitato .names > li').length);
      }
    }

    // Dans l'aperçu, les liens ne quittent pas la page.
    doc.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && !(a.getAttribute('href') || '').startsWith('#')) e.preventDefault(); }, true);
    doc.addEventListener('submit', (e) => e.preventDefault(), true);

    const go = target || (sec === 'racconti' && cur ? null : doc.querySelector(SEL[sec]));
    if (target) { target.classList.add('cisei-cur'); const d = target.closest('details'); if (d) d.open = true; }
    if (go) go.scrollIntoView({ block: target ? 'center' : 'start', behavior: 'instant' });
    if (go && !target) doc.defaultView.scrollBy({ top: -160, behavior: 'instant' });
  }

  return { url, apply };
})();

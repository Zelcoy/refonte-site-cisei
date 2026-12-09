# Parties communes des pages de la maquette CISEI (version italienne)
import os, html

HERE = os.path.dirname(os.path.abspath(__file__))
LOGO = open(os.path.join(HERE, 'logo.txt'), encoding='utf-8').read().strip()

ICONS = {
 'arrow': '<path d="M5 12h14M13 6l6 6-6 6"/>',
 'menu': '<path d="M4 7h16M4 12h16M4 17h16"/>',
 'close': '<path d="M6 6l12 12M18 6 6 18"/>',
 'access': '<circle cx="12" cy="4.5" r="1.8"/><path d="M5 8.5l7 1.5 7-1.5M12 10v5l-3 6M12 15l3 6"/>',
 'facebook': '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
 'youtube': '<rect x="2.5" y="6" width="19" height="12" rx="3.5"/><path d="m10 9.5 5 2.5-5 2.5z"/>',
 'mail': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 'phone': '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
 'pin': '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 'clock': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 'file': '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 17h5"/>',
 'download': '<path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/>',
 'play': '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 6 3.5-6 3.5z"/>',
 'external': '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
 'book': '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
 'info': '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
 'pen': '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
}

def sprite():
    syms = ''.join(f'  <symbol id="i-{k}" viewBox="0 0 24 24">{v}</symbol>\n' for k, v in ICONS.items())
    return f'<svg width="0" height="0" style="position:absolute" aria-hidden="true">\n{syms}  {LOGO}\n</svg>'

def icon(name, cls='icon icon--sm', style=''):
    st = f' style="{style}"' if style else ''
    return f'<svg class="{cls}"{st} aria-hidden="true"><use href="#i-{name}"/></svg>'

NAV = [('ricerca.html', 'Archivio'), ('storie.html', 'Storie'), ('centro.html', 'Il Centro'),
       ('attivita.html', 'Attività'), ('pubblicazioni.html', 'Pubblicazioni'), ('contatti.html', 'Contatti')]

def head(page, title, desc, css=()):
    extra = ''.join(f'  <link rel="icon" href="img/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="img/apple-touch-icon.png">
  <link rel="stylesheet" href="css/{c}?v=15">\n' for c in css)
    return f'''<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{html.escape(desc, quote=True)}">
  <meta name="theme-color" content="#0b1f2e">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,300&family=Source+Sans+3:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="alternate" hreflang="it" href="{page}">
  <link rel="alternate" hreflang="fr" href="fr/{page}">
  <link rel="stylesheet" href="css/style.css?v=15">
{extra}</head>
<body>
'''

def header(page, active):
    links = '\n'.join(
        f'        <a href="{h}"' + (' aria-current="page"' if h == active else '') + f'>{t}</a>'
        for h, t in NAV)
    return f'''{sprite()}

<p class="mockup-badge" role="note">Maquette — non è il sito ufficiale del CISEI</p>
<a class="skip" href="#main">Vai al contenuto</a>

<header class="site-header site-header--solid">
  <div class="utility">
    <div class="wrap">
      <span>Centro Internazionale Studi Emigrazione Italiana · Genova</span>
      <nav aria-label="Servizi">
        <a href="note-legali.html#accessibilita">{icon('access', style='display:inline;vertical-align:-3px')} Accessibilità</a>
        <a href="contatti.html">Contatti</a>
        <a href="adesione.html">Area Amici</a>
        <div class="lang-switch">
          <button class="lang-switch__btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Lingua: Italiano"><span class="flag flag--it" aria-hidden="true"></span><span class="lang-switch__name">Italiano</span><span class="lang-switch__code">IT</span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
          <ul class="lang-switch__menu" role="list">
            <li><a href="#" hreflang="it" aria-current="true"><span class="flag flag--it" aria-hidden="true"></span>Italiano<small>IT</small></a></li>
            <li><a href="fr/{page}" hreflang="fr"><span class="flag flag--fr" aria-hidden="true"></span>Francese<small>FR</small></a></li>
          </ul>
        </div>
      </nav>
    </div>
  </div>
  <div class="bar">
    <div class="wrap">
      <a class="brand" href="index.html" aria-label="CISEI, home"><svg aria-hidden="true"><use href="#i-logo"/></svg><span class="brand__name"><strong>CISEI</strong><span>Archivio dell'emigrazione</span></span></a>
      <button class="menu-btn" aria-controls="nav" aria-expanded="false" aria-label="Menu"><svg class="icon icon--lg"><use data-toggle href="#i-menu"/></svg></button>
      <nav class="nav" id="nav" aria-label="Principale">
{links}
        <a class="btn btn--primary btn--sm" href="adesione.html">Diventa Amico</a>
      </nav>
    </div>
  </div>
</header>
'''

FOOTER = f'''<footer class="site-footer">
  <div class="wrap footer-main">
    <div>
      <a class="brand" href="index.html" aria-label="CISEI, home"><svg aria-hidden="true"><use href="#i-logo"/></svg><span class="brand__name"><strong>CISEI</strong><span>Archivio dell'emigrazione</span></span></a>
      <address>Centro Internazionale Studi Emigrazione Italiana<br>Commenda di Prè · Piazza della Commenda 2<br>16126 Genova · Tel. 010 557 4156</address>
      <div class="social">
        <a href="https://www.facebook.com/cisei.italiana/" aria-label="Facebook">{icon('facebook')}</a>
        <a href="https://www.youtube.com/@CiseiGenova" aria-label="YouTube">{icon('youtube')}</a>
        <a href="contatti.html" aria-label="Contatti">{icon('mail')}</a>
      </div>
    </div>
    <div><h3>Esplora</h3><ul><li><a href="ricerca.html">Archivio</a></li><li><a href="storie.html">Storie</a></li><li><a href="pubblicazioni.html">Pubblicazioni</a></li><li><a href="attivita.html">Attività</a></li></ul></div>
    <div><h3>Il Centro</h3><ul><li><a href="centro.html">Chi siamo</a></li><li><a href="centro.html#staff">Staff</a></li><li><a href="centro.html#partner">Partner e rete</a></li><li><a href="contatti.html">Contatti</a></li></ul></div>
    <div><h3>Informazioni</h3><ul><li><a href="trasparenza.html">Trasparenza</a></li><li><a href="note-legali.html">Privacy e cookie</a></li><li><a href="note-legali.html#accessibilita">Accessibilità</a></li><li><a href="https://www.ciseionline.it/ciseinet/network/default.asp">CiseiNet</a></li></ul></div>
  </div>
  <div class="footer-bottom">
    <div class="wrap"><span>© 2026 CISEI — Con il sostegno della Fondazione Compagnia di San Paolo</span><span>Maquette · Fotografie in pubblico dominio (Wikimedia Commons)</span></div>
  </div>
</footer>
<script src="js/menu.js?v=15"></script>
</body>
</html>
'''

def page_hero(crumb, label, title_html, lead, img=None, alt=''):
    media = f'<div class="page-hero__media photo"><img src="img/{img}" alt="{alt}" fetchpriority="high"><span class="grain"></span></div>' if img else ''
    return f'''  <section class="page-hero">
    {media}
    <div class="wrap">
      <nav class="crumbs" aria-label="Percorso"><a href="index.html">Home</a><span aria-hidden="true">/</span><span>{crumb}</span></nav>
      <span class="label label--light">{label}</span>
      <h1>{title_html}</h1>
      <p class="lead">{lead}</p>
    </div>
  </section>
'''

def subnav(items):
    lis = ''.join(f'<li><a href="#{a}">{t}</a></li>' for a, t in items)
    return f'  <nav class="subnav" aria-label="In questa pagina"><div class="wrap"><ul>{lis}</ul></div></nav>\n'

def initials(name):
    parts = [p for p in name.replace('-', ' ').split() if p[0].isupper()]
    return (parts[0][0] + parts[-1][0]) if len(parts) > 1 else parts[0][:2]

def write(page, title, desc, active, body, css=('pagine.css',)):
    out = head(page, title, desc, css) + header(page, active) + '\n<div class="page">\n<main id="main">\n' + body + '</main>\n</div>\n\n' + FOOTER
    path = os.path.join(os.environ['MAQUETTE'], page)
    open(path, 'w', encoding='utf-8').write(out)
    print('ok', page, len(out))

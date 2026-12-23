"""Réécrit, sur toutes les pages, le sélecteur de langue et les balises <link hreflang>
pour les cinq langues du site : italien (racine), français, anglais, espagnol, portugais (sous-dossiers).

Usage : python outils/langues.py public
"""
import re, glob, os, sys

LANGS = ['it', 'fr', 'en', 'es', 'pt']
HREFLANG = {'it': 'it', 'fr': 'fr', 'en': 'en', 'es': 'es', 'pt': 'pt-BR'}
# Comme avant : chaque langue est nommée dans la langue de la page (« Francese » sur une page italienne).
NAMES = {
    'it': {'it': 'Italiano', 'fr': 'Francese', 'en': 'Inglese (Stati Uniti)', 'es': 'Spagnolo (America Latina)', 'pt': 'Portoghese (Brasile)'},
    'fr': {'it': 'Italien', 'fr': 'Français', 'en': 'Anglais (États-Unis)', 'es': 'Espagnol (Amérique latine)', 'pt': 'Portugais (Brésil)'},
    'en': {'it': 'Italian', 'fr': 'French', 'en': 'English (United States)', 'es': 'Spanish (Latin America)', 'pt': 'Portuguese (Brazil)'},
    'es': {'it': 'Italiano', 'fr': 'Francés', 'en': 'Inglés (Estados Unidos)', 'es': 'Español (Latinoamérica)', 'pt': 'Portugués (Brasil)'},
    'pt': {'it': 'Italiano', 'fr': 'Francês', 'en': 'Inglês (Estados Unidos)', 'es': 'Espanhol (América Latina)', 'pt': 'Português (Brasil)'},
}
LABEL = {
    'it': 'Lingua: {n}. Scegli la lingua',
    'fr': 'Langue : {n}. Choisir la langue',
    'en': 'Language: {n}. Choose a language',
    'es': 'Idioma: {n}. Elegir idioma',
    'pt': 'Idioma: {n}. Escolher idioma',
}
CHEVRON = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'



def label(page_lang, l):
    """Nom de la langue ; la variante (« (États-Unis) ») est plus discrète."""
    name = NAMES[page_lang][l]
    if ' (' in name:
        base, var = name.split(' (', 1)
        return f'{base} <span class="lang-switch__variant">({var}</span>'
    return name


def flag(lang):
    """Drapeau du pays visé par chaque version : Italie, France, États-Unis (anglais américain),
    Espagne (espagnol, le drapeau le plus reconnu), Brésil (portugais du Brésil)."""
    return f'<span class="flag flag--{lang}" aria-hidden="true"></span>'


def href(page_lang, target, name):
    """Lien d'une page vers sa version dans une autre langue."""
    if target == page_lang:
        return '#'
    up = '' if page_lang == 'it' else '../'
    return f'{up}{name}' if target == 'it' else f'{up}{target}/{name}'


def switch(page_lang, name):
    items = ''.join(
        f'<li><a href="{href(page_lang, l, name)}" hreflang="{HREFLANG[l]}"'
        f'{" aria-current=\"true\"" if l == page_lang else ""}>{flag(l)}<span>{label(page_lang, l)}</span><small>{l.upper()}</small></a></li>'
        for l in LANGS)
    return (f'<div class="lang-switch"><button class="lang-switch__btn" type="button" aria-haspopup="true" '
            f'aria-expanded="false" aria-label="{LABEL[page_lang].format(n=NAMES[page_lang][page_lang])}">{flag(page_lang)}'
            f'<span class="lang-switch__name">{NAMES[page_lang][page_lang]}</span><span class="lang-switch__code">'
            f'{page_lang.upper()}</span>{CHEVRON}</button><ul class="lang-switch__menu" role="list">{items}</ul></div>')


def alternates(page_lang, name, ind):
    lines = [f'{ind}<link rel="alternate" hreflang="{HREFLANG[l]}" href="{href(page_lang, l, name) if l != page_lang else name}">'
             for l in LANGS]
    lines.append(f'{ind}<link rel="alternate" hreflang="x-default" href="{href(page_lang, "it", name) if page_lang != "it" else name}">')
    return '\n'.join(lines) + '\n'


def fix(html, page_lang, name):
    html, n = re.subn(r'<div class="lang-switch">.*?</ul></div>', lambda m: switch(page_lang, name), html, count=1, flags=re.S)
    if n != 1:
        raise ValueError('sélecteur de langue introuvable')
    links = list(re.finditer(r'([ \t]*)<link rel="alternate" hreflang="[^"]+" href="[^"]*">\n', html))
    if not links:
        raise ValueError('balises hreflang introuvables')
    start, end = links[0].start(), links[-1].end()
    return html[:start] + alternates(page_lang, name, links[0].group(1)) + html[end:]


if __name__ == '__main__':
    root = sys.argv[1]
    for lang in LANGS:
        folder = root if lang == 'it' else os.path.join(root, lang)
        for f in sorted(glob.glob(os.path.join(folder, '*.html'))):
            name = os.path.basename(f)
            if name.startswith('_'):
                continue
            s = open(f, encoding='utf-8', newline='').read()
            open(f, 'w', encoding='utf-8', newline='').write(fix(s, lang, name))
            print('ok', lang, name)

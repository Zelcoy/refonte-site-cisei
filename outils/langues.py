"""Réécrit, sur toutes les pages, le sélecteur de langue et les balises <link hreflang>
pour les cinq langues du site : italien (racine), français, anglais, espagnol, portugais (sous-dossiers).

Usage : python outils/langues.py public
"""
import re, glob, os, sys

LANGS = ['it', 'fr', 'en', 'es', 'pt']
HREFLANG = {'it': 'it', 'fr': 'fr', 'en': 'en', 'es': 'es', 'pt': 'pt-BR'}
# Chaque langue est nommée dans sa propre langue : un visiteur reconnaît la sienne
# même s'il ne lit pas la langue de la page.
NAME = {'it': 'Italiano', 'fr': 'Français', 'en': 'English', 'es': 'Español', 'pt': 'Português'}
LABEL = {
    'it': 'Lingua: {n}. Scegli la lingua',
    'fr': 'Langue : {n}. Choisir la langue',
    'en': 'Language: {n}. Choose a language',
    'es': 'Idioma: {n}. Elegir idioma',
    'pt': 'Idioma: {n}. Escolher idioma',
}
GLOBE = ('<svg class="icon lang-switch__globe" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/>'
         '<path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>')
CHEVRON = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'


def href(page_lang, target, name):
    """Lien d'une page vers sa version dans une autre langue."""
    if target == page_lang:
        return '#'
    up = '' if page_lang == 'it' else '../'
    return f'{up}{name}' if target == 'it' else f'{up}{target}/{name}'


def switch(page_lang, name):
    items = ''.join(
        f'<li><a href="{href(page_lang, l, name)}" hreflang="{HREFLANG[l]}" lang="{HREFLANG[l]}"'
        f'{" aria-current=\"true\"" if l == page_lang else ""}>{NAME[l]}<small>{l.upper()}</small></a></li>'
        for l in LANGS)
    return (f'<div class="lang-switch"><button class="lang-switch__btn" type="button" aria-haspopup="true" '
            f'aria-expanded="false" aria-label="{LABEL[page_lang].format(n=NAME[page_lang])}">{GLOBE}'
            f'<span class="lang-switch__name">{NAME[page_lang]}</span><span class="lang-switch__code">'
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

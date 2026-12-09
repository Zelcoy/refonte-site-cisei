"""Réécrit le sélecteur de langue de toutes les pages : noms traduits dans la
langue de la page, placé dans la barre du haut."""
import re, glob, os, sys

# Nom de chaque langue, dans chaque langue de page
NAMES = {
    'it': {'it': 'Italiano', 'fr': 'Francese'},
    'fr': {'it': 'Italien', 'fr': 'Français'},
}
LABEL = {'it': 'Lingua:', 'fr': 'Langue :'}
ORDER = ['it', 'fr']
CHEVRON = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'

def block(page_lang, hrefs, ind):
    n = NAMES[page_lang]
    lines = [f'{ind}<div class="lang-switch">',
             f'{ind}  <button class="lang-switch__btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="{LABEL[page_lang]} {n[page_lang]}"><span class="flag flag--{page_lang}" aria-hidden="true"></span><span class="lang-switch__name">{n[page_lang]}</span><span class="lang-switch__code">{page_lang.upper()}</span>{CHEVRON}</button>',
             f'{ind}  <ul class="lang-switch__menu" role="list">']
    for l in ORDER:
        cur = ' aria-current="true"' if l == page_lang else ''
        lines.append(f'{ind}    <li><a href="{hrefs[l]}" hreflang="{l}"{cur}><span class="flag flag--{l}" aria-hidden="true"></span>{n[l]}<small>{l.upper()}</small></a></li>')
    lines += [f'{ind}  </ul>', f'{ind}</div>']
    return '\n'.join(lines) + '\n'

def fix(html):
    page_lang = re.search(r'<html lang="(\w+)"', html).group(1)
    m = re.search(r'[ \t]*<div class="lang-switch">.*?</ul>\s*</div>\n', html, re.S)
    hrefs = dict((l, h) for h, l in re.findall(r'<a href="([^"]*)"[^>]*hreflang="(\w+)"', m.group(0)))
    html = html[:m.start()] + html[m.end():]
    u = html.index('<div class="utility">')
    m2 = re.compile(r'\n([ \t]*)</nav>').search(html, u)
    at = m2.start() + 1
    return html[:at] + block(page_lang, hrefs, m2.group(1) + '  ') + html[at:]

if __name__ == '__main__':
    root = sys.argv[1]
    for f in glob.glob(os.path.join(root, '*.html')) + glob.glob(os.path.join(root, 'fr', '*.html')):
        s = open(f, encoding='utf-8').read()
        if 'lang-switch' not in s: continue
        open(f, 'w', encoding='utf-8').write(fix(s))
        print('ok', os.path.relpath(f, root))

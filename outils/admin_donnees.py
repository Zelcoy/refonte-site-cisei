"""Extrait les contenus modifiables du site (5 langues) vers public/admin/donnees.js.

Sert de jeu de données à la maquette de l'espace d'administration, et plus tard
de point de départ pour remplir la vraie base de données.

Usage : python -I outils/admin_donnees.py public
"""
import html
import json
import re
import sys
from pathlib import Path

LANGS = ['it', 'fr', 'en', 'es', 'pt']


def txt(s):
    s = re.sub(r'<[^>]+>', ' ', s or '')
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()


def main_of(path):
    s = path.read_text(encoding='utf-8')
    return s[s.find('<main'):s.find('</main>')]


def page(root, lang, name):
    return main_of(root / name if lang == 'it' else root / lang / name)


def first(pattern, s, default=''):
    m = re.search(pattern, s, re.S)
    return m.group(1) if m else default


def activities(m):
    out = []
    for li in re.findall(r'<li><p class="ev-when">(.*?)</li>', m, re.S):
        out.append({
            'date': first(r'datetime="([^"]+)"', li),
            'when': txt(first(r'<time[^>]*>(.*?)</time>', li)),
            'type': txt(first(r'class="ev-type">(.*?)</span>', li)),
            'title': txt(first(r'<h4>(.*?)</h4>', li)),
            'text': txt(first(r'</h4>\s*<p>(.*?)</p>', li)),
            'pdf': first(r'href="([^"]+\.pdf)"', li),
        })
    return out


def stories(m, root, lang):
    out = []
    for href, body in re.findall(r'<a class="story-card" href="([^"]+)">(.*?)</a>', m, re.S):
        prose = ''.join(re.findall(r'<div class="prose">(.*?)</div>', page(root, lang, href), re.S))
        out.append({
            'href': href,
            'title': txt(first(r'<h3>(.*?)</h3>', body)),
            'sub': txt(first(r'<p>(.*?)</p>', body)),
            'text': '\n\n'.join(txt(p) for p in re.findall(r'<p[^>]*>(.*?)</p>', prose, re.S)),
        })
    return out


def books(m):
    out = []
    for b in re.findall(r'<article class="book[^"]*">(.*?)</article>', m, re.S):
        h3 = first(r'<h3>(.*?)</h3>', b)
        out.append({
            'cover': first(r'<img src="([^"]+)"', b),
            'title': txt(first(r'<i>(.*?)</i>', h3) or h3),
            'sub': txt(first(r'class="book__sub">(.*?)</span>', h3)),
            'meta': txt(first(r'class="meta-line">(.*?)</p>', b)),
        })
    return out


def letters(m):
    out = []
    for href, body in re.findall(r'<a href="([^"]+newsletter[^"]*\.pdf)"[^>]*>(.*?)</a>', m, re.S):
        out.append({
            'pdf': href,
            'num': txt(first(r'class="nl-list__num">(.*?)</span>', body)).replace('n. ', '').replace('n.', '').strip(),
            'when': txt(first(r'class="nl-list__date">(.*?)</span>', body)),
            'title': txt(first(r'<strong>(.*?)</strong>', body)),
        })
    return out


def docs(m):
    out = []
    for href, body in re.findall(r'<li><a href="([^"]+\.pdf)">(.*?)</a></li>', m, re.S):
        out.append({'pdf': href, 'title': txt(first(r'<strong>(.*?)</strong>', body)), 'meta': txt(first(r'<small>(.*?)</small>', body))})
    return out


def staff(m):
    out = []
    for b in re.findall(r'<article class="member">(.*?)</article>', m, re.S):
        out.append({
            'photo': first(r'<img class="member__photo" src="([^"]+)"', b),
            'name': txt(first(r'<h3>(.*?)</h3>', b)),
            'role': txt(first(r'<small>(.*?)</small>', b)),
            'text': txt(first(r'<p>(.*?)</p>', b)),
        })
    return out


def organisation(m):
    groups = []
    for sec in re.findall(r'<section[^>]*id="(assemblea|consiglio|comitato)"[^>]*>(.*?)</section>', m, re.S):
        sid, body = sec
        title = txt(first(r'<h2 class="h2">(.*?)</h2>', body))
        if sid == 'assemblea':
            for g in re.findall(r'<div class="org-group">(.*?)</ul></div>', body, re.S):
                sub = txt(re.sub(r'<span>.*?</span>', '', first(r'<h3 class="org-sub">(.*?)</h3>', g)))
                names = [txt(re.sub(r'<small>.*?</small>', '', li)) for li in re.findall(r'<li>(.*?)</li>', g, re.S)]
                groups.append({'id': sid, 'group': title, 'sub': sub, 'items': [{'name': n, 'role': ''} for n in names]})
        elif sid == 'consiglio':
            items = []
            for li in re.findall(r'<li class="person">(.*?)</li>', body, re.S):
                items.append({'name': txt(first(r'<strong>(.*?)</strong>', li)), 'role': txt(first(r'</strong><span>(.*?)</span>', li))})
            groups.append({'id': sid, 'group': title, 'sub': '', 'items': items})
        else:
            names = [txt(li) for li in re.findall(r'<li>(.*?)</li>', body, re.S)]
            groups.append({'id': sid, 'group': title, 'sub': '', 'items': [{'name': n, 'role': ''} for n in names]})
    return groups


def build(root):
    data = {}
    for lang in LANGS:
        data[lang] = {
            'attivita': activities(page(root, lang, 'attivita.html')),
            'racconti': stories(page(root, lang, 'storie.html'), root, lang),
            'libri': books(page(root, lang, 'pubblicazioni.html')),
            'lettere': letters(page(root, lang, 'pubblicazioni.html')),
            'equipe': staff(page(root, lang, 'centro.html')),
            'organizzazione': organisation(page(root, lang, 'organizzazione.html')),
            'trasparenza': docs(page(root, lang, 'trasparenza.html')),
        }
    return data


if __name__ == '__main__':
    root = Path(sys.argv[1] if len(sys.argv) > 1 else 'public')
    data = build(root)
    for key, items in data['it'].items():
        counts = {l: len(data[l][key]) for l in LANGS}
        print(f'{key:15} {counts}')
    out = root / 'admin' / 'donnees.js'
    out.write_text('/* Généré par outils/admin_donnees.py à partir des pages du site. Ne pas modifier à la main. */\n'
                   'window.CISEI_DONNEES = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
    print('écrit :', out)

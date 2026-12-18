# refonte-site-cisei
Refonte du site de l'association CISEI : maquettes, documents et code

## Arborescence

```
repo/
├── public/              ← seul dossier servi sur Internet (racine web)
│   ├── *.html, fr/*.html   pages en italien et en français
│   ├── css/, js/, img/, fonts/
│   └── api/             ← 3 points d'entrée : stato.php, recherche.php, scheda.php
├── src/                 ← code PHP (Modèle / Vue / Contrôleur), jamais servi
│   ├── bootstrap.php
│   ├── Modele/
│   ├── Controleur/
│   └── Vue/
├── config/              ← config.example.php (modèle) ; config.php n'est jamais commité
├── base/                ← description de la base des émigrants (schema.sql, README.md), sans données
├── outils/              ← import des bases Access (import_mdb.py) et générateurs de pages
├── docs/                ← documentation de l'API (api.md), audits, cadrage, benchmark…
└── assets/              ← captures d'écran
```

## Commandes

Version statique (sans PHP ni base de données) :

```
python -m http.server 8765 --directory public
```

puis http://localhost:8765.

Version avec la base des émigrants (PHP 8.1 ou plus) :

```
cp config/config.example.php config/config.php   # une seule fois, puis régler le chemin de la base
php -S localhost:8766 -t public
```

puis http://localhost:8766/ricerca.html.

Construire la base (une fois, sur un PC Windows) : voir [base/README.md](base/README.md).

Régénérer des pages italiennes (attention : réécrit les fichiers dans `public/`) :

```powershell
$env:MAQUETTE = "public"; python outils/pages_it.py; python outils/page_guida.py
python outils/langswitch.py public
```

## Documentation

- [docs/api.md](docs/api.md) : l'API PHP, l'organisation MVC, la configuration et le déploiement.
- [base/README.md](base/README.md) : la base de données des émigrants.
- [public/README.md](public/README.md) : les pages de la maquette et les crédits photos.

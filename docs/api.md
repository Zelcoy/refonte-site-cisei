# API des archives d'émigrants (CISEI)

Petite API PHP en lecture seule qui interroge la base des émigrants (`cisei.sqlite`, ou MySQL). Elle alimente les pages Recherche (`ricerca.html`) et Fiche (`scheda.html`) de la maquette.

Il faut PHP 8.1 ou plus, avec `pdo_sqlite` (ou `pdo_mysql`) et `mbstring`.

## 1. Comment le code est rangé

```
repo/
├── public/                  ← le SEUL dossier visible sur Internet (racine web)
│   ├── ricerca.html, scheda.html, js/archivio.js…
│   └── api/
│       ├── stato.php        ← 3 points d'entrée très courts :
│       ├── recherche.php       ils chargent src/bootstrap.php
│       └── scheda.php          puis lancent un contrôleur
├── src/                     ← le code PHP, jamais servi
│   ├── bootstrap.php        chargement automatique des classes, erreurs, lecture de la config
│   ├── Modele/              Database, Nomi, FontiModele, RicercaModele, SchedaModele
│   ├── Controleur/          Controleur (base), StatoControleur, RicercaControleur, SchedaControleur
│   └── Vue/                 JsonVue, SchedaVue, etichette.php
└── config/                  config.example.php (modèle), config.php (le vrai, jamais commité)
```

Pourquoi deux dossiers ? Tout ce qui est dans `public/` peut être téléchargé par n'importe qui. On n'y met donc que le strict nécessaire. Le code, les requêtes SQL et surtout `config.php` (chemin de la base, mot de passe MySQL) restent dans `src/` et `config/`, à côté.

## 2. Modèle, Vue, Contrôleur (MVC)

Le code est découpé en trois rôles. Chaque classe n'a qu'un seul rôle.

| Rôle | Ce qu'il fait | Dans ce projet |
|---|---|---|
| **Modèle** | Va chercher les données. C'est le seul endroit où il y a du SQL. | `Database` (connexion SQLite ou MySQL), `Nomi` (met les noms en forme : majuscules, sans accents), `FontiModele` (les 9 sources), `RicercaModele` (la recherche), `SchedaModele` (une fiche) |
| **Vue** | Met en forme la réponse. Elle ne lit pas la base. | `JsonVue` (envoie le JSON et les en-têtes HTTP), `SchedaVue` (range les champs d'une fiche dans l'ordre et avec les libellés du site d'origine), `etichette.php` (ces libellés, en italien et en français) |
| **Contrôleur** | Reçoit la requête, vérifie les paramètres, appelle le Modèle, puis passe le résultat à la Vue. | `Controleur` (base commune : lecture des paramètres, langue `it`/`fr`/`en`/`es`/`pt`), `StatoControleur`, `RicercaControleur`, `SchedaControleur` |

### Le chemin d'une requête

Exemple : la page de recherche demande `api/recherche.php?cognome=Rossi&dest=br`.

1. **`public/api/recherche.php`** : le point d'entrée. Il ne fait que deux choses : charger `src/bootstrap.php` (qui prépare le chargement des classes, la gestion des erreurs et la lecture de la configuration), puis lancer `RicercaControleur`.
2. **`RicercaControleur`** (Contrôleur) : lit `cognome`, `nome`, `dest`, `pagina` et `lang`. Il vérifie qu'il y a au moins 2 caractères dans le nom de famille et que la destination existe. Sinon, il renvoie tout de suite une erreur.
3. **`RicercaModele`** (Modèle) : construit la requête SQL (toujours une requête préparée, jamais de texte collé), interroge la table `indice` et renvoie le nombre total de résultats et les 15 lignes de la page demandée.
4. **`JsonVue`** (Vue) : transforme ce tableau PHP en JSON et l'envoie au navigateur.

Le JavaScript de la page (`public/js/archivio.js`) affiche ensuite les résultats.

Les deux autres points d'entrée suivent le même chemin :

- `stato.php` → `StatoControleur` → `FontiModele` → `JsonVue` ;
- `scheda.php` → `SchedaControleur` → `SchedaModele` → `SchedaVue` (avec `etichette.php`) → `JsonVue`.

## 3. Le contrat JSON

| Point d'entrée | Rôle |
|---|---|
| `api/stato.php` | total des fiches et liste des 9 sources |
| `api/recherche.php?cognome=ROSSI&nome=&dest=tutti&pagina=1&lang=it` | recherche (15 résultats par page) |
| `api/scheda.php?fonte=bra&id=516278&lang=fr` | fiche complète, libellés des pages d'origine (`etichette.php`) |

Valeurs de `dest` : `tutti`, `br`, `cg`, `ar`, `ca` et `au` (celles du site d'origine), plus `ge` et des alias (`us`, `brasile`…).

`lang` vaut `it` (par défaut), `fr`, `en`, `es` ou `pt` (une variante comme `pt-BR` est acceptée) : il choisit la langue des libellés et des messages d'erreur. Un libellé absent dans une langue s'affiche en italien (`Testi.php`).

Forme des réponses :

```
stato.php     → {"ok":true,"totale":N,"fonti":[{"code","nome","luogo_registrazione","periodo","fonte","righe"}]}
recherche.php → {"ok":true,"totale":N,"pagina":1,"per_pagina":15,"pagine":P,"risultati":[…]}
scheda.php    → {"ok":true,"fonte":{…},"titolo":{"cognome","nome"},"sezioni":[{"titolo","campi":[{"etichetta","valore"}]}],
                 "famiglia":[{"cognome","nome","eta","parentela","fonte","src_id"}],"archivio":{…}|null}
```

Chaque ligne de `risultati` contient `fonte`, `src_id`, `cognome`, `nome`, `eta`, `data_viaggio`, `anno`, `nave` et `luogo_registrazione`. Le couple `fonte` + `src_id` sert à ouvrir la fiche (`scheda.php?fonte=…&id=…`).

En cas d'erreur, la réponse est toujours `{"ok":false,"errore":"message"}`, avec le code HTTP qui va avec (400 paramètre invalide, 404 fiche introuvable, 500 erreur du serveur).

## 4. Lancer en local

Depuis la racine du dépôt :

```
php -S localhost:8766 -t public
```

Ouvrir ensuite http://localhost:8766/ricerca.html, ou http://localhost:8766/api/stato.php.

Il n'y a pas de routeur : `-t public` fait de `public/` la racine du site, donc `src/` et `config/` ne sont pas accessibles depuis le navigateur.

Sans PHP, on peut voir la version statique (sans base, la recherche reste en mode démonstration) :

```
python -m http.server 8765 --directory public
```

## 5. La configuration

Une seule fois, copier le modèle puis l'adapter :

```
cp config/config.example.php config/config.php
```

Sous Windows (PowerShell) : `Copy-Item config/config.example.php config/config.php`.

Dans `config/config.php`, régler `path` sur le fichier `cisei.sqlite` produit par `outils/import_mdb.py` (voir `base/README.md`). Pour un essai, il peut pointer vers la petite base `test.sqlite` (37 fiches, dont 31 fausses listées dans sa table `test_finti`).

`config/config.php` n'est jamais commité (voir `.gitignore`). `src/bootstrap.php` le cherche dans `../config/` : **`src/` et `config/` doivent toujours rester côte à côte.**

## 6. Passer à MySQL

1. Créer les tables `fonti`, `indice`, `meta` et `scheda_<code>` avec le même schéma (colonnes en `TEXT`, encodage `utf8mb4`), et les mêmes index sur `indice` : `(cognome_norm, nome_norm)`, `(fonte, src_id)` et `(fonte, cognome_norm)`.
2. Y charger les données de `cisei.sqlite`.
3. Dans `config/config.php`, mettre `'driver' => 'mysql'` et remplir le bloc `mysql` (voir `config/config.example.php`) avec un compte qui n'a que le droit `SELECT`.

Aucune autre modification : le Modèle (`src/Modele/`) écrit ses requêtes pour les deux moteurs.

## 7. Déployer sur un hébergement PHP

### Cas idéal : `src/` et `config/` hors de la racine web

La racine web est le dossier que l'hébergeur publie (souvent `public_html/`, `www/` ou `httpdocs/`).

```
compte/                  ← dossier du compte chez l'hébergeur
├── public_html/         ← racine web : y copier le CONTENU de public/
│   ├── index.html, css/, js/, img/…
│   └── api/
├── src/                 ← un niveau AU-DESSUS de la racine web
├── config/              ← idem, avec config.php créé sur le serveur
└── data/cisei.sqlite    ← la base, elle aussi hors de la racine web
```

C'est la même disposition que dans le dépôt : les points d'entrée trouvent `src/bootstrap.php` avec `dirname(__DIR__, 2) . '/src/bootstrap.php'` (deux niveaux au-dessus de `api/`). **Rien à modifier.**

### Si l'hébergeur ne donne accès qu'à la racine web

Il faut alors mettre `src/` et `config/` **dans** la racine web, et les protéger :

```
racine-web/
├── index.html, css/, js/, img/…
├── api/
├── src/      avec son .htaccess et son web.config
└── config/   avec son .htaccess et son web.config
```

1. Envoyer `src/` et `config/` avec leurs fichiers de protection :
   - `.htaccess` pour **Apache** (hébergements Linux) ;
   - `web.config` pour **IIS** (hébergements Windows).

   Les deux interdisent tout accès par le navigateur à ces dossiers. On peut envoyer les deux : chaque serveur ignore le fichier de l'autre.
2. Dans les 3 points d'entrée (`api/stato.php`, `api/recherche.php`, `api/scheda.php`), remplacer
   `dirname(__DIR__, 2) . '/src/bootstrap.php'` par `dirname(__DIR__) . '/src/bootstrap.php'`
   (`src/` n'est plus qu'un niveau au-dessus de `api/`).
3. Placer `cisei.sqlite` dans un dossier que le web ne sert pas, et indiquer ce chemin dans `config/config.php`.

**L'ancien site CISEI est hébergé chez Aruba sous Windows** (pages ASP et `web.config`). Le serveur est donc IIS : les `.htaccess` n'y servent à rien, ce sont les `web.config` qui protègent `src/` et `config/`. Ils n'utilisent que le filtrage des requêtes d'IIS (`requestFiltering`), présent de base : ils restent valides même sans modules supplémentaires. Sur l'ancien site, les bases Access se trouvaient dans un dossier `mdb-database` (d'où le nom de l'archive) : vérifier avec Aruba si ce dossier, protégé du web, peut accueillir `cisei.sqlite`.

Sous **Nginx**, ni `.htaccess` ni `web.config` ne fonctionnent : il faut bloquer `src/` et `config/` dans la configuration du serveur.

### Vérifications après l'envoi

- `https://…/api/stato.php` répond `{"ok":true,…}`.
- Si `src/` et `config/` sont dans la racine web : `https://…/src/bootstrap.php` et `https://…/config/config.php` renvoient une erreur (403 ou 404), jamais le contenu du fichier.
- Les erreurs PHP ne s'affichent jamais (`src/bootstrap.php` les désactive). Elles sont écrites dans le journal du serveur (`error_log`), et le visiteur ne reçoit qu'un message générique.

# La base de données des émigrants

Ce dossier décrit la base de données qui alimente la recherche d'émigrants
du nouveau site du CISEI (Centro Internazionale Studi Emigrazione Italiana, Gênes).

**Important : ce dossier ne contient AUCUNE donnée.** On y trouve seulement
la description de la base (`schema.sql`) et ce mode d'emploi. Les données
restent sur ton PC et sur le serveur, jamais sur GitHub (voir plus bas).

## 1. Ce que contient la base

La base est un seul fichier SQLite, `cisei.sqlite` (environ 1,4 Go, 4 millions de lignes).
Elle est construite à partir des bases Microsoft Access (`.mdb`) de l'ancien
site ciseionline.it, et reprend les 9 registres d'émigrants de la recherche
d'origine.

| Code  | Lieu d'enregistrement | Registre d'origine                               |
|-------|-----------------------|--------------------------------------------------|
| usa   | Stati Uniti           | Castle Garden (arrivées à New York)              |
| arg   | Argentina             | CEMLA, Buenos Aires (1926-1950)                  |
| arg2  | Argentina             | CEMLA, Buenos Aires (1882-1920)                  |
| bra   | Brasile, San Paolo    | Memorial do Imigrante (Hospedaria de São Paulo)  |
| bra2  | Brasile, Santos       | Listes de passagers du port de Santos            |
| can   | Canada                | Library and Archives Canada                      |
| aus   | Australia             | National Archives of Australia                   |
| ge    | Genova                | Archivio di Stato di Genova (Sanità Marittima)   |
| ge2   | Genova                | Archivio di Stato di Genova (1833-1856)          |

Elle contient 4 sortes de tables :

- **`fonti`** : une ligne par registre, avec son libellé, sa mention de source
  (« Fonte ... »), sa période réelle (mesurée sur les données) et son nombre de lignes.
- **`indice`** : l'index de recherche. Une ligne par émigrant, toutes sources
  confondues : nom, prénom, âge, date du voyage, année, navire, port de départ.
  On cherche sur `cognome_norm` et `nome_norm` (le nom en majuscules, sans
  accents, sans espaces en trop).
- **`scheda_<code>`** (par exemple `scheda_usa`) : la fiche complète. Elle
  reprend **toutes** les colonnes de la base d'origine, telles quelles, plus
  `src_id`, le numéro de la fiche dans la base d'origine.
- **`meta`** : la date de l'import et le nombre total de lignes.

Le lien entre l'index et la fiche se fait avec le couple `(fonte, src_id)` :

```sql
-- 1. Recherche : toutes les personnes nommées ROSSI
SELECT id, fonte, src_id, cognome, nome, eta, data_viaggio, nave
FROM indice
WHERE cognome_norm = 'ROSSI'
ORDER BY nome_norm, anno
LIMIT 50;

-- 2. Fiche complète d'un résultat (par exemple fonte = 'usa', src_id = 289604)
SELECT * FROM scheda_usa WHERE src_id = 289604;

-- 3. Libellé et mention de source à afficher sous la fiche
SELECT luogo_registrazione, fonte, periodo FROM fonti WHERE code = 'usa';
```

Le détail de chaque table et de chaque colonne est dans `schema.sql`.

### À savoir sur les données

- Toutes les valeurs des fiches sont en texte (`TEXT`), recopiées telles
  quelles. Les dates de type Access sont écrites au format JJ/MM/AAAA.
- Dans l'index, les dates sont remises au format JJ/MM/AAAA quand c'est
  possible. Les valeurs « nd » (non disponibile) ou « ? » y sont vides.
- Pour les États-Unis, `porto_partenza` contient la **rotta** de la fiche
  d'origine (par exemple « GENOVA NAPOLI »), traduite depuis le code `a3`.
- Pour Gênes et le Canada, il n'y a pas de port de départ dans les données :
  `porto_partenza` est vide.
- Les données d'archives contiennent des fautes de saisie. On ne les corrige
  pas : le site d'origine fait foi.

## 2. Reconstruire la base sur son PC

Il faut un PC **Windows**, car le pilote qui lit les fichiers Access n'existe
que sous Windows.

1. Installer Python 3 (https://www.python.org), en cochant « Add to PATH ».
2. Vérifier que le pilote ODBC Access est installé : chercher « Sources de
   données ODBC (64 bits) » dans le menu Démarrer, onglet « Pilotes ». On doit
   y voir « Microsoft Access Driver (*.mdb, *.accdb) ». Sinon, installer le
   « Microsoft Access Database Engine 2016 Redistributable » (version 64 bits
   si Python est en 64 bits).
3. Installer pyodbc :
   ```
   python -m pip install --user pyodbc
   ```
4. Récupérer l'archive `mdb-database.zip` (demander à l'équipe du CISEI : elle
   n'est pas sur GitHub).
5. Depuis le dossier du dépôt, lancer :
   ```
   python -I outils/import_mdb.py --zip C:/chemin/vers/mdb-database.zip --out C:/cisei-base/cisei.sqlite
   ```
   Le script extrait les bases une par une dans un dossier temporaire, les
   importe, puis les supprime. Il faut environ 5 Go d'espace libre.
   L'import complet prend environ 3 à 4 minutes.

Options utiles :

- `--dir C:/dossier/mdb-database` : si les `.mdb` sont déjà extraits.
- `--only can,bra2` : pour un essai rapide sur quelques registres.
- `--no-vacuum` : pour gagner du temps (le fichier sera un peu plus gros).

**Le fichier `--out` doit être en dehors du dossier du dépôt.**

Pour regarder la base, le plus simple est « DB Browser for SQLite »
(https://sqlitebrowser.org), gratuit.

## 3. Déployer sur un hébergement PHP (Aruba ou autre)

Les données vont **directement de ton PC au serveur**, jamais par GitHub.
GitHub ne sert qu'au code.

### Option A : SQLite (le plus simple)

PHP sait lire SQLite avec PDO (`pdo_sqlite`, présent sur presque tous les
hébergements).

1. Envoyer `cisei.sqlite` sur le serveur par FTP/SFTP, **en dehors du dossier
   public** (par exemple `/home/compte/data/cisei.sqlite`, et non dans
   `public_html/`). Sinon, n'importe qui pourrait télécharger toute la base.
2. Indiquer ce chemin dans `config/config.php` (copie de
   `config/config.example.php`, jamais commitée). L'API du site
   (`src/Modele/Database.php`) ouvre alors la base en lecture seule. Le
   déploiement complet (`public/`, `src/`, `config/`) est expliqué dans
   `docs/api.md`.

   Pour mémoire, voici le principe en PHP :
   ```php
   $db = new PDO('sqlite:/home/compte/data/cisei.sqlite', null, null, [
       PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
   ]);
   $st = $db->prepare('SELECT * FROM indice WHERE cognome_norm = ? LIMIT 50');
   $st->execute([$cognomeNormalise]);
   ```
   Toujours passer par des requêtes préparées (`prepare` + `?`), jamais par
   une concaténation de texte : c'est ce qui protège des injections SQL.

### Option B : MySQL / MariaDB

Le schéma est compatible, à adapter si besoin :

- `TEXT` et `INTEGER` existent en MySQL. Pour indexer des colonnes texte,
  MySQL demande une longueur : utiliser `VARCHAR(100)` pour `cognome_norm`,
  `nome_norm`, `fonte`, ou un index préfixe `INDEX (cognome_norm(50))`.
- `INTEGER PRIMARY KEY` devient `INT PRIMARY KEY` (et `AUTO_INCREMENT` pour
  `indice.id`).
- Les noms de colonnes entre guillemets doubles (`"nom"`) s'écrivent entre
  accents graves en MySQL (`` `nom` ``).
- Utiliser l'encodage `utf8mb4`.

Pour transférer les données : exporter chaque table de `cisei.sqlite` en CSV
(DB Browser for SQLite : Fichier > Exporter > Table en CSV), puis les importer
dans MySQL avec phpMyAdmin (onglet Importer) ou `LOAD DATA INFILE`. Les gros
fichiers (USA, Brésil, Argentine) dépassent souvent la limite de phpMyAdmin :
les découper, ou demander à l'hébergeur un accès SSH.

## 4. Pourquoi les données ne vont jamais sur GitHub

- Le dépôt GitHub est **public** : tout ce qui y est envoyé peut être copié
  par n'importe qui, et reste dans l'historique même après suppression.
- Ce sont des **données d'archives** (Archivio di Stato di Genova, CEMLA,
  Memorial do Imigrante, National Archives...) confiées au CISEI. Le CISEI
  n'a pas le droit de les redistribuer librement.
- Sur le site, les **fiches complètes sont réservées aux Amici del CISEI**
  (les membres). Publier la base reviendrait à tout donner gratuitement.
- Le fichier pèse plus d'1 Go : GitHub refuse les fichiers de plus de 100 Mo.

Le fichier `.gitignore` du dépôt doit donc exclure `*.sqlite`, `*.mdb` et
`*.zip`.

## 5. Sécurité : mots de passe à changer

L'archive de l'ancien site contient des fichiers de configuration avec des
mots de passe en clair, notamment `web.config` (accès aux bases et au
serveur) et les paramètres d'envoi de mails (SMTP). Ces mots de passe
doivent être considérés comme **exposés** :

- les **changer tous** chez l'hébergeur (FTP, base de données, compte mail
  SMTP, panneau d'administration) avant la mise en ligne du nouveau site ;
- ne jamais les recopier dans le nouveau code : les mettre dans
  `config/config.php`, qui est listé dans `.gitignore` et placé en dehors de
  la racine web (`public_html/`), ou à défaut dans un dossier `config/`
  protégé (voir `docs/api.md`).

L'import ne reprend que les registres d'émigrants. Les tables de comptes et
d'adhérents de l'ancien site ne sont jamais importées.

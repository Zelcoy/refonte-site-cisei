# Maquette HTML — direction « Partenze »

Maquette navigable du nouveau site du CISEI (pas encore le site final).

| Page | Fichier |
|---|---|
| Accueil | [index.html](index.html) |
| Résultats de recherche | [ricerca.html](ricerca.html) |
| Fiche d'un émigré | [scheda.html](scheda.html) |
| Adhésion « Diventa Amico » | [adesione.html](adesione.html) |
| Récit d'un migrant | [racconto.html](racconto.html) |

Le logo est celui du site actuel, redessiné en vectoriel d'après l'en-tête du site ([img/logo-cisei.svg](img/logo-cisei.svg)). Le fichier original reste à demander à l'association.

Toutes les pages s'adaptent au mobile. Les pages de recherche et de fiche montrent de **vraies fiches d'archives**, tirées des registres d'origine (aucune donnée inventée). En local, avec PHP et la base, la recherche interroge la vraie base des émigrants ; sans eux, les pages affichent quelques fiches réelles d'exemple.

Ce dossier `public/` est le seul qui sera servi sur Internet. Le code PHP de la recherche est dans `src/` (voir [docs/api.md](../docs/api.md)).

## Ouvrir la maquette

Ouvrir `index.html` dans un navigateur, ou lancer un petit serveur local depuis la racine du dépôt :

```powershell
python -m http.server 8765 --directory public
```

puis aller sur http://localhost:8765.

Avec la recherche dans la vraie base (PHP 8.1 ou plus, et `config/config.php` en place) :

```powershell
php -S localhost:8766 -t public
```

puis aller sur http://localhost:8766/ricerca.html.

## Crédits photos

Photos libres de droits (domaine public ou CC0) ; le détail figure aussi dans la page « Note legali ». Les vignettes de `img/yt/` sont celles des vidéos YouTube du CISEI.

| Fichier | Sujet | Source |
|---|---|---|
| depart.jpg | Départ d'émigrants pour l'Afrique du Sud à bord du Tabinta, 2 octobre 1948 (Steenkamp / Anefo, Nationaal Archief, CC0) | [Wikimedia](https://commons.wikimedia.org/wiki/File:Vertrek_Tabinta_met_emigranten_voor_Zuid-Afrika,_Bestanddeelnr_903-0360.jpg) |
| partenza.jpg | Départ d'émigrants à bord du Montebello, Kristiania (Oslo), mai 1903 (Anders Beer Wilse, Norsk Folkemuseum, domaine public) | [Nasjonalbiblioteket](https://www.nb.no/items/25a3c03f0b9bdc4fbfe2e8d05d071e63) |
| trieste.jpg | Migrants à bord du Castel Verde, départ de Trieste pour l'Australie, 1953-1954 (Australian National Maritime Museum, pas de restriction connue) | [Wikimedia](https://commons.wikimedia.org/wiki/File:Migrants_on_board_CASTEL_VERDE_departing_Trieste,_Italy_for_Australia,_1953-1954_(8425195213).jpg) |
| santos.jpg (**plus utilisée** par les pages) | Migrants italiens débarquant à Santos, 1907 | [Wikimedia](https://commons.wikimedia.org/wiki/File:Steamship_Rio_Amazonas_migrants_from_Italy_disembark_at_Port_of_Santos_in_Brazil_1907.png) |
| porto.jpg | Le port de Gênes, carte postale, 1900 | [Wikimedia](https://commons.wikimedia.org/wiki/File:Genova_-_Il_Porto_(1900).jpg) |
| famiglia.jpg | Famille italienne, Ellis Island, 1905 (Lewis Hine) | [Wikimedia](https://commons.wikimedia.org/wiki/File:Italian_family_in_the_baggage_room,_Ellis_Island,_1905.jpg) |
| ritratto.jpg | Immigrée italienne à Ellis Island (LACMA) | [Wikimedia](https://commons.wikimedia.org/wiki/File:Italian_at_Ellis_Island_LACMA_M.90.30.2.jpg) |
| attesa.jpg | Immigrés italiens en attente, Ellis Island, 1908 (Lewis Hine, NYPL) | [Wikimedia](https://commons.wikimedia.org/wiki/File:Group_of_Italian_immigrants_waiting_at_Ellis_Island_by_Lewis_Hine_(1908,_NYPL_460704)_(front).jpg) |
| stazione.jpg | Salle d'attente de la gare, Ellis Island, 1905 (Lewis Hine, NYPL) | [Wikimedia](https://commons.wikimedia.org/wiki/File:Group_of_Italians_in_the_railroad_waiting_room,_Ellis_Island_by_Lewis_Hine_(1905,_NYPL_212054)_(mounted_with_caption).jpg) |
| commenda.jpg | La Commenda di San Giovanni di Prè, Gênes (siège du CISEI) | [Wikimedia](https://commons.wikimedia.org/wiki/File:Commenda_di_San_Giovanni_di_Pre_Genoa.jpg) |
| gruppo.jpg | Immigrés italiens à Ellis Island (DPLA) | [Wikimedia](https://commons.wikimedia.org/wiki/File:Italian_immigrants_at_Ellis_Island_-_DPLA_-_b9d217b61124f5e819bfccb0b7e60c2e.jpg) |

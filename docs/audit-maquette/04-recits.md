# Audit UX 04 : pages « Récits » (ordinateur)

Pages : `maquette/fr/storie.html` (liste) et `maquette/fr/racconto.html` (un récit). En-tête et pied de page communs exclus.
Méthode : lecture du code, captures pleine page en 1440 px de large (Chrome headless), comparaison avec le site d'origine lu en ligne le 17/12/2026 : la liste `/raccontimigranti/`, les 8 récits `storia_01` à `storia_08`, la liste `/storiemigranti/` et les 6 pages `db_*_1.asp`.
Gravité selon Nielsen : 0 = pas un problème, 1 = cosmétique, 2 = mineur, 3 = majeur, 4 = bloquant.

---

## 1. Verdict en 3 phrases

Le texte du récit lui-même est bien fait : il reprend fidèlement l'original (dates, noms et citations vérifiés), dans une colonne étroite et en gros caractères, agréable à lire. Le problème, c'est tout ce qu'on a mis autour : la page du récit fait environ 13 écrans, avec 11 blocs en plus du texte (frise, fiche de démonstration, liste de personnes, photos sans rapport, deux systèmes de « récit suivant »…). Plusieurs de ces éléments n'existent pas sur le site d'origine. Sur la page liste, 7 récits sur 8 et les 6 bases renvoient vers « le site actuel » dans un nouvel onglet : un visiteur ne comprendra pas pourquoi il quitte le nouveau site.

---

## 2. Inventé ou absent de l'original

Rappel de ce qu'il y a sur l'original. **Liste des récits** : un paragraphe d'introduction et 8 titres, sans numéro, sans résumé, sans lieu, sans image. **Récit n° 1** : titre, sous-titre (« Giuseppe Davide Canepa. Storia di un chiavarese in California. »), chapeau en italique, auteur, texte continu sans intertitres, liste « FONTI DATI ». Il n'y a ni image ni lien vers d'autres récits. **Mini-bases** : 6 titres sur la liste ; chaque page contient un sous-titre, le nombre de noms, la source et un formulaire Nom/Prénom.

**Ce qui est conforme** (vérifié) :
- les 8 titres, dans l'ordre de l'original (01, 08, 02, 03, 04, 05, 06, 07) ;
- l'auteur, Stefano Lanza pour les 8 récits ;
- les noms des protagonistes (Canepa, Rubatto, Rossignoli, Sambado, Zappettini et Olivieri, Catherine et Laura Lagomarsino, Lorenzo Lagomarsino, Eligio Pizzorno) ;
- les 6 titres de bases, leurs descriptions et leurs chiffres (670, 417, 1 002, 786, 763 et 9 010 noms) ;
- dans le récit n° 1 : toutes les dates (24/08/1896, 20/07/1920, 03/08/1920, 1925, 18/01/1929, 1931, 1935, 1941, 1955, 1964, 20/07/1978), les noms cités, la citation « Un contadino era in Italia a Leivi… », la réponse de Dena « No, e per andare dove! » et la liste des documents ;
- l'adresse segreteria@ciseionline.it, qui figure sur la page Contatti de l'original.

| Élément | Où | Ce qu'il y a sur l'original | Proposition |
|---|---|---|---|
| Accroche « Derrière les registres, *des vies.* » et chapeau « Récits, portraits biographiques et traces d'archives… » | storie, haut de page | Rien de tel. L'introduction dit en substance que la base rassemble des récits et de courtes biographies de migrants, parfois accompagnés de documents, lettres, journaux et photos. | Remplacer par la traduction de l'introduction d'origine, sans accroche. |
| Photo « Famille italienne… Ellis Island, 1905 » (Wikimedia) | storie, haut de page | Aucune image | Retirer, ou utiliser une vraie photo fournie par le CISEI. |
| Numérotation « Récit n° 01 » à « n° 08 » | storie (8 cartes), racconto (« N° 01 »), cartes « Récits liés » | Pas de numéros. De plus, le « n° 02 » de la maquette correspond à `storia_08`, ce qui prête à confusion. | Supprimer les numéros. |
| Étiquettes d'itinéraire (« Leivi → Linden (Californie) », etc.) | storie, 8 cartes | Aucune information de lieu sur la liste. Deux étiquettes sont fausses ou trompeuses : **n° 02** « Turin, Loano → Uruguay, Argentine » (Mère Rubatto est née à Carmagnola, et sa mission au Brésil manque) ; **n° 06** « San Colombano Certenoli → Californie » (les deux sœurs sont nées à Altaville, en Californie, avant de grandir en Italie). | Supprimer les étiquettes. |
| Résumés des cartes (« l'histoire d'un homme de la région de Chiavari… ») | storie, 8 cartes | La liste n'en a pas, mais chaque récit a un sous-titre, par exemple « Storia della famiglia Rossignoli tra Monterosso e l'America Latina ». | Remplacer chaque résumé par la traduction du sous-titre d'origine, sans rien ajouter. |
| Phrases sur l'état de la maquette (« Tous sont publiés en italien sur le site actuel… le récit n° 01 est proposé ici en français », « Lire sur le site actuel » ×7, « Base de données · site actuel, en italien » ×6) | storie | — (ce n'est pas du contenu) | Supprimer. Une fois en ligne, le « site actuel », ce sera le nouveau site. |
| Titres de section « Récits et portraits biographiques de migrants. » et « Six bases de données thématiques. » | storie | Les noms d'origine sont « Racconti migranti » et « Tracce di storie migranti ». | Garder seulement les noms d'origine traduits : « Récits de migrants » et « Traces d'histoires migrantes ». |
| Bloc « Une question sur ces récits ou ces bases de données ? » et entrée « Écrire au CISEI » dans le sous-menu | storie, bas de page | Rien sur ces pages. L'adresse existe sur la page Contatti. | Supprimer : le contact est déjà dans le pied de page. |
| Sous-titre réécrit « De Leivi aux champs de Californie : … devint maître de sa propre terre » | racconto, haut de page | Sous-titre : « Giuseppe Davide Canepa. Storia di un chiavarese in California. » | Mettre la traduction du sous-titre d'origine : « Giuseppe Davide Canepa. Histoire d'un Chiavarais en Californie. » |
| Intertitres « I · Le départ / De Gênes à New York, avec son ami Michele », « II · Linden… / Chez l'oncle Luigi… », « III · Quarante acres / Une famille ligure… » | racconto, dans le texte | Texte continu, sans intertitres | Retirer. Si on veut découper le texte, faire valider les intertitres par le CISEI avant publication. |
| « 6 minutes de lecture » | racconto, haut de page | Absent | Retirer. |
| Fil d'Ariane « Leivi → Californie » | racconto | Absent (et différent du titre) | Mettre le titre du récit. |
| 4 photos d'illustration (port de Gênes en 1900, Ellis Island en 1905 et 1908, Lewis Hine) | racconto, haut de page et dans le texte | Aucune image. Les sources citent de vraies photos de la famille (Canepa en France en 1918, la malle, la maison, la camionnette…), qui ne sont pas en ligne. | Retirer les photos d'illustration. Demander au CISEI les photos de la famille ; s'il n'y en a pas, aucune image dans le texte. |
| Encadré « Exemple de fiche · À préciser · Canepa, Giuseppe Davide » et lien vers une fiche de démonstration (`scheda.html`) | racconto, au milieu du texte (et dans l'encadré « En bref », masqué sur ordinateur) | Le récit ne renvoie à aucune fiche. La fiche de la maquette contient des données fictives. | Supprimer. |
| Bloc « Personnes citées » avec 8 liens vers une recherche dans les archives | racconto, après le texte | Absent. Rien ne garantit que ces personnes figurent dans la base : « Canepa » donnera beaucoup d'homonymes. | Supprimer. |
| Frise chronologique (8 dates) | racconto, après le texte | Absente. Les dates sont exactes, mais la formule « le domaine en compte désormais quarante » est une interprétation. | Supprimer : la frise répète le texte. |
| Bloc « Récits liés : les mêmes familles », avec phrases d'explication (« Alessandro Sambado épouse Laura Lagomarsino… ») | racconto, bas de page | Aucun lien entre récits. Les liens familiaux sont exacts (vérifiés dans les récits 03, 04, 05 et 06), mais ces phrases ont été rédigées pour la maquette. | Remplacer par un simple « Récit précédent / Récit suivant », dans l'ordre de l'original. |
| Traduction française intégrale du récit n° 1 | racconto | L'original n'existe qu'en italien. La traduction est fidèle sur les points vérifiés. | Faire relire et valider la traduction par le CISEI. |
| Boutons « Partager » et « Imprimer », barre de progression de lecture | racconto | Absents | Pas du contenu, mais du bruit. Voir le tableau 3. |

---

## 3. Problèmes d'ergonomie

| # | Page | Élément | Problème | Gravité | Recommandation simple | Principe |
|---|---|---|---|---|---|---|
| 1 | storie | Les 8 cartes de récits | Les 8 cartes se ressemblent mais ne réagissent pas pareil : une ouvre une page du nouveau site, les 7 autres ouvrent l'ancien site ASP dans un nouvel onglet. Le visiteur ne sait pas à quoi s'attendre. | 3 | Un seul comportement : reprendre les 8 textes existants dans le même modèle de page que le n° 1 (reprendre l'existant n'est pas inventer). | Cohérence (Nielsen n° 4), loi de Jakob |
| 2 | storie | Mentions « site actuel », « en italien », « nouvel onglet » (16 fois sur la page) | Ce vocabulaire de chantier n'a pas de sens pour un visiteur, et ces mentions répétées chargent chaque carte. | 3 | Supprimer. S'il reste des liens externes, l'indiquer une seule fois en tête de section. | Langage de l'utilisateur (n° 2), minimalisme (n° 8) |
| 3 | storie | Sous-menu collant « Récits de migrants / Traces… / Écrire au CISEI » | C'est un troisième niveau de navigation (menu, puis sous-menu, puis cartes) pour une page de deux sections, et le troisième lien mène à un bloc de deux lignes. | 2 | Supprimer le sous-menu : deux titres de section suffisent. | Loi de Hick, minimalisme (n° 8) |
| 4 | storie | Haut de page et titres de section | Le mot « récits » est répété 5 fois avant la première carte (menu, étiquette, chapeau, étiquette de section, grand titre de section), et le texte d'introduction est long. On défile sans rien apprendre. | 2 | Un seul titre (« Récits de migrants »), l'introduction d'origine en 2 lignes, puis directement la liste. | Minimalisme (n° 8), Pareto |
| 5 | storie | Contenu de chaque carte | Chaque carte a 6 éléments (numéro, titre italien, traduction et résumé, itinéraire, badge « IT/FR », lien), soit environ 48 éléments pour 8 récits. Les badges « IT/FR » sont cryptiques. | 2 | Garder par carte : titre (français, avec l'italien en petit), sous-titre d'origine, et la carte entière cliquable. | Miller/Cowan (mémoire limitée), minimalisme (n° 8) |
| 6 | storie | Section des 6 bases | Le terme « bases de données thématiques » est technique, et on ne dit pas ce qu'on peut y faire (chercher un nom de famille). Chaque carte répète la même ligne de lien. | 2 | Titre clair : « Chercher un nom dans 6 listes thématiques ». Une ligne par base : titre et nombre de noms. | Langage de l'utilisateur (n° 2), reconnaissance plutôt que rappel (n° 6) |
| 7 | storie | Deux usages différents à poids égal | « Lire une histoire » et « chercher un nom dans une liste » sont présentés au même niveau : aucun appel à l'action principal. | 2 | Mettre les récits en premier. Pour les bases, un lien sobre en bas, ou un rattachement à la recherche « Archives », qui fait la même chose. | Un appel à l'action par écran, divulgation progressive |
| 8 | storie | Espacements | Environ 4,4 écrans pour 14 liens, avec de grands vides entre les sections. | 1 | Réduire les marges verticales. | Pareto |
| 9 | storie et racconto | Photo d'Ellis Island en 1905 | La même photo apparaît en haut de la liste et au milieu du récit. | 1 | Retirer (voir tableau 2). | Minimalisme (n° 8) |
| 10 | racconto | Longueur totale | Environ 12 100 px, soit plus de 13 écrans. Le texte s'arrête vers le 9ᵉ écran ; il reste ensuite 4 écrans de blocs annexes, puis le pied de page. | 3 | Ne garder que le texte, les sources et une navigation simple (voir priorité 2). | Pareto, divulgation progressive |
| 11 | racconto | 11 blocs autour du texte | Infos du haut de page (3), photo, fiche de démonstration, citation mise en avant, double photo, frise, documents, personnes citées, auteur et boutons, récit suivant, récits liés, ligne de contact. Le lecteur ne sait plus où est l'essentiel. | 3 | Passer de 11 blocs à 3 : documents (sources), lien vers l'original, récit précédent et suivant. | Minimalisme (n° 8), loi de Hick |
| 12 | racconto | Répétitions | Le chapeau réécrit et le 1er paragraphe disent la même chose. La frise répète les dates du texte. La citation mise en avant reprend une phrase qui revient à la fin. Le paragraphe sur les sources et la liste « Documents » se recoupent. Le contact apparaît 2 fois en plus du pied de page. | 3 | Garder chaque information une seule fois. | Minimalisme (n° 8) |
| 13 | racconto | Encadré « Exemple de fiche · À préciser » | Un badge de travail interne visible du public, et une fiche fictive qui peut être prise pour un vrai document d'archives. | 3 | Supprimer. | Visibilité de l'état du système (n° 1), prévention des erreurs (n° 5) |
| 14 | racconto | « Personnes citées » (liens vers la recherche) | C'est une promesse implicite (« ces personnes sont dans la base ») que rien ne garantit. Le visiteur risque de tomber sur des homonymes. | 2 | Supprimer. | Prévention des erreurs (n° 5) |
| 15 | racconto | Navigation entre récits | Trois systèmes se concurrencent : « Récit suivant » (Mère Rubatto), « Récits liés » (4 cartes, sans le n° 02) et « Tous les récits ». Tous ouvrent l'ancien site, et il n'y a pas de « précédent ». | 2 | Une seule barre « ← Récit précédent / Récit suivant → » dans l'ordre de l'original, plus un lien « Tous les récits ». | Cohérence (n° 4), un appel à l'action, loi de Hick |
| 16 | racconto | Photos d'illustration au milieu du texte | Elles coupent la lecture, et elles montrent d'autres personnes en 1905 et 1908 alors que Canepa arrive en 1920. Les légendes doivent préciser « il ne s'agit pas de la famille Canepa ». Placée à côté du texte, une image est lue comme se rapportant à lui. | 2 | Retirer (voir tableau 2). | Gestalt (proximité), langage de l'utilisateur (n° 2) |
| 17 | racconto | Haut de page photo d'environ 830 à 900 px de haut | Sur un écran de 1440×900, la première ligne du récit n'apparaît qu'après défilement. | 2 | Haut de page bas (titre, sous-titre, auteur), le texte visible dès l'arrivée. | Minimalisme (n° 8), Pareto |
| 18 | racconto | Intertitres numérotés I, II, III, avec une petite étiquette en majuscules au-dessus | Deux niveaux de titre par section, et un contenu inventé (voir tableau 2). | 2 | Retirer. | Règle n° 1, minimalisme (n° 8) |
| 19 | racconto | Citation mise en avant avec double crédit (traduction et original italien) | Bloc lourd, qui répète le texte. | 1 | Retirer. La phrase reste dans le texte. | Minimalisme (n° 8) |
| 20 | racconto | « Partager », « Imprimer », barre de progression, « 6 minutes de lecture », fil d'Ariane « Leivi → Californie » | Petites fonctions et indications qui s'additionnent. Le fil d'Ariane ne reprend pas le titre. | 1 | Garder au plus « Imprimer ». Fil d'Ariane : Accueil / Récits / titre du récit. | Minimalisme (n° 8), cohérence (n° 4) |
| 21 | racconto | Lien « Lire le récit original (en italien) » | Il est caché à l'intérieur du bloc « Personnes citées ». | 1 | Le mettre juste sous le nom de l'auteur, en haut ou en bas du texte. | Reconnaissance (n° 6) |
| 22 | racconto | Typographie du texte | Point positif : colonne de 680 px, environ 65 à 70 caractères par ligne, police de 19 à 21 px, interligne de 1,75. Un long récit se lit bien. | 0 | À garder tel quel. | — |

---

## 4. Les 5 simplifications prioritaires

1. **Une seule façon de lire un récit.** Mettre les 8 textes existants (les originaux italiens, plus la traduction française quand elle est validée) dans le même modèle de page que le n° 1. Supprimer partout « site actuel », « en italien » et « nouvel onglet ». Si ce n'est pas faisable tout de suite, présenter honnêtement une simple liste de liens avec une seule phrase d'explication en tête.
2. **Page récit : le texte et presque rien d'autre.** Garder le titre, le sous-titre d'origine, l'auteur, le texte, la liste « Documents » (les sources de l'original), le lien vers l'original et une barre « récit précédent / suivant ». Supprimer la frise, la fiche de démonstration, les personnes citées, la citation mise en avant, les photos d'illustration, « Récits liés », Partager et la ligne de contact. On passe de 11 blocs à 3, et la page perd environ la moitié de sa hauteur.
3. **Retirer tout ce qui n'est pas dans l'original.** Les numéros « Récit n° », les étiquettes d'itinéraire (dont deux sont fausses), les intertitres I à III, le chapeau réécrit, l'accroche « Derrière les registres, des vies. », le temps de lecture et les photos Wikimedia. Remplacer les résumés des cartes par les sous-titres d'origine traduits.
4. **Page liste : un titre, une liste.** Supprimer le sous-menu d'ancres et le bloc « Une question ? ». Réduire le haut de page à un titre et à l'introduction d'origine. Chaque carte affiche le titre (en français, avec l'italien en petit), le sous-titre d'origine, et elle est cliquable en entier.
5. **Mini-bases en langage simple et au second plan.** Un intitulé qui dit ce qu'on fait, comme « Chercher un nom dans 6 listes thématiques ». Une ligne par base (titre et nombre de noms), placée après les récits ou rattachée à la recherche « Archives ». La mention « en italien » n'apparaît qu'une fois.

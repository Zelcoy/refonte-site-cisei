# Audit UX : page d'accueil (ordinateur, 1440 px)

Périmètre : `maquette/fr/index.html`, avec vérification de `maquette/index.html` (IT). En-tête et pied de page exclus.
Sources de comparaison : accueil d'origine (`ciseionline.it/2012/index.asp` et capture `index_desktop1280.png`), pages d'origine `archivio.asp`, `amicicisei.asp`, `centrostudi.asp`, `sede.asp`, `raccontimigranti/storia_01.asp`, ainsi que `docs/arborescence.md` et `docs/audit-site-existant.md`.
Date : 17/12/2026.

---

## 1. Verdict

Le haut de page est clair : on comprend tout de suite que le site sert à chercher un ancêtre, et le formulaire est visible sans défiler, comme sur le site d'origine. Ensuite, la page s'allonge : 7 écrans d'environ un écran chacun, 14 liens et boutons, et un même message répété plusieurs fois (« 3 millions de fiches », « Devenez Ami », les destinations). C'est cette répétition qui donne l'impression que « c'est compliqué ». Quelques textes ne viennent pas du site d'origine, et une phrase est même fausse (Ellis Island). Il suffit de retirer ou de corriger quelques éléments, sans changer la mise en page.

---

## Mesures

| Mesure | Valeur |
|---|---|
| Hauteur totale à 1440 px | **6 582 px, soit 7,3 écrans de 900 px** (contenu sans le pied : 5 886 px, soit 6,5 écrans) |
| Hauteur des blocs | Haut de page 953, Archives 1 070, Voyage 1 050, Récit 968, Notre histoire 840, Amis 1 007, pied de page 696 |
| Liens et boutons visibles hors en-tête et pied | **14** (13 liens et 1 bouton), plus 2 champs (nom et destination). Un 15ᵉ lien, « Comparer les trois formules », existe mais il est masqué sur ordinateur |
| Liens et boutons de toute la page | 57 (en-tête 18, contenu 16 dont le menu déroulant des destinations, pied 21) |
| Boutons pleins (bleus) dans le contenu | 3 : « Rechercher », « Lire le récit », « Devenez Ami ». Avec l'en-tête et le pied, la page compte 5 boutons d'appel |
| Liens vers l'adhésion | 3 dans le contenu (note sous la recherche, « Devenez Ami », « Devenez bienfaiteur ») et 2 dans l'en-tête (« Espace Amis », « Devenez Ami ») |
| Parité IT / FR | Même structure et mêmes liens (14 et 14). Petits écarts : le champ s'appelle « Partito verso » en IT et « Destination » en FR ; la citation FR précise « traduit de l'italien » |

## Inventaire des blocs, de haut en bas

| Bloc | À quoi il sert | Repris de l'accueil d'origine ? | Actions | Redondance |
|---|---|---|---|---|
| Haut de page (photo, titre, recherche) | Chercher un ancêtre | **Oui** : sur l'original, « Archivio on line » est le premier bloc, avec Cognome, Nome, destinations et la mention « fiches complètes réservées aux Amici ». La maquette retire le champ Prénom (c'est une simplification acceptable) | 3 (champ, menu, « Rechercher ») et le lien « Amis du CISEI » | Les destinations reviennent dans le bloc 02 |
| 01 Les archives (portrait, 3 chiffres) | Dire ce que contient l'archive | **En partie** : la phrase d'intro de l'original (date, départ, destination, voyage, famille) et la page `archivio.asp` (« quasi 3 milioni di schede ») | 1 (« Comment rechercher un ancêtre ») | Le chiffre « 3 millions » revient dans le bloc 05 et dans la description de la page |
| 02 Le voyage (3 photos « en trois actes », destinations) | Raconter le voyage et montrer les destinations | **Non** pour les 3 photos et le texte. **Oui** pour les dates des destinations, qui viennent de `archivio.asp` | 5 liens de destination | Les mêmes destinations que le menu de recherche ; la photo du port de Gênes revient en fond du bloc 05 |
| 03 Récits de migrants (Canepa) | Donner envie par une histoire vraie | **Pas sur l'accueil**, mais le récit existe sur l'original (`raccontimigranti/storia_01.asp`) et l'intro de l'original promet « un breve racconto » | 2 (bouton plein « Lire le récit », lien « Tous les récits ») | Non |
| 04 Notre histoire (Commenda) | Présenter le Centre | **Pas sur l'accueil** ; textes de `centrostudi.asp` et `sede.asp` | 1 (« Découvrir le Centre ») | Doublon du menu « Le Centre » et du pied de page (acceptable, c'est un résumé) |
| 05 Amis du CISEI (3 formules) | Faire adhérer | **En partie** : les montants et les noms viennent de `amicicisei.asp` ; l'accueil d'origine n'avait qu'un lien « Amici del Cisei » | 3 boutons (+1 lien masqué) | Doublon du bouton « Devenez Ami » de l'en-tête, du lien « Espace Amis » et de la note sous la recherche ; le chiffre « 3 millions » est répété |

Ce qui était sur l'accueil d'origine et n'est pas sur l'accueil de la maquette : le bloc CiseiNet (déplacé dans le pied de page), « In primo piano » (vide sur l'original), les liens Facebook et YouTube (dans le pied de page), le bandeau 5x1000, la liste des musées où consulter l'archive (MEM-Galata, MUSEL), la liste des musées de l'émigration, les logos des partenaires. Ces retraits sont cohérents avec `docs/arborescence.md` et vont dans le sens de la simplification.

## Vérification des chiffres

| Chiffre de la maquette | Ce que dit l'original | Verdict |
|---|---|---|
| « près de 3 millions de fiches » (blocs 01 et 05, description de la page) | `archivio.asp` : « quasi 3 milioni di schede ». **Mais** `amicicisei.asp` dit avoir dépassé « 5 milioni di schede nominative » | Exact selon la page Archivio. L'original se contredit : **à confirmer avec l'association** |
| « plus d'un demi-million attendent d'être numérisées » (bloc 05) | `archivio.asp` : « più di mezzo milione di nomi ancora da digitalizzare » | Exact (l'original parle de « noms », pas de « fiches ») |
| « 1820 — 1950 » (haut de page, bloc 01) | Sources de l'archive : New York 1820–1912, Santos 1888–1912, Buenos Aires 1926–1950, Gênes (départs) 1833–1856 | Exact (de la date la plus ancienne à la plus récente) |
| « 130 ans de départs » (bloc 01) | Aucun chiffre de ce type. 1820–1950 sont surtout des dates d'**arrivée** ; les registres de départ de Gênes couvrent 1833–1856 | **Calcul de la maquette, pas un chiffre de l'original, et un peu trompeur** (« de départs ») |
| « 5 pays d'arrivée » (bloc 01) | Le formulaire de l'accueil propose 5 destinations (Brésil, États-Unis, Argentine, Canada, Australie). Mais la page Archivio ne cite des sources que pour 3 pays d'arrivée | Défendable (repris du formulaire), mais **pas un chiffre écrit sur l'original** |
| New York · États-Unis · 1820–1912 | Castle Garden-Battery Park, 1820–1912 | Exact |
| Santos · Brésil · 1888–1912 | Memorial do Imigrante de São Paulo, 1888–1912 | Exact |
| Buenos Aires · Argentine · 1926–1950 | CEMLA, 1926–1950 | Exact |
| « Fondé en 2006 » | `centrostudi.asp` : association depuis le 12 juin 2006 (projet lancé en 2001 par l'Autorité portuaire) | Exact |
| « siège du CISEI depuis 2005 » | `centrostudi.asp` : installation à la Commenda en juillet 2005 | Exact (mais « siège depuis 2005 » juste avant « fondé en 2006 » peut surprendre) |
| Canepa : 1920, Leivi près de Chiavari, Californie, 40 acres, Stefano Lanza, citation | `storia_01.asp` : départ de Gênes le 20/07/1920, Linden (Californie), 20 + 20 acres, auteur Stefano Lanza, citation identique | Exact |
| 15 € / 50 € / sur mesure | `amicicisei.asp` : 15 €, 50 €, « modalità da concordare » | Exact |

---

## 2. Inventé ou absent de l'original

| Élément | Où | Ce qu'il y a sur l'original | Proposition |
|---|---|---|---|
| Phrase « Du quai de Gênes à la salle d'attente d'Ellis Island : les étapes que chaque fiche des archives permet de retracer » | Bloc 02, en haut à droite | Aucune source Ellis Island. La source américaine du CISEI est **Castle Garden-Battery Park** (1820–1912). Une fiche donne la date, le départ, la destination, le voyage et la famille, pas « les étapes » | **Retirer** (c'est faux : un généalogiste croira trouver les registres d'Ellis Island) |
| Récit « De Gênes au monde, en trois actes » (Le départ, L'attente, Un nouveau départ) et ses 3 photos | Bloc 02 | Rien de tel sur l'original (les photos viennent de Wikimedia Commons) | **Retirer les 3 photos et le titre**, garder seulement la bande « Où sont-ils allés ? » (reprise de `archivio.asp`). Sinon, au minimum retirer la phrase ci-dessus |
| « 130 ans de départs » | Bloc 01, chiffres | Pas sur l'original ; les départs de Gênes couvrent 1833–1856 | **Retirer** ce chiffre, ou le remplacer par « 1820–1950 » (dates des sources) |
| « 5 pays d'arrivée » | Bloc 01, chiffres | Les 5 destinations du formulaire, pas un chiffre écrit | **Garder** (repris du formulaire de recherche de l'accueil) ou **retirer** si on enlève « 130 » pour ne garder qu'un chiffre |
| « Recommandé » sur la formule Ami | Bloc 05 | `amicicisei.asp` : aucune formule mise en avant | **Retirer** |
| « Un soutien renforcé à la recherche des noms » (avantage de la formule à 50 €) | Bloc 05 | Aucun avantage propre à la formule à 50 € : les avantages sont ceux du Passaporto, identiques pour tous | **Retirer** (la formule à 50 € n'a pas d'avantage en plus) |
| « Pour les institutions, les entreprises et les grands donateurs » | Bloc 05, formule « mécène » | L'original dit seulement « don à convenir », sans public visé | **Retirer** |
| Noms « Ami bienfaiteur », « Ami mécène » (FR) | Bloc 05 | « Amico sostenitore », « Amico finanziatore » | **Reformuler** plus près de l'original : « Ami de soutien », « Ami donateur » (à valider) |
| « Il naît là où des millions d'Italiens ont embarqué : à deux pas du port » | Bloc 04 | `centrostudi.asp` : Gênes, « porto di partenza delle grandi migrazioni transoceaniche » | **Reformuler** : « À Gênes, port de départ des grandes migrations transocéaniques » |
| « collabore aujourd'hui avec le MEI » | Bloc 04 | Absent des pages Centro Studi et Sede. Le MEI n'apparaît que dans la liste des partenaires de `docs/audit-site-existant.md` (probablement d'après les logos) | **Vérifier avec l'association** ; en attendant, **retirer** et ne garder que l'AEMI (écrit sur l'original) |
| « vers quelle vie » | Bloc 01, texte | L'original : date, départ, destination, déplacements, voyage, famille | **Garder** (simple tournure, le reste est fidèle) |
| Titres « Ils sont partis par millions. Chaque nom est une histoire. », « Derrière chaque nom, un visage, une valise, un port. », « Aidez-nous à ne perdre aucun nom. » | Haut de page, blocs 01 et 05 | L'original : « milioni di migranti italiani », « più di mezzo milione di nomi ancora da digitalizzare » | **Garder** : ce sont des titres éditoriaux qui reformulent des faits de l'original |
| Lien « Comment rechercher un ancêtre » vers `guida.html` | Bloc 01 | `guida.html` **n'est pas dans `docs/arborescence.md`**. Ses sources sont exactes (`archivio.asp`), mais ses « conseils » (graphies, nom de jeune fille, âges) n'apparaissent pas sur l'original | **À vérifier** par l'agent chargé des pages intérieures. Si la page reste, ajouter cette page à l'arborescence |
| Photo du haut : départ de Trieste pour l'Australie, 1953-1954 | Haut de page | Pas sur l'original. Elle **contredit** le texte juste à côté : « 1820 — 1950 » et « du port de Gênes aux Amériques » | **Reformuler la légende ou changer de photo** pour une image d'avant 1950 déjà présente dans la maquette (le port de Gênes, par exemple) |

---

## 3. Problèmes d'ergonomie

Gravité : 0 = pas un problème, 1 = détail, 2 = gêne mineure, 3 = gêne importante, 4 = bloquant.

| # | Élément | Problème | Gravité | Recommandation simple | Principe |
|---|---|---|---|---|---|
| 1 | Bloc 02, phrase Ellis Island | Fausse promesse : on croit que les fiches couvrent Ellis Island. Les 3 photos d'Ellis Island de la page (portrait, attente, famille) renforcent cette idée | 3 | Retirer la phrase (voir tableau 2) | Nielsen 2 (correspondance avec le monde réel) |
| 2 | Longueur de la page | 7,3 écrans, chaque bloc fait environ un écran. Après la recherche, l'utilisateur doit défiler 5 écrans pour atteindre l'adhésion | 2 | Retirer le bloc 02 « trois actes » (environ 1 écran) et garder sa bande de destinations | Pareto, divulgation progressive |
| 3 | Messages répétés | « 3 millions » (blocs 01 et 05), destinations (formulaire et bloc 02), adhésion (note sous la recherche, en-tête, bloc 05), port de Gênes (photo du bloc 02 et fond du bloc 05) | 2 | Dire chaque chose une seule fois : retirer « Près de 3 millions de fiches sont déjà consultables » du bloc 05, retirer le fond photo du port dans le bloc 05 | Nielsen 8 (minimalisme), Miller (charge mémoire) |
| 4 | Bloc 05, 3 formules côte à côte | 3 cartes, 3 boutons et un badge « Recommandé » pour un choix qui, sur l'original, n'en est pas un (mêmes avantages à 15 € et à 50 €). L'œil hésite | 2 | Une seule carte « Ami, 15 € / an » avec un seul bouton, et une ligne de texte : « Vous pouvez aussi donner 50 € ou un montant à convenir » (lien vers l'adhésion) | Hick, un seul appel à l'action par écran |
| 5 | Trois boutons pleins bleus dans le contenu | « Rechercher », « Lire le récit » et « Devenez Ami » ont le même poids. On ne voit plus quelle est l'action principale | 2 | Faire de « Lire le récit » un simple lien (comme « Tous les récits »), et garder le bouton plein pour la recherche et l'adhésion | Hiérarchie visuelle, un seul appel à l'action par écran |
| 6 | Bande « Où sont-ils allés ? » | New York, Santos et Buenos Aires sont des liens mais n'en ont pas l'air (texte blanc, ni souligné ni flèche), alors que Canada et Australie sont soulignés : deux styles pour la même action | 2 | Ajouter la flèche ou le soulignement déjà utilisés sur la page | Nielsen 4 (cohérence), affordance |
| 7 | Chiffres du bloc 01 | « 130 ans de départs » est un calcul de la maquette et prête à confusion ; trois chiffres en gros, c'est beaucoup à retenir | 2 | Ne garder que « près de 3 millions de fiches », ou « 3 millions » et « 1820–1950 » | Nielsen 2, Miller |
| 8 | Photo du haut | Trieste, Australie, 1953 : en dehors des dates et du port annoncés juste à côté | 2 | Légende ou photo cohérente avec « Gênes, 1820–1950 » | Nielsen 2, cohérence |
| 9 | Étiquettes « 01 » à « 05 » | La numérotation fait penser à des étapes à suivre dans l'ordre, alors que les blocs sont indépendants | 1 | Retirer les numéros et garder le mot (« Les archives », « Récits »…) | Loi de Jakob (conventions), Gestalt |
| 10 | Bloc 04, dates | « Siège depuis 2005 » sous la photo et « Fondé en 2006 » dans le texte : l'œil bute sur l'écart | 1 | Garder une seule date sur l'accueil (2006), le détail va sur la page Le Centre | Nielsen 8 |
| 11 | Formulaire de recherche | Bonne pratique : visible dès le premier écran (le bas du formulaire est à 794 px), avec 2 champs seulement, comme sur l'original | 0 | Ne rien changer | Loi de Jakob, Nielsen 6 |
| 12 | Libellé du menu de recherche | « Destination » (FR) et « Partito verso » (IT) ne disent pas exactement la même chose | 1 | Aligner les deux, par exemple « Destination » / « Destinazione » (c'est le mot de l'original : « destinazione dell'emigrante ») | Nielsen 4 |

---

## 4. Les 5 simplifications prioritaires

1. **Bloc 02 « Le voyage » : retirer les « trois actes » (titre, phrase sur Ellis Island, 3 photos) et ne garder que la bande « Où sont-ils allés ? ».** Cela supprime la seule information fausse de la page, enlève environ un écran de défilement et garde les dates des sources, qui viennent bien de l'original. La mise en page des autres blocs ne change pas.
2. **Bloc 05 « Amis » : une seule formule mise en avant, un seul bouton.** Garder « Ami, 15 € / an » avec ses 3 avantages (repris de `amicicisei.asp`) et le bouton « Devenez Ami ». Remplacer les deux autres cartes par une ligne : « Vous pouvez aussi soutenir le Centre avec 50 € ou un don à convenir. » Retirer « Recommandé », « Un soutien renforcé… » et « Pour les institutions… », absents de l'original.
3. **Dire chaque chose une seule fois.** Retirer la phrase sur les 3 millions de fiches du bloc 05 (elle est déjà au bloc 01) et la photo du port en fond du bloc 05 (elle est déjà au bloc 02). Dans le bloc 01, retirer « 130 ans de départs » et ne garder qu'un ou deux chiffres vérifiés.
4. **Un seul bouton plein par écran.** Transformer « Lire le récit » en simple lien. Il reste alors deux boutons pleins dans le contenu : « Rechercher » (action principale) et « Devenez Ami » (soutien).
5. **Corriger les textes qui s'écartent de l'original.** Bloc 04 : « À Gênes, port de départ des grandes migrations transocéaniques » au lieu de « là où des millions d'Italiens ont embarqué » ; retirer la mention du MEI tant que l'association ne l'a pas confirmée. Haut de page : rendre la photo (ou sa légende) cohérente avec « Gênes, 1820–1950 ». Signaler à l'association que l'original annonce à la fois « quasi 3 milioni » et « 5 milioni » de fiches.

Effet attendu (estimation) : environ 10 % de page en moins (de 7,3 à environ 6,5 écrans), 3 boutons d'adhésion remplacés par 1 bouton et 1 lien, 2 boutons pleins au lieu de 3, aucun contenu inventé. L'esprit éditorial (grandes photos, titres en serif, récit Canepa) est conservé.

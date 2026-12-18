# Audit 06 : pages Activités et Publications (version ordinateur)

Pages auditées : `maquette/fr/attivita.html` et `maquette/fr/pubblicazioni.html`, sans l'en-tête ni le pied de page communs. Captures à 1440 px de large.
Comparaison faite le 17/12/2026 avec le site d'origine (pages `iniziative.asp`, `newsarchivio.asp`, `video_archivio.asp`, `pubblicazioni.asp`, `newsletter.asp`, vignettes et couvertures d'origine) et avec `docs/`.

Mesures :

| Page | Hauteur (1440 px) | Écrans de 900 px | Contenu |
|---|---|---|---|
| Activités | environ 11 200 px | environ 12 | 4 liens de sous-menu, 13 boutons de filtre, 34 initiatives sur 7 années, 14 vidéos, 4 conférences AEMI, 1 bloc MEI |
| Publications | environ 6 200 px | environ 7 | 5 boutons de filtre, 7 + 2 livres, 4 articles, 11 lettres, 1 bouton d'inscription |

---

## 1. Verdict

Sur le fond, ces deux pages sont honnêtes. Presque tout ce qu'elles contiennent (les 34 initiatives, les 14 vidéos, les 9 livres, les 4 articles et les 11 lettres) existe bien sur l'ancien site, et aucune fonction d'achat, de commande ou d'inscription n'a été inventée. Le problème, c'est la forme : la page Activités fait environ 12 écrans de haut, avec 13 boutons de filtre, 14 vidéos et des blocs qui répètent les mêmes événements (l'exposition Rex de 2013 occupe 5 événements et 13 des 14 vidéos), alors que la dernière activité date de 2018. Les gens comprendront chaque bloc pris à part, mais ils auront du mal à voir l'essentiel. Il faut couper, regrouper et replier, sans rien ajouter.

---

## 2. Inventé ou absent de l'original

Ce qui a été vérifié et qui est **conforme** :

- **Les 34 initiatives** (2011 à 2018) : toutes se retrouvent avec la même date et le même lieu dans *Iniziative* (pour 2011) ou dans *Archivio news* (pour 2013 à 2018).
- **Les 14 vidéos** : ce sont les 14 mêmes identifiants YouTube que sur *Video*, avec les mêmes titres et les mêmes dates.
- **Les conférences AEMI et le bloc MEI** : ils reprennent la page *Iniziative*.
- **Les livres** :
  - Les 5 volumes Diabasis et *Emigrazione* sont sur *Pubblicazioni*.
  - *La terra ritrovata* (2014), *Sul mare con i migranti* (2018) et *Storie di emigrazione* (2016) n'y sont pas, mais *Archivio news* les annonce comme publications du CISEI.
  - Les sous-titres, la « préface d'Antonio Gibelli » et l'« introduction d'Emilio Franzina » figurent sur les couvertures d'origine.
- **Les 4 articles** sont sur *Pubblicazioni*.
- **Les 11 lettres d'information** :
  - Les dates des 11 numéros correspondent à celles des vignettes d'origine.
  - Les tailles des PDF correspondent aux fichiers en ligne.
  - L'inscription se fait par e-mail, comme sur l'original.
- **Les liens** : les 3 PDF d'événements sont les mêmes que sur l'original.

Ce qui pose problème :

| Élément | Où | Ce qu'il y a sur l'original | Proposition |
|---|---|---|---|
| « Le programme des prochains rendez-vous sera publié ici. » | Activités, bandeau bleu au-dessus de la liste | Rien. Aucune activité n'est annoncée depuis 2018. | Retirer cette promesse. Si l'association reprend des activités, elle les publiera ; en attendant, la page ne doit rien promettre. |
| Étiquette « À préciser » à côté de 2008 | Publications, *L'America gringa* | La page *Pubblicazioni* indique 2008. Une actualité de 2014 indique « uscito nel 2010 ». | Afficher 2008, comme la page d'origine. La question est à poser à l'association, pas à afficher aux visiteurs. |
| « vers décembre 2012 » | Publications, lettre n° 7 | La vignette d'origine indique clairement « Dicembre 2012 ». | Écrire « décembre 2012 ». |
| « Date non indiquée » | Activités, dernière vidéo | Pas de date. | Ne rien afficher à la place de la date. |
| Titres des lettres n° 1 à 5 (par ex. « Isabel Wilkerson présente… ») | Publications, archives de la lettre | La page n'affiche que des vignettes numérotées et datées. Les titres des n° 6 à 11 correspondent au gros titre visible sur la vignette. Ceux des n° 1 à 5 ne sont pas visibles : ils viennent sans doute de l'intérieur des PDF (des images scannées, que je n'ai pas pu vérifier automatiquement). | Vérifier ces titres dans les PDF. À défaut, afficher seulement « Lettre n° 5 · juillet 2011 ». |
| Titres de page « Expositions, rencontres, recherches. » et « Du port au monde. » | H1 des deux pages | Les titres d'origine sont « Iniziative » et « Pubblicazioni ». « Dal porto al mondo » est le nom d'une collection, pas celui de toute la page. | Titres simples : « Activités » et « Publications ». |
| Traduction française sous chaque titre de livre (« Sur l'Océan »…) | Publications | Absente : les livres n'existent qu'en italien. | Ce n'est pas une invention, mais elle peut faire croire à une édition française. Garder la mention « En italien » et retirer la traduction, ou l'afficher en petit et entre parenthèses. |
| 3 cases vides « Couverture non disponible » | Publications | Ces 3 livres n'ont pas de couverture sur l'original. | Retirer les cases vides et présenter ces livres en simple ligne de texte. |
| Lien de désinscription de la lettre | Publications | L'original a deux liens par e-mail : « Iscrizione » et « Cancellazione ». | Ce n'est pas une invention mais un oubli. Remettre le lien de désinscription, qui existe déjà sur l'original (exigence RGPD). |

Aucune fonction d'achat, de commande, de réservation ou d'inscription à un événement n'a été inventée.

---

## 3. Problèmes d'ergonomie

Gravité : 0 = pas un problème, 1 = détail, 2 = gêne, 3 = problème important, 4 = bloquant.

| # | Page | Élément | Problème | Gravité | Recommandation simple | Principe |
|---|---|---|---|---|---|---|
| 1 | Activités | Longueur de la page | Environ 12 écrans. La liste des 34 initiatives occupe à elle seule près de 6 écrans et repousse les vidéos, l'AEMI et le MEI tout en bas. On défile longtemps sans savoir ce qui vient après. | 3 | Replier l'archive par année : la plus récente ouverte, les autres fermées avec leur nombre (« 2016 · 6 initiatives »). Le script `menu.js` le fait déjà sur téléphone, il suffit de l'activer aussi sur ordinateur. | Divulgation progressive, Pareto |
| 2 | Activités | Nom de la rubrique et titre « Expositions, rencontres, recherches » | « Activités » dans le menu laisse attendre des rendez-vous à venir. Le visiteur ne découvre qu'en lisant le bandeau que tout s'arrête en 2018. | 3 | Le dire tout de suite : titre « Activités », sous-titre « Archives 2011–2018 ». Option : réunir Activités et Publications dans une seule entrée de menu (6 entrées au lieu de 7). | Nielsen n° 2 (correspondance avec le monde réel), loi de Jakob |
| 3 | Activités | 13 boutons de filtre (5 types + 8 années) | Trop de choix pour seulement 34 éléments. Les boutons d'année répètent les titres d'année de la liste. « Livres » se confond avec la page Publications. | 2 | Supprimer les filtres. Les années repliées (n° 1) suffisent pour s'y retrouver. | Loi de Hick, Nielsen n° 8 (minimalisme) |
| 4 | Activités | Doublons | Valparaíso occupe 3 lignes pour une seule exposition. Le Rex 2013 occupe 5 événements, puis 13 des 14 vidéos. *Storie di emigrazione* revient 2 fois (journée de 2015, présentation de 2016) et une 3ᵉ fois sur Publications. | 2 | Une seule ligne Valparaíso avec ses 3 étapes. Rattacher les vidéos du Rex à l'événement correspondant (« voir les vidéos ») au lieu d'en faire un bloc à part. | Gestalt (proximité), Nielsen n° 8 |
| 5 | Activités | Grille de 14 vidéos | 11 vidéos viennent de la même soirée (4 octobre 2013), dont 4 à la suite avec la même légende « Paolo Nurcis, lieutenant-colonel ». C'est long et monotone. | 2 | Montrer 3 ou 4 vidéos, puis « Toutes les vidéos sur la chaîne YouTube @CiseiGenova », un lien qui existe déjà sur l'original. | Pareto, Miller/Cowan |
| 6 | Activités | Blocs « Conférences de l'AEMI » et « Le CISEI et le MEI » | Ce sont des informations sur l'institution, pas des activités. Elles recoupent Publications (*Affentheater*, *Il viaggio dell'emigrante* y figurent aussi) et la page Le Centre (« Partenaires et réseau »). | 2 | Les déplacer vers Le Centre, ou les réduire à deux lignes en bas de page. | Nielsen n° 4 (cohérence), minimalisme |
| 7 | Activités | Colonne gauche vide | Le titre « Les initiatives du Centre » est en haut à gauche, puis la colonne reste blanche sur plusieurs écrans. La page paraît encore plus longue et l'œil fait des zigzags. | 1 | Liste en pleine largeur, ou titre qui reste visible (sticky) pendant le défilement. | Gestalt (figure/fond) |
| 8 | Activités | Sous-menu collant (4 ancres) | Utile tant que la page est longue, mais « Musée national » est obscur et le sous-menu fait une couche de navigation de plus sous le menu principal. | 1 | Une fois la page raccourcie (n° 1, 5, 6), le supprimer. Sinon, 2 ou 3 ancres claires. | Nielsen n° 6 (reconnaître plutôt que se souvenir) |
| 9 | Activités | Bandeau « Archives des initiatives, 2008–2018 » | La liste commence en 2011 : 2008 à 2010 ne concernent que l'AEMI. | 1 | « 2011–2018 ». | Nielsen n° 4 (cohérence) |
| 10 | Activités | Cartes vidéo | Un clic ouvre YouTube et fait quitter le site, sans autre signal que le mot « YouTube » en petit. | 1 | Ajouter l'icône « lien externe », déjà présente dans la maquette (`#i-external`). | Nielsen n° 1 (visibilité de l'état) |
| 11 | Publications | Barre « Filtrer par type » (5 boutons) | Pour 4 sections, dont une ne contient que 2 livres. Le filtre cache des sections : on peut croire que la lettre d'information a disparu. | 2 | Supprimer le filtre et garder 3 sections dans l'ordre (voir n° 12). À la rigueur, 3 simples liens vers ces sections. | Loi de Hick, Nielsen n° 3 (contrôle) |
| 12 | Publications | Découpage collection / hors collection | La différence « collection » / « hors collection » ne parle qu'aux éditeurs. Un visiteur cherche « des livres ». | 2 | 3 blocs : **Livres** (9, ceux de la collection d'abord, avec une simple mention « collection Dal porto al mondo »), **Articles** (4), **Lettre d'information** (11). | Loi de Jakob, Miller/Cowan |
| 13 | Publications | Fiche livre | Jusqu'à 6 niveaux de texte : titre, sous-titre italien, traduction, ligne bleue d'auteur et d'éditeur, « EN ITALIEN », résumé. C'est dense, et la ligne bleue ressemble à un lien alors qu'on ne peut pas cliquer. | 2 | 3 lignes : titre (et sous-titre), « auteur · année · éditeur » en gris, une phrase de résumé. | Miller/Cowan, loi de Jakob (bleu = lien) |
| 14 | Publications | Ce qu'on peut faire avec un livre | Rien n'est cliquable et aucune information ne dit comment lire, emprunter ou acheter. L'original ne le dit pas non plus. | 2 | Ne pas inventer de boutique ni de bouton « Commander ». Demander à l'association comment on se procure les livres, et n'écrire une phrase que si elle répond. | Nielsen n° 10 (aide), règle n° 1 de l'audit |
| 15 | Publications | Cases « Couverture non disponible » | 3 grands cadres vides : la page a l'air cassée. | 2 | Voir tableau 2 : texte seul. | Nielsen n° 8 (minimalisme) |
| 16 | Publications | Étiquette « À préciser » | Une note de travail visible par le public nuit à la crédibilité. | 2 | La retirer (voir tableau 2). | Nielsen n° 8 |
| 17 | Publications | Icônes carrées devant les 4 articles | Elles ressemblent à des boutons, mais rien n'est cliquable. | 1 | Retirer les icônes. | Affordance, loi de Jakob |
| 18 | Publications | Titre « Du port au monde. » | Le nom de la collection sert de titre à toute la page, qui contient aussi des articles et la lettre. | 1 | H1 « Publications ». | Nielsen n° 2 |
| 19 | Publications | Archives de la lettre | **Point fort** : numéro, date, sujet, poids du PDF et icône de téléchargement, tout est clair. Seul manque le lien de désinscription de l'original. | 1 | Remettre « Se désinscrire » (lien existant sur l'original). | Nielsen n° 3, RGPD |
| 20 | Les deux | PDF hébergés sur l'ancien site (`ciseionline.it/2012/...`) | Ces liens casseront le jour où l'ancien site sera arrêté. | 2 | Copier les 14 PDF (11 lettres et 3 invitations) sur le nouveau site. | Robustesse, Nielsen n° 9 (éviter les erreurs) |

---

## 4. Les 5 simplifications prioritaires

1. **Replier l'archive des activités par année et supprimer les 13 filtres** (n° 1 et 3).
   - Seule l'année la plus récente est ouverte ; les autres affichent leur titre et leur nombre d'initiatives.
   - Le code existe déjà pour le téléphone.
   - La page Activités devrait passer d'environ 12 écrans à environ 5.

2. **Fusionner les doublons et réduire les vidéos** (n° 4 et 5).
   - Valparaíso : 3 lignes deviennent 1.
   - Les vidéos du Rex sont rattachées à l'événement du Rex.
   - On ne montre que 4 vidéos, suivies du lien vers la chaîne YouTube @CiseiGenova.

3. **Sortir l'AEMI et le MEI de la page Activités** (n° 6 et 8).
   - Ces blocs vont sur Le Centre (« Partenaires et réseau ») ou sont réduits à deux lignes.
   - Le sous-menu collant devient alors inutile et peut disparaître.

4. **Dire simplement où en est le site et retirer tout ce qui n'est pas sûr** (n° 2, 9, 16 et tableau 2).
   - Titres simples : « Activités · Archives 2011–2018 » et « Publications ».
   - À retirer : la promesse « programme des prochains rendez-vous », « À préciser », « vers décembre 2012 », « Date non indiquée », et les titres des lettres 1 à 5 tant qu'ils ne sont pas vérifiés.

5. **Ramener Publications à 3 blocs sobres** (n° 11 à 15 et 17).
   - Les 3 blocs : Livres (9), Articles (4), Lettre d'information (11), sans barre de filtre.
   - Fiches livre en 3 lignes, texte d'auteur en gris (pas en bleu).
   - Pas de case de couverture vide ni d'icône décorative.
   - Aucun bouton d'achat : l'original n'en a pas.

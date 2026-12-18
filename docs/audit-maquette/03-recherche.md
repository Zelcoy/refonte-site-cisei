# Audit 03 : le parcours « chercher un ancêtre » (version ordinateur)

Pages auditées : `fr/ricerca.html` (recherche, filtres, résultats), `fr/scheda.html` (fiche, en version gratuite et en version « Amis »), `fr/guida.html` (guide). L'en-tête et le pied de page communs ne sont pas traités ici.


Pages du site d'origine consultées, en lecture seule : page Archivio (`/2012/archivio.asp`), formulaire de la base (`/portomondo/`), accueil (`/2012/index.asp`), page Amici, FAQ anglaise, récit n° 1 (`/raccontimigranti/storia_01.asp`), liens utiles. **Aucune recherche n'a été lancée dans la base** : la note de cadrage demande l'accord de l'association avant d'explorer la base. On ne connaît donc ni la liste de résultats ni la fiche gratuite réelles. Tout ce qui est dit sur leur contenu vient des textes de présentation du site d'origine.

---

## 1. Verdict en 3 phrases

Le chemin principal se comprend : on tape un nom, on clique sur une ligne, on tombe sur une fiche avec un gros bouton « Voir la fiche complète ». Mais autour de ce chemin, la maquette a ajouté beaucoup de choses qui n'existent pas sur le site d'origine : trois filtres, un tri, une case « variantes du nom », un identifiant de fiche, un bouton « Citer », une frise du voyage, de faux compagnons de voyage, des conseils. C'est surtout ça qui rend les pages « vachement compliquées ». Si on revient à ce que propose vraiment l'original (nom obligatoire, prénom facultatif, une destination, une fiche courte, les fiches complètes réservées aux Amis), un visiteur de 60 ans s'en sortira sans aide.

---

## 2. Inventé ou absent de l'original

Ce que propose l'original pour la recherche, d'après le formulaire `/portomondo/` et la page Archivio : **Cognome (obligatoire), Nome (facultatif), une destination au choix parmi Tutti, Brasile, Usa, Argentina, Canada, Australia**, et une seule ligne d'aide : « Inserire le informazioni della persona cercata / Enter as much information as known ». Pas d'autre filtre, pas de tri, pas de guide.

Ce que contient une fiche d'après la page Archivio : pays de provenance et de destination, date et port de départ, date et port d'arrivée, itinéraire, informations sur le navire, une fiche biographique avec un contexte historique. L'accueil ajoute : consultation « libre sous forme abrégée » (*in forma sintetica*), fiches complètes réservées aux Amis, et dans les meilleurs cas les membres de la famille qui voyageaient avec la personne ou un court récit. La page Amici promet seulement un « accès préférentiel » et « plus de contenus », **sans dire quels champs sont réservés**.

| Élément | Où | Ce qu'il y a sur l'original | Proposition |
|---|---|---|---|
| Case « Inclure les variantes du nom » (avec un compteur) et liens « essayez Kanepa, Canapa, Cannepa » | ricerca, filtres et encadré « Conseil » | Rien. Pas de recherche par variantes. | Retirer. |
| Filtre « Décennie de départ » (7 tranches, de « avant 1880 » à « 1930–1950 ») | ricerca, filtres | Aucun filtre par date. | Retirer. |
| Filtre « Registre » (départs de Gênes ou arrivées) | ricerca, filtres | Aucun. Les sources sont décrites sur la page Archivio, mais on ne peut pas filtrer par source. | Retirer. |
| Destination en cases à cocher multiples, avec compteurs, en plus de la liste déroulante | ricerca, filtres | Une seule liste de destinations, dans le formulaire. | Garder seulement la liste du formulaire. |
| Menu « Trier par » (Pertinence, Année de départ, Nom, Âge) | ricerca | Aucun tri. | Retirer. Afficher les résultats dans un ordre fixe et simple, celui de la vraie base. |
| Pagination de 20 lignes, « 62 personnes trouvées », compteurs par filtre | ricerca | Format des résultats inconnu (base pas explorée). | Garder seulement un nombre de résultats et des pages, si la vraie base les fournit. |
| Colonnes Âge, Origine, Navire · trajet, Année dans la liste gratuite | ricerca | Pas vérifiable. L'original parle de date, lieux de départ et de destination, traversée, famille. | À vérifier sur une vraie recherche, avec l'accord du CISEI, avant de figer les colonnes. |
| Bandeau « Date de naissance, profession, compagnons de voyage et document original sont réservés aux Amis » | ricerca (au milieu de la liste), fiche gratuite | L'original dit seulement que les fiches complètes sont réservées aux Amis. Il cite même la destination et les membres de la famille parmi ce que donne la recherche, alors que la maquette les verrouille. | Reprendre la phrase de l'original : « La consultation est libre sous forme abrégée ; les fiches complètes sont réservées aux Amis du CISEI. » Ne pas lister de champs tant que le CISEI ne l'a pas confirmé. |
| Champs de fiche « Sait lire et écrire », « Situation de famille », « Profession », « Personne à rejoindre », « Destination déclarée », « Date de naissance » | scheda (les deux versions) | Pas cités dans la description d'une fiche. | Ne garder que les rubriques citées par l'original (voir plus haut). |
| Identifiant « Fiche n° CG-1920-04471 » et le conseil 07 « Notez l'identifiant de la fiche » | scheda, guida | Rien. Le guide dit lui-même « sur le nouveau site ». | Retirer, sauf si la vraie base a déjà un numéro de fiche. |
| Bloc « Citer cette fiche », bouton « Copier », adresse `www.ciseionline.it/archivio/scheda/...` | scheda | Rien. Cette adresse n'existe pas. | Retirer. |
| Boutons « Partager » et « Imprimer » | scheda | Rien. | Retirer « Partager ». « Imprimer » n'est pas nécessaire, le navigateur le fait déjà. |
| « Fiche précédente / suivante » (« 3 sur 128 ») et flèches du clavier | scheda | Rien. | Retirer. Le lien « Résultats pour… » suffit. |
| Frise du voyage (Origine, Embarquement, Traversée « Océan Atlantique · 14 jours », Arrivée « Ellis Island », Destination) | scheda | L'itinéraire fait partie de la fiche, mais pas sous forme de frise. « 14 jours » et « Ellis Island » sont déduits par la maquette. | Retirer la frise : elle répète le tableau juste en dessous. |
| Faux registre « LIST OR MANIFEST OF ALIEN PASSENGERS » avec des noms inventés (Rossi Pietro, Parodi Angela…), boutons « Agrandir » et « Télécharger » | scheda (vue Amis) | L'original cite des reproductions de registres parmi les documents liés, mais pas de zoom ni de téléchargement. | Mettre une vraie reproduction si le CISEI en a une, sinon rien. Retirer les deux boutons désactivés. |
| « Compagnons de voyage venus du Tigullio » : Teresa Solari et Andrea Lagomarsino | scheda (vue Amis) | Le récit n° 1 cite seulement l'ami Michele Graffigna. Les deux autres noms sont inventés. | Retirer les noms inventés. Garder au maximum Graffigna, cité dans le récit. |
| La fiche d'exemple elle-même (Giuseppe Davide Canepa, arrivé à New York en 1920) | scheda | Elle vient du récit « 40 acri di sudore e felicità », pas de la base. La source de New York sur la page Archivio s'arrête en 1912. La ligne « Navire : non indiqué dans le récit » trahit cette origine, et la « source » affichée (manifeste d'Ellis Island) n'est pas celle du récit (certificat d'enregistrement). | Prendre un exemple qui entre dans les périodes des sources, ou dire clairement « exemple tiré d'un récit ». |
| Lien « Acte de naissance – Portale Antenati » | scheda, guida | Absent des liens utiles de l'original. Le guide l'indique lui-même : « Suggestion de la refonte ». | Retirer. |
| Lien « MEI » (musée de l'émigration) | guida | Absent des liens utiles. Le MEI n'apparaît que comme partenaire dans l'audit. | Retirer, ou le CISEI le valide. |
| « Les fonds du Canada et de l'Australie sont encore partiels » ; source « Registres d'arrivée (fonds partiel) » | ricerca (aucun résultat), fiche gratuite | L'original propose Canada et Australie dans la liste, mais **ne cite aucune source** pour ces pays. | Retirer la phrase. Demander au CISEI d'où viennent ces données. |
| Conseil « Élargissez la période de recherche » | ricerca (aucun résultat) | Il n'y a aucun champ « période », ni dans l'original ni dans le formulaire de la maquette. | Retirer. |
| La page Guide entière (7 conseils, sous-menu, chiffres, deux listes de sources) | guida | Pas de guide. La FAQ anglaise n'a aucune question. L'aide se limite à une ligne. | La réduire à ce que dit l'original (comment remplir le formulaire, sources, écrire au secrétariat) et la fusionner avec la page Archives (voir partie 4). |
| Conseils 04 à 07 (variantes, nom de jeune fille, âges approximatifs, identifiant) | guida | Rien. Ce sont des conseils « généraux » ajoutés par la refonte. | Retirer, ou les faire valider par le CISEI. |
| Conseil 02 : « la nouvelle recherche permet aussi de filtrer par registre et par décennie » | guida | Ces filtres n'existent pas. | Retirer la phrase. |
| Bloc « À préciser » et deuxième liste de sources aux périodes différentes | guida | Les deux listes existent bien (page Archivio et page `/portomondo/`), mais elles ne disent pas la même chose. | Ne pas montrer au public une note de travail. Demander au CISEI la bonne liste et n'en afficher qu'une. |
| Chiffre « près de 3 millions de fiches » | guida | La page Archivio dit « quasi 3 milioni », mais la page Amici dit « 5 milioni ». L'original se contredit. | Garder le chiffre de la page Archivio et le faire confirmer (question 8 de la note de cadrage). |

Ce qui est bien repris de l'original : nom obligatoire et prénom « facultatif », les 5 destinations, le tarif de 15 €, les quatre sources et leurs périodes, le récit associé, le lien Ellis Island, « Signalez une correction » et « ajoutez des documents de famille » (l'original invite à proposer des corrections et des documents), l'adresse du secrétariat.

---

## 3. Problèmes d'ergonomie

### Parcours cognitif : Franco, 60 ans, cherche son arrière-grand-père Canepa, parti « vers l'Amérique »

| Étape | Ce qu'il voit | Sait-il quoi faire ? |
|---|---|---|
| 1. Il clique sur « Archives » dans le menu | Une page de résultats déjà remplie pour « Canepa », avec « États-Unis » cochée. Aucune explication, aucun formulaire vide. | **Non.** Il se demande pourquoi on lui montre des Canepa avant qu'il ait cherché quoi que ce soit. |
| 2. Il tape son nom en haut et clique sur « Rechercher » | Environ 22 commandes avant la première ligne : 3 champs, 15 cases à cocher avec des chiffres, un tri, une étiquette « États-Unis » à retirer. | **À moitié.** Il voit le nombre de résultats, mais ne comprend ni « Registre », ni « variantes », ni pourquoi « États-Unis » apparaît à trois endroits. |
| 3. Il parcourt la liste | 20 lignes par page, coupées par un grand bandeau bleu « Devenez Ami · 15 € » après la 3e ligne. L'ordre « Pertinence » donne 1920, 1902, 1904… puis 1833. « Gênes » apparaît sous la commune et dans le trajet. | **Difficile.** Il ne voit pas dans quel ordre sont les lignes. « Gênes », est-ce son village ou le port ? |
| 4. Il ouvre une fiche (version gratuite) | Grand nom, frise, tableau dont la moitié des lignes sont « Réservé aux Amis », encadré verrouillé à droite, trois boutons en haut (« Partager », « Imprimer », « Voir la fiche complète »), puis « Devenez Ami · 15 € » en dessous. | **Oui** pour l'action principale. Mais il voit trois appels à adhérer (en-tête, bouton, encadré) et ne sait pas si c'est bien son ancêtre. |
| 5. Il est déjà Ami | Lien « Espace Amis » dans l'en-tête, qui mène à la page d'adhésion. Pas de connexion. | **Non.** Rien ne lui dit comment voir la fiche complète. (L'espace membre est hors périmètre dans la note de cadrage, donc il ne faut pas le suggérer.) |
| 6. Il ne trouve personne | « Aucun résultat », avec le conseil « Élargissez la période » alors qu'il n'y a pas de champ période. Un bouton vers le guide. | **À moitié.** Le conseil renvoie vers quelque chose qui n'existe pas. |
| 7. Il ouvre le guide (seulement depuis l'accueil ou depuis « aucun résultat ») | Une page d'environ 5 000 px : grande photo, sous-menu, trois chiffres, graphique, note « À préciser », 7 cartes de conseils, 5 liens, encadré de contact. | **Oui, mais en défilant longtemps.** L'essentiel (« le nom est obligatoire, écrivez au secrétariat ») tient en 5 lignes. |

### Tableau des problèmes

Gravité de 0 à 4 : 0 = pas un problème, 1 = détail, 2 = gênant, 3 = important, 4 = bloquant.

| # | Page | Élément | Problème | Gravité | Recommandation simple | Principe |
|---|---|---|---|---|---|---|
| 1 | ricerca | Colonne de filtres | 15 cases à cocher et 4 groupes avant de voir un résultat, alors que l'original n'en a aucun. Trop de choix d'un coup. | 3 | Supprimer la colonne entière. Les résultats prennent toute la largeur. | Loi de Hick, Miller/Cowan, Pareto |
| 2 | ricerca | Destination | La même information à 3 endroits : liste déroulante, case cochée, étiquette « États-Unis ». | 2 | Une seule liste, dans le formulaire, comme l'original. | Cohérence (Nielsen 4), Gestalt (proximité) |
| 3 | ricerca | Arrivée depuis le menu « Archives » | On tombe sur les résultats de quelqu'un d'autre (« Canepa »), sans formulaire vide ni explication. | 3 | Le menu ouvre une page Archives avec le formulaire vide et 3 lignes d'explication (comme la page Archivio d'origine). | Visibilité de l'état (Nielsen 1), loi de Jakob |
| 4 | ricerca | Recherche depuis le guide ou par lien | Le filtre « États-Unis » reste coché quand on arrive avec un seul nom (ex. `?cognome=Bianchi`). Résultat : 0 réponse sans que la personne ait choisi de pays. | 3 | Corriger : sans destination demandée, aucune case cochée. (Le problème disparaît si on supprime les filtres.) | Prévention des erreurs (Nielsen 5) |
| 5 | ricerca | Bandeau « Envie de retracer… / Devenez Ami · 15 € » au milieu de la liste | Il coupe la liste après 3 lignes. On ne sait plus si la suite fait partie des résultats. | 2 | Une seule phrase discrète sous la liste, avec les mots de l'original. | Un seul appel à l'action par écran, Gestalt (continuité) |
| 6 | ricerca | Tri « Pertinence » | L'ordre ne veut rien dire pour l'utilisateur (1920 avant 1833). | 2 | Pas de menu de tri, un ordre fixe et compréhensible. | Correspondance avec le monde réel (Nielsen 2) |
| 7 | ricerca | « Gênes » sous la commune et dans « Gênes → New York » | On confond province d'origine et port de départ. | 2 | Écrire « Leivi (province de Gênes) », ou n'afficher que la commune. | Correspondance avec le monde réel (Nielsen 2) |
| 8 | ricerca | Vocabulaire : « Registre », « variantes du nom », « personnes trouvées » | Des mots de spécialiste. Ce sont des fiches de voyage, pas des personnes : une même personne peut avoir deux voyages. | 2 | Retirer les filtres. Écrire « 62 fiches trouvées ». | Correspondance avec le monde réel (Nielsen 2) |
| 9 | ricerca | Page « aucun résultat » | Conseil « Élargissez la période » sans champ période. « Voir un exemple : Canepa » n'aide pas la personne. | 2 | Garder deux conseils : « retirez le prénom ou la destination » et « écrivez au secrétariat ». | Aide à corriger les erreurs (Nielsen 9) |
| 10 | ricerca | Longueur | 20 lignes, le bandeau et la pagination : environ 3 écrans à faire défiler. | 1 | Sans filtres ni bandeau, la page raccourcit d'elle-même. | Esthétique et minimalisme (Nielsen 8) |
| 11 | scheda gratuite | Boutons du haut | « Partager », « Imprimer » et « Voir la fiche complète » côte à côte, dont deux remplis en bleu, plus « Devenez Ami · 15 € » dans l'encadré et dans l'en-tête : 3 appels à adhérer qui ne portent pas le même nom. | 3 | Un seul bouton : « Voir la fiche complète (Amis du CISEI) ». Retirer « Partager » et « Imprimer ». | Un seul appel à l'action par écran, Hick |
| 12 | scheda gratuite | 7 lignes « Réservé aux Amis » sur 14 | La fiche paraît vide et frustrante. Elle annonce des champs dont on ne sait pas s'ils existent. | 3 | Afficher seulement ce qui est libre, puis une phrase : « La fiche complète est réservée aux Amis du CISEI. » | Esthétique et minimalisme (Nielsen 8), divulgation progressive |
| 13 | scheda (les deux versions) | Frise du voyage et tableau | Les mêmes informations deux fois, l'une en dessous de l'autre. | 2 | Garder le tableau, retirer la frise. | Esthétique et minimalisme (Nielsen 8) |
| 14 | scheda (les deux versions) | « Citer cette fiche » et « Copier » | Un outil d'universitaire, inutile pour un descendant, avec une adresse qui n'existe pas. | 2 | Retirer. | Pareto, esthétique et minimalisme |
| 15 | scheda (vue Amis) | Faux registre avec des noms inventés | Un visiteur peut croire que c'est un vrai document. Le tampon « Exemple » est petit. | 3 | Retirer tant qu'il n'y a pas de vraie reproduction. | Correspondance avec le monde réel, confiance |
| 16 | scheda (vue Amis) | « Compagnons de voyage venus du Tigullio » | Deux personnes sur trois sont inventées. Maria Canepa apparaît dans le registre de 1920 alors que sa ligne de résultat dit 1902. | 2 | Retirer le bloc (ou garder seulement Graffigna, cité dans le récit). | Cohérence (Nielsen 4) |
| 17 | scheda | « Poursuivre la recherche » (3 cartes) | Encore 3 choix en bas de page, dont un lien absent de l'original. | 1 | Garder « Autres arrivées » (Ellis Island, présent dans les liens utiles) et « Vous êtes un descendant ? ». Retirer Antenati. | Hick |
| 18 | scheda | « Fiche n° … · Fiche gratuite », « Archives / États-Unis / 1902 », « Données d'exemple » sur la même ligne que le retour | La ligne du haut mélange retour, chemin et étiquettes. | 1 | Garder seulement « ← Retour aux résultats ». | Esthétique et minimalisme (Nielsen 8) |
| 19 | guida | Page trop longue | Environ 5 000 px pour un message qui tient en 5 lignes. Sous-menu, chiffres, graphique, 7 cartes. | 3 | La réduire et la fusionner avec la page Archives : formulaire, comment le remplir, sources, contact. | Pareto, divulgation progressive |
| 20 | guida | Introuvable depuis la recherche | Le guide n'est accessible que depuis l'accueil et depuis « aucun résultat », pas depuis la page de résultats. | 2 | Le problème disparaît avec la fusion : l'aide est sur la même page que le formulaire. | Aide et documentation (Nielsen 10) |
| 21 | guida | Note « À préciser » et deux listes de sources différentes | Le visiteur ne sait pas quelle liste croire. Une note de travail est visible du public. | 2 | Une seule liste, une fois confirmée par le CISEI. | Cohérence (Nielsen 4) |
| 22 | guida | Chiffres « Libre / Amis » sous le texte | Ils répètent le paragraphe juste au-dessus. | 1 | Retirer les chiffres. Le texte suffit. | Esthétique et minimalisme (Nielsen 8) |
| 23 | guida | Conseils qui parlent de filtres et d'identifiants inventés | Le guide promet des fonctions que la vraie base n'a pas. | 3 | Retirer ces phrases (conseils 02 fin, 04, 07). | Cohérence entre ce qui est dit et ce qui existe |
| 24 | Parcours | Formulaire de l'accueil sans champ « Prénom », formulaire du guide avec le nom seul, formulaire des résultats avec les 3 champs | Trois formulaires différents pour la même recherche. | 2 | Le même formulaire partout, celui de l'original : Nom, Prénom (facultatif), Destination. | Cohérence (Nielsen 4), loi de Jakob |
| 25 | Parcours | « Espace Amis » dans l'en-tête | Il fait croire à une connexion, qui n'existe ni dans l'original ni dans le périmètre prévu. Un Ami ne sait pas comment voir sa fiche. | 2 | Renommer en « Devenez Ami », ou retirer le lien en double. | Correspondance avec le monde réel (Nielsen 2) |

Note générale : la maquette dessine un nouveau moteur de recherche complet (filtres, compteurs, identifiants, adresses de fiche, navigation d'une fiche à l'autre). L'audit recommande au contraire de **garder la base à part tant qu'on ne connaît pas sa source de données**. Promettre ces fonctions aux responsables, c'est risquer de ne pas pouvoir les construire.

---

## 4. Les 5 simplifications prioritaires

1. **Revenir au formulaire de l'original et supprimer la colonne de filtres.** Un seul formulaire, identique sur l'accueil et sur la page Archives : *Nom de famille (obligatoire)*, *Prénom (facultatif)*, *Destination* (Toutes, Brésil, États-Unis, Argentine, Canada, Australie), *Rechercher*. On retire les variantes, les décennies, le registre, les destinations en double, le tri et les étiquettes. La liste prend toute la largeur. Cela règle aussi le bug du filtre « États-Unis » coché sans le vouloir.

2. **Une seule page « Archives » qui commence vide, avec le guide dedans.** Le menu « Archives » ouvre, comme la page Archivio d'origine : le formulaire vide, 3 lignes sur ce que contient une fiche (texte de l'original), la phrase « consultation libre sous forme abrégée, fiches complètes réservées aux Amis », la liste des sources (une seule, confirmée) et l'adresse du secrétariat. Les résultats s'affichent en dessous après la recherche. La page `guida.html` disparaît, sans les conseils inventés.

3. **Une fiche gratuite courte, avec un seul bouton.** On garde le tableau des informations libres, puis une phrase et un seul bouton : « Voir la fiche complète (Amis du CISEI) ». On retire la frise, « Partager », « Imprimer », « Citer / Copier », la flèche précédente/suivante, les 7 lignes « Réservé aux Amis » et l'encadré bleu en double à droite.

4. **Retirer le bandeau au milieu des résultats.** On le remplace par une phrase sous la liste, avec les mots de l'original, sans liste de champs inventée. L'adhésion reste accessible par le bouton « Devenez Ami » de l'en-tête et par la fiche : c'est suffisant.

5. **Une fiche d'exemple « vue Amis » qui n'invente rien.** On ne montre que les rubriques citées par l'original (provenance, destination, départ, arrivée, itinéraire, navire, fiche biographique) et ce que dit vraiment le récit n° 1. On retire le faux registre, les deux compagnons inventés, l'identifiant, l'adresse de citation et le lien Antenati. On indique clairement « exemple tiré du récit *40 acri di sudore e felicità* ». Enfin, on demande au CISEI (avec son accord pour une recherche test) quels champs sont libres et lesquels sont réservés, avant de dessiner la version définitive.

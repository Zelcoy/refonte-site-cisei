# Audit UX 01 : éléments communs à toutes les pages (version ordinateur)

Périmètre : barre supérieure, en-tête et menu principal, sous-menus, bouton « Devenez Ami », bouton retour en haut, pastilles et bandeaux flottants, pied de page. Pages vérifiées : les 13 pages de `maquette/fr/` et leurs équivalents italiens (même structure, en-tête identique partout). Captures à 1440 px : accueil, Le Centre, pieds de page. Comparaison avec ciseionline.it/2012 (accueil, Contatti, Centro Studi, Iniziative, Newsletter, Amici del Cisei), `docs/arborescence.md`, `docs/audit-site-existant.md` et `docs/cadrage.md`.

---

## 1. Verdict en 3 phrases

Le menu principal est en fait simple : 6 rubriques et un bouton, sans aucun menu déroulant. Ce qui donne l'impression que « c'est compliqué », c'est tout ce qu'il y a autour : une deuxième barre au-dessus du menu, des liens présents en double ou en quadruple (« Contact » 4 fois par page), une même page appelée de plusieurs noms différents, et un pied de page de 17 liens qui répète le menu, alors que le pied de page de l'original tenait sur une ligne. Les visiteurs comprendront, à condition de supprimer la barre du haut, de réduire le pied de page à l'essentiel et de donner un seul nom à chaque page.

---

## 2. Ce qui a été inventé ou qui n'existe pas sur l'original

Rappel : sur l'original, le menu compte 9 rubriques en image (Centro Studi, Archivio online, Iniziative, Pubblicazioni, Newsletter, Contatti, Staff, Link utili, Amici del Cisei), plus 4 drapeaux (it, en, de, pt). Le pied de page des pages intérieures ne contient qu'une ligne : « @ Copyright Cisei 2006-2022 ». Celui de l'accueil ajoute les 3 PDF de transparence.

| Élément | Où | Ce qu'il y a sur l'original | Proposition |
|---|---|---|---|
| « Espace Amis » (« Area Amici » en italien) | Barre supérieure | Aucun espace membre ni connexion : la page Amici del Cisei explique seulement l'adhésion. Le cadrage classe même l'« espace membre avec compte personnel » **hors périmètre**. Le lien mène d'ailleurs au formulaire d'adhésion. | **Retirer.** |
| Lien « Accessibilité » avec pictogramme, et le texte « Le site est conçu pour être consultable par tous : textes alternatifs, navigation au clavier, contrastes suffisants… » | Barre supérieure et pied de page | Rien. L'accessibilité vient d'un objectif du cadrage (« être conforme »), pas du site. Le texte affirme une conformité qui n'a pas été vérifiée. | **Garder un seul lien, dans le pied de page.** Reformuler le texte avec seulement ce qui est sûr : une adresse pour signaler un problème. Retirer le lien de la barre supérieure. |
| Bloc newsletter avec formulaire, le titre « Les nouvelles du CISEI, depuis le port de Gênes. » et la promesse « Nouveaux registres, histoires retrouvées et événements. Pas de spam : désinscription en un clic. » | Pied de page de l'accueil seulement | La page Newsletter ne propose que les archives de 11 lettres en PDF, sans formulaire. Le cadrage pose encore la question « La newsletter continue-t-elle ? » (question 9). Le slogan et les promesses sont inventés. | **Retirer** le formulaire et ses promesses. Garder les 11 lettres dans Publications (déjà prévu par `arborescence.md`). |
| Sélecteur de langue Italien / Français | Barre supérieure | L'original est en it, en, de et pt. **Le français n'existe pas sur l'original**, et l'anglais, qui existe, a disparu. Le cadrage prévoit « italien et anglais au minimum ». | **À valider avec l'association.** Si le français sert seulement de version de travail, le dire. Sinon, prévoir l'anglais plutôt que le français. |
| Redirection automatique selon la langue du navigateur, et bandeau « Ce site existe aussi en français » | Script `menu.js`, sur toutes les pages | N'existe pas. | **Retirer** (voir aussi le tableau 3, n°10). |
| Sous-titre du logo « Archives de l'émigration » | En-tête et pied de page | Sous le logo de l'original : « Centro Internazionale Studi Emigrazione Italiana ». | **Reformuler** : mettre le vrai nom sous le logo (il est aujourd'hui relégué dans la barre supérieure). |
| « © 2026 CISEI — Avec le soutien de la Fondazione Compagnia di San Paolo » | Bas du pied de page | « Progetto sostenuto da Compagnia di San Paolo » : ce soutien concerne le projet d'archive en ligne, pas tout le centre. Copyright « 2006-2022 ». L'original présentait aussi plusieurs partenaires (Autorité portuaire, Région, Ville, Université, Chambre de commerce…). | **Reformuler** fidèlement : « © 2006-2026 CISEI · Archive en ligne : projet soutenu par la Compagnia di San Paolo ». |
| Colonnes « Explorer » et « Le Centre » (8 liens) | Pied de page | Rien de tel. Et `arborescence.md` ne prévoit que 3 liens dans le pied de page (Transparence, Confidentialité, CiseiNet) plus une mention des partenaires. | **Retirer** : ce sont des doublons du menu (voir tableau 3, n°6). |
| Icône « enveloppe » placée parmi les réseaux sociaux | Pied de page | Le bloc social de l'original : Facebook et YouTube uniquement. L'icône ouvre la page Contact (encore un doublon). | **Retirer.** Garder Facebook et YouTube (repris de l'accueil de l'original). |
| Onglet « Écrire au CISEI » | Sous-menu de la page Récits | Rien. La section ne contient en réalité que « Une question ? Écrivez au secrétariat » avec une adresse e-mail. Le libellé laisse croire qu'on peut envoyer son propre récit. | **Retirer l'onglet** et garder la phrase avec l'adresse en bas de page. |
| Ligne « Centro Internazionale Studi Emigrazione Italiana · Gênes » | Barre supérieure | Repris de l'en-tête de l'original, mais répété aussi dans le pied de page. | Garder une seule fois, **sous le logo**. |
| « Devenez Ami », « L'équipe », « Partenaires et réseau », « Transparence », « CiseiNet », Facebook, YouTube, adresse et téléphone | Menu et pied de page | Repris de Amici del Cisei, Staff, Link utili et partenaires, des PDF de transparence et de l'accueil (CiseiNet, réseaux sociaux), de Contatti. | **Garder** (repris de l'original), sans les doublons. |
| Bouton retour en haut, pastille « Maquette », mentions de crédits photos | Flottants, pied de page | Absents de l'original. Ce ne sont pas des contenus, mais des aides ou des marques de maquette. | Pastille et crédits : à retirer à la mise en ligne. Bouton retour en haut : facultatif (voir tableau 3, n°16). |

---

## 3. Problèmes d'ergonomie

Gravité (Nielsen) : 0 = aucun problème, 1 = détail, 2 = gêne mineure, 3 = gêne importante, 4 = bloquant.

### Ce qu'on compte sur chaque page

- **En-tête** : 13 liens et 1 bouton. Barre supérieure : Accessibilité, Contact, Espace Amis, plus le bouton de langue et ses 2 choix (dont « Français », qui renvoie vers la page où l'on est déjà). Puis le logo, 6 rubriques et « Devenez Ami ». Au total, 12 éléments visibles d'un coup. L'original en avait environ 13 (9 rubriques et 4 drapeaux) : **ce n'est pas le nombre qui pose problème, ce sont les doublons et les deux barres**.
- **Menu principal** : aucun menu déroulant (c'est un bon point). Les seuls « sous-menus » sont des barres d'onglets en haut de 4 pages, qui restent collées sous l'en-tête quand on défile : Le Centre (6 onglets), Activités (4), Guide (4), Récits (3), soit 17 liens en plus.
- **Pied de page** : 17 liens (logo, téléphone, 3 icônes, 3 colonnes de 4 liens), plus 3 blocs de texte (adresse, copyright, crédits). Sur l'accueil s'ajoutent un titre, un champ e-mail, un bouton et une phrase. L'original : **0 lien** sur les pages intérieures.
- **Doublons** : 9 des 17 liens du pied de page mènent à une page déjà présente dans l'en-tête. « Contact » apparaît 4 fois par page (barre supérieure, menu, colonne Le Centre, icône enveloppe). L'adhésion apparaît 2 fois dans l'en-tête, sous deux noms différents. « Accessibilité » apparaît 2 fois.
- **Total** : 30 liens communs sur chaque page, avant même le contenu.

| # | Élément | Problème | Gravité | Recommandation simple | Principe |
|---|---|---|---|---|---|
| 1 | « Contact » | 4 liens vers la même page sur chaque écran : le visiteur se demande s'il s'agit de pages différentes. | 2 | Un seul « Contact », dans le menu. Dans le pied de page, juste l'adresse et le téléphone. | Nielsen n°8 (minimalisme), Hick |
| 2 | « Espace Amis » et « Devenez Ami » | Deux noms pour la même page. « Espace » fait penser à une connexion : le visiteur cherche un identifiant et tombe sur un formulaire d'adhésion. | 3 | Retirer « Espace Amis ». Utiliser partout l'appellation « Amis du CISEI », comme sur l'original. | Nielsen n°2 (parler le langage de l'utilisateur) et n°4 (cohérence) |
| 3 | Menu « Archives » | La page d'arrivée est une liste de résultats déjà remplie (« 62 personnes trouvées pour « Canepa » », données d'exemple) : on ne comprend pas pourquoi on voit les résultats d'un inconnu. | 3 | « Archives » doit ouvrir un formulaire de recherche vide, avec le lien « Comment rechercher ». | Nielsen n°2, correspondance entre libellé et destination |
| 4 | Le mot « Archives » | Il désigne 4 choses différentes : le sous-titre du logo, la base (menu), « Archives des initiatives » (Activités) et les anciennes lettres (Publications). | 2 | Réserver « Archives » à la base de données. Dire « Initiatives passées » et « Anciennes lettres ». | Nielsen n°4 (cohérence) |
| 5 | « Le Centre » et « Qui sommes-nous » | Même page, deux noms (menu et pied de page). L'onglet « Qui sommes-nous » existe en plus dans la page. | 1 | Garder « Le Centre » partout. | Nielsen n°4 |
| 6 | Pied de page, colonnes « Explorer » et « Le Centre » | Il répète le menu. Quand le visiteur arrive en bas, il doit relire 17 liens pour trouver la Transparence ou la Confidentialité. | 2 | Retirer ces deux colonnes. Garder une seule bande : adresse, téléphone, Transparence, Confidentialité, CiseiNet, Facebook, YouTube, copyright. | Pareto, divulgation progressive, Nielsen n°8 |
| 7 | Ordre des liens | Ordre du pied de page : Archives, Récits, **Publications, Activités**. Ordre du menu : Archives, Récits, Le Centre, **Activités, Publications**. | 1 | Disparaît avec le n°6. Sinon, reprendre l'ordre du menu. | Nielsen n°4, Gestalt (continuité) |
| 8 | Deux barres dans l'en-tête | La barre supérieure (petits liens gris) et le menu forment deux navigations à lire. Sur l'accueil, la barre disparaît dès qu'on défile, mais pas sur les autres pages. | 2 | Supprimer la barre supérieure. Mettre le nom complet sous le logo et la langue à droite du menu. | Hick, Nielsen n°4 |
| 9 | Sélecteur de langue | Un menu déroulant avec drapeaux pour seulement 2 langues, dont celle qu'on lit déjà. | 1 | Un simple lien « Italiano » (ou « Français »), comme le fait déjà la version mobile. | Hick, Nielsen n°8 |
| 10 | Changement de langue automatique | Lors de la première visite de l'accueil, le site change de langue tout seul selon le navigateur. Sur les autres pages, un bandeau surgit en bas. | 2 | Retirer la redirection et le bandeau : le lien de langue suffit. | Nielsen n°3 (contrôle par l'utilisateur) |
| 11 | « Accessibilité » | Le pictogramme fait attendre un outil (agrandir le texte, contraste…), mais le lien mène à un paragraphe en bas de la page « Confidentialité et cookies ». Le lien s'appelle « Confidentialité et cookies », alors que le titre de la page est « Confidentialité, cookies et accessibilité ». | 2 | Un seul lien « Confidentialité et accessibilité » dans le pied de page, avec le même titre dans la page. | Loi de Jakob, Nielsen n°2 et n°4 |
| 12 | Pied de page différent selon les pages | Le bloc newsletter n'apparaît que sur l'accueil. | 1 | Le retirer (voir le tableau 2) : le pied de page devient identique partout. | Nielsen n°4 |
| 13 | Bouton « Devenez Ami » dans l'en-tête | C'est le seul bouton de l'en-tête, alors que la tâche n°1 du public principal est la recherche d'un ancêtre. Sur l'accueil, il concurrence « Rechercher » et 3 autres boutons « Devenez… » plus bas. | 2 | Garder le bouton dans le menu, mais en lien simple, ou le garder seul et ne pas répéter 3 boutons sur l'accueil (à voir avec l'audit de l'accueil). Un seul appel principal par écran : la recherche. | Un seul appel à l'action par écran, Pareto |
| 14 | Sous-menus de page qui restent collés | Sur Le Centre, Activités, Guide et Récits, une 3ᵉ barre de liens reste collée sous l'en-tête, qui lui-même se cache puis réapparaît : trois bandes qui bougent. Le Centre a 6 onglets, dont « Statuts », qui ne contient qu'un PDF déjà présent sur la page Transparence. | 2 | Le Centre : 6 → 5 onglets (mettre le PDF des statuts dans « Qui sommes-nous » ; sur l'original, il est rangé dans Centro Studi). Récits : 3 → 2 (retirer « Écrire au CISEI »). Barre non collée, ou en-tête fixe qui ne se cache pas. | Miller/Cowan (4 à 5 éléments), Nielsen n°8 |
| 15 | En-tête qui se cache en descendant | Le menu disparaît quand on défile vers le bas et réapparaît quand on remonte. Le visiteur débutant peut croire qu'il a perdu le menu. | 1 | En-tête simplement fixe (il est déjà fin), ou non fixe. | Nielsen n°1 (visibilité de l'état) |
| 16 | Éléments flottants | Pastille « Maquette » en bas à gauche, bouton retour en haut en bas à droite, bandeau de langue en bas au centre : jusqu'à 3 éléments par-dessus le contenu. | 1 | Retirer le bandeau de langue. Le retour en haut est facultatif sur ordinateur (touche Début). Pastille : uniquement pendant les tests. | Nielsen n°8 |
| 17 | Icônes Facebook et YouTube | Petites icônes rondes sans texte, mélangées avec une enveloppe qui n'est pas un réseau social. | 1 | Écrire « Facebook » et « YouTube » en toutes lettres et retirer l'enveloppe. | Loi de Jakob, Nielsen n°6 (reconnaître plutôt que se souvenir) |
| 18 | Page « Comment rechercher un ancêtre » | Elle n'apparaît ni dans le menu ni dans `arborescence.md`. On ne l'atteint que depuis l'accueil. | 1 | La relier à la page « Archives » (voir n°3), sans l'ajouter au menu. Vérifier l'origine de son contenu (ancienne FAQ ?). | Nielsen n°6 |
| 19 | Menu principal | Point fort : 6 rubriques courtes, sans menu déroulant, et la rubrique active est soulignée. Plus simple que les 9 rubriques de l'original. | 0 | À garder tel quel. | Hick, loi de Jakob |

---

## 4. Les 5 simplifications prioritaires

1. **Passer le pied de page de 17 liens et 3 à 5 blocs à 7 liens sur une seule bande**, identique sur toutes les pages : adresse et téléphone · Transparence · Confidentialité et accessibilité · CiseiNet · Facebook · YouTube · « © 2006-2026 CISEI · Archive en ligne : projet soutenu par la Compagnia di San Paolo ». Supprimer les colonnes « Explorer » et « Le Centre », l'icône enveloppe et le bloc newsletter de l'accueil. Le pied de page se rapproche ainsi de l'original et de ce que prévoit `arborescence.md`.

2. **Supprimer toute la barre supérieure.** « Espace Amis » n'existe pas. « Contact » est déjà dans le menu. « Accessibilité » va dans le pied de page. Le nom complet « Centro Internazionale Studi Emigrazione Italiana » passe sous le logo, à la place de « Archives de l'émigration ». La langue devient un simple lien « Italiano » à droite du menu. L'en-tête passe de 12 à 9 éléments visibles, sur une seule ligne.

3. **Un seul nom par page, et un seul lien par page dans l'en-tête.** « Amis du CISEI » (bouton « Devenez Ami ») · « Le Centre » · « Contact » une seule fois · « Archives » réservé à la base de données. Le menu « Archives » doit ouvrir un formulaire de recherche vide, pas les résultats « Canepa ».

4. **Retirer ce qui n'existe pas sur l'original** et n'a pas été validé : formulaire newsletter et ses promesses, redirection et bandeau de langue automatiques, texte de déclaration d'accessibilité trop affirmatif, onglet « Écrire au CISEI ». Faire trancher par l'association la question du français par rapport à l'anglais (l'original propose it, en, de et pt).

5. **Alléger ce qui bouge et ce qui s'empile pendant le défilement** : en-tête fixe qui ne se cache plus, onglets de page non collés (ou au plus 5 onglets : Le Centre de 6 à 5, Récits de 3 à 2), pas de bandeau flottant. Le visiteur garde ainsi le même repère en haut de l'écran sur toutes les pages.

Résultat attendu : de 30 liens communs par page à environ 16 (9 dans l'en-tête et 7 dans le pied de page), sans aucun doublon, et sans rien ajouter qui ne vienne de l'original.

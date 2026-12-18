# Audit de la maquette — version ordinateur

Date : 17/12/2026. Audit de toutes les pages de la maquette (1440 px de large), comparées une à une au site d'origine ciseionline.it (`/2012/`, `/raccontimigranti/`, `/storiemigranti/`).

Méthode : heuristiques de Nielsen (gravité 0 à 4), lois de Hick et de Miller, Gestalt, divulgation progressive, parcours cognitifs (« chercher un ancêtre », « devenir Ami »).

**Règle n°1 : le site d'origine fait foi.** Tout ce qui n'existe pas sur l'original est compté comme un problème, et les corrections consistent à simplifier ou retirer, jamais à ajouter.

Rapports détaillés par page : [`audit-maquette/`](audit-maquette/).

---

## 1. Le diagnostic en une phrase

Le site d'origine est simple. La maquette l'a rendu compliqué en **ajoutant** des choses qu'il n'a pas, et en **répétant** ce qu'il a :
- des blocs, des boutons et des fonctions inventés ;
- les mêmes informations dites deux ou trois fois ;
- trop de liens autour de chaque page ;
- des pages très longues.

Le contenu repris de l'original est presque toujours juste. C'est ce qu'on a ajouté autour qui embrouille.

## 2. Les 5 causes de la sensation « c'est compliqué »

| Cause | Exemples | Principe |
|---|---|---|
| **Trop de liens partout** | 30 liens communs sur chaque page. « Contact » apparaît 4 fois. 9 des 17 liens du pied de page répètent l'en-tête. Sur l'original, le pied de page des pages intérieures n'a qu'une ligne de copyright. | Hick, Nielsen 8 |
| **Des ajouts inventés** | Espace Amis, filtres de recherche, bloc « Citer », compagnons de voyage, paiement par carte ou PayPal, newsletter avec formulaire, « trois actes »… | Règle n°1 |
| **Des répétitions** | « 3 millions » 2 fois sur l'accueil, l'adhésion proposée 5 fois, les avantages Amis répétés 3 fois, le président 3 fois sur Le Centre. | Nielsen 8, Miller |
| **Des pages trop longues** | Accueil 7,3 écrans, Le Centre 8,6, Activités environ 12, un récit plus de 13. | Divulgation progressive |
| **Des choses qui bougent** | En-tête qui se cache, barres d'onglets collées en haut, bandeaux de langue. | Nielsen 4, Jakob |

## 3. Bilan page par page

| Page | Fidélité à l'original | Ergonomie | Gravité max | Ce qu'il faut faire en priorité |
|---|---|---|---|---|
| **En-tête et pied de page** (toutes les pages) | « Espace Amis », formulaire newsletter, texte d'accessibilité et onglet « Écrire au CISEI » inventés | 30 liens communs, doublons, noms incohérents (« Le Centre » / « Qui sommes-nous ») | 3 | Pied de page de 17 à 7 liens, supprimer la barre au-dessus du menu, un seul nom par page |
| **Accueil** | Chiffres justes, mais « 130 ans » calculé, Ellis Island au lieu de Castle Garden, photo de Trieste (1953, Australie) qui contredit « Gênes 1820-1950 » | 7,3 écrans, 3 boutons pleins en concurrence, adhésion proposée 5 fois | 3 | Retirer les « trois actes », une seule formule d'adhésion visible, dire chaque chose une fois |
| **Recherche, fiche, guide** | Filtres, tri, variantes du nom, bloc « Citer », compagnons et faux registre inventés. Fiche d'exemple incohérente (New York 1920, alors que la source s'arrête en 1912) | Le menu ouvre les résultats « Canepa » de quelqu'un d'autre, environ 22 commandes avant le premier résultat, bug du filtre « États-Unis » coché | 4 | Reprendre le formulaire d'origine (nom, prénom, destination), page qui s'ouvre vide, fiche gratuite courte avec un seul bouton |
| **Récits** | Les 8 titres, les noms et les 6 bases sont fidèles. Numéros, itinéraires (2 faux), intertitres, photos sans rapport et fiche fictive inventés | Un récit fait plus de 13 écrans avec 11 blocs autour du texte, 7 récits sur 8 renvoient vers l'ancien site | 3 | Garder seulement le texte, les sources et « précédent / suivant », retirer tout l'inventé |
| **Le Centre, transparence** | Tous les noms, fonctions et partenaires vérifiés. Slogan, phrases-titres et paragraphe sur la loi inventés | 8,6 écrans, doublons (partenaires = fondateurs), 3 liens morts | 2 | Retirer les doublons, sortir les organes dans une page « Organisation » comme sur l'original, 4 à 5 écrans |
| **Activités, publications** | Presque rien d'inventé, seulement 5 petites mentions à retirer (« À préciser », « Date non indiquée »…) | Activités environ 12 écrans, 13 filtres pour 34 éléments, doublons (le Rex de 2013 partout) | 2 | Classer par année sans filtres, fusionner les doublons, 4 vidéos plus le lien YouTube |
| **Contact, adhésion, mentions** | Carte bancaire et PayPal cochés par défaut (le CISEI ne les accepte pas), bulletin papier disparu, environ 21 détails non vérifiés | Adhésion : environ 6 écrans avant le bouton, « 3 étapes » annoncées pour 5 réelles (2 sur l'original), 8 boutons | **4** | Remettre le vrai parcours en 2 étapes (payer, puis envoyer ses coordonnées), page Amis en 3 blocs, un seul bouton « Adhérer » |

Gravité : 0 pas un problème · 1 cosmétique · 2 mineur · 3 majeur · 4 bloquant.

## 4. Plan d'action proposé (par ordre d'importance)

**Lot 1 — Retirer l'inventé et les erreurs (bloquant)**
1. Adhésion : supprimer carte et PayPal, remettre les moyens de paiement réels et les 2 étapes de l'original.
2. Recherche : revenir aux champs de l'original et supprimer les filtres, le tri, le bloc « Citer », les compagnons et le faux registre.
3. Corriger les erreurs de fond : Ellis Island remplacé par Castle Garden, itinéraires faux des récits, fiche d'exemple incohérente.
4. Retirer « Espace Amis », le formulaire newsletter (garder les 11 lettres en PDF) et les textes non vérifiés (accessibilité, cookies, « paiement sécurisé »).

**Lot 2 — Alléger le cadre commun**
5. Pied de page de 17 à 7 liens, sur une seule bande. Supprimer la barre au-dessus du menu.
6. Un seul nom par page, partout.
7. Arrêter ce qui bouge pendant le défilement (en-tête qui se cache, onglets collés, bandeaux).

**Lot 3 — Raccourcir les pages longues**
8. Accueil : retirer les « trois actes » et les répétitions, un seul bouton d'adhésion.
9. Récit : texte, sources, précédent / suivant, et rien d'autre.
10. Le Centre : 4 sections, organes sur une page à part.
11. Activités : classement par année, sans filtres.

## 5. Questions à poser à l'association

- 3 millions ou 5 millions de fiches ? L'original dit les deux.
- Quelles adresses e-mail fonctionnent : info@, amici@, segreteria@ ?
- Quelles informations sont visibles gratuitement dans une fiche, et lesquelles sont réservées aux Amis ?
- Langues du futur site : l'original est en italien, anglais, allemand et portugais. La maquette est en italien et en français, et l'anglais a disparu.
- Peut-on garder la photo de Trieste (1953, Australie) ou faut-il une photo du port de Gênes fournie par le CISEI ?
- Les fiches de l'équipe datent de 2005 à 2009 : sont-elles à jour ?
- Où héberger les 14 PDF (lettres, transparence), qui sont aujourd'hui sur l'ancien site ?

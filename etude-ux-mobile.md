# Étude de l'expérience sur téléphone — maquette CISEI

*Décembre 2026 · 13 pages auditées à 390 px de large (iPhone standard), en se mettant à la place d'un descendant de 50 ans et plus qui cherche un ancêtre ou veut adhérer.*

## 1. Le constat en une phrase

Le site **s'affiche** correctement sur téléphone, mais il reste **pensé pour un ordinateur** : on a « rétréci » les pages au lieu de repenser les parcours. Résultat : la recherche est difficile à utiliser, l'adhésion arrive trop tard, le contenu principal est caché dans des carrousels et les pages sont trop longues.

## 2. Les mesures

| Page | Longueur (écrans de téléphone) | Zones à toucher trop petites | Textes sous 14 px |
|---|---|---|---|
| Accueil | 10 à 13 | 5 / 27 | 24 / 59 |
| Archivio (recherche) | 3,2 | **18 / 39** | 8 / 45 |
| Fiche | 7 | 1 / 25 | 14 / 79 |
| Guide | 6,5 | 3 / 25 | **27 / 56** |
| Adhésion | 9,7 | **13 / 35** | 17 / 88 |
| Contact | 3,4 | 7 / 19 | 4 / 25 |
| Storie | 3,9 | 1 / 30 | 20 / 47 |
| Récit | **16,2** | 3 / 21 | 16 / 60 |
| Publications | 6,3 | 1 / 27 | **33 / 67** |
| Activités | 5,8 | 2 / 25 | 8 / 34 |
| Il Centro | **11,4** | 2 / 21 | **30 / 60** |
| Transparence | 2,4 | 1 / 16 | 9 / 18 |
| Mentions légales | 3,3 | 1 / 12 | 5 / 17 |

Repères : une zone à toucher doit faire au moins 44 px ; pour un public âgé, aucun texte utile sous 14 px.

## 3. Les cinq causes communes

1. **Les carrousels horizontaux** (récits, livres, formules, avantages, équipe, guide). Sur téléphone, on ne voit qu'un élément, les petits points ne s'activent pas au doigt et un public âgé ne devine pas qu'il faut balayer. Sur l'accueil et le récit, des points s'affichent même sous des listes qui ne défilent pas (bug).
2. **Les débuts de page trop hauts.** Grandes photos et titres prennent tout le premier écran : le bouton « Cerca » de l'accueil est sous le bord de l'écran, la recherche montre le formulaire avant les résultats, le récit n'a aucun texte au premier écran.
3. **Des listes jamais repliées** (organes du Centre, newsletters, années d'activité, 3 formules empilées sur l'accueil).
4. **Le téléphone n'est pas exploité** : numéro non cliquable et sans indicatif +39, e-mails non cliquables, pas d'itinéraire, menus déroulants maison au lieu du sélecteur natif du téléphone.
5. **Des détails trop petits** : sur-titres à 12,5 px, légendes à 13 px, croix des filtres à 22 px, liens à 23-28 px de haut.

## 4. Les problèmes bloquants

| # | Où | Problème | Correction proposée |
|---|---|---|---|
| B1 | Accueil | Le menu « Partito verso » est coupé : on ne peut choisir aucun pays. | Sélecteur natif du téléphone sous 860 px. |
| B2 | Archivio | « Filtri » ouvre le panneau **au-dessus**, hors de l'écran ; ni « Appliquer » ni fermeture. | Panneau qui monte du bas, bouton « Mostra 21 risultati » collé en bas. |
| B3 | Archivio | Le formulaire (≈ 500 px) cache les résultats. | Barre résumé « Canepa · Tutte · 1820–1950 · Modifica », résultats dès le premier écran. |
| B4 | Adhésion | Le bouton d'une formule ne la présélectionne pas ; le total reste à 15 € même pour « Sostenitore ». | Présélection, total et bouton recalculés ; « Finanziatore » sort du paiement (lien contact). |
| B5 | Adhésion | 6 écrans entre l'arrivée et le bouton « Conferma » ; la formule se choisit deux fois. | Un seul choix de formule (cartes radio), récapitulatif juste au-dessus du bouton. |
| B6 | Storie | Les 8 récits sont dans un carrousel. | Liste verticale avec vignette d'archive. |
| B7 | Publications | 8 livres en carrousel, chaque couverture fait un écran. | Liste verticale, petite couverture à gauche. |
| B8 | Il Centro | Le sous-menu cache 2 liens sur 6 sans le montrer ; le lien actif disparaît. | Dégradé + chevron, défilement vers le lien actif (ou un seul bouton « In questa pagina ▾ »). |

## 5. Les problèmes importants

**Navigation globale**
- Menu mobile incomplet : « Area Amici » et « Accessibilità » disparaissent, pas de recherche, pas de voile ni de fermeture au tap extérieur. → Menu avec « Cerca un antenato » en premier, puis les liens, puis Area Amici / Accessibilità ; voile et blocage du défilement.
- En-tête + sous-menu collants = 130 px (15 % de l'écran) ; quand l'en-tête se masque, le sous-menu reste décalé de 72 px. → Sous-menu remonte en haut quand l'en-tête se masque.
- Le choix de langue demande 2 gestes pour 2 langues. → Lien direct « FR » / « IT ».

**Accueil**
- Page de 8 400 px ; l'offre « Diventa Amico » arrive au 9e écran. → Photos plus petites, frise résumée, une seule formule « Amico 15 € » + « Confronta le formule ». Objectif ≈ 5 500 px.

**Recherche et fiche**
- Filtres en double et contradictoires (pastilles ≠ formulaire ≠ résultats). → Un seul jeu de filtres.
- Lignes de résultats : la destination disparaît, l'année est en gris en fin de ligne. → « Nom — année » en gras, puis « 23 anni · Leivi → New York ».
- Le conseil sur les variantes de nom (Canepà, Kanepa…) est invisible sur téléphone. → Sous le titre des résultats, en liens.
- Champ « Cognome » : la correction automatique peut changer « Canepa ». → Désactiver la correction, clavier « Rechercher ».
- Fiche : la frise occupe 650 px avant les données ; « Stampa » est l'action principale. → Bloc « l'essentiel » en haut, données sur une colonne, barre fine en bas : Condividi · Copia riferimento · Salva.

**Adhésion et contact**
- Aucun bouton d'adhésion visible pendant 3 000 px. → Barre basse fine « Amico · 15 €/anno — Aderisci ».
- Avantages et formules en carrousels. → Liste verticale compacte.
- Pays : liste de 6 pays seulement, non remplissable automatiquement. → Sélecteur natif, liste complète, messages d'erreur sous les champs.
- Contact : téléphone non cliquable et sans +39 ; « Apri la mappa » n'ouvre pas le GPS ; 4 e-mails sans aide pour choisir. → Rangée « Chiama · Scrivi · Indicazioni » en haut de page, un e-mail principal « Per le ricerche ».

**Contenu**
- Récit : le premier écran n'a pas de texte, la photo fait 900 px ; la suite de lecture est enterrée après un bloc de 800 px. → Photo à 70 % de l'écran, encadré repliable « In breve » (dates, lieux, lien vers la fiche), bouton « Racconto successivo → » juste après la signature.
- Activités : « Mostra gli anni precedenti » déplie 15 entrées d'un coup. → Une ligne repliable par année (« 2017 · 5 »), 3 vidéos avec vraies vignettes.
- Publications : 11 newsletters identiques sur 1 000 px. → Grille compacte n. 11 … n. 1 avec l'année.

**Institutionnel**
- Il Centro : « Gli organi » fait 3 écrans de listes de noms, en partie en double avec Partner. → Sections repliables avec compteur (« Comitato scientifico · 25 membri »).
- Équipe de 3 personnes en carrousel, sans contact. → Liste empilée + bouton « Scrivi alla segreteria ».
- E-mails non cliquables dans les mentions légales ; PDF de Transparence téléchargés à l'aveugle. → Liens mailto ; résumé par année en texte, poids des PDF indiqué.

## 6. Les problèmes mineurs

- Textes : sur-titres et légendes à 14 px minimum ; titres du pied de page en 16 px sans capitales.
- Zones à toucher : 44 px minimum partout (fil d'Ariane, liens fléchés, icônes sociales, pagination, newsletter, croix des filtres).
- Bouton « retour en haut » invisible sur fond sombre → contour clair.
- Héros des pages institutionnelles limités à ≈ 300 px.
- Effets de survol réservés aux appareils avec souris (ils restent « collés » après un toucher).
- Notes internes visibles du public à retirer (« da verificare », « Da aggiornare », « Testo di esempio »).
- Fil d'Ariane du récit qui renvoie vers lui-même ; même photo en double sur Il Centro.
- Images : versions allégées pour téléphone (≈ 1,3 Mo de photos aujourd'hui).
- Le badge « Maquette » masque du contenu (sera retiré sur le vrai site).

## 7. Plan proposé

| Lot | Contenu | Effet attendu |
|---|---|---|
| **1. Débloquer** | B1 à B8 + navigation globale (menu, en-tête/sous-menu, langue) | Les deux missions du site (chercher, adhérer) deviennent faisables au pouce. |
| **2. Raccourcir** | Accueil, récit, Centre, activités, publications ; carrousels → listes | Pages 30 à 40 % plus courtes, tout l'inventaire visible. |
| **3. Le téléphone comme outil** | Appel, itinéraire, e-mails, barre d'adhésion, actions de fiche | Contact et adhésion en un geste. |
| **4. Finitions** | Tailles de texte, zones à toucher, survol, images, notes internes | Confort de lecture pour un public âgé. |

*Les captures de l'audit sont dans le dossier temporaire de la session (`scratchpad/audit/a1` à `a5`).*

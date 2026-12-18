# Audit 05 : page « Le Centre » et page « Transparence » (ordinateur)

Périmètre : `maquette/fr/centro.html` et `maquette/fr/trasparenza.html`, sans l'en-tête ni le pied de page communs.
Mesures faites le 17/12/2026 sur http://localhost:8765/ dans une fenêtre de 1440 × 900 px (captures Chrome headless + mesures dans la page).
Comparaison avec le site d'origine, lu le même jour : `centrostudi.asp`, `sede.asp`, `assemblea.asp`, `consiglio.asp`, `comitatoscientifico.asp`, `staff.asp`, `capocaccia.asp` (CV du président), `archivio.asp`, `contatti.asp`, `index.asp` (bloc partenaires, musées, transparence) et `linkutili.asp`, plus `docs/arborescence.md` et `docs/audit-site-existant.md`.

---

## 1. Verdict en 3 phrases

La page « Le Centre » est **juste** : presque tout ce qu'elle dit se retrouve sur le site d'origine, et le sommaire collant en haut (6 liens) permet de s'y retrouver. Mais elle est **trop longue et répétitive** : 8,6 écrans à faire défiler, environ 60 noms de personnes et d'organismes, et les mêmes noms reviennent deux ou trois fois (le port, la Ville, la Région, le président…), ce qui donne l'impression d'avoir « des infos de partout ». Il faut d'abord **retirer les doublons et les gros titres décoratifs**, puis sortir les listes officielles (assemblée, conseil, comité) dans une page à part, comme le faisait le site d'origine, pour ramener la page à environ 4 à 5 écrans.

---

## 2. Mesures

### `fr/centro.html`

| Mesure | Valeur |
|---|---|
| Hauteur totale (page entière, en-tête et pied compris) | **7 765 px = 8,6 écrans** de 900 px (Assemblée ouverte, réglage par défaut) |
| Tous les volets fermés / tous ouverts | 7 038 px (7,8 écrans) / 8 326 px (9,3 écrans) |
| Sections | **6** : Qui sommes-nous, Le siège, Les instances, L'équipe, Partenaires et réseau, Statuts (+ le grand bandeau photo du haut) |
| Hauteur de chaque section | Qui sommes-nous 944 px · Siège 1 070 px · Instances 1 498 px (2 060 px tout ouvert) · Équipe 974 px · Partenaires **1 638 px** · Statuts 510 px |
| Sommaire / ancres | **Oui** : barre « Sur cette page » avec 6 ancres, collante en haut de l'écran, et le lien de la section en cours est souligné. C'est le gros point fort de la page. |
| Premier écran | Le bandeau photo + le sommaire occupent 680 px sur 900 ; le premier paragraphe utile commence à 840 px, donc tout en bas du premier écran. |
| Volume | 864 mots, 28 cartes d'organismes, 25 noms du comité, 7 membres du conseil, 3 fiches d'équipe, 10 sous-titres H3, 18 liens |
| Titres | Chaque section a deux titres : une petite étiquette (« LES INSTANCES ») + une grande phrase (« Assemblée, conseil, comité scientifique. ») |

### `fr/trasparenza.html`

Environ 1,6 écran. Un bandeau photo (port de Gênes, 1900), 4 niveaux de titre (étiquette « Transparence », H1, étiquette « Documents », H2) pour **3 PDF + les statuts**.

### Ce qu'avait l'original

Une page « Centro Studi » courte (4 paragraphes), avec des liens dans le texte vers des sous-pages d'une ligne chacune : Statut (PDF), Assemblée, Conseil, Comité scientifique ; la page Siège ; une page Staff séparée (3 personnes, CV du président sur une autre page) ; une page Liens utiles (~70 liens). La transparence n'avait **pas de page** : c'était une ligne en bas de l'accueil avec les 3 PDF et la référence à la loi.

---

## 3. Contrôle de fidélité : inventé ou absent de l'original

Bonne nouvelle : **tous les noms, fonctions, dates, chiffres et partenaires ont été retrouvés sur l'original** (vérification une par une, voir l'encadré sous le tableau). Les écarts sont surtout des formulations, des regroupements discutables et des liens morts.

| Élément | Où | Ce qu'il y a sur l'original | Proposition |
|---|---|---|---|
| Titre « Un centre d'études dans *le port des départs.* » | centro, bandeau du haut | Pas de slogan. Le texte dit seulement que le CISEI a été « costituito a Genova – porto di partenza delle grandi migrazioni transoceaniche ». | Remplacer par un titre simple : « Le Centre » ou « Qui sommes-nous ». Le sens est fidèle, mais c'est une formule de pub qui n'existe pas. |
| Grandes phrases-titres des sections (« Des archives nationales et un réseau international. », « Qui travaille au Centre. », « Avec qui nous travaillons. », « Documents de l'association. ») | centro, en tête de chaque section | Titres simples : « Componenti Assemblea », « Staff », « Partner CISEI »… | Garder un seul titre court par section (« Le siège », « L'équipe »…) et retirer les phrases. |
| Photo « Immigrants italiens à Ellis Island » | centro, bandeau du haut | La page Centro Studi montre la **Commenda di Prè**. Ellis Island (New York) n'apparaît pas et parle d'arrivée, pas de départ de Gênes. | Retirer le grand bandeau, ou réutiliser la photo de la Commenda (déjà présente plus bas). |
| Musée national de l'émigration italienne (MEI) rangé dans « Réseau international » | centro, Partenaires | Le MEI n'est cité que dans le **CV du président** (nommé au conseil d'administration du MEI en février 2009). Il n'est ni dans « Partner CISEI » ni dans la liste des musées. `docs/audit-site-existant.md` le classe parmi les partenaires, mais sans source plus précise. | Retirer la carte : l'information reste dans la fiche de F. Capocaccia. Sinon, faire confirmer par l'association. |
| « Partenaires institutionnels » (port, Chambre de commerce, Ville, Région, Université) | centro, Partenaires | Bien présents (bandeau « PARTNER CISEI » de l'accueil). Mais ce sont aussi **les mêmes** que les membres de l'Assemblée affichés plus haut. | Ne les montrer qu'une fois (voir simplification n° 2). |
| Liens des partenaires | centro, Partenaires | Liens repris tels quels de l'original. Test du 17/12/2026 : `porto.genova.it` **ne répond plus**, `ge.camcom.gov.it/IT/HomePage` renvoie une **erreur 404**, `musel.it` redirige vers un autre site (`sestri-levante.net`). L'audit du site existant signalait déjà le site du port comme mort. | Retirer les liens morts (garder le nom seul) ou les remplacer par l'adresse actuelle **après** vérification. |
| Fiches de l'équipe (textes de 2005-2009, au présent) | centro, L'équipe | Textes fidèles (résumés de `staff.asp` et `capocaccia.asp`). Mais l'audit dit « Staff : à mettre à jour » et pose la question « Qui compose l'équipe aujourd'hui ? ». | Laisser tel quel dans la maquette mais signaler « à faire valider par l'association » ; ne rien ajouter. |
| « Michele Colucci » | centro, Comité scientifique | L'original écrit « Michele Coluccci » (3 « c », coquille). | Correction raisonnable ; la signaler à l'association. |
| « Elle accueille aujourd'hui, outre le CISEI, des expositions permanentes et temporaires » | centro, Le siège | L'original nomme l'exposition permanente « Terrasanta… » (Mu.MA et Teatro del Suono), information qui date. | OK comme résumé prudent. |
| Phrase « Les associations qui reçoivent des subventions… publient chaque année les informations correspondantes. » | trasparenza | Absente. L'original dit seulement : « Adempimenti degli obblighi di trasparenza e di pubblicità : anno 2024 – anni 2022 e 2023 – anno 2021 – Legge 4 agosto 2017, articolo 1, commi 125-129 ». | Retirer l'explication et garder la phrase de l'original (déjà reprise dans le chapeau). |
| Titre « Contributions publiques reçues » | trasparenza (H2) et centro (Statuts) | Pas de titre : seulement « obblighi di trasparenza e di pubblicità ». C'est une interprétation de la loi citée (cohérente), mais pas un texte de l'original. | Remplacer par « Documents de transparence » (plus neutre). |
| Photo « Le port de Gênes, carte postale de 1900 » | trasparenza, bandeau | Pas de page Transparence sur l'original, donc pas de photo. | Retirer le bandeau : une page de 3 PDF n'en a pas besoin. |

**Vérifié et conforme** (aucune action) : histoire 2001 / Gênes 2004 / juillet 2005 / 12 juin 2006 ; double objectif ; texte du siège (1180, frère Guglielmo, restauration de 1992) ; les 15 membres de l'Assemblée (5 fondateurs, 3 ordinaires, 7 institutions participantes) ; les 7 membres du Conseil et les fonctions président / vice-présidente ; les 25 membres du comité scientifique ; les 3 membres de l'équipe et leurs fonctions ; président « depuis la fondation (2006) » et nomination au MEI en février 2009 (CV) ; « près de 3 millions de fiches » (`archivio.asp` : « quasi 3 milioni di schede ») ; AEMI, CEMLA, Memorial do Imigrante, Castle Garden (`centrostudi.asp`) ; Compagnia di San Paolo pour CiseiNet (accueil) et pour la base « Dal Porto al Mondo » (`archivio.asp`) ; MEM et MUSEL (accueil) ; e-mail du secrétariat (`contatti.asp`) ; PDF des statuts du 12/07/2012 (250 Ko) et des 3 PDF de transparence (90 Ko, 170 Ko, 1,2 Mo), tailles confirmées sur le serveur ; loi 124/2017, art. 1, alinéas 125-129.

**Retiré par rapport à l'original (c'est bien, c'est de la simplification)** : la page Liens utiles (~70 liens, dont beaucoup morts), les 6 autres musées de l'émigration listés sur l'accueil, le long CV du président, la mention « Knowledge Management System ».

---

## 4. Problèmes d'ergonomie

Gravité (Nielsen) : 0 = pas un problème, 1 = cosmétique, 2 = mineur, 3 = majeur, 4 = bloquant.

| # | Page | Élément | Problème | Gravité | Recommandation simple | Principe |
|---|---|---|---|---|---|---|
| 1 | centro | Page entière | 8,6 écrans, 6 sections, ~60 noms : on ne sait pas où regarder, on fait défiler longtemps. C'est ce que l'étudiant ressent (« infos de partout »). | **3** | Ramener à 4 sections et ~4-5 écrans (voir § 5). | Miller/Cowan (pas plus de 4-5 blocs à la fois), divulgation progressive |
| 2 | centro | Doublons | Les 5 « partenaires institutionnels » sont les mêmes que les 5 membres fondateurs de l'Assemblée ; F. Capocaccia apparaît 3 fois (Conseil, Équipe, carte MEI) ; C. Stiaccini 2 fois (Comité, Équipe) ; AEMI 2 fois (chiffres clés + réseau) ; Compagnia di San Paolo aussi dans le pied de page. | **3** | Chaque nom une seule fois sur la page. | Esthétique et design minimaliste (Nielsen n° 8) |
| 3 | centro | Section « Les instances » | 47 noms (15 organismes, 7 conseillers, 25 chercheurs) au milieu de la page, alors que le visiteur type (descendant d'émigré) cherche « qui êtes-vous, où, comment vous joindre ». L'original les avait dans des sous-pages. | **3** | La sortir dans une page « Organisation » reliée depuis le texte, comme l'original (« dotée de statuts, d'une assemblée, d'un conseil… » avec un lien sur chaque mot). | Pareto (20 % du contenu sert 80 % des visiteurs), divulgation progressive |
| 4 | centro | Cartes « logo-card » | Les 28 cartes ont toutes l'air cliquables (cadre, survol), mais seules 7 sont des liens ; les autres (Assemblée, Réseau international, Compagnia di San Paolo) ne font rien au clic. | 2 | Remplacer les cartes non cliquables par une simple liste de noms. | Cohérence et standards (Nielsen n° 4), Gestalt (similitude) |
| 5 | centro | Liens partenaires | 2 liens morts (port de Gênes, Chambre de commerce) et 1 redirection (MUSEL). | 2 | Retirer les liens morts. | Prévention des erreurs (Nielsen n° 5) |
| 6 | centro | Double titre de chaque section | Étiquette + grande phrase (« LES INSTANCES » / « Assemblée, conseil, comité scientifique. ») : deux fois plus à lire, et la phrase n'apporte rien. | 2 | Un seul titre court, identique au lien du sommaire. | Minimalisme (n° 8), correspondance avec le monde réel (n° 2) |
| 7 | centro | Bandeau photo du haut | 494 px de haut : le texte utile n'arrive qu'en bas du premier écran ; la photo (Ellis Island) ne correspond pas au sujet (Gênes, départs). | 2 | Bandeau bas (titre + chapeau) sans photo, ou photo de la Commenda. | Minimalisme (n° 8), Pareto |
| 8 | centro | Section « Partenaires et réseau » | La plus longue (1 638 px), découpée en 4 sous-groupes (institutionnels, soutien, réseau, où consulter) avec des descriptions. | 2 | Une seule liste courte, sans sous-groupes, sans doublons ; « Où consulter les archives » irait mieux sur la page Archives. | Hick (moins de catégories = choix plus rapide), Miller |
| 9 | centro | Section « Statuts » | Une section entière (510 px) pour 2 liens, alors que l'original mettait simplement un lien dans le texte (« dotata di uno Statuto »). Les statuts sont aussi sur la page Transparence. | 2 | Mettre le lien « statuts » dans le texte de « Qui sommes-nous » et retirer la section ; 5 entrées de sommaire au lieu de 6. | Loi de Jakob (fidèle à l'habitude de l'original), minimalisme |
| 10 | centro | Volets (Assemblée ouverte, Conseil et Comité fermés) | L'Assemblée, la liste la moins parlante (organismes), est ouverte par défaut et pousse le reste vers le bas. | 1 | Tout fermé par défaut (ou sortir le bloc, voir n° 3). | Divulgation progressive |
| 11 | centro | Fiches de l'équipe | Textes datés (2005-2009) présentés au présent : risque d'informer mal si l'équipe a changé. | 2 | Faire valider par l'association avant mise en ligne. | Visibilité de l'état du système (n° 1), crédibilité |
| 12 | centro | Barre de sommaire collante | Point fort : 6 ancres, section en cours soulignée. Petit défaut : en-tête + sommaire prennent ~130 px en haut de l'écran. | 1 | Garder ; passer à 4-5 entrées. | Reconnaître plutôt que se souvenir (n° 6) |
| 13 | trasparenza | Bandeau photo + 4 niveaux de titre | Beaucoup d'habillage pour 3 PDF : on doit descendre pour voir les documents. | 2 | Titre simple + phrase de l'original + liste des PDF, sans photo ni sous-titre. | Minimalisme (n° 8) |
| 14 | trasparenza | Paragraphe explicatif sur la loi | Texte absent de l'original (règle n° 1). | 2 | Le retirer. | Fidélité à l'original |
| 15 | trasparenza | « Autres documents : Statuts » | Doublon avec la page Le Centre. | 1 | Acceptable (c'est logique ici), mais alors ne plus en faire une section sur Le Centre (voir n° 9). | Minimalisme |
| 16 | trasparenza | Liste des PDF | Bien faite : année, format, poids, « en italien » indiqué. | 0 | Rien à changer. | Visibilité de l'état du système (n° 1) |

---

## 5. Les 5 simplifications prioritaires

1. **Retirer tous les doublons** (gain estimé : ~1 écran).
   Supprimer le groupe « Partenaires institutionnels » (ce sont les 5 fondateurs déjà listés dans l'Assemblée ; au besoin, écrire « membre fondateur, promoteur du projet depuis 2001 » à côté de l'Autorité portuaire dans l'Assemblée) ; supprimer la carte MEI (l'info est dans la fiche du président) ; supprimer « AEMI » des chiffres clés ou de la liste réseau. Chaque nom n'apparaît qu'une fois.

2. **Sortir « Les instances » dans une page « Organisation »** (gain : 1,7 à 2,3 écrans), comme l'original qui avait une sous-page par instance.
   Pas de sous-menu en plus : dans le texte « Qui sommes-nous », les mots « statuts », « assemblée », « conseil » et « comité scientifique » deviennent des liens, exactement comme sur `centrostudi.asp`. La nouvelle page contient Assemblée, Conseil, Comité (en simples listes de noms) et les statuts.

3. **Supprimer la section « Statuts »** (gain : ~0,6 écran) : le lien vers le PDF va dans le texte (point 2) et sur la page Transparence, où il est déjà. Le lien « Obligations de transparence » reste dans le pied de page, comme l'original le mettait en bas de l'accueil.

4. **Un seul titre court par section et un bandeau du haut sans grande photo** (gain : ~0,5 écran).
   Titres = mots du sommaire (« Qui sommes-nous », « Le siège », « L'équipe », « Partenaires ») ; retirer les phrases-slogans et la photo d'Ellis Island ; le premier paragraphe doit être visible dès l'arrivée sur la page.

5. **Partenaires : une seule liste courte, sans cartes ni sous-groupes, et sans liens morts.**
   Garder : Compagnia di San Paolo (soutien), AEMI, CEMLA, Memorial do Imigrante, Castle Garden (tous cités sur l'original) ; déplacer « Où consulter les archives » (MEM, MUSEL) vers la page Archives ; retirer les liens qui ne marchent plus. Même traitement sur la page Transparence : enlever le bandeau photo et le paragraphe inventé, garder la phrase de l'original et les 3 PDF.

**Résultat attendu** : une page « Le Centre » à 4 sections (Qui sommes-nous, Le siège, L'équipe, Partenaires), environ 4 à 5 écrans au lieu de 8,6, avec un sommaire de 4 liens, et une petite page « Organisation » pour les listes officielles. Rien n'est ajouté : tout le contenu vient de l'original, il est seulement mieux rangé.

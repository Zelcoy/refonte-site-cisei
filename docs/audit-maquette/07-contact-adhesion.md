# Audit 07 : Contact, Devenez Ami, Confidentialité (version ordinateur)

Pages auditées : `fr/contatti.html`, `fr/adesione.html`, `fr/note-legali.html` (sans l'en-tête ni le pied de page communs).
Méthode : lecture du code, captures Chrome headless en 1440 px de large, comparaison mot à mot avec le site d'origine (pages `contatti.asp`, `amicicisei.asp`, `uk_amicicisei.asp`, `uk_faq.asp`, `newsletter.asp` qui contient l'unique texte de confidentialité ; `cookie.asp` et `privacy.asp` renvoient une erreur 404).

---

## 1. Verdict en 3 phrases

**Contact** et **Confidentialité** sont des pages courtes et claires. Elles ont seulement trop de décor (grande photo en haut, fausse carte) et quelques infos devinées ou répétées.

**Devenez Ami** est la page vraiment compliquée. C'est un long défilement (environ 6 écrans) qui répète trois fois les avantages et propose 8 boutons. Surtout, son formulaire présélectionne un paiement par carte qui n'existe pas au CISEI et annonce « 3 étapes » alors qu'il en faut 5 avec un virement.

On comprend vite combien ça coûte (15 € ou 50 €). On comprend mal **comment payer** et **ce qui se passe après**. Il faut donc raccourcir la page et remettre le vrai mode d'adhésion de l'original : on paie, puis on envoie ses coordonnées par e-mail ou avec le bulletin papier.

---

## 2. Inventé ou absent de l'original

Légende de la colonne « où » : C = contatti, A = adesione, N = note-legali.

| # | Élément de la maquette | Où | Ce qu'il y a sur l'original | Proposition |
|---|---|---|---|---|
| 1 | Horaire « Lundi et week-end : Fermé » | C, horaires | Seulement « du mardi au vendredi 9.00-13.00, après-midi sur rendez-vous » | Retirer la ligne (c'est une déduction, pas une info) |
| 2 | Quatre adresses e-mail cliquables (segreteria@, amici@, progetti@, amministrazione@) | C, « Téléphone et e-mail » | Sur la page Contatti, trois adresses sont **affichées**, mais les trois liens envoient en réalité vers **info@** ; amici@ n'est que sur la page Amici ; segreteria@ est sur la FAQ et la page Newsletter | Ne garder que le téléphone et **une** adresse générale (celle qui reçoit vraiment les messages, à confirmer avec l'association), plus amici@ pour l'adhésion. Retirer les autres tant qu'elles ne sont pas confirmées |
| 3 | Fausse carte dessinée (rues, « Stazione Piazza Principe », « Porto Antico », « Mer Ligure ») | C, colonne droite | Aucune carte aujourd'hui (le document d'audit parle d'une ancienne carte Google) | Retirer le dessin et garder le simple lien « Itinéraire Google Maps » sous l'adresse |
| 4 | Titre « Venez nous rendre visite » et bloc « Suivez-nous » | C | Pas de titre accrocheur ; Facebook et YouTube seulement sur l'accueil | Titre simple « Contact » ; retirer « Suivez-nous », déjà présent dans le pied de page |
| 5 | Moyens de paiement **Carte bancaire (Visa, Mastercard)** et **PayPal**, la carte cochée par défaut | A, formulaire étape 3 | Virement, prélèvement (RID), chèque non transférable, paiement au siège. Aucun paiement en ligne | Retirer carte et PayPal ; ne garder que les 4 moyens réels, sans présélection |
| 6 | « Paiement sécurisé et chiffré » (cadenas) | A, bas du formulaire | Rien (aucun paiement en ligne) | Retirer |
| 7 | « Coordonnées bancaires envoyées par e-mail » | A, option virement, et message de confirmation | Les coordonnées bancaires sont **affichées directement sur la page** (non recopiées ici) | Afficher les coordonnées officielles validées par l'association, comme l'original, au lieu de promettre un e-mail |
| 8 | Ordre « formulaire puis paiement », « Adhérez en trois étapes » | A, formulaire | Deux étapes : 1) faire le don, 2) envoyer ses coordonnées par e-mail à amici@ **ou** remplir le bulletin papier | Reprendre l'ordre et les deux étapes de l'original |
| 9 | Champs « Pays de résidence » (Italie présélectionnée) et « Nom de famille recherché » | A, étape 2 ; repris dans N (« pays de résidence » parmi les données collectées) | L'original demande seulement d'« insérer ses données dans l'e-mail », sans liste de champs | Garder Prénom, Nom, E-mail ; retirer les deux autres champs (et la mention du pays dans N) |
| 10 | Bulletin papier (« modulo cartaceo ») | A | Proposé sur l'original comme alternative à l'e-mail | **Absent de la maquette** : le signaler à l'association (sans le recréer tant qu'on n'a pas le document) |
| 11 | Écran de confirmation : « Le Centre vous écrira », « active dès la confirmation du paiement », « modalités envoyées par e-mail » | A, après envoi (js/menu.js) | Aucune procédure décrite après l'envoi | Remplacer par une phrase neutre : « Le CISEI vous enverra votre Passeport CISEI » (seule promesse de l'original) |
| 12 | FAQ « Dès que le Centre a enregistré votre adhésion et votre paiement » | A, FAQ | Rien (déjà marqué « À préciser ») | Retirer la question tant que l'association n'a pas répondu |
| 13 | Passeport « à présenter à la Commenda di Prè et lors des événements du Centre » | A, carte « Passeport CISEI » | Le Passeport « permet pendant un an » d'avoir les 5 avantages ; rien sur le fait de le présenter quelque part | Retirer la phrase ; dire seulement « valable un an » |
| 14 | Badge « Recommandé » sur la formule 15 € | A, formules | Aucune formule mise en avant | Retirer |
| 15 | « Ami mécène : pour les institutions, les entreprises et les grands donateurs » | A, formules | « Amico finanziatore : don selon des modalités à convenir », sans public visé | Garder « montant à convenir avec le Centre », retirer le public inventé. Nom proche de l'original conseillé : « Ami financeur » |
| 16 | « Ami bienfaiteur : une contribution renforcée à la numérisation des registres » | A, formules | Italien : « Amico sostenitore, don de 50 € ». Anglais : 50 €, avec en plus un « certificat officiel d'adhésion » | Mettre seulement « Tous les avantages de l'Ami » (et le certificat si l'association le confirme). Nom proche de l'original : « Ami de soutien » |
| 17 | « Événements du Centre : conférences, présentations et expositions organisées par le CISEI » | A, avantages | « Recevoir des nouvelles sur les événements liés à l'émigration » (pas seulement ceux du CISEI) | Reprendre la formule de l'original |
| 18 | Bénévolat « De chez vous, à votre rythme : lisez une liste de passagers numérisée » | A, dernier bloc | Seulement sur la page **anglaise** : aider l'équipe à transcrire des noms à partir de documents originaux, si on sait utiliser un ordinateur (Office) ; contact amici@ | Garder le fond réel, retirer « de chez vous, à votre rythme ». Le bouton doit mener à amici@ et non à la page Contact (qui ne parle pas de bénévolat) |
| 19 | Adresse e-mail du responsable du traitement : segreteria@ | N | Le texte de confidentialité d'origine donne : CISEI, Piazza della Commenda 2, tél./fax, « en la personne de son Président pro tempore » ; pas d'e-mail | Reprendre ces éléments d'origine ; l'e-mail est à confirmer |
| 20 | « Uniquement des cookies techniques » et la déclaration d'accessibilité (contrastes, clavier, etc.) | N | Rien de tel. L'original charge Google Analytics sans consentement ; la maquette elle-même charge Google Fonts | Marquer ces deux textes « à valider » : ce sont des engagements juridiques, pas des faits repris de l'original |
| 21 | Cadre juridique RGPD et autorité de contrôle (Garante) | N | Texte de 2003 (D.Lgs. 196/2003), dépassé | Mise à jour nécessaire, mais le texte final doit être **fourni ou validé par l'association** |

Points vérifiés **conformes** à l'original : adresse Piazza della Commenda 2, 16126 Genova ; téléphone 010 557 4156 ; horaires mardi-vendredi 9-13 et après-midi sur rendez-vous ; cotisations 15 € et 50 € ; montant « à convenir » pour la 3e formule ; Passeport CISEI valable un an ; les 5 avantages de la carte 15 € ; amici@ pour l'adhésion ; « fiches complètes réservées aux Amis, informations synthétiques libres » (page Archivio) ; « plus d'un demi-million de noms encore à numériser » (page Archivio).

---

## 3. Problèmes d'ergonomie

Gravité (Nielsen) : 0 = pas un problème, 1 = cosmétique, 2 = mineur, 3 = majeur, 4 = bloquant.

| # | Page | Élément | Problème | Gravité | Recommandation simple | Principe |
|---|---|---|---|---|---|---|
| 1 | A | Paiement | La carte bancaire est cochée par défaut alors que le CISEI ne l'accepte pas. Juste en dessous, une note dit l'inverse, et la FAQ aussi | **4** | Ne proposer que les vrais moyens de paiement, sans en cocher un par défaut | Nielsen 1 (état du système), 5 (prévention des erreurs), cohérence |
| 2 | A | Indicateur « 1 Formule / 2 Coordonnées / 3 Paiement » | Décoratif : les 3 parties sont affichées d'un coup et l'indicateur reste bloqué sur « 1 » | 3 | Retirer l'indicateur et garder les titres numérotés, ou n'afficher qu'une étape à la fois | Nielsen 1, loi de Jakob |
| 3 | A | Promesse « Adhérez en trois étapes » | Avec un virement, un chèque ou un paiement sur place, le vrai parcours compte 5 étapes : formulaire, attente d'un e-mail, paiement hors du site, enregistrement, Passeport | 3 | Dire le vrai parcours de l'original en 2 étapes : « 1. Faites votre don. 2. Envoyez vos coordonnées à amici@ » | Nielsen 2 (correspondance avec le réel) |
| 4 | A | Longueur de page | Environ 6 écrans entre le haut de la page et le bouton « Confirmer », puis encore FAQ et bénévolat | 3 | Garder 3 blocs seulement : formules, comment adhérer, questions. Retirer le reste (voir section 4) | Pareto, divulgation progressive |
| 5 | A | Avantages | Répétés 3 fois avec des mots différents : 3 coches en haut, 6 cartes, puis 5 lignes dans la carte 15 €. Le lecteur se demande si ce sont des choses différentes | 3 | Une seule liste, celle des 5 avantages de l'original, dans la carte 15 € ; retirer les 6 cartes | Miller/Cowan (charge mémoire), Gestalt (proximité) |
| 6 | A | Boutons | 8 actions dans la page (Adhérez dès 15 €, Comparer, Devenez Ami, Devenez bienfaiteur, Contactez-nous, Confirmer, Devenez bénévole, e-mail) et 4 verbes différents pour la même action | 3 | Un seul bouton principal, « Adhérer », répété au même endroit dans chaque formule ; le bénévolat en simple lien texte | Un seul appel à l'action principal, Hick |
| 7 | A | Bloc Bénévolat | Grande image et bouton bleu identique au bouton d'adhésion, en fin de page : il détourne l'attention. Le bouton mène à la page Contact, qui ne parle pas de bénévolat (cul-de-sac) | 2 | Réduire à une phrase avec un lien vers amici@ | Un seul appel à l'action, Nielsen 3 |
| 8 | A | FAQ placée après le formulaire | La question « Comment payer ? » arrive après le formulaire de paiement, et sa réponse le contredit | 2 | Supprimer cette question : le paiement est expliqué une seule fois, dans « Comment adhérer » | Nielsen 4 (cohérence) |
| 9 | A | Récapitulatif à droite | Le total est affiché 3 fois (récapitulatif, ligne de total, bouton) | 1 | Garder le total dans le bouton ; le récapitulatif devient inutile si le formulaire se résume à 3 champs | Esthétique minimaliste (Nielsen 8) |
| 10 | A | Étiquettes « Maquette », « À valider », « À préciser » visibles | Utiles pour l'équipe, mais un testeur ne sait pas s'il doit en tenir compte | 1 | Les rassembler dans une seule note de démonstration, en haut du formulaire | Nielsen 8 |
| 11 | A | Grand titre « Préservez la mémoire. Soutenez les archives. » | Joli, mais ne dit ni le prix ni ce qu'on obtient : il faut lire le bouton pour le savoir | 2 | Titre factuel : « Devenez Ami du CISEI : 15 € par an » | Clarté, loi de Jakob |
| 12 | C | Hauteur de la photo d'en-tête | À 1440 × 900, le téléphone et les e-mails sont sous la ligne de flottaison ; seuls l'adresse et les horaires sont visibles | 2 | Photo plus basse (ou retirée) pour que téléphone, e-mail et horaires tiennent dans le premier écran | Pareto (80 % des visiteurs veulent écrire ou appeler) |
| 13 | C | Liste des e-mails | 4 adresses avec de longues étiquettes (« Administration, conseil informatique et multimédia ») : le visiteur doit choisir un service qu'il ne connaît pas | 2 | Une adresse générale + amici@ (voir tableau 2, n° 2) | Hick |
| 14 | C | Fausse carte cliquable | Elle ressemble à un vrai plan, mais les rues sont inventées ; un visiteur peut s'y fier | 2 | La retirer ; garder le lien « Itinéraire » | Nielsen 2, loi de Jakob |
| 15 | C | Répétitions | Adresse affichée 3 fois (phrase d'intro, carte, pied de page), téléphone 2 fois, réseaux sociaux 2 fois | 1 | Retirer la phrase d'intro et le bloc « Suivez-nous » | Nielsen 8 |
| 16 | C | « Après-midi : sur rendez-vous » | On ne dit pas comment prendre rendez-vous | 1 | Placer horaires et téléphone dans le même bloc, ce qui suffit à le faire comprendre (sans ajouter de texte) | Gestalt (proximité) |
| 17 | N | Grande photo d'Ellis Island en tête | Décor sans rapport avec une page juridique ; le texte commence au milieu de l'écran | 1 | Retirer la photo ; titre simple en haut | Nielsen 8 |
| 18 | N | Colonne de gauche | Contient seulement l'étiquette « Informations légales », déjà affichée au-dessus ; colonne vide | 1 | Texte sur une seule colonne | Gestalt, Nielsen 8 |
| 19 | N | Trois sujets dans une page (confidentialité, cookies, accessibilité) | Le lien « Accessibilité » de l'en-tête arrive en bas d'une page intitulée « Confidentialité » | 1 | Acceptable vu la petite taille. Garder une page, mais avec un titre neutre « Informations légales » | Loi de Jakob |
| 20 | A et N | Case de consentement | Lien vers une politique qui mentionne un champ (pays) qui ne devrait pas exister | 1 | Se règle avec le n° 9 du tableau 2 | Nielsen 4 |

### Parcours cognitif : « Je veux devenir Ami »

| Question du visiteur | Réponse trouvée ? | Où ça coince |
|---|---|---|
| Qu'est-ce que j'obtiens ? | Oui, mais en 3 versions différentes | « Fiches complètes » (haut) contre « accès privilégié » (carte 15 €) ; le Passeport est présenté comme une carte à montrer, ce que l'original ne dit pas |
| Combien ça coûte ? | **Oui, clairement** : 15 € ou 50 € par an | La 3e formule « Sur mesure » ajoute un choix sans prix ; sa cible est inventée |
| Comment je paie ? | **Non, contradictoire** | Carte cochée par défaut (inexistante), note « À valider », FAQ qui donne d'autres moyens |
| En combien d'étapes ? | Annoncé 3, réel 5 (hors ligne) | La page promet un parcours en ligne que le CISEI n'a pas |
| Que se passe-t-il ensuite ? | Message inventé | L'original dit seulement : « Vous recevrez le Passeport CISEI » |

---

## 4. Les 5 simplifications prioritaires

1. **Remettre le vrai mode d'adhésion (adesione).** Retirer carte, PayPal, « paiement sécurisé », le faux indicateur d'étapes et le message de confirmation inventé. Écrire le parcours de l'original en 2 étapes : « 1. Faites votre don (virement, prélèvement, chèque ou au siège). 2. Envoyez vos prénom, nom et e-mail à amici@ ou remplissez le bulletin papier. » Les coordonnées bancaires sont celles que l'association valide.

2. **Raccourcir la page Devenez Ami à 3 blocs (adesione).** Formules, puis « Comment adhérer », puis questions. Retirer les 6 cartes d'avantages (la liste de la carte 15 € suffit), les 3 coches du haut, le badge « Recommandé », le récapitulatif de droite et la question FAQ sur le paiement. On passe d'environ 6 écrans à environ 3.

3. **Un seul bouton principal (adesione).** Un seul libellé, « Adhérer », pour le bouton principal. Le bénévolat devient une phrase et un lien vers amici@, avec le fond réel de la page anglaise et sans « de chez vous, à votre rythme ». Le formulaire, s'il est gardé, se réduit à Prénom, Nom, E-mail : retirer Pays et Nom recherché.

4. **Une page Contact qui tient sur un écran (contatti).** Photo d'en-tête plus basse ou retirée ; retirer la fausse carte, la phrase d'intro qui répète l'adresse, le bloc « Suivez-nous » et la ligne « Lundi et week-end : Fermé ». Garder : adresse et lien Itinéraire, horaires de l'original, téléphone, une adresse générale et amici@. Faire confirmer par l'association quelle adresse reçoit vraiment les messages (sur l'original, les liens de la page Contact vont tous vers info@).

5. **Une page juridique sobre et validée (note-legali).** Retirer la photo et la colonne vide. Reprendre les éléments d'origine pour le responsable du traitement (adresse, téléphone, Président pro tempore) et retirer « pays de résidence ». Marquer « à valider par l'association » les phrases sur les cookies et l'accessibilité, qui sont des engagements et non des faits repris de l'original.

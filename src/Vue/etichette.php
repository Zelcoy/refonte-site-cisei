<?php
/**
 * CISEI — libellés des fiches, repris des pages d'origine Dettagli_*.asp (ciseionline.it).
 *
 * Pour chaque source : colonnes affichées, dans l'ordre de l'ASP, avec le libellé italien
 * d'origine (tel quel, coquilles comprises) et une traduction française.
 * Deux sections, comme l'original : « Scheda dell'emigrante » puis « Altre informazioni disponibili ».
 *
 * Format d'un champ : [colonne (minuscules), libellé IT, libellé FR, transformation facultative]
 * Les transformations (voir SchedaVue.php) reprennent le décodage écrit en dur dans les ASP.
 * « ASP: lu, non affiché » = colonne lue par la page d'origine mais jamais montrée ;
 * libellé emprunté à une autre page d'origine.
 */
return [

    'sezioni' => [
        'it' => ['Scheda dell\'emigrante', 'Altre informazioni disponibili'],
        'fr' => ["Fiche de l'émigrant", 'Autres informations disponibles'],
    ],

    // valeurs produites par les décodages des ASP → français
    'valori_fr' => [
        'MASCHILE' => 'MASCULIN', 'FEMMINILE' => 'FÉMININ',
        'SPOSATO' => 'MARIÉ', 'NON SPOSATO' => 'NON MARIÉ', 'VEDOVO' => 'VEUF',
        'SI' => 'OUI', 'NO' => 'NON', 'ITALIANA' => 'ITALIENNE',
        'Self' => 'Self',
        'Husband (Marito)' => 'Husband (Mari)',
        'Brother (Fratello)' => 'Brother (Frère)',
        'Uncle (Zio)' => 'Uncle (Oncle)',
        'Son (Figlio)' => 'Son (Fils)',
        'Cousin (Cugino)' => 'Cousin (Cousin)',
        'Father (Padre)' => 'Father (Père)',
        'In-Law (Suocero/Cognato/Genero)' => 'In-Law (Beau-père/Beau-frère/Gendre)',
        'Grandparent (Nonno/Nonna)' => 'Grandparent (Grand-père/Grand-mère)',
        'Step-parent (Patrigno/Matrigna)' => 'Step-parent (Beau-père/Belle-mère)',
        'Friend (Amico)' => 'Friend (Ami)',
        'Wife (Moglie)' => 'Wife (Épouse)',
        'Sister (Sorella)' => 'Sister (Sœur)',
        'Aunt (Zia)' => 'Aunt (Tante)',
        'Daughter (Figlia)' => 'Daughter (Fille)',
        'Nephew (Nipote)' => 'Nephew (Neveu)',
        'Mother (Madre)' => 'Mother (Mère)',
        'Returns to Family (Congiugimento famiglia)' => 'Returns to Family (Regroupement familial)',
        'Unknown (Non definito)' => 'Unknown (Non défini)',
    ],

    // Dettagli_Usa.asp : décodages écrits en dur
    'usa_rotta' => [ // a3 (porto_partenza)
        '8' => 'GENOVA', '85' => 'GENOVA GIBILTERRA', '89' => 'GENOVA NAPOLI', '302' => 'GENOVA NAPOLI GIBILTERRA',
        '647' => 'GENOVA LIVORNO NAPOLI', '619' => 'GENOVA MARSIGLIA', '910' => 'GENOVA NAPOLI PALERMO',
        '911' => 'GENOVA PALERMO', '943' => 'GENOVA NAPOLI MALAGA', '947' => 'BREMA GENOVA NAPOLI',
    ],
    'usa_relation' => [ // relation_2
        '0' => 'Self', '1' => 'Husband (Marito)', '2' => 'Brother (Fratello)', '3' => 'Uncle (Zio)', '4' => 'Son (Figlio)',
        '5' => 'Cousin (Cugino)', '6' => 'Father (Padre)', '7' => 'In-Law (Suocero/Cognato/Genero)',
        '8' => 'Grandparent (Nonno/Nonna)', '9' => 'Step-parent (Patrigno/Matrigna)', '10' => 'Friend (Amico)',
        '11' => 'Wife (Moglie)', '12' => 'Sister (Sorella)', '13' => 'Aunt (Zia)', '14' => 'Daughter (Figlia)',
        '15' => 'Nephew (Nipote)', '16' => 'Mother (Madre)', '17' => 'Returns to Family (Congiugimento famiglia)',
        '99' => 'Unknown (Non definito)',
    ],
    'usa_transcode' => [ // p_transcode (en anglais dans l'original, laissé tel quel)
        'C' => 'Citizen of USA', 'I' => 'Final destination not USA or country of origin',
        'R' => 'Return trip to USA - non US citizen', 'S' => 'Staying in the USA', 'T' => 'Returning to country of origin',
    ],

    'fonti' => [

        // ---------------------------------------------------------------- Dettagli_Usa.asp
        'usa' => [
            'titolo' => ['p_last_name', 'p_first_name'],
            'menzione' => 'Fonte Castlegarden.org',
            'archivio' => [
                'titolo' => 'SHIP PASSENGER LIST',
                'descrizione' => [
                    'it' => "Registri di immigrazione o Liste dei passeggeri sbarcati nel porto di New York, prima a Castle Garden e poi a Ellis Island, compilati dalle autorità locali tra il 1820 e il 1912. U.S. National Archives & Records Administration conserva i registri compilati nei porti americani nel periodo 1800-1959.",
                    'fr' => "Registres d'immigration ou listes des passagers débarqués dans le port de New York, d'abord à Castle Garden puis à Ellis Island, établis par les autorités locales entre 1820 et 1912. La U.S. National Archives & Records Administration conserve les registres établis dans les ports américains entre 1800 et 1959.",
                ],
                'ente_produttore' => ['it' => 'United States. Immigration and Naturalization Service.'],
                'ente_conservatore' => ['it' => 'U.S. National Archives & Records Administration'],
                'elaborazione' => ['it' => 'The Battery Conservancy New York - CISEI'],
            ],
            'sezioni' => [
                [
                    ['p_last_name', 'Cognome', 'Nom'],
                    ['p_first_name', 'Nome', 'Prénom'],
                    ['p_gender', 'Sesso', 'Sexe', 'sesso'],
                    ['p_age', 'Età', 'Âge', 'eta_1_99'],
                    ['data_norm', 'Data del viaggio (Arrivo a New York)', 'Date du voyage (arrivée à New York)'],
                    ['a2', 'Nome nave', 'Nom du navire'],
                    ['town', 'Città di provenienza', 'Ville de provenance', 'usa_origine'],
                ],
                [
                    ['p_occupation', 'Professione', 'Profession', 'usa_mestiere'],
                    ['a3', 'Rotta', 'Route', 'usa_rotta'],
                    ['marital', 'Stato civile', 'État civil', 'usa_stato_civile'],
                    ['p_literacy', 'Alfabeta', 'Sait lire et écrire', 'si_no'],
                    // « Porto di arrivo » : toujours « ND » dans l'original (colonne a5 commentée) → omis
                    ['province', 'Provincia', 'Province'],
                    ['tcodet', 'Codice città', 'Code de la ville'],
                    ['dest_state', 'Nazione di destinazione', 'État de destination'],
                    ['dest_city', 'Città di destinazione', 'Ville de destination'],
                    ['p_cdest', 'Codice destinazione', 'Code de destination'],
                    ['to_rel', 'Congiugimento', 'Regroupement familial', 'si_no'],
                    ['relation_2', 'Congiugimento (codice)', 'Regroupement familial (lien)', 'usa_relation'],
                    ['rel2_name', 'Congiugimento (nome)', 'Regroupement familial (nom)'],
                    ['rel2_addr', 'Congiugimento (indirizzo)', 'Regroupement familial (adresse)'],
                    ['rel2_city', 'Congiugimento (città)', 'Regroupement familial (ville)'],
                    ['ticket', 'Biglietto', 'Billet', 'si_no'],
                    ['paid_by', 'Pagato da', 'Payé par'],
                    ['money', 'Denaro', 'Argent'],
                    ['us_before', 'Precedente permanenza in USA', 'Séjour précédent aux États-Unis', 'si_no'],
                    ['us_when', 'Data della precedente permanenza in USA', 'Date du séjour précédent aux États-Unis'],
                    ['p_travelcode', 'Codice di viaggio', 'Code de voyage'],
                    ['p_transcode', 'Transcode', 'Transcode', 'usa_transcode'],
                    ['lineno', 'Numero Linea', 'Numéro de ligne'],
                    ['a1', 'Viaggio', 'Voyage'],
                ],
            ],
        ],

        // ---------------------------------------------------------------- Dettagli_Arg.asp
        'arg' => [
            'titolo' => ['cognome', 'nome'],
            'menzione' => 'Fonte CEMLA Centro de estudios Migratorios Latinoamericanos - Buenos Aires (Argentina)',
            'archivio' => 'cemla',
            'sezioni' => [
                [
                    ['cognome', 'Cognome', 'Nom'],
                    ['nome', 'Nome', 'Prénom'],
                    ['sesso', 'Sesso', 'Sexe', 'sesso'],
                    ['eta', 'Età', 'Âge'],
                    ['dataarrivo', 'Data del viaggio (Sbarco a Buenos Aires)', 'Date du voyage (débarquement à Buenos Aires)'],
                    ['luogonascita', 'Luogo di nascita', 'Lieu de naissance'],
                    ['barco', 'Nome nave', 'Nom du navire'],
                ],
                [   // ASP: lu, non affiché
                    ['statocivile', 'Stato civile', 'État civil'],
                    ['religione', 'Religione', 'Religion'],
                    ['professione', 'Professione', 'Profession'],
                    ['imbarco', 'Porto di imbarco', "Port d'embarquement"],
                    ['portoarrivo', 'Porto di arrivo', "Port d'arrivée"],
                ],
            ],
        ],

        // ---------------------------------------------------------------- Dettagli_Arg2.asp
        'arg2' => [
            'titolo' => ['r_cognome', 'r_nome'],
            'menzione' => 'Fonte CEMLA Centro de estudios Migratorios Latinoamericanos - Buenos Aires (Argentina)',
            'archivio' => 'cemla',
            'sezioni' => [
                [
                    ['r_cognome', 'Cognome', 'Nom'],
                    ['r_nome', 'Nome', 'Prénom'],
                    ['sexo', 'Sesso', 'Sexe', 'sesso'],
                    ['r_eta', 'Età', 'Âge'],
                    ['profesion', 'Professione', 'Profession'],
                    ['educacion', 'Leggere e scrivere', 'Sait lire et écrire'],
                    ['r_data', 'Data del viaggio (Sbarco a Buenos Aires)', 'Date du voyage (débarquement à Buenos Aires)'],
                    ['r_provenienza', 'Porto di imbarco', "Port d'embarquement"],
                    ['burque', 'Nome nave', 'Nom du navire'],
                    ['clase', 'Classe', 'Classe'],
                ],
                [   // ASP: lu, non affiché
                    ['estado_civil', 'Stato civile', 'État civil'],
                    ['religion', 'Religione', 'Religion'],
                ],
            ],
        ],

        // ---------------------------------------------------------------- Dettagli_BRA.asp
        'bra' => [
            'titolo' => ['sobrenome', 'nome'],
            'menzione' => 'Fonte: Memorial do Imigrante di San Paolo (Brasile), Porto di Santos, periodo 1888-1912.',
            'archivio' => [
                'titolo' => 'REGISTRO DA HOSPEDARIA DE IMIGRANTES',
                'descrizione' => [
                    'it' => "Registri contenenti i dati degli immigrati arrivati presso l'Hospedaria di San Paolo, uno dei centri più importanti di accoglienza per gli stranieri giunti in Brasile. I dati si riferiscono al periodo 1887-1912.",
                    'fr' => "Registres contenant les données des immigrés arrivés à l'Hospedaria de São Paulo, l'un des principaux centres d'accueil des étrangers arrivés au Brésil. Les données couvrent la période 1887-1912.",
                ],
                'ente_produttore' => ['it' => 'Hospedaria de imigrantes São Paulo'],
                'ente_conservatore' => ['it' => 'Memorial do imigrante - Museu da imigração'],
                'elaborazione' => ['it' => 'Memorial do imigrante - CISEI'],
            ],
            'famiglia' => 'bra',
            'sezioni' => [
                [
                    ['sobrenome', 'Cognome', 'Nom'],
                    ['nome', 'Nome', 'Prénom'],
                    ['sexo', 'Sesso', 'Sexe'],
                    ['idade', 'Età', 'Âge'],
                    ['chegada', 'Data del viaggio (Sbarco a San Paolo)', 'Date du voyage (débarquement à São Paulo)'],
                    ['lugarnasc', 'Luogo di nascita', 'Lieu de naissance'],
                    ['destino', 'Destinazione', 'Destination'],
                    ['vapor', 'Nave', 'Navire'],
                ],
                [
                    ['nacionalidade', 'Nazionalità', 'Nationalité', 'bra_nazionalita'],
                    ['procedencia', 'Provenienza', 'Provenance', 'min2'],
                    ['portoemb', 'Porto', 'Port', 'min2'],
                    ['datapart', 'Data di partenza', 'Date de départ', 'min2'],
                    ['profissao', 'Professione', 'Profession', 'min2'],
                    ['ler', 'Alfabeta', 'Sait lire et écrire', 'min2'],
                    ['datanasc', 'Data di nascita', 'Date de naissance', 'min2'],
                    ['estado_civil', 'Stato civile', 'État civil', 'bra_stato_civile'],
                ],
            ],
        ],

        // ---------------------------------------------------------------- Dettagli_Bra2.asp
        'bra2' => [
            'titolo' => ['cognome', 'nome'],
            'menzione' => 'Fonte: Santos (Brasile)',
            'archivio' => [
                'titolo' => 'LISTA GERAL DE PASSAGEIROS',
                'descrizione' => [
                    'it' => "Liste passeggeri conpilate dalle compagnie di navigazione e consegnate alle autorità del porto di Santos. Le liste contengono dati sugli sbarchi tra il 1888 e il 1965.",
                    'fr' => "Listes de passagers établies par les compagnies de navigation et remises aux autorités du port de Santos. Les listes contiennent des données sur les débarquements entre 1888 et 1965.",
                ],
                'ente_produttore' => [
                    'it' => 'Compagnia di navigazione - Inspetoria de Imigração no Porto de Santos',
                    'fr' => 'Compagnie de navigation - Inspetoria de Imigração no Porto de Santos',
                ],
                'ente_conservatore' => ['it' => 'Memorial do imigrante - Governo do Estado São Paulo'],
                'elaborazione' => ['it' => 'Memorial do Imigrante - CISEI'],
            ],
            'famiglia' => 'bra2',
            'sezioni' => [
                [
                    ['cognome', 'Cognome', 'Nom'],
                    ['nome', 'Nome', 'Prénom'],
                    ['eta', 'Età', 'Âge'],
                    ['data_partenza', 'Data Partenza', 'Date de départ'],
                    ['nome_nave', 'Nome della nave', 'Nom du navire'],
                    // « Visualizza la Lista passeggeri : Fotografia » (filenave) : images non disponibles → omis
                ],
                [   // ASP: lu, non affiché
                    ['parentela', 'Parentela', 'Lien de parenté'],
                    ['nazionalita', 'Nazionalità', 'Nationalité'],
                    ['professione', 'Professione', 'Profession'],
                    ['religione', 'Religione', 'Religion'],
                    ['rotta', 'Rotta', 'Route'],
                    ['osservazioni', 'Osservazioni', 'Observations'],
                    ['note', 'Note', 'Notes'],
                ],
            ],
        ],

        // ---------------------------------------------------------------- Dettagli_can.asp
        'can' => [
            'titolo' => ['cognome', 'nome'],
            'menzione' => 'Fonte: Library and Archives Canada',
            'sezioni' => [
                [
                    ['cognome', 'Cognome', 'Nom'],
                    ['nome', 'Nome', 'Prénom'],
                    ['genere', 'Genere', 'Sexe'],
                    ['eta', 'Età', 'Âge'],
                    ['data_arrivo', 'Data di arrivo', "Date d'arrivée"],
                    ['porto_arrivo', 'Porto di arrivo', "Port d'arrivée"],
                    ['nave', 'Nome della nave', 'Nom du navire'],
                ],
                [],
            ],
        ],

        // ---------------------------------------------------------------- Dettagli_Aus.asp
        'aus' => [
            'titolo' => ['cognome', 'nome'],
            'menzione' => 'Fonte: National Archives of Australia',
            'sezioni' => [
                [
                    ['cognome', 'Cognome', 'Nom'],
                    ['nome', 'Nome', 'Prénom'],
                    ['data_arrivo', 'Data di arrivo', "Date d'arrivée"],
                    ['nome_nave', 'Nome della nave', 'Nom du navire'],
                    ['porto_imbarco', 'Porto di imbarco', "Port d'embarquement"],
                    ['porto_sbarco', 'Porto di sbarco', 'Port de débarquement'],
                ],
                [],
            ],
        ],

        // ---------------------------------------------------------------- Dettagli_GE.asp
        'ge' => [
            'titolo' => ['n_cognome', 'nome', 'maiuscolo'],
            'menzione' => 'Fonte: Archivio di Stato di Genova. Liste di imbarco tratte dai Registri di Sanità Marittima.',
            'archivio' => 'registri_ge',
            'sezioni' => [
                [
                    ['n_cognome', 'Cognome', 'Nom', 'maiuscolo'],
                    ['nome', 'Nome', 'Prénom', 'maiuscolo'],
                    ['sesso', 'Sesso', 'Sexe'],
                    ['eta', 'Età alla registrazione', "Âge à l'enregistrement"],
                    [null, "Data dell'evento di registrazione", "Date de l'enregistrement", 'ge_data_evento'],
                    ['n_luogo_nascita', 'Luogo di nascita', 'Lieu de naissance', 'ge_luogo_nascita'],
                    ['destinazione', 'Luogo di destinazione', 'Lieu de destination'],
                    ['nome_imbarcazione', "Nome dell'imbarcazione", 'Nom du bateau'],
                ],
                [
                    // lien « PAGINA ORIGINALE DEL REGISTRO » (fotografia) : images non disponibles → omis
                    ['data_nascita', 'Data di nascita', 'Date de naissance'],
                    ['nazione', "Nazione di nascita dell'epoca", "Pays de naissance à l'époque"],
                    ['n_nazione', 'Nazione di nascita (normalizzata ad oggi)', "Pays de naissance (nom actuel)"],
                    ['paternita', 'Paternità', 'Paternité'],
                    ['maternita', 'Maternità', 'Maternité'],
                    ['patronimico', 'Patronimico', 'Patronyme'],
                    ['professione', 'Professione/status', 'Profession/statut'],
                    ['ultima_residenza', 'Ultima residenza', 'Dernière résidence'],
                    ['n_destinazione', 'Luogo di destinazione (normalizzato)', 'Lieu de destination (normalisé)'],
                    ['n_stato', 'Stato di destinazione (normalizzato)', 'Pays de destination (normalisé)'],
                    ['area_geografica', 'Area geografica di destinazione', 'Zone géographique de destination'],
                    ['tipo_imbarcazione', 'Tipo di imbarcazione', 'Type de bateau'],
                    ['comandante_imbarcazione', "Comandante dell'imbarcazione", 'Capitaine du bateau'],
                    ['bandiera_imbarcazione', "Bandiera dell'imbarcazione", 'Pavillon du bateau'],
                    ['decisione_leva_consiglio', 'Decisione del consiglio di leva', 'Décision du conseil de révision'],
                    ['istituto_conservazione', 'Istituto di conservazione', 'Institution de conservation'],
                    ['fondo', 'Fondo', 'Fonds'],
                    ['serie', 'Serie', 'Série'],
                    // « Unità archivistica » : variable commentée dans l'ASP, toujours vide → omis
                    ['registro', 'registro n.', 'registre n°'],
                    ['passaporto', 'Passaporto n.', 'Passeport n°'],
                    ['pagina_registro', 'Pagina registro n.', 'Page du registre n°'],
                    ['sentenza_registro', 'Sentenza di registro', 'Décision du registre'],
                    ['data_sentenza', 'Data di sentenza o passaporto', 'Date de la décision ou du passeport'],
                    ['anno_registro', 'Anno della sentenza', 'Année de la décision'],
                ],
            ],
        ],

        // ---------------------------------------------------------------- Dettagli_GE2.asp
        'ge2' => [
            'titolo' => ['cognome', 'nome'],
            'menzione' => 'Fonte: Archivio di Stato di Genova. Liste di imbarco tratte dai Registri di Sanità Marittima - periodo 1833-1856.',
            'archivio' => 'registri_ge',
            'sezioni' => [
                [   // voce(2..21), dans l'ordre d'affichage de l'ASP (6 avant 5)
                    ['cognome', 'Cognome', 'Nom'],
                    ['nome', 'Nome', 'Prénom'],
                    ['sesso', 'Sesso', 'Sexe'],
                    ['eta', 'Età', 'Âge'],
                    ['data_nascita', 'Data di nascita', 'Date de naissance'],
                    ['giorno_evento', 'Data evento giorno', "Date de l'événement : jour"],
                    ['mese_evento', 'Data evento mese', "Date de l'événement : mois"],
                    ['anno_evento', 'Data evento anno', "Date de l'événement : année"],
                    ['professione', 'Professione/Status come indicati', "Profession/statut (tels qu'indiqués)"],
                    ['professione_norm', 'Professione normalizzata per area', 'Profession normalisée par secteur'],
                    ['luogo_nascita', 'Luogo di nascita / patria / nazione', 'Lieu de naissance / patrie / nation'],
                    ['luogo_nascita_norm', 'Luogo di nascita normalizzato', 'Lieu de naissance (normalisé)'],
                    ['nazione_nascita', "Nazione di nascita dell'epoca normalizza", "Pays de naissance à l'époque (normalisé)"],
                    ['nazione_nascita_norm', 'Nazione attuale di nascita normalizzata', 'Pays de naissance actuel (normalisé)'],
                    ['ultima_residenza', 'Ultima residenza', 'Dernière résidence'],
                    ['luogo_destinazione', 'Luogo di destinazione', 'Lieu de destination'],
                    ['luogo_destinazione_norm', 'Luogo di destinazione normalizzato', 'Lieu de destination (normalisé)'],
                    ['stato_destinazione_norm', 'Stato di destinazione normalizzato', 'Pays de destination (normalisé)'],
                    ['nazione_destinazione_epoca', 'Nazione di destinazione allepoca', "Pays de destination à l'époque"],
                    ['area_geo_destinazione_norm', 'Area geografica destinazioone normalizzata', 'Zone géographique de destination (normalisée)'],
                ],
                [   // voce(22..42) sauf 37 (fotografia) ; 43-47 sont commentées dans l'ASP
                    ['nome_nave', 'Nome e tipo di imbarcazione', 'Nom et type du bateau'],
                    ['nome_nave_norm', 'Nome e tipo imbarcazione normalizzato', 'Nom et type du bateau (normalisé)'],
                    ['tipo_nave', 'Tipo imbarcazione', 'Type de bateau'],
                    ['tipo_nave_norm', 'Tipo di imbarcazione normalizzato', 'Type de bateau (normalisé)'],
                    ['comandante_nave', 'Comandante imbarcazione', 'Capitaine du bateau'],
                    ['bandiera_nave', "Bandiera dell'imbarcazione", 'Pavillon du bateau'],
                    ['decisione_leva', 'Decisione del consiglio di leva', 'Décision du conseil de révision'],
                    ['esazione_totale', 'Esazione/Totale', 'Perception/Total'],
                    ['istituto_conservazione', 'Istituto di conservazione', 'Institution de conservation'],
                    ['fondo', 'Fondo', 'Fonds'],
                    ['serie', 'Serie', 'Série'],
                    ['unita_archivistica', 'Unità archivistica', 'Unité archivistique'],
                    ['registro', 'Registro n.', 'Registre n°'],
                    ['passaporto', 'Passaporto n.', 'Passeport n°'],
                    ['pagina_registro', 'Pagina registro', 'Page du registre'],
                    ['sentenza_registro', 'Sentenza registro', 'Décision du registre'],
                    ['data_sentenza', 'data sentenza o passaporto', 'Date de la décision ou du passeport'],
                    ['anno_registro', 'Anno del registro', 'Année du registre'],
                    ['note', 'Note/annotazioni come indicate', "Notes/annotations (telles qu'indiquées)"],
                    ['note_compilatore', 'Note del compilatore', 'Notes du rédacteur'],
                ],
            ],
        ],
    ],

    // descriptions d'archive partagées
    'archivi' => [
        'cemla' => [
            'titolo' => 'LISTA DE INMIGRANTES',
            'descrizione' => [
                'it' => "Liste passeggeri compilate dalle compagnie di navigazione, firmate dal capitano della nave e vistate dall'autorità d'immigrazione del porto di Buenos Aires. Le liste sono raccolte all'interno di registri e coprono, con alcune lacune, l'arco temporale 1888-1950.",
                'fr' => "Listes de passagers établies par les compagnies de navigation, signées par le capitaine du navire et visées par l'autorité d'immigration du port de Buenos Aires. Les listes sont réunies en registres et couvrent, avec quelques lacunes, la période 1888-1950.",
            ],
            'ente_produttore' => ['it' => 'Compagnie di navigazione - Autorità argentine', 'fr' => 'Compagnies de navigation - Autorités argentines'],
            'ente_conservatore' => ['it' => 'Dirección Nacional de Población y Migraciones'],
            'elaborazione' => ['it' => 'CEMLA - CISEI'],
        ],
        'registri_ge' => [
            'titolo' => 'REGISTRI DI SPEDIZIONE DEI PASSEGGERI',
            'descrizione' => [
                'it' => "I registri contengono le informazioni sui passeggeri che prima di essere imbarcati ottenevano la patente di sanità, ovvero superavano le visite sanitarie previste per i passeggeri in partenza. I registri copilati in lingua italiana e francese, fanno parte del Fondo Sanità Marittima e sono organizzati in due serie distinte: la prima con dati riferiti al periodo 1793-1833; la seconda con dati dal 1829-1852.",
                'fr' => "Les registres contiennent les informations sur les passagers qui, avant d'embarquer, obtenaient la patente de santé, c'est-à-dire passaient les visites sanitaires prévues pour les passagers au départ. Rédigés en italien et en français, ils font partie du fonds Sanità Marittima et sont organisés en deux séries distinctes : la première couvre la période 1793-1833, la seconde 1829-1852.",
            ],
            'ente_produttore' => ['it' => 'Magistrato Sanità Marittima - Ufficio di sanità del porto di Genova'],
            'ente_conservatore' => ['it' => 'Archivio di Stato Genova'],
            'elaborazione' => ['it' => 'CISEI'],
        ],
    ],

    // libellés des rubriques d'archive (tels quels dans l'original, bilingues IT / EN)
    'archivio_voci' => [
        'descrizione' => ['it' => 'Descrizione / Archival description', 'fr' => 'Description'],
        'ente_produttore' => ['it' => 'Ente produttore / Creator', 'fr' => 'Producteur'],
        'ente_conservatore' => ['it' => 'Ente conservatore / Custody', 'fr' => 'Lieu de conservation'],
        'elaborazione' => ['it' => 'Elaborazione digitale / Author', 'fr' => 'Traitement numérique'],
    ],
];

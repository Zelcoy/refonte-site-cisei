-- =====================================================================
-- schema.sql : schéma de la base des émigrants du CISEI (SQLite)
-- =====================================================================
-- Ce fichier décrit la structure de cisei.sqlite. Il ne contient AUCUNE
-- donnée : la base est produite par outils/import_mdb.py à partir des
-- bases Access d'origine (voir base/README.md).
--
-- Compatible SQLite 3. Pour MySQL/MariaDB : remplacer les guillemets
-- doubles des noms de colonnes par des accents graves, donner une longueur
-- aux colonnes texte indexées (VARCHAR(100)) et utiliser utf8mb4.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. fonti : une ligne par registre (source)
-- ---------------------------------------------------------------------
-- code                : identifiant court de la source (usa, arg, arg2, bra,
--                       bra2, can, aus, ge, ge2). C'est la valeur de indice.fonte
--                       et le suffixe de la table scheda_<code>.
-- nome                : intitulé du registre, repris de la fiche d'origine
--                       (ex. « SHIP PASSENGER LIST »).
-- luogo_registrazione : colonne « Luogo registrazione » de la recherche
--                       d'origine (tabelle.asp) : « Stati Uniti », « Argentina »,
--                       « Genova », « Brasile, San Paolo », « Brasile, Santos »,
--                       « Australia », « Canada ».
-- periodo             : années réelles « AAAA-AAAA », mesurées sur les données
--                       (années trop rares, fautes de saisie probables, écartées).
-- fonte               : mention de source affichée sous la fiche d'origine
--                       (ex. « Fonte Castlegarden.org »).
-- righe               : nombre de lignes importées.
CREATE TABLE fonti (
    code                TEXT PRIMARY KEY,
    nome                TEXT,
    luogo_registrazione TEXT,
    periodo             TEXT,
    fonte               TEXT,
    righe               INTEGER
);


-- ---------------------------------------------------------------------
-- 2. indice : index de recherche unifié (équivalent des INC_*.mdb d'origine)
-- ---------------------------------------------------------------------
-- Une ligne par émigrant, toutes sources confondues.
-- id             : numéro interne de la ligne.
-- fonte          : code de la source (-> fonti.code).
-- src_id         : numéro de la fiche dans la source (-> scheda_<fonte>.src_id).
-- cognome, nome  : nom et prénom tels qu'écrits dans la source (espaces de
--                  début et de fin retirés). Les valeurs « nd », « ? »... sont NULL.
-- cognome_norm,
-- nome_norm      : les mêmes en MAJUSCULES, sans accents, espaces réduits.
--                  C'est SUR CES COLONNES QUE L'ON CHERCHE :
--                  « Marasà  » -> « MARASA », « d'Angelo » -> « D'ANGELO ».
-- eta            : âge (texte, tel que dans la source).
-- data_viaggio   : date du voyage, au format JJ/MM/AAAA quand la forme est
--                  reconnue ; sinon texte d'origine (ex. « 00/04/1851 » : jour
--                  inconnu) ; NULL si absente.
-- anno           : année du voyage (entier), pour filtrer et trier.
-- nave           : nom du navire.
-- porto_partenza : port (ou route) de départ, quand la source le donne :
--                  usa = rotta traduite du code a3 (ex. « GENOVA NAPOLI ») ;
--                  arg = imbarco ; arg2 = puerto_salida ; bra = PROCEDENCIA ;
--                  bra2 = Rotta ; aus = porto_imbarco ; ge, ge2, can = NULL.
CREATE TABLE indice (
    id             INTEGER PRIMARY KEY,
    fonte          TEXT,
    src_id         INTEGER,
    cognome        TEXT,
    nome           TEXT,
    cognome_norm   TEXT,
    nome_norm      TEXT,
    eta            TEXT,
    data_viaggio   TEXT,
    anno           INTEGER,
    nave           TEXT,
    porto_partenza TEXT
);

-- Recherche par nom (+ prénom) : WHERE cognome_norm = ? [AND nome_norm = ?]
CREATE INDEX idx_indice_nome ON indice (cognome_norm, nome_norm);
-- Passage du résultat à la fiche : WHERE fonte = ? AND src_id = ?
CREATE INDEX idx_indice_scheda ON indice (fonte, src_id);
-- Recherche limitée à une destination : WHERE fonte IN (...) AND cognome_norm = ?
CREATE INDEX idx_indice_fonte_cognome ON indice (fonte, cognome_norm);


-- ---------------------------------------------------------------------
-- 3. meta : informations sur l'import
-- ---------------------------------------------------------------------
-- Clés : data_import (AAAA-MM-JJ hh:mm:ss), righe_totali, sorgenti,
-- origine (nom de l'archive), script, durata_secondi.
CREATE TABLE meta (
    chiave TEXT PRIMARY KEY,
    valore TEXT
);


-- ---------------------------------------------------------------------
-- 4. scheda_<code> : fiches complètes, une table par source
-- ---------------------------------------------------------------------
-- Chaque table reprend TOUTES les colonnes de la table d'origine, avec leurs
-- noms d'origine, en TEXT et sans modification. Les champs de type date
-- d'Access sont écrits JJ/MM/AAAA. Les champs Oui/Non valent « 1 » / « 0 ».
--
-- src_id = identifiant d'origine de la fiche, c'est-à-dire la colonne sur
-- laquelle filtrait la page Dettagli_*.asp :
--   usa  : r_ID   (Dettagli_Usa.asp  : WHERE r_id=...)
--   arg  : ID     (Dettagli_Arg.asp  : WHERE id=...)
--   arg2 : r_id   (Dettagli_Arg2.asp : WHERE r_id=...)
--   bra  : r_ID   (Dettagli_BRA.asp  : WHERE r_id=...)
--   bra2 : r_ID   (Dettagli_Bra2.asp : WHERE r_id=...)
--   can  : ID     (Dettagli_can.asp  : WHERE id=...)
--   aus  : ID     (Dettagli_Aus.asp, table emigranti : WHERE id=...)
--   ge   : r_ID   (Dettagli_GE.asp   : WHERE r_id=...)
--   ge2  : ID     (Dettagli_GE2.asp  : WHERE id=...)
--
-- Les colonnes r_* (bases fusionnées KMS) sont les champs préparés pour
-- l'index d'origine : r_cognome, r_nome, r_eta, r_provenienza, r_data,
-- r_anno, r_mese, r_giorno, r_DB (code de la base).

-- usa : Stati Uniti, KMS_USA.mdb / emigrati. Fonte Castlegarden.org.
-- Champs affichés par la fiche : p_last_name, p_first_name, p_age, data_norm,
-- a2 (nave), a3 (code de rotta), town (provenienza), p_occupation (code métier).
CREATE TABLE scheda_usa (
    src_id INTEGER PRIMARY KEY,
    "r_ID" TEXT,
    "r_DB" TEXT,
    "r_cognome" TEXT,
    "r_nome" TEXT,
    "r_eta" TEXT,
    "r_provenienza" TEXT,
    "r_data" TEXT,
    "r_anno" TEXT,
    "r_mese" TEXT,
    "r_giorno" TEXT,
    "p_last_name" TEXT,
    "p_first_name" TEXT,
    "p_age" TEXT,
    "data_norm" TEXT,
    "town" TEXT,
    "a2" TEXT,
    "a1" TEXT,
    "a3" TEXT,
    "anno_norm" TEXT,
    "a4" TEXT,
    "p_id" TEXT,
    "p_gender" TEXT,
    "marital" TEXT,
    "p_occupation" TEXT,
    "p_literacy" TEXT,
    "p_country" TEXT,
    "province" TEXT,
    "tcodet" TEXT,
    "p_tcode" TEXT,
    "dest_state" TEXT,
    "dest_city" TEXT,
    "tcdest" TEXT,
    "p_cdest" TEXT,
    "ticket" TEXT,
    "paid_by" TEXT,
    "money" TEXT,
    "us_before" TEXT,
    "us_when" TEXT,
    "us_where" TEXT,
    "to_rel" TEXT,
    "relation_2" TEXT,
    "rel2_name" TEXT,
    "rel2_addr" TEXT,
    "rel2_city" TEXT,
    "p_travelcode" TEXT,
    "p_transcode" TEXT,
    "lineno" TEXT
);

-- arg : Argentina, KMS_ARG.mdb / emigrati. Fonte CEMLA.
CREATE TABLE scheda_arg (
    src_id INTEGER PRIMARY KEY,
    "ID" TEXT,
    "r_db" TEXT,
    "r_cognome" TEXT,
    "r_nome" TEXT,
    "r_eta" TEXT,
    "r_provenienza" TEXT,
    "r_data" TEXT,
    "r_giorno" TEXT,
    "r_mese" TEXT,
    "r_anno" TEXT,
    "cognome" TEXT,
    "nome" TEXT,
    "eta" TEXT,
    "sesso" TEXT,
    "statocivile" TEXT,
    "religione" TEXT,
    "imbarco" TEXT,
    "portoarrivo" TEXT,
    "barco" TEXT,
    "dataarrivo" TEXT,
    "luogonascita" TEXT,
    "professione" TEXT
);

-- arg2 : Argentina, KMS_ARG2.mdb / emigrati. Fonte CEMLA.
CREATE TABLE scheda_arg2 (
    src_id INTEGER PRIMARY KEY,
    "r_id" TEXT,
    "r_db" TEXT,
    "r_cognome" TEXT,
    "r_nome" TEXT,
    "r_eta" TEXT,
    "r_provenienza" TEXT,
    "r_data" TEXT,
    "r_giorno" TEXT,
    "r_mese" TEXT,
    "r_anno" TEXT,
    "apellido" TEXT,
    "nombre" TEXT,
    "parentesco" TEXT,
    "edad" TEXT,
    "sexo" TEXT,
    "estado_civil" TEXT,
    "profesion" TEXT,
    "religion" TEXT,
    "puerto_salida" TEXT,
    "burque" TEXT,
    "fecha_arribo" TEXT,
    "educacion" TEXT,
    "clase" TEXT
);

-- bra : Brasile, San Paolo, KMS_BRA.mdb / emigrati. Memorial do Imigrante.
-- La fiche affiche SOBRENOME, NOME, IDADE, CHEGADA, VAPOR, DESTINO...
CREATE TABLE scheda_bra (
    src_id INTEGER PRIMARY KEY,
    "r_ID" TEXT,
    "r_DB" TEXT,
    "r_cognome" TEXT,
    "r_nome" TEXT,
    "r_eta" TEXT,
    "r_provenienza" TEXT,
    "r_data" TEXT,
    "r_anno" TEXT,
    "r_mese" TEXT,
    "r_giorno" TEXT,
    "Contatore" TEXT,
    "ID" TEXT,
    "cognome_norm" TEXT,
    "NOME" TEXT,
    "IDADE" TEXT,
    "CHEGADA" TEXT,
    "PROCEDENCIA" TEXT,
    "Numero" TEXT,
    "famiglia_norm" TEXT,
    "FAMILIA" TEXT,
    "CHEFE" TEXT,
    "PARENTESCO" TEXT,
    "SOBRENOME" TEXT,
    "NLIVRO" TEXT,
    "NPAG" TEXT,
    "NacionalidadeTraducao" TEXT,
    "CONTA_GOV" TEXT,
    "SEXO" TEXT,
    "VAPOR" TEXT,
    "ESTADO_CIVIL" TEXT,
    "RELIGIAO" TEXT,
    "LER" TEXT,
    "NACIONALIDADE" TEXT,
    "PROFISSAO" TEXT,
    "DESTINO" TEXT,
    "FAZENDEIRO" TEXT,
    "OBS" TEXT,
    "NOTAS" TEXT,
    "DES_EST" TEXT,
    "RES_LOCAL" TEXT,
    "RES_PAIS" TEXT,
    "RES_TEMPO" TEXT,
    "DESEM_BRA" TEXT,
    "NAO_BRA" TEXT,
    "BRA_LUGAR" TEXT,
    "BRA_TEMPO" TEXT,
    "PQEntraram" TEXT,
    "Repatriado" TEXT,
    "PortoEmb" TEXT,
    "Ferrovia" TEXT,
    "DataNasc" TEXT,
    "DataPart" TEXT,
    "Filiacao" TEXT,
    "Introductor" TEXT,
    "Condicao" TEXT,
    "LugarNasc" TEXT,
    "Retificado" TEXT
);

-- bra2 : Brasile, Santos, KMS_BRA2.mdb / emigrati.
CREATE TABLE scheda_bra2 (
    src_id INTEGER PRIMARY KEY,
    "r_ID" TEXT,
    "r_DB" TEXT,
    "r_cognome" TEXT,
    "r_nome" TEXT,
    "r_eta" TEXT,
    "r_provenienza" TEXT,
    "r_data" TEXT,
    "r_anno" TEXT,
    "r_mese" TEXT,
    "r_giorno" TEXT,
    "ID" TEXT,
    "Progressivo" TEXT,
    "Sigla" TEXT,
    "Data_Redazione" TEXT,
    "DVD" TEXT,
    "Cartella" TEXT,
    "FileNave" TEXT,
    "Data_Microfilm" TEXT,
    "Ordine" TEXT,
    "Lista" TEXT,
    "Famiglia" TEXT,
    "cognome" TEXT,
    "nome" TEXT,
    "Parentela" TEXT,
    "Nazionalita" TEXT,
    "professione" TEXT,
    "Religione" TEXT,
    "eta" TEXT,
    "Tariffa_intera" TEXT,
    "Tariffa_meta" TEXT,
    "Tariffa_quarto" TEXT,
    "Tariffa_gratis" TEXT,
    "Teste" TEXT,
    "osservazioni" TEXT,
    "Nome_nave" TEXT,
    "note" TEXT,
    "Data_partenza" TEXT,
    "Rotta" TEXT
);

-- can : Canada, KMS_CAN.mdb / emigrati. Library and Archives Canada.
CREATE TABLE scheda_can (
    src_id INTEGER PRIMARY KEY,
    "ID" TEXT,
    "nome" TEXT,
    "cognome" TEXT,
    "eta" TEXT,
    "genere" TEXT,
    "nave" TEXT,
    "porto_arrivo" TEXT,
    "data_arrivo" TEXT,
    "anno_arrivo" TEXT
);

-- aus : Australia, KMS_AUS.mdb / emigranti. National Archives of Australia.
CREATE TABLE scheda_aus (
    src_id INTEGER PRIMARY KEY,
    "ID" TEXT,
    "nominativo" TEXT,
    "cognome" TEXT,
    "nome" TEXT,
    "nome_nave" TEXT,
    "porto_imbarco" TEXT,
    "porto_sbarco" TEXT,
    "data_arrivo" TEXT,
    "data_norm" TEXT,
    "codice" TEXT
);

-- ge : Genova, KMS_GE.mdb / emigrati. Archivio di Stato di Genova.
CREATE TABLE scheda_ge (
    src_id INTEGER PRIMARY KEY,
    "r_ID" TEXT,
    "r_DB" TEXT,
    "r_cognome" TEXT,
    "r_nome" TEXT,
    "r_eta" TEXT,
    "r_provenienza" TEXT,
    "r_data" TEXT,
    "r_anno" TEXT,
    "r_mese" TEXT,
    "r_giorno" TEXT,
    "ID" TEXT,
    "Istituto_Conservazione" TEXT,
    "Fondo" TEXT,
    "Serie" TEXT,
    "Unita_Archivistica" TEXT,
    "Registro" TEXT,
    "Passaporto" TEXT,
    "Pagina_Registro" TEXT,
    "Fotografia" TEXT,
    "Sentenza_Registro" TEXT,
    "Data_Sentenza" TEXT,
    "Anno_Registro" TEXT,
    "n_Cognome" TEXT,
    "Cognome" TEXT,
    "Nome" TEXT,
    "Sesso" TEXT,
    "Data_Nascita" TEXT,
    "Eta" TEXT,
    "Paternita" TEXT,
    "Maternita" TEXT,
    "Patronimico" TEXT,
    "Luogo_nascita" TEXT,
    "n_Luogo_Nascita" TEXT,
    "Nazione" TEXT,
    "n_Nazione" TEXT,
    "Giorno" TEXT,
    "Mese" TEXT,
    "Anno" TEXT,
    "Professione" TEXT,
    "n_Professione" TEXT,
    "Ultima_residenza" TEXT,
    "Destinazione" TEXT,
    "n_Destinazione" TEXT,
    "n_Stato" TEXT,
    "Nazione_Epoca" TEXT,
    "Area_Geografica" TEXT,
    "Nome_imbarcazione" TEXT,
    "n_Nome_imbarcazione" TEXT,
    "Tipo_imbarcazione" TEXT,
    "n_Tipo_imbarcazione" TEXT,
    "Comandante_imbarcazione" TEXT,
    "Bandiera_imbarcazione" TEXT,
    "Decisione_leva_consiglio" TEXT,
    "Esazione_Totale" TEXT,
    "Note" TEXT,
    "Note_Compilatore" TEXT,
    "Sigla_compilatore" TEXT
);

-- ge2 : Genova, KMS_GE2.mdb / emigrati (sans la table emigrati_ErroriEsportazione).
CREATE TABLE scheda_ge2 (
    src_id INTEGER PRIMARY KEY,
    "ID" TEXT,
    "cognome_norm" TEXT,
    "cognome" TEXT,
    "Nome" TEXT,
    "fotografia" TEXT,
    "giorno_evento" TEXT,
    "mese_evento" TEXT,
    "anno_evento" TEXT,
    "eta" TEXT,
    "istituto_conservazione" TEXT,
    "Fondo" TEXT,
    "Serie" TEXT,
    "unita_archivistica" TEXT,
    "registro" TEXT,
    "passaporto" TEXT,
    "pagina_registro" TEXT,
    "sentenza_registro" TEXT,
    "data_sentenza" TEXT,
    "anno_registro" TEXT,
    "sesso" TEXT,
    "data_nascita" TEXT,
    "pater" TEXT,
    "mater" TEXT,
    "patronimico" TEXT,
    "luogo_nascita" TEXT,
    "luogo_nascita_norm" TEXT,
    "nazione_nascita" TEXT,
    "nazione_nascita_norm" TEXT,
    "professione" TEXT,
    "professione_norm" TEXT,
    "ultima_residenza" TEXT,
    "luogo_destinazione" TEXT,
    "luogo_destinazione_norm" TEXT,
    "stato_destinazione_norm" TEXT,
    "nazione_destinazione_epoca" TEXT,
    "area_geo_destinazione_norm" TEXT,
    "nome_nave" TEXT,
    "nome_nave_norm" TEXT,
    "tipo_nave" TEXT,
    "tipo_nave_norm" TEXT,
    "comandante_nave" TEXT,
    "bandiera_nave" TEXT,
    "decisione_leva" TEXT,
    "esazione_totale" TEXT,
    "note" TEXT,
    "note_compilatore" TEXT,
    "sigla_operatore" TEXT,
    "data_redazione" TEXT
);

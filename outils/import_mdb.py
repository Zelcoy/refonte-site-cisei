#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
import_mdb.py : construit la base SQLite du CISEI à partir des bases Access d'origine.

Le script lit les 9 registres d'émigrants (bases fusionnées KMS_*.mdb du site
ciseionline.it) et produit un seul fichier SQLite qui contient :

  - fonti          : une ligne par source (libellé, mention de source, période) ;
  - scheda_<code>  : une table par source, avec TOUTES les colonnes d'origine ;
  - indice         : l'index de recherche unifié (nom, prénom, âge, date, navire...) ;
  - meta           : la date d'import, le total de lignes, etc.

Le schéma est décrit et commenté dans base/schema.sql.

Utilisation
-----------
    # Depuis l'archive zip (les .mdb sont extraits un par un, puis supprimés) :
    python -I outils/import_mdb.py --zip mdb-database.zip --out C:/cisei-base/cisei.sqlite

    # Depuis un dossier où les .mdb sont déjà extraits (cas du serveur) :
    python -I outils/import_mdb.py --dir /chemin/mdb-database --out cisei.sqlite

    # Pour un essai, on peut limiter l'import à quelques sources :
    python -I outils/import_mdb.py --zip ... --out essai.sqlite --only can,bra2,ge

Dépendances : Python 3.8+ (bibliothèque standard) et pyodbc, avec le pilote
ODBC « Microsoft Access Driver (*.mdb, *.accdb) ». Ce pilote n'existe que sous
Windows : l'import se fait donc sur un PC Windows, puis on envoie le fichier
SQLite (ou un export SQL) sur le serveur.

Sécurité
--------
  - Le script n'extrait de l'archive QUE les 9 fichiers KMS_*.mdb listés
    ci-dessous. Il ne touche jamais à web.config ni aux autres fichiers.
  - Il ne lit QUE la table des émigrants de chaque base. Les tables de comptes
    ou d'adhérents (login_*, ar, c6netorg...) sont refusées explicitement.
  - Le fichier SQLite produit contient des données d'archives : il ne doit
    jamais être placé dans le dépôt Git (voir base/README.md).
"""

import argparse
import datetime
import decimal
import os
import re
import shutil
import sqlite3
import sys
import tempfile
import time
import unicodedata
import zipfile


def importa_pyodbc():
    """Importe pyodbc, y compris quand Python est lancé avec -I.

    L'option -I (mode isolé) ignore le dossier « site-packages » de
    l'utilisateur, où « pip install --user pyodbc » installe le module.
    On l'ajoute alors explicitement au chemin de recherche.
    """
    try:
        import pyodbc  # noqa: F401
        return pyodbc
    except ImportError:
        import site
        chemin = site.getusersitepackages()
        if chemin not in sys.path:
            sys.path.append(chemin)
        import pyodbc
        return pyodbc


# ---------------------------------------------------------------------------
# 1. Description des sources
# ---------------------------------------------------------------------------
# Pour chaque source :
#   file / table : base Access et table des émigrants ;
#   id           : colonne dont la valeur devient src_id. C'est la colonne sur
#                  laquelle filtrait la fiche d'origine (Dettagli_*.asp) :
#                  « WHERE id=... » ou « WHERE r_id=... » selon la base ;
#   luogo        : « Luogo registrazione », libellé exact de tabelle.asp ;
#   nome         : intitulé du registre affiché dans la fiche d'origine ;
#   fonte        : mention de source affichée dans la fiche d'origine ;
#   campi        : colonnes à lire pour remplir l'index. Pour chaque champ, on
#                  prend la première colonne de la liste qui est présente et non
#                  vide. Les colonnes r_* (bases KMS) passent en premier.

SOURCES = [
    {
        "code": "usa", "file": "KMS_USA.mdb", "table": "emigrati", "id": "r_ID",
        "luogo": "Stati Uniti",
        "nome": "SHIP PASSENGER LIST",
        "fonte": "Fonte Castlegarden.org",
        "campi": {
            "cognome": ["r_cognome", "p_last_name"],
            "nome": ["r_nome", "p_first_name"],
            "eta": ["r_eta", "p_age"],
            "data": ["r_data", "data_norm"],
            "anno": ["r_anno", "anno_norm"],
            "nave": ["a2"],
            # a3 contient un code de rotta, traduit plus bas (ROTTE_USA)
            "porto": ["a3"],
        },
    },
    {
        "code": "arg", "file": "KMS_ARG.mdb", "table": "emigrati", "id": "ID",
        "luogo": "Argentina",
        "nome": "LISTA DE INMIGRANTES",
        "fonte": "Fonte CEMLA Centro de estudios Migratorios Latinoamericanos - Buenos Aires (Argentina)",
        "campi": {
            "cognome": ["r_cognome", "cognome"],
            "nome": ["r_nome", "nome"],
            "eta": ["r_eta", "eta"],
            "data": ["r_data", "dataarrivo"],
            "anno": ["r_anno"],
            "nave": ["barco"],
            "porto": ["imbarco"],
        },
    },
    {
        "code": "arg2", "file": "KMS_ARG2.mdb", "table": "emigrati", "id": "r_id",
        "luogo": "Argentina",
        "nome": "LISTA DE INMIGRANTES",
        "fonte": "Fonte CEMLA Centro de estudios Migratorios Latinoamericanos - Buenos Aires (Argentina)",
        "campi": {
            "cognome": ["r_cognome", "apellido"],
            "nome": ["r_nome", "nombre"],
            "eta": ["r_eta", "edad"],
            "data": ["r_data", "fecha_arribo"],
            "anno": ["r_anno"],
            "nave": ["burque"],
            "porto": ["puerto_salida", "r_provenienza"],
        },
    },
    {
        "code": "bra", "file": "KMS_BRA.mdb", "table": "emigrati", "id": "r_ID",
        "luogo": "Brasile, San Paolo",
        "nome": "REGISTRO DA HOSPEDARIA DE IMIGRANTES",
        "fonte": "Fonte: Memorial do Imigrante di San Paolo (Brasile), Porto di Santos, periodo 1888-1912.",
        "campi": {
            "cognome": ["r_cognome", "SOBRENOME"],
            "nome": ["r_nome", "NOME"],
            "eta": ["r_eta", "IDADE"],
            "data": ["r_data", "CHEGADA"],
            "anno": ["r_anno"],
            "nave": ["VAPOR"],
            "porto": ["PROCEDENCIA"],
        },
    },
    {
        "code": "bra2", "file": "KMS_BRA2.mdb", "table": "emigrati", "id": "r_ID",
        "luogo": "Brasile, Santos",
        "nome": "LISTA GERAL DE PASSAGEIROS",
        "fonte": "Fonte: Santos (Brasile)",
        "campi": {
            "cognome": ["r_cognome", "cognome"],
            "nome": ["r_nome", "nome"],
            "eta": ["r_eta", "eta"],
            "data": ["r_data", "Data_partenza"],
            "anno": ["r_anno"],
            "nave": ["Nome_nave"],
            "porto": ["Rotta", "r_provenienza"],
        },
    },
    {
        "code": "can", "file": "KMS_CAN.mdb", "table": "emigrati", "id": "ID",
        "luogo": "Canada",
        "nome": "Library and Archives Canada",
        "fonte": "Fonte: Library and Archives Canada",
        "campi": {
            "cognome": ["cognome"],
            "nome": ["nome"],
            "eta": ["eta"],
            "data": ["data_arrivo"],
            "anno": ["anno_arrivo"],
            "nave": ["nave"],
            "porto": [],  # seul le port d'arrivée est connu (porto_arrivo)
        },
    },
    {
        "code": "aus", "file": "KMS_AUS.mdb", "table": "emigranti", "id": "ID",
        "luogo": "Australia",
        "nome": "National Archives of Australia",
        "fonte": "Fonte: National Archives of Australia",
        "campi": {
            "cognome": ["cognome"],
            "nome": ["nome"],
            "eta": [],  # l'âge n'existe pas dans cette source
            "data": ["data_norm", "data_arrivo"],
            "anno": [],  # déduit de la date
            "nave": ["nome_nave"],
            "porto": ["porto_imbarco"],
        },
    },
    {
        "code": "ge", "file": "KMS_GE.mdb", "table": "emigrati", "id": "r_ID",
        "luogo": "Genova",
        "nome": "REGISTRI DI SPEDIZIONE DEI PASSEGGERI",
        "fonte": "Fonte:Archivio di Stato di Genova. Liste di imbarco tratte dai Registri di Sanità Marittima.",
        "campi": {
            "cognome": ["r_cognome", "n_Cognome", "Cognome"],
            "nome": ["r_nome", "Nome"],
            "eta": ["r_eta", "Eta"],
            "data": ["r_data"],
            "anno": ["r_anno", "Anno"],
            "nave": ["n_Nome_imbarcazione", "Nome_imbarcazione"],
            "porto": [],  # registres de départ de Gênes, sans colonne de port
        },
    },
    {
        "code": "ge2", "file": "KMS_GE2.mdb", "table": "emigrati", "id": "ID",
        "luogo": "Genova",
        "nome": "REGISTRI DI SPEDIZIONE DEI PASSEGGERI",
        "fonte": "Fonte:Archivio di Stato di Genova. Liste di imbarco tratte dai Registri di Sanità Marittima - periodo 1833-1856.",
        "campi": {
            # cognome_norm (nom normalisé par les archivistes) passe en premier :
            # dans environ 900 lignes, la colonne cognome contient le prénom.
            "cognome": ["cognome_norm", "cognome"],
            "nome": ["Nome"],
            "eta": ["eta"],
            # la date est composée de giorno_evento / mese_evento / anno_evento
            "data": [],
            "anno": ["anno_evento"],
            "nave": ["nome_nave_norm", "nome_nave"],
            "porto": [],
        },
        "data_composta": ["giorno_evento", "mese_evento", "anno_evento"],
    },
]

# Codes de « rotta » de la fiche USA (Dettagli_Usa.asp, colonne a3).
ROTTE_USA = {
    "8": "GENOVA",
    "85": "GENOVA GIBILTERRA",
    "89": "GENOVA NAPOLI",
    "302": "GENOVA NAPOLI GIBILTERRA",
    "647": "GENOVA LIVORNO NAPOLI",
    "619": "GENOVA MARSIGLIA",
    "910": "GENOVA NAPOLI PALERMO",
    "911": "GENOVA PALERMO",
    "943": "GENOVA NAPOLI MALAGA",
    "947": "BREMA GENOVA NAPOLI",
}

# Tables qu'on ne doit JAMAIS importer (comptes, adhérents, journaux).
TABELLE_VIETATE = {"__login_aut", "ar", "_c6netlog", "c6netorg"}

LOTTO = 50000  # taille des lots d'insertion

# Valeurs qui signifient « donnée absente » dans les registres (n.d. = non
# disponibile). Dans l'index, elles comptent comme vides ; dans scheda_<code>,
# elles restent telles quelles.
VUOTI = {"nd", "n.d.", "n.d", "n. d.", "?", "??", "???", "-", "--", "_", "/"}

MESI = {m: i + 1 for i, m in enumerate(
    ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"])}
MESI.update({"gen": 1, "mag": 5, "giu": 6, "lug": 7, "ago": 8, "set": 9, "ott": 10, "dic": 12})


# ---------------------------------------------------------------------------
# 2. Petites fonctions de conversion
# ---------------------------------------------------------------------------

def normalizza(testo):
    """Majuscules, sans accents, espaces réduits : « d'Àngelo  » -> « D'ANGELO »."""
    if testo is None:
        return None
    t = unicodedata.normalize("NFKD", str(testo))
    t = "".join(c for c in t if not unicodedata.combining(c))
    t = " ".join(t.upper().split())
    return t or None


def formatta_datetime(v):
    """Date Access -> texte lisible JJ/MM/AAAA (avec l'heure si elle existe)."""
    if isinstance(v, datetime.datetime):
        if (v.hour, v.minute, v.second) == (0, 0, 0):
            return f"{v.day:02d}/{v.month:02d}/{v.year:04d}"
        if (v.year, v.month, v.day) == (1899, 12, 30):  # « date zéro » d'Access
            return f"{v.hour:02d}:{v.minute:02d}:{v.second:02d}"
        return f"{v.day:02d}/{v.month:02d}/{v.year:04d} {v.hour:02d}:{v.minute:02d}:{v.second:02d}"
    return f"{v.day:02d}/{v.month:02d}/{v.year:04d}"


def in_testo(v):
    """Convertit une valeur Access en TEXT, sans rien changer à son contenu."""
    if v is None or isinstance(v, str):
        return v
    if isinstance(v, bool):  # champ Sì/No
        return "1" if v else "0"
    if isinstance(v, (datetime.datetime, datetime.date)):
        return formatta_datetime(v)
    if isinstance(v, float):
        return str(int(v)) if v.is_integer() else repr(v)
    if isinstance(v, decimal.Decimal):
        return format(v.normalize(), "f") if v == v.to_integral_value() else str(v)
    if isinstance(v, (bytes, bytearray, memoryview)):
        return None  # objet binaire (OLE) : non repris
    return str(v)


RE_JMA = re.compile(r"(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})(?:\s.*)?")
RE_AMJ = re.compile(r"(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:\s.*)?")
RE_TESTO = re.compile(r"(\d{1,2})[ -]([A-Za-z]{3})[A-Za-z]*\.?[ -](\d{4})")


def data_leggibile(s):
    """Remet une date texte au format JJ/MM/AAAA quand on reconnaît sa forme.

    Renvoie (texte, valida). Si la forme n'est pas reconnue, le texte est
    rendu tel quel (on n'invente rien) et valida vaut False.
    """
    if not s:
        return None, True
    m = RE_JMA.fullmatch(s)
    if m:
        g, me, a = int(m.group(1)), int(m.group(2)), m.group(3)
        return f"{g:02d}/{me:02d}/{a}", (1 <= g <= 31 and 1 <= me <= 12)
    m = RE_AMJ.fullmatch(s)
    if m:
        a, me, g = m.group(1), int(m.group(2)), int(m.group(3))
        return f"{g:02d}/{me:02d}/{a}", (1 <= g <= 31 and 1 <= me <= 12)
    m = RE_TESTO.fullmatch(s)
    if m and m.group(2).lower() in MESI:
        return f"{int(m.group(1)):02d}/{MESI[m.group(2).lower()]:02d}/{m.group(3)}", True
    if re.fullmatch(r"\d{4}", s):
        return s, True  # seulement l'année
    return s, False


def anno_da(testo):
    """Extrait une année sur 4 chiffres d'un texte (« 1906 », « 05/04/1906 »)."""
    if not testo:
        return None
    m = re.search(r"(?<!\d)(\d{4})(?!\d)", testo)
    return int(m.group(1)) if m else None


def q(nome):
    """Met un nom de colonne entre guillemets pour SQLite."""
    return '"' + nome.replace('"', '""') + '"'


# ---------------------------------------------------------------------------
# 3. Schéma
# ---------------------------------------------------------------------------

SCHEMA_COMUNE = """
CREATE TABLE fonti (
    code                TEXT PRIMARY KEY,
    nome                TEXT,
    luogo_registrazione TEXT,
    periodo             TEXT,
    fonte               TEXT,
    righe               INTEGER
);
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
CREATE TABLE meta (
    chiave TEXT PRIMARY KEY,
    valore TEXT
);
"""

INDICI = [
    "CREATE INDEX idx_indice_nome ON indice (cognome_norm, nome_norm)",
    "CREATE INDEX idx_indice_scheda ON indice (fonte, src_id)",
    "CREATE INDEX idx_indice_fonte_cognome ON indice (fonte, cognome_norm)",
]


# ---------------------------------------------------------------------------
# 4. Import d'une source
# ---------------------------------------------------------------------------

def log(*args):
    print(time.strftime("%H:%M:%S"), *args, flush=True)


def importa_sorgente(pyodbc, src, percorso_mdb, db, rapporto):
    """Lit la table des émigrants d'un .mdb et remplit scheda_<code> et indice."""
    code = src["code"]
    tabella = src["table"]
    if tabella.lower() in TABELLE_VIETATE or tabella.lower().startswith("login_"):
        raise SystemExit(f"Table interdite : {tabella}")

    r = {"righe": 0, "id_doppi": 0, "id_vuoti": 0, "date_strane": [], "n_date_strane": 0,
         "anni_fuori": {}, "colonne_mancanti": [], "binari": 0, "caratteri_sostituiti": 0,
         "senza_cognome": 0, "colonne_rinominate": []}
    rapporto[code] = r

    cn = pyodbc.connect(
        "DRIVER={Microsoft Access Driver (*.mdb, *.accdb)};DBQ=" + percorso_mdb + ";ReadOnly=1;",
        autocommit=True)
    cur = cn.cursor()
    cur.execute(f"SELECT * FROM [{tabella}]")
    colonne = [d[0] for d in cur.description]

    # Noms de colonnes : SQLite ne distingue pas la casse, on évite les doublons.
    visti, nomi_sql = set(), []
    for c in colonne:
        n, k = c, 2
        while n.lower() in visti or n.lower() == "src_id":
            n = f"{c}_{k}"
            k += 1
        if n != c:
            r["colonne_rinominate"].append(f"{c} -> {n}")
        visti.add(n.lower())
        nomi_sql.append(n)

    pos = {c.lower(): i for i, c in enumerate(colonne)}
    if src["id"].lower() not in pos:
        raise SystemExit(f"[{code}] colonne d'identifiant {src['id']} absente")
    i_id = pos[src["id"].lower()]

    # Colonnes de l'index : on garde celles qui existent vraiment.
    campi = {}
    for campo, candidati in src["campi"].items():
        presenti = [pos[c.lower()] for c in candidati if c.lower() in pos]
        mancanti = [c for c in candidati if c.lower() not in pos]
        if mancanti:
            r["colonne_mancanti"].extend(mancanti)
        campi[campo] = presenti
    composta = [pos.get(c.lower()) for c in src.get("data_composta", [])]
    if None in composta:
        r["colonne_mancanti"].extend(c for c in src["data_composta"] if c.lower() not in pos)
        composta = []

    db.execute(f"DROP TABLE IF EXISTS {q('scheda_' + code)}")
    db.execute(
        f"CREATE TABLE {q('scheda_' + code)} (src_id INTEGER PRIMARY KEY, "
        + ", ".join(f"{q(n)} TEXT" for n in nomi_sql) + ")")
    ins_scheda = (f"INSERT INTO {q('scheda_' + code)} (src_id, "
                  + ", ".join(q(n) for n in nomi_sql) + ") VALUES ("
                  + ", ".join("?" * (len(nomi_sql) + 1)) + ")")
    ins_indice = ("INSERT INTO indice (fonte, src_id, cognome, nome, cognome_norm, nome_norm, "
                  "eta, data_viaggio, anno, nave, porto_partenza) VALUES (?,?,?,?,?,?,?,?,?,?,?)")

    def primo(vals, indici):
        for i in indici:
            v = vals[i]
            if v is not None:
                v = v.strip()
                if v and v.lower() not in VUOTI:
                    return v
        return None

    anni = {}
    gia_visti = set()

    def scrivi(lotto_s, lotto_i):
        db.execute("BEGIN")
        try:
            db.executemany(ins_scheda, lotto_s)
            db.executemany(ins_indice, lotto_i)
        except sqlite3.IntegrityError:
            db.execute("ROLLBACK")
            raise
        db.execute("COMMIT")

    lotto_s, lotto_i = [], []
    t0 = time.time()
    while True:
        righe = cur.fetchmany(5000)
        if not righe:
            break
        for riga in righe:
            vals = []
            for v in riga:
                if v is None or type(v) is str:
                    vals.append(v)
                else:
                    if isinstance(v, (bytes, bytearray, memoryview)):
                        r["binari"] += 1
                    vals.append(in_testo(v))

            # Identifiant d'origine -> src_id
            grezzo = vals[i_id]
            try:
                src_id = int(str(grezzo).strip())
            except (TypeError, ValueError):
                r["id_vuoti"] += 1
                continue
            if src_id in gia_visti:
                r["id_doppi"] += 1
                continue
            gia_visti.add(src_id)

            for v in vals:
                if v is not None and "\ufffd" in v:
                    r["caratteri_sostituiti"] += 1
                    break

            # Champs de l'index
            cognome = primo(vals, campi["cognome"])
            nome = primo(vals, campi["nome"])
            eta = primo(vals, campi["eta"])
            if composta:
                g, m, a = (vals[i].strip() if vals[i] else "" for i in composta)
                if a and g.isdigit() and m.isdigit():
                    grezza = f"{g}/{m}/{a}"
                else:
                    grezza = a or None
                data, valida = data_leggibile(grezza)
            else:
                # On prend la première colonne qui donne une date reconnue
                # (ex. USA : r_data « 26-3/-1900 » mais data_norm « 26/3/1900 »).
                grezza, data, valida = None, None, True
                for i in campi["data"]:
                    v = primo(vals, [i])
                    if v is None:
                        continue
                    d, ok = data_leggibile(v)
                    if grezza is None:
                        grezza, data, valida = v, d, ok
                    if ok:
                        grezza, data, valida = v, d, ok
                        break
            if not valida:
                r["n_date_strane"] += 1
                if len(r["date_strane"]) < 8:
                    r["date_strane"].append(grezza)
                if not re.search(r"\d", data):
                    data = None  # ce n'est pas une date (colonne décalée dans la source)
            anno_txt = primo(vals, campi["anno"])
            anno = anno_da(anno_txt) or anno_da(data)
            if anno is not None:
                anni[anno] = anni.get(anno, 0) + 1
            nave = primo(vals, campi["nave"])
            porto = primo(vals, campi["porto"])
            if code == "usa" and porto is not None:
                porto = ROTTE_USA.get(porto)  # code inconnu -> pas de valeur
            if not cognome:
                r["senza_cognome"] += 1

            lotto_s.append([src_id] + vals)
            lotto_i.append((code, src_id, cognome, nome, normalizza(cognome), normalizza(nome),
                            eta, data, anno, nave, porto))
            r["righe"] += 1

        if len(lotto_s) >= LOTTO:
            scrivi(lotto_s, lotto_i)
            lotto_s, lotto_i = [], []
            vel = r["righe"] / max(time.time() - t0, 0.001)
            log(f"  [{code}] {r['righe']:>9,} lignes ({vel:,.0f}/s)")
    if lotto_s:
        scrivi(lotto_s, lotto_i)
    cur.close()
    cn.close()

    r["anni"] = anni
    r["secondi"] = round(time.time() - t0, 1)
    log(f"  [{code}] terminé : {r['righe']:,} lignes en {r['secondi']} s")
    return r


def periodo_da(anni, totale):
    """Période « AAAA-AAAA » mesurée sur les données.

    Les années trop rares (moins de 0,01 % des lignes de la source, et au
    moins 5 lignes exigées), presque toujours des fautes de saisie, sont
    écartées du calcul et signalées dans le rapport. Les données, elles,
    ne sont pas modifiées.
    """
    if not anni:
        return None, []
    soglia = max(5, int(totale * 0.0001))
    if totale < 50000:
        soglia = 1  # petite source : on garde toutes les années
    buoni = sorted(a for a, n in anni.items() if n >= soglia and 1500 <= a <= 2100)
    scarti = sorted(a for a in anni if a not in buoni)
    if not buoni:
        return None, scarti
    return (str(buoni[0]) if buoni[0] == buoni[-1] else f"{buoni[0]}-{buoni[-1]}"), scarti


# ---------------------------------------------------------------------------
# 5. Programme principal
# ---------------------------------------------------------------------------

def trova_nel_zip(z, nome_file):
    """Cherche dans le zip le membre dont le NOM EXACT est nome_file."""
    for info in z.infolist():
        base = info.filename.replace("\\", "/").split("/")[-1]
        if base.lower() == nome_file.lower() and not info.is_dir():
            return info
    return None


def main():
    ap = argparse.ArgumentParser(description="Import des bases Access du CISEI vers SQLite")
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--zip", help="archive mdb-database.zip")
    g.add_argument("--dir", help="dossier contenant les fichiers KMS_*.mdb déjà extraits")
    ap.add_argument("--out", required=True, help="fichier SQLite à créer (hors du dépôt Git !)")
    ap.add_argument("--work", help="dossier de travail pour l'extraction (zip uniquement)")
    ap.add_argument("--only", help="codes des sources à importer, séparés par des virgules")
    ap.add_argument("--no-vacuum", action="store_true", help="ne pas lancer VACUUM à la fin")
    args = ap.parse_args()

    pyodbc = importa_pyodbc()
    debut = time.time()
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(errors="replace")  # console Windows : pas de plantage sur les accents

    sorgenti = SOURCES
    if args.only:
        voluti = {c.strip().lower() for c in args.only.split(",")}
        sorgenti = [s for s in SOURCES if s["code"] in voluti]
        if not sorgenti:
            raise SystemExit("Aucune source ne correspond à --only")

    out = os.path.abspath(args.out)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    provvisorio = out + ".part"
    if os.path.exists(provvisorio):
        os.remove(provvisorio)

    db = sqlite3.connect(provvisorio, isolation_level=None)
    db.execute("PRAGMA journal_mode=OFF")
    db.execute("PRAGMA synchronous=OFF")
    db.execute("PRAGMA temp_store=MEMORY")
    db.execute("PRAGMA cache_size=-200000")  # environ 200 Mo de cache
    db.executescript(SCHEMA_COMUNE)

    work = None
    z = None
    if args.zip:
        z = zipfile.ZipFile(args.zip)
        work = os.path.abspath(args.work) if args.work else tempfile.mkdtemp(prefix="cisei_mdb_")
        os.makedirs(work, exist_ok=True)

    rapporto = {}
    try:
        for src in sorgenti:
            log(f"Source {src['code']} : {src['file']} / table {src['table']}")
            if z is not None:
                info = trova_nel_zip(z, src["file"])
                if info is None:
                    raise SystemExit(f"{src['file']} introuvable dans l'archive")
                percorso = os.path.join(work, src["file"])
                log(f"  extraction ({info.file_size / 1048576:,.0f} Mo)")
                with z.open(info) as sorg, open(percorso, "wb") as dest:
                    shutil.copyfileobj(sorg, dest, 16 * 1048576)
            else:
                percorso = os.path.join(os.path.abspath(args.dir), src["file"])
                if not os.path.exists(percorso):
                    raise SystemExit(f"{percorso} introuvable")
            try:
                importa_sorgente(pyodbc, src, percorso, db, rapporto)
            finally:
                if z is not None:
                    # On supprime le .mdb extrait (et son éventuel fichier de verrou).
                    for f in (percorso, os.path.splitext(percorso)[0] + ".ldb"):
                        if os.path.exists(f):
                            os.remove(f)

        # Table fonti
        for src in sorgenti:
            r = rapporto[src["code"]]
            periodo, scarti = periodo_da(r["anni"], r["righe"])
            r["anni_scartati"] = {a: r["anni"][a] for a in scarti}
            db.execute("INSERT INTO fonti VALUES (?,?,?,?,?,?)",
                       (src["code"], src["nome"], src["luogo"], periodo, src["fonte"], r["righe"]))

        totale = sum(r["righe"] for r in rapporto.values())
        oggi = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        meta = {
            "data_import": oggi,
            "righe_totali": str(totale),
            "sorgenti": ",".join(s["code"] for s in sorgenti),
            "origine": os.path.basename(args.zip or args.dir.rstrip("/\\")),
            "script": "outils/import_mdb.py",
        }
        db.executemany("INSERT INTO meta VALUES (?,?)", meta.items())

        log("Création des index...")
        for sql in INDICI:
            db.execute(sql)
        log("ANALYZE...")
        db.execute("ANALYZE")
        dim = os.path.getsize(provvisorio)
        libero = shutil.disk_usage(os.path.dirname(out)).free
        if args.no_vacuum:
            log("VACUUM ignoré (--no-vacuum)")
        elif libero > 2.5 * dim:
            log("VACUUM...")
            db.execute("VACUUM")
        else:
            log(f"VACUUM ignoré : pas assez d'espace libre ({libero / 1e9:.1f} Go)")
        durata = round(time.time() - debut)
        db.execute("INSERT INTO meta VALUES (?,?)", ("durata_secondi", str(durata)))
        db.close()
        os.replace(provvisorio, out)
    finally:
        if z is not None:
            z.close()
            if work and not args.work:
                shutil.rmtree(work, ignore_errors=True)

    # Rapport final
    print()
    log(f"Base écrite : {out} ({os.path.getsize(out) / 1048576:,.0f} Mo) en {durata} s")
    for src in sorgenti:
        r = rapporto[src["code"]]
        print(f"- {src['code']:5} {r['righe']:>10,} lignes ({r['secondi']} s)")
        for k in ("id_doppi", "id_vuoti", "senza_cognome", "binari", "caratteri_sostituiti",
                  "n_date_strane"):
            if r[k]:
                print(f"      {k}: {r[k]:,}")
        if r["date_strane"]:
            print(f"      exemples de dates non reconnues : {r['date_strane']}")
        if r["anni_scartati"]:
            print(f"      années écartées du calcul de la période : {r['anni_scartati']}")
        if r["colonne_mancanti"]:
            print(f"      colonnes attendues absentes : {r['colonne_mancanti']}")
        if r["colonne_rinominate"]:
            print(f"      colonnes renommées : {r['colonne_rinominate']}")
    print(f"TOTAL : {sum(r['righe'] for r in rapporto.values()):,} lignes")


if __name__ == "__main__":
    main()

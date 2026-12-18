# Génère les nouvelles pages italiennes de la maquette CISEI à partir des contenus du site actuel
import html
from common import *

E = html.escape
OLD = 'https://www.ciseionline.it'

def people(names):
    return '<ul class="people">' + ''.join(
        f'<li class="person"><span class="person__ini" aria-hidden="true">{initials(n)}</span><span><strong>{E(n)}</strong>' + (f'<span>{E(r)}</span>' if r else '') + '</span></li>'
        for n, r in names) + '</ul>'

def cards(items, linked=False):
    out = []
    for it in items:
        name, desc = it[0], it[1]
        url = it[2] if len(it) > 2 else None
        tag = 'a' if url else 'div'
        href = f' href="{url}"' if url else ''
        out.append(f'<{tag} class="logo-card"{href}><strong>{E(name)}</strong>' + (f'<span>{E(desc)}</span>' if desc else '') + f'</{tag}>')
    return '<div class="logos">' + ''.join(out) + '</div>'

# ---------------------------------------------------------------- Il Centro
consiglio = [('Fabio Capocaccia', 'Presidente'), ('Ilaria Cavo', 'Vicepresidente'), ('Francesco Berti Riboli', ''), ('Erik Beuk', ''), ('Franco Catani', ''), ('Stefano Gardini', ''), ('Andrea Susto', '')]
comitato = ['Paolo Barcella', 'Fabio Caffarena', 'Paolo Calcagno', 'Pierangelo Castagneto', 'Michele Colucci', 'Paola Corti', 'Federico Croci', 'Francesca Fauri', 'Emilio Franzina', 'Antonio Gibelli', 'Francesca Imperiale', 'Luca Lo Basso', 'Martino Marazzi', 'Silvia Martini', 'Raffaele Maurici', 'Augusta Molinari', 'Luigi Molinari', 'Paolo Odone', 'Giovanna Rosso del Brenna', 'Annamaria Saiano', 'Matteo Sanfilippo', 'Roberto Sinigaglia', 'Carlo Stiaccini', 'Francesco Surdich', 'Maddalena Tirabassi']

centro = page_hero('Il Centro', 'Il Centro', 'Un centro studi nel <em>porto delle partenze.</em>',
  'Il CISEI è nato a Genova, porto di partenza delle grandi migrazioni transoceaniche, per conservare e valorizzare la memoria dell\'emigrazione italiana.',
  'commenda.jpg', 'La Commenda di San Giovanni di Prè a Genova') + subnav([('chi-siamo', 'Chi siamo'), ('sede', 'La sede'), ('organi', 'Gli organi'), ('staff', 'Lo staff'), ('partner', 'Partner e rete'), ('statuto', 'Statuto')]) + f'''
  <section class="section" id="chi-siamo">
    <div class="wrap two-col">
      <div><span class="label">Chi siamo</span><h2 class="h2">Un archivio nazionale e una rete internazionale.</h2></div>
      <div class="text">
        <p>Il Centro Internazionale Studi Emigrazione Italiana ha un duplice obiettivo: creare un archivio documentale nazionale dell'emigrazione storica italiana e stabilire contatti, in Italia e all'estero, con gli altri centri studi e con le istituzioni museali che si occupano di migrazioni.</p>
        <p>Nel 2001 l'Autorità Portuale di Genova ha avviato il progetto, riunendo le istituzioni genovesi e liguri, l'università e il mondo della ricerca in un Comitato Promotore. In occasione di «Genova 2004 Capitale europea della cultura» il Comitato ha proposto un ricco calendario di iniziative sull'emigrazione italiana nel mondo.</p>
        <p>Nel luglio 2005 è stata inaugurata la sede nella Commenda di Prè e il 12 giugno 2006 il CISEI è diventato un'associazione, con uno Statuto, un'Assemblea, un Consiglio e un Comitato scientifico che riunisce studiosi della materia in Italia e all'estero.</p>
        <p>Oggi il CISEI sta realizzando il primo Archivio On-line dell'Emigrazione Italiana: nomi, dati, fotografie e documenti in continuo aggiornamento, anche grazie al contributo degli utenti.</p>
        <div class="facts">
          <div><strong>2006</strong><span>Costituzione dell'associazione</span></div>
          <div><strong>5 M+</strong><span>Schede nominative di emigranti</span></div>
          <div><strong>AEMI</strong><span>Membro della rete europea</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--mist" id="sede">
    <div class="wrap history">
      <figure class="framed">
        <div class="photo"><img src="img/commenda.jpg" alt="La Commenda di San Giovanni di Prè a Genova" loading="lazy"></div>
        <figcaption class="caption"><b>La Commenda di San Giovanni di Prè</b>, Genova</figcaption>
      </figure>
      <div>
        <span class="label">La sede</span>
        <h2 class="h2">La Commenda di Prè, dal 1180.</h2>
        <div class="text">
          <p>Il complesso di San Giovanni di Prè fu costruito a partire dal 1180 per volontà di Frate Guglielmo, membro dei Cavalieri Gerosolimitani, l'ordine da cui nacquero i Cavalieri di Malta. Due chiese romaniche sovrapposte affiancano il grande edificio dell'Ospitale, che era al tempo stesso stazione marittima sulle rotte della Terrasanta e ospedale per i pellegrini.</p>
          <p>Restaurata nel 1992, per il cinquecentenario della scoperta dell'America, la Commenda conserva quasi intatto il suo aspetto romanico: la pietra nera di Promontorio, i mattoni, le colonne in marmo e i soffitti lignei dipinti. Oggi ospita, oltre al CISEI, mostre permanenti e temporanee.</p>
        </div>
        <a class="link" href="contatti.html">Come raggiungerci {icon('arrow')}</a>
      </div>
    </div>
  </section>

  <section class="section" id="organi">
    <div class="wrap">
      <div class="section-head">
        <div><span class="label">Gli organi</span><h2 class="h2">Assemblea, Consiglio, Comitato scientifico.</h2></div>
        <p>Composizione come pubblicata sul sito attuale, da verificare con l'associazione prima della pubblicazione.</p>
      </div>
      <div class="group">
        <h3>Assemblea</h3>
        <p>Soci fondatori</p>
        {cards([('Autorità di Sistema Portuale del Mar Ligure Occidentale', ''), ('Camera di Commercio di Genova', ''), ('Città Metropolitana di Genova', 'già Provincia di Genova'), ('Comune di Genova', ''), ('Regione Liguria', '')])}
      </div>
      <div class="group">
        <p>Soci ordinari</p>
        {cards([('Casa di Cura Villa Montallegro', ''), ('ETT SpA', ''), ('Università degli Studi di Genova', '')])}
      </div>
      <div class="group">
        <p>Istituzioni partecipanti</p>
        {cards([('ANFE', 'Associazione Nazionale Famiglie Emigrati'), ('Archivio di Stato di Genova', ''), ('Curia Arcivescovile di Genova', ''), ('Curia Vescovile di Chiavari', ''), ('Direzione Marittima della Liguria', ''), ('Istituzione Musei del Mare e delle Migrazioni', ''), ('Soprintendenza Archivistica della Liguria', '')])}
      </div>
      <div class="group"><h3>Consiglio</h3>{people(consiglio)}</div>
      <div class="group"><h3>Comitato scientifico</h3>{people([(n, '') for n in comitato])}</div>
    </div>
  </section>

  <section class="section section--mist" id="staff">
    <div class="wrap">
      <div class="section-head"><div><span class="label">Lo staff</span><h2 class="h2">Chi lavora al Centro.</h2></div><p>Per informazioni e appuntamenti, scrivete alla segreteria.</p></div>
      <div class="team">
        <article class="member"><img class="member__photo" src="img/cisei/th_capocaccia.jpg" alt="Fabio Capocaccia" loading="lazy" width="85" height="100"><h3>Fabio Capocaccia</h3><small>Presidente</small><p>Presidente del CISEI e membro del Comitato scientifico del Museo Nazionale dell'Emigrazione Italiana.</p></article>
        <article class="member"><img class="member__photo" src="img/cisei/th_stiaccini.jpg" alt="Carlo Stiaccini" loading="lazy" width="85" height="100"><h3>Carlo Stiaccini</h3><small>Coordinamento della ricerca</small><p>Dottore di ricerca, docente a contratto di Storia contemporanea all'Università di Genova. Coordina l'attività di ricerca del CISEI e il progetto dell'Archivio On-line dell'Emigrazione Italiana.</p></article>
        <article class="member"><img class="member__photo" src="img/cisei/th_carminati.jpg" alt="Francesca Carminati" loading="lazy" width="85" height="100"><h3>Francesca Carminati</h3><small>Segreteria e relazioni esterne</small><p>Dal 2005 cura le relazioni esterne, i rapporti istituzionali e l'organizzazione del Centro. Ha avviato la trascrizione dei registri di partenza dei passeggeri (1823-1852) conservati all'Archivio di Stato di Genova.</p></article>
      </div>
    </div>
  </section>

  <section class="section" id="partner">
    <div class="wrap">
      <div class="section-head"><div><span class="label">Partner e rete</span><h2 class="h2">Con chi lavoriamo.</h2></div><p>Il CISEI collabora con centri studi, istituzioni e musei in Italia e nel mondo.</p></div>
      <div class="group"><h3>Partner istituzionali</h3>{cards([('Autorità Portuale di Genova', 'Promotrice del progetto dal 2001'), ('Camera di Commercio di Genova', ''), ('Comune di Genova', ''), ('Regione Liguria', ''), ('Università degli Studi di Genova', '')])}</div>
      <div class="group"><h3>Con il sostegno di</h3>{cards([('Fondazione Compagnia di San Paolo', "Sostiene l'Archivio On-line e CiseiNet")])}</div>
      <div class="group"><h3>Rete internazionale</h3>{cards([('AEMI', 'Association of European Migration Institutions: il CISEI ne è membro'), ('CEMLA', 'Centro de Estudios Migratorios Latinoamericanos, Buenos Aires'), ('Memorial do Imigrante', 'São Paulo, Brasile'), ('Castle Garden – The Battery Conservancy', 'New York, Stati Uniti'), ('Museo Nazionale dell\'Emigrazione Italiana (MEI)', "Il CISEI ha collaborato alla sua creazione")])}</div>
      <div class="group"><h3>Dove consultare l'archivio</h3>{cards([('MEM – Memoria e Migrazioni', 'Galata Museo del Mare, Genova'), ('MUSEL', 'Sestri Levante')])}</div>
    </div>
  </section>

  <section class="section section--mist" id="statuto">
    <div class="wrap two-col">
      <div><span class="label">Statuto</span><h2 class="h2">Documenti dell'associazione.</h2></div>
      <div>
        <ul class="docs">
          <li><a href="{OLD}/2012/statuto_cisei_12072012.pdf"><span class="doc__icon">PDF</span><span><strong>Statuto del CISEI</strong><small>Versione del 12 luglio 2012</small></span>{icon('download', 'icon')}</a></li>
          <li><a href="trasparenza.html"><span class="doc__icon">PDF</span><span><strong>Obblighi di trasparenza</strong><small>Contributi pubblici ricevuti, anni 2021-2024</small></span>{icon('arrow', 'icon')}</a></li>
        </ul>
      </div>
    </div>
  </section>
'''
write('centro.html', 'Il Centro — CISEI', 'Chi siamo, la sede della Commenda di Prè, gli organi, lo staff e i partner del Centro Internazionale Studi Emigrazione Italiana.', 'centro.html', centro)

# ---------------------------------------------------------------- Contatti
contatti = page_hero('Contatti', 'Contatti', 'Venite a <em>trovarci.</em>',
  'Il CISEI si trova nella Commenda di Prè, a pochi passi dalla stazione di Genova Piazza Principe e dal Porto Antico.', 'commenda.jpg', 'La Commenda di Prè, sede del CISEI') + f'''
  <section class="section">
    <div class="wrap contact-grid">
      <div>
        <div class="contact-card">
          <h2>Indirizzo</h2>
          <address>CISEI — Centro Internazionale Studi Emigrazione Italiana<br>Commenda di Prè<br>Piazza della Commenda 2<br>16126 Genova — Italia</address>
        </div>
        <div class="contact-card">
          <h2>Orari di apertura al pubblico</h2>
          <ul class="hours"><li><span>Da martedì a venerdì</span><b>9.00 – 13.00</b></li><li><span>Pomeriggio</span><b>Su appuntamento</b></li></ul>
        </div>
        <div class="contact-card">
          <h2>Telefono ed email</h2>
          <ul class="contact-list">
            <li><span>Telefono</span><b>010 557 4156</b></li>
            <li><span>Segreteria</span><a href="mailto:segreteria@ciseionline.it">segreteria@ciseionline.it</a></li>
            <li><span>Rapporti istituzionali e progetti</span><a href="mailto:progetti@ciseionline.it">progetti@ciseionline.it</a></li>
            <li><span>Amministrazione</span><a href="mailto:amministrazione@ciseionline.it">amministrazione@ciseionline.it</a></li>
            <li><span>Amici del CISEI</span><a href="mailto:amici@ciseionline.it">amici@ciseionline.it</a></li>
          </ul>
        </div>
      </div>
      <div>
        <div class="map-box" role="img" aria-label="Pianta schematica: la Commenda di Prè tra la stazione Piazza Principe e il Porto Antico">
          <svg viewBox="0 0 600 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="600" height="460" fill="#e8eff4"/>
            <path d="M0 330 C120 310 220 350 330 330 S520 300 600 320 L600 460 L0 460Z" fill="#cfdde7"/>
            <g stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"><path d="M40 120 L560 150"/><path d="M120 40 L180 300"/><path d="M380 30 L330 300"/><path d="M60 250 L560 270"/></g>
            <g stroke="#dfe5ea" stroke-width="6" fill="none"><path d="M240 60 L260 290"/><path d="M450 70 L470 280"/></g>
            <text x="70" y="104" font-family="Source Sans 3, sans-serif" font-size="14" fill="#5a6874">Stazione Piazza Principe</text>
            <text x="420" y="390" font-family="Source Sans 3, sans-serif" font-size="14" fill="#5a6874">Porto Antico</text>
            <text x="250" y="420" font-family="Newsreader, serif" font-style="italic" font-size="16" fill="#174d75">Mar Ligure</text>
          </svg>
          <div class="map-pin"><span>CISEI · Commenda di Prè</span><i></i></div>
          <a class="btn btn--line map-link" href="https://www.openstreetmap.org/search?query=Piazza%20della%20Commenda%202%2C%20Genova">{icon('pin')} Apri la mappa</a>
        </div>
        <div class="contact-card" style="margin-top:20px">
          <h2>Seguici</h2>
          <ul class="contact-list">
            <li><span>Facebook</span><a href="https://www.facebook.com/cisei.italiana/">cisei.italiana</a></li>
            <li><span>YouTube</span><a href="https://www.youtube.com/@CiseiGenova">@CiseiGenova</a></li>
          </ul>
        </div>
      </div>
    </div>
  </section>
'''
write('contatti.html', 'Contatti — CISEI', 'Indirizzo, orari, telefono ed email del CISEI, Commenda di Prè, Genova.', 'contatti.html', contatti)

# ---------------------------------------------------------------- Trasparenza
trasp = page_hero('Trasparenza', 'Trasparenza', 'Obblighi di <em>trasparenza.</em>',
  'Adempimenti degli obblighi di trasparenza e di pubblicità previsti dalla Legge 4 agosto 2017, n. 124, articolo 1, commi 125-129.', 'porto.jpg', 'Il porto di Genova, cartolina del 1900') + f'''
  <section class="section">
    <div class="wrap two-col">
      <div><span class="label">Documenti</span><h2 class="h2">Contributi pubblici ricevuti.</h2></div>
      <div>
        <div class="text" style="margin-bottom:32px"><p>Le associazioni che ricevono sovvenzioni, contributi o vantaggi economici da amministrazioni pubbliche pubblicano ogni anno le informazioni relative. Di seguito i documenti del CISEI.</p></div>
        <ul class="docs">
          <li><a href="{OLD}/2012/trasparenza_2024.pdf"><span class="doc__icon">PDF</span><span><strong>Anno 2024</strong><small>Obblighi di trasparenza e pubblicità</small></span>{icon('download', 'icon')}</a></li>
          <li><a href="{OLD}/2012/trasparenza_2023.pdf"><span class="doc__icon">PDF</span><span><strong>Anni 2022 e 2023</strong><small>Obblighi di trasparenza e pubblicità</small></span>{icon('download', 'icon')}</a></li>
          <li><a href="{OLD}/2012/trasparenza.pdf"><span class="doc__icon">PDF</span><span><strong>Anno 2021</strong><small>Obblighi di trasparenza e pubblicità</small></span>{icon('download', 'icon')}</a></li>
          <li><a href="{OLD}/2012/statuto_cisei_12072012.pdf"><span class="doc__icon">PDF</span><span><strong>Statuto del CISEI</strong><small>Versione del 12 luglio 2012</small></span>{icon('download', 'icon')}</a></li>
        </ul>
      </div>
    </div>
  </section>
'''
write('trasparenza.html', 'Trasparenza — CISEI', 'Documenti sugli obblighi di trasparenza del CISEI (Legge 124/2017) e statuto dell\'associazione.', '', trasp)

# ---------------------------------------------------------------- Storie
racconti = [
 ('40 acri di sudore e felicità', 'Giuseppe Davide Canepa. Storia di un chiavarese in California.', 'racconto.html'),
 ('Una suora di frontiera', 'Vita, opere e viaggi di Madre Francesca Rubatto.', f'{OLD}/raccontimigranti/storia_08.asp'),
 ('Dalle 5 terre in America', 'Storia della famiglia Rossignoli tra Monterosso e l\'America Latina.', f'{OLD}/raccontimigranti/storia_02.asp'),
 ('I frutti americani', 'La famiglia Sambado in America.', f'{OLD}/raccontimigranti/storia_03.asp'),
 ('Una rete familiare tra le sponde dell\'oceano', 'Storia delle famiglie Zappettini e Olivieri.', f'{OLD}/raccontimigranti/storia_04.asp'),
 ('Due sorelle italo-americane', 'Storia di Catherine e Laura Lagomarsino.', f'{OLD}/raccontimigranti/storia_05.asp'),
 ('Che ne è stato di Lorenzo?', 'Storia di Lorenzo Lagomarsino.', f'{OLD}/raccontimigranti/storia_06.asp'),
 ('La dura vita di un clandestino nel sogno americano', 'Storia di Eligio Pizzorno.', f'{OLD}/raccontimigranti/storia_07.asp'),
]
tracce = [
 ('Passaggi da Rio de Janeiro', 'db_rio_1.asp'), ('Presenze italiane in Nicaragua', 'db_nicaragua_1.asp'), ('Italiani in Cile', 'db_cile_1.asp'),
 ('Italiani d\'Argentina nell\'album del Duca di Galliera', 'db_galliera_1.asp'), ('Da Isola del Cantone al mondo', 'db_cantone_1.asp'),
 ('Notizie di italiani dal mondo: nascite, matrimoni ed eredità', 'db_circolari_1.asp')]
rc = ''.join(f'''<a class="story-card" href="{u}"><div class="story-card__body"><small>Racconto n. {i:02d}</small><h3>{E(t)}</h3><p>{E(s)}</p><span class="link">{'Leggi il racconto' if u == 'racconto.html' else 'Leggi sul sito attuale'} {icon('arrow')}</span></div></a>''' for i, (t, s, u) in enumerate(racconti, 1))
tc = ''.join(f'''<a class="logo-card" href="{OLD}/storiemigranti/{u}"><strong>{E(t)}</strong><span>Banca dati · sito attuale</span></a>''' for t, u in tracce)
storie = page_hero('Storie', 'Storie', 'Dietro i registri, <em>le vite.</em>',
  'Racconti, profili biografici e tracce di archivio: le storie di chi è partito, raccolte e verificate dal CISEI.', 'famiglia.jpg', 'Famiglia italiana nella sala bagagli di Ellis Island, 1905') + subnav([('racconti', 'Racconti migranti'), ('tracce', 'Tracce di storie migranti'), ('racconta', 'Racconta la tua storia')]) + f'''
  <section class="section" id="racconti">
    <div class="wrap">
      <div class="section-head"><div><span class="label">Racconti migranti</span><h2 class="h2">Otto storie di famiglie liguri.</h2></div><p>Racconti e brevi profili biografici di migranti, corredati di documenti, lettere, diari e fotografie. Testi di Stefano Lanza.</p></div>
      <div class="cards-grid">{rc}</div>
    </div>
  </section>

  <section class="section section--mist" id="tracce">
    <div class="wrap">
      <div class="section-head"><div><span class="label">Tracce di storie migranti</span><h2 class="h2">Sei banche dati tematiche.</h2></div><p>Informazioni raccolte da progetti di ricerca su fondi archivistici in Italia e all'estero, censimenti ed elenchi parziali: spesso «tracce» frammentarie che il CISEI mette a disposizione della ricerca.</p></div>
      <div class="logos">{tc}</div>
    </div>
  </section>

  <section class="section" id="racconta">
    <div class="wrap">
      <div class="cta-band"><div><h2>Anche la tua famiglia ha una storia da raccontare?</h2><p>Lettere, fotografie, documenti di viaggio: aiutaci a dare un volto ai nomi dell'archivio.</p></div><a class="btn btn--primary" href="contatti.html">{icon('pen', 'icon')} Contattaci</a></div>
    </div>
  </section>
'''
write('storie.html', 'Storie — CISEI', 'Racconti migranti e banche dati tematiche del CISEI: storie di emigrati liguri e italiani nel mondo.', 'storie.html', storie)

# ---------------------------------------------------------------- Pubblicazioni
books = [
 ('Sull\'Oceano', 'Edmondo De Amicis', 'A cura di Giorgio Bertone', '2005', 'Edizioni Diabasis', 'Il racconto di un viaggio da Genova a Buenos Aires, epopea di una nave e del suo carico di uomini. Uno dei primi casi letterari dell\'editoria italiana (1889).'),
 ('La Babele nella pampa', 'Vanni Blengino', '', '2005', 'Edizioni Diabasis', 'L\'emigrante italiano in Argentina e i suoi stereotipi, con un\'appendice autobiografica sui quartieri di Buenos Aires.'),
 ('L\'America gringa', 'Emilio Franzina', '', '2008', 'Edizioni Diabasis', 'Storie dell\'immigrazione italiana in Argentina, Uruguay e Brasile meridionale tra Ottocento e Novecento.'),
 ('Un baritono ai Tropici', 'A cura di Alessandra Vannucci', '', '2008', 'Edizioni Diabasis', 'Genova, 1854: il diario del giovane lombardo «Pippo» Banfi, partito per Rio de Janeiro e diventato baritono.'),
 ('Tra l\'Appennino e l\'America', 'Marco Portaluppi', '', '2011', 'Edizioni Diabasis', 'Le lettere della famiglia Zanone, da Sopralacroce al Midwest e alla California, all\'inizio dell\'Ottocento.'),
 ('La terra ritrovata', 'Emilio Franzina', '', '2014', '', 'Storiografia e memoria della prima immigrazione italiana in Brasile.'),
 ('Storie di emigrazione: architetti e costruttori italiani in America Latina', 'CISEI', '', '2016', 'Stefano Termanini Editore', 'L\'opera di architetti e costruttori italiani in Sud America.'),
 ('Sul mare con i migranti. Diari di viaggio (1887-1888)', 'A cura di Carlo Stiaccini', '', '2018', 'Stefano Termanini Editore', 'I diari di viaggio di Angelo Tosi.'),
]
COVERS = {0: 'BookOceano.gif', 1: 'Bookbabele.gif', 2: 'BookAmericaGringa.gif', 3: 'BookBaritono.gif', 4: 'BookAppennino.gif'}
def cover(i, t, a, y):
    if i in COVERS:
        return f'<div class="book__cover book__cover--img"><img src="img/cisei/{COVERS[i]}" alt="Copertina di «{E(t)}»" loading="lazy" width="250" height="356"></div>'
    return f'<div class="book__cover"><small>Dal porto al mondo</small><strong>{E(t)}</strong><span>{E(a)} · {y}</span></div>'
bk = ''.join(f'''<article class="book">{cover(i, t, a, y)}<h3>{E(t)}</h3><p class="meta-line">{E(a)}{(' · ' + E(c)) if c else ''} · {y}{(' · ' + E(p)) if p else ''}</p><p>{E(d)}</p></article>''' for i, (t, a, c, y, p, d) in enumerate(books))
saggi = [
 ('Fabio Capocaccia', 'Centro Internazionale di Studi sull\'Emigrazione Italiana – CISEI – and the Computer Archive of Italian Emigration', 'AEMI Journal 2010, pp. 24-31, Aalborg 2010'),
 ('Francesca Goglino, Carlo Stiaccini', 'Affentheater: Italian Itinerant Migration around Europe between Nineteenth and Twentieth Century', 'AEMI Journal 2010, pp. 74-90, Aalborg 2010'),
 ('Fabio Capocaccia', 'Il viaggio dell\'emigrante: verso un archivio nazionale informatizzato', 'In Museo Nazionale Emigrazione Italiana, Gangemi Editore, Roma 2009, pp. 186-205'),
 ('Carlo Stiaccini', 'Col mare in coperta si fa rotta per New York', 'In La Merica. Da Genova a Ellis Island, Sagep Editori, Genova 2008, pp. 98-107'),
]
sg = ''.join(f'<li><div class="doc-row"><span class="doc__icon">{icon("book", "icon")}</span><span><strong>{E(t)}</strong><small>{E(a)} — {E(w)}</small></span><span></span></div></li>' for a, t, w in saggi)
nl = ''.join(f'<li><a href="{OLD}/2012/newsletter/newsletter{n:02d}.pdf"><span class="doc__icon">PDF</span><span><strong>Newsletter n. {n}</strong><small>Archivio della lettera del CISEI</small></span>{icon("download", "icon")}</a></li>' for n in range(11, 0, -1))
pubb = page_hero('Pubblicazioni', 'Pubblicazioni', 'Dal porto <em>al mondo.</em>',
  'Libri, saggi e la lettera del CISEI: racconti di viaggio, autobiografie, epistolari e ricerche sull\'emigrazione italiana.', 'porto.jpg', 'Il porto di Genova, cartolina del 1900') + subnav([('collana', 'La collana'), ('altre', 'Fuori collana'), ('saggi', 'Saggi e articoli'), ('newsletter', 'Newsletter')]) + f'''
  <section class="section" id="collana">
    <div class="wrap">
      <div class="section-head"><div><span class="label">La collana</span><h2 class="h2">«Dal porto al mondo».</h2></div><p>Collana promossa dal CISEI e coordinata da Antonio Gibelli. Al centro, Genova come porto di imbarco dei migranti e crocevia tra l'Italia, le Americhe e il resto del mondo: racconti di viaggio, autobiografie, memorie ed epistolari.</p></div>
      <div class="books">{bk}</div>
    </div>
  </section>

  <section class="section section--mist" id="altre">
    <div class="wrap two-col">
      <div><span class="label">Fuori collana</span><h2 class="h2">Altre pubblicazioni.</h2></div>
      <ul class="docs"><li><div class="doc-row"><img class="doc__thumb" src="img/cisei/BookEmigrazione.jpg" alt="" loading="lazy" width="44" height="58"><span><strong>Emigrazione. Speranza di andate e ritorni. Un anno di eventi</strong><small>A cura di Silvia Martini e Fabrizio Cecchet — 2005</small></span><span></span></div></li></ul>
    </div>
  </section>

  <section class="section" id="saggi">
    <div class="wrap two-col">
      <div><span class="label">Saggi e articoli</span><h2 class="h2">Interventi del Centro.</h2></div>
      <ul class="docs">{sg}</ul>
    </div>
  </section>

  <section class="section section--mist" id="newsletter">
    <div class="wrap two-col">
      <div><span class="label">Newsletter</span><h2 class="h2">L'archivio della lettera.</h2><p class="lead" style="margin-top:16px">Gli undici numeri pubblicati, in formato PDF.</p></div>
      <ul class="docs">{nl}</ul>
    </div>
  </section>
'''
write('pubblicazioni.html', 'Pubblicazioni — CISEI', 'La collana «Dal porto al mondo», i saggi e l\'archivio della newsletter del CISEI.', 'pubblicazioni.html', pubb)

# ---------------------------------------------------------------- Attività
news = {
 '2018': [('28 settembre 2018', 'Ciao Italia! Un secolo di immigrazione e cultura italiana in Francia', 'Inaugurazione della mostra al Museoteatro della Commenda di Prè, già presentata nel 2017 al Musée national de l\'histoire de l\'immigration di Parigi.'),
          ('11 maggio 2018', 'Sul mare con i migranti. Diari di viaggio (1887-1888)', 'Presentazione al Festival del Mare del volume a cura di Carlo Stiaccini sui diari di Angelo Tosi.')],
 '2017': [('15 luglio – 5 agosto 2017', 'Valparaíso: la Genova del Pacifico', 'La mostra fotografica fa tappa alla Biblioteca Paganelli di Valbrevenna, dopo Palazzo San Giorgio e Villa Montallegro.'),
          ('8 marzo 2017', 'Donne oltre i confini', 'Percorso di visita al Museo Diocesano di Genova per la Giornata internazionale della donna.'),
          ('1 – 13 marzo 2017', 'La Patrona degli Emigranti: Santa Francesca Saverio Cabrini', 'Mostra delle opere di Meo Carbone al Museo Diocesano nel centenario della morte della santa.')],
 '2016': [('11 – 18 settembre 2016', 'Zones portuaires approda a Genova', 'Il CISEI partecipa a tre appuntamenti del festival, tra cui l\'incontro inaugurale al Museo della Lanterna.'),
          ('9 giugno 2016', 'Storie di emigrazione: architetti e costruttori italiani in America Latina', 'Presentazione del libro al Politecnico di Milano.'),
          ('11 maggio 2016', '10 anni di CISEI – Due secoli di emigrazione', 'A Palazzo Ducale, i dieci anni di attività e gli oltre cinque milioni di schede di migranti.'),
          ('30 marzo 2016', 'La leggenda del Rex, dal nastro azzurro a Fellini', 'Incontro con Massimo Minella all\'Auditorium dell\'Acquario di Genova.')],
 '2015': [('3 dicembre 2015', 'Partenze da Genova nei documenti dell\'Archivio di Stato', 'Terzo appuntamento del ciclo di incontri 2015-2016, all\'Archivio di Stato di Genova.'),
          ('26 novembre 2015', 'Emigrazione ligure in Argentina: il caso dei Sessarego di Bogliasco', 'Secondo incontro del ciclo, al Cinema Paradiso di Bogliasco.'),
          ('13 novembre 2015', 'Emigrazione ligure: il caso di Isola del Cantone', 'Primo incontro del ciclo, al Museo Archeologico Alta Valle Scrivia.'),
          ('12 giugno 2015', 'Storie di emigrazione: architetti e costruttori italiani in America Latina', 'Giornata di studi alla Commenda di Prè.')],
 '2011': [('24 novembre 2011', 'Genova porto di emigranti ai tempi dell\'Unità d\'Italia', 'Giornata di studi alla Biblioteca del Consiglio Regionale della Liguria.'),
          ('8 settembre 2011', 'L\'Archivio On-line Emigranti del CISEI', 'Presentazione del progetto a Torino, Museo Diffuso della Resistenza, con il sostegno della Compagnia di San Paolo.'),
          ('12 maggio 2011', 'Tra l\'Appennino e l\'America', 'Presentazione del libro di Marco Portaluppi al Galata Museo del Mare.'),
          ('6 maggio 2011', 'Al tepore di un altro sole – Migrazioni di ieri e di oggi', 'Presentazione del libro di Isabel Wilkerson, premio Pulitzer, al Galata Museo del Mare.')],
}
tl = ''.join(f'<h3 class="year-head">{y}</h3><ol class="timeline">' + ''.join(f'<li><time>{E(d)}</time><div><h3>{E(t)}</h3><p>{E(s)}</p></div></li>' for d, t, s in items) + '</ol>' for y, items in news.items())
videos = [('Gli inni dei transatlantici Rex e Conte di Savoia alla Commenda di Prè', '11 dicembre 2013', 'xzudB9FR-1Y'), ('Attraversando l\'Oceano a tempo di musica', '11 ottobre 2013', '7TIB1nrz3yk'), ('Sulle note dei transatlantici', '11 ottobre 2013', 'gkLqMw29uA8'), ('Un viaggio nella storia tra mare e cielo', '4 ottobre 2013', '3EzZnxJRcsQ'), ('La mostra Rex – Il mito e la memoria', '4 ottobre 2013', '1XOYoOjYHAs'), ('Il racconto della famosa trasvolata', '4 ottobre 2013', 'Do2ceZeqMRg'), ('Le realtà dedicate all\'emigrazione italiana a confronto a Genova', '', 'DyiwuDgJCAY')]
vd = ''.join(f'<li><a href="https://www.youtube.com/watch?v={v}"><span class="doc__icon">{icon("play", "icon")}</span><span><strong>{E(t)}</strong><small>{d + " · " if d else ""}YouTube</small></span>{icon("external", "icon")}</a></li>' for t, d, v in videos)
aemi = [('2011', 'Aalborg, Danimarca', 'Partecipazione del gruppo di ricerca del CISEI.'), ('2010', 'Bilbao, Spagna', 'Fabio Capocaccia e Raffaele Maurici: «Knowledge Management System (KMS) for Italian emigration».'), ('2009', 'Amburgo e Bremerhaven, Germania', 'Carlo Stiaccini e Francesca Goglino: «Affentheater».'), ('2008', 'Genova', 'Il CISEI ospita la conferenza annuale AEMI.')]
ae = ''.join(f'<li><time>{y}</time><div><h3>{E(p)}</h3><p>{E(s)}</p></div></li>' for y, p, s in aemi)
att = page_hero('Attività', 'Attività', 'Mostre, incontri, <em>ricerche.</em>',
  'Le iniziative del CISEI a Genova e nel mondo: presentazioni, giornate di studi, mostre e collaborazioni internazionali.', 'stazione.jpg', 'Italiani nella sala d\'attesa della ferrovia, Ellis Island, 1905') + subnav([('notizie', 'Eventi e notizie'), ('video', 'Video'), ('aemi', 'Conferenze AEMI'), ('mei', 'Museo Nazionale')]) + f'''
  <section class="section" id="notizie">
    <div class="wrap two-col">
      <div><span class="label">Eventi e notizie</span><h2 class="h2">Le iniziative del Centro.</h2><p class="note-box" style="margin-top:24px">{icon('info', 'icon')} <span>Ultime notizie pubblicate sul sito attuale: 2018. Da aggiornare con le attività recenti.</span></p></div>
      <div>{tl}</div>
    </div>
  </section>

  <section class="section section--mist" id="video">
    <div class="wrap two-col">
      <div><span class="label">Video</span><h2 class="h2">I video del CISEI.</h2><p class="lead" style="margin-top:16px">Sul canale YouTube <a class="link" href="https://www.youtube.com/@CiseiGenova">@CiseiGenova</a>.</p></div>
      <ul class="docs">{vd}</ul>
    </div>
  </section>

  <section class="section" id="aemi">
    <div class="wrap two-col">
      <div><span class="label">Conferenze AEMI</span><h2 class="h2">Nella rete europea.</h2><p class="lead" style="margin-top:16px">Il CISEI partecipa alle conferenze annuali dell'Association of European Migration Institutions.</p></div>
      <ol class="timeline">{ae}</ol>
    </div>
  </section>

  <section class="section section--mist" id="mei">
    <div class="wrap two-col">
      <div><span class="label">Museo Nazionale</span><h2 class="h2">Il CISEI e il MEI.</h2></div>
      <div class="text"><p>Il CISEI ha collaborato con il Ministero degli Affari Esteri alla creazione del Museo Nazionale dell'Emigrazione Italiana, dove è consultabile l'Archivio On-line Emigranti del CISEI. Il Presidente del CISEI fa parte del Comitato scientifico del Museo e ha contribuito al catalogo con il saggio «Il viaggio dell'emigrante: verso un archivio nazionale informatizzato».</p></div>
    </div>
  </section>
'''
write('attivita.html', 'Attività — CISEI', 'Eventi, mostre, incontri, video e collaborazioni internazionali del CISEI.', 'attivita.html', att)

# ---------------------------------------------------------------- Note legali
legal = page_hero('Privacy e cookie', 'Informazioni legali', 'Privacy, cookie e <em>accessibilità.</em>',
  'Come il CISEI tratta i dati personali dei visitatori e degli Amici, e il nostro impegno per un sito accessibile.', 'gruppo.jpg', 'Immigrati italiani a Ellis Island') + f'''
  <section class="section">
    <div class="wrap two-col">
      <div><span class="label">Informazioni legali</span></div>
      <div class="legal">
        <p class="note-box">{icon('info', 'icon')} <span>Testo di esempio, da validare con l'associazione prima della pubblicazione.</span></p>
        <h2>Titolare del trattamento</h2>
        <p>CISEI — Centro Internazionale Studi Emigrazione Italiana, Piazza della Commenda 2, 16126 Genova. Email: segreteria@ciseionline.it.</p>
        <h2>Dati raccolti</h2>
        <ul><li>Dati forniti volontariamente: nome, email e paese di residenza al momento dell'adesione o dell'iscrizione alla newsletter.</li><li>Dati di navigazione tecnici, necessari al funzionamento del sito.</li></ul>
        <h2>Finalità e base giuridica</h2>
        <p>Gestione dell'adesione agli Amici del CISEI, invio della newsletter (solo con consenso esplicito) e risposta alle richieste di informazioni, ai sensi del Regolamento (UE) 2016/679 (GDPR).</p>
        <h2>Cookie</h2>
        <p>Il sito utilizza soltanto cookie tecnici necessari al suo funzionamento. Nessun cookie di profilazione o di tracciamento pubblicitario viene installato senza il consenso del visitatore.</p>
        <h2>I vostri diritti</h2>
        <p>Potete chiedere in ogni momento l'accesso, la rettifica o la cancellazione dei vostri dati, la limitazione del trattamento o la portabilità, e proporre reclamo al Garante per la protezione dei dati personali.</p>
        <h2 id="accessibilita">Accessibilità</h2>
        <p>Il sito è progettato per essere consultabile da tutti: testi alternativi per le immagini, navigazione da tastiera, contrasti adeguati e pagine adattate ai dispositivi mobili. Per segnalare un problema di accessibilità scrivete a segreteria@ciseionline.it.</p>
      </div>
    </div>
  </section>
'''
write('note-legali.html', 'Privacy e cookie — CISEI', 'Informativa sulla privacy, cookie e accessibilità del sito del CISEI.', '', legal)

# Génère la page italienne « Come cercare un antenato » (guide de recherche dans l'archive)
import html
from common import *

E = html.escape

# ---------------------------------------------------------------- Fonti (liste exacte, ne rien ajouter)
fonti = [
    ('1833-1856', "Archivio di Stato di Genova",
     "Liste di imbarco dai Registri di Sanità Marittima: le partenze dal porto di Genova."),
    ('1888-1912', "Memorial do Imigrante di San Paolo (Brasile)",
     "Arrivi al porto di Santos."),
    ('1820-1912', "Castle Garden – Battery Park, New York",
     "Arrivi a New York."),
    ('1926-1950', "CEMLA, Buenos Aires (Argentina)",
     "Arrivi in Argentina."),
]
tl = ''.join(f'<li><time>{d}</time><div><h3>{E(t)}</h3><p>{E(s)}</p></div></li>' for d, t, s in fonti)

# ---------------------------------------------------------------- Consigli
consigli = [
    ("Inizia dal solo cognome",
     "Una ricerca troppo precisa rischia di escludere la scheda giusta. Parti dal cognome e aggiungi gli altri dati solo se i risultati sono troppi."),
    ("Prova le varianti di grafia",
     "I nomi venivano spesso trascritti a orecchio, oppure italianizzati o anglicizzati: Giuseppe può diventare Joseph o José. Prova più grafie, anche con una lettera in meno o doppia."),
    ("Per le donne, il cognome da nubile",
     "Nei registri di imbarco e di sbarco le donne compaiono di solito con il cognome di famiglia: cerca il cognome da nubile, non quello del marito."),
    ("Considera età approssimative",
     "L'età dichiarata alla partenza o all'arrivo non sempre è esatta. Non scartare una scheda solo perché l'età non coincide di qualche anno."),
    ("Restringi con destinazione e periodo",
     "Se il cognome è diffuso, usa il paese di destinazione e il periodo del viaggio per ridurre i risultati alle schede più probabili."),
    ("Annota il numero della scheda",
     "Quando trovi una scheda interessante, segna il suo numero: ti servirà per chiedere aiuto al Centro o per richiedere la scheda completa."),
]
cc = ''.join(f'''<div class="story-card"><div class="story-card__body"><small>Consiglio {i:02d}</small><h3>{E(t)}</h3><p>{E(s)}</p></div></div>''' for i, (t, s) in enumerate(consigli, 1))

# ---------------------------------------------------------------- Altre risorse
risorse = [
    ("Portale Antenati", "Gli atti di stato civile conservati negli Archivi di Stato italiani.", 'https://antenati.cultura.gov.it'),
    ("Statue of Liberty – Ellis Island Foundation", "Ricerca nelle liste dei passeggeri arrivati a New York.", 'https://www.statueofliberty.org/discover/passenger-ship-search/'),
    ("CEMLA", "Centro de Estudios Migratorios Latinoamericanos, Buenos Aires.", 'https://cemla.com'),
    ("Museu da Imigração do Estado de São Paulo", "Il museo dell'immigrazione di San Paolo, Brasile.", 'https://museudaimigracao.org.br'),
    ("Museo Nazionale dell'Emigrazione Italiana – MEI", "Il museo nazionale dell'emigrazione, a Genova.", 'https://www.museomei.it'),
]
rs = ''.join(f'<a class="logo-card" href="{u}" rel="noopener"><strong>{E(n)} {icon("external", style="display:inline;vertical-align:-2px")}</strong><span>{E(d)}</span><span class="sr-only">(sito esterno)</span></a>' for n, d, u in risorse)

body = page_hero('Come cercare', 'Guida alla ricerca', 'Come cercare <em>un antenato.</em>',
  "Qualche indicazione per orientarti tra le schede dell'archivio e aumentare le possibilità di ritrovare chi è partito.",
  'attesa.jpg', 'Immigrati italiani in attesa a Ellis Island') + subnav([
    ('come-funziona', 'Come funziona'), ('fonti', 'Le fonti e i periodi'), ('consigli', 'Consigli'), ('risorse', 'Altre risorse')]) + f'''
  <section class="section" id="come-funziona">
    <div class="wrap two-col">
      <div><span class="label">Come funziona la ricerca</span><h2 class="h2">Un nome, un viaggio, una storia.</h2></div>
      <div class="text">
        <p>L'archivio del CISEI raccoglie le schede nominative degli emigranti italiani ricavate dalle liste di imbarco e di sbarco. Ogni scheda ricostruisce un viaggio: il paese di provenienza e quello di destinazione, la data e il porto di partenza e di arrivo, la rotta e i dati sulla nave.</p>
        <p>A queste informazioni si aggiunge una scheda biografica, con notizie di contesto che aiutano a collocare la persona nella sua epoca e nella sua comunità.</p>
        <p>La consultazione è libera, in forma sintetica: chiunque può cercare un nome e vedere i dati essenziali del viaggio. Le schede complete sono riservate agli <a href="adesione.html">Amici del CISEI</a>, che con la loro adesione sostengono il lavoro dell'archivio.</p>
        <div class="facts">
          <div><strong>5 M+</strong><span>Schede nominative di emigranti</span></div>
          <div><strong>Libera</strong><span>Consultazione in forma sintetica</span></div>
          <div><strong>Amici</strong><span>Accesso alle schede complete</span></div>
        </div>
        <a class="link" href="ricerca.html">Vai all'archivio {icon('arrow')}</a>
      </div>
    </div>
  </section>

  <section class="section section--mist" id="fonti">
    <div class="wrap two-col">
      <div>
        <span class="label">Le fonti e i periodi</span>
        <h2 class="h2">Da dove vengono i dati.</h2>
        <p class="note-box" style="margin-top:24px">{icon('info', 'icon')} <span>Se il tuo antenato è partito in un periodo o verso un porto non coperto da queste fonti, il risultato della ricerca può essere vuoto.</span></p>
      </div>
      <div>
        <ol class="timeline">{tl}</ol>
      </div>
    </div>
  </section>

  <section class="section" id="consigli">
    <div class="wrap">
      <div class="section-head"><div><span class="label">Consigli per la ricerca</span><h2 class="h2">Qualche accorgimento utile.</h2></div><p>I registri dell'epoca non sono sempre precisi: un po' di flessibilità nella ricerca aiuta a ritrovare le schede giuste.</p></div>
      <div class="cards-grid">{cc}</div>
    </div>
  </section>

  <section class="section section--mist" id="risorse">
    <div class="wrap">
      <div class="section-head"><div><span class="label">Altre risorse</span><h2 class="h2">Per continuare la ricerca.</h2></div><p>Archivi e istituzioni, in Italia e nei paesi di arrivo, utili per completare la storia della tua famiglia. I link portano a siti esterni.</p></div>
      <div class="logos">{rs}</div>
    </div>
  </section>

  <section class="section" id="aiuto">
    <div class="wrap">
      <div class="cta-band"><div><h2>Non trovi il tuo antenato?</h2><p>Scrivi alla segreteria del Centro indicando i dati che conosci e, se ce l'hai, il numero della scheda: proveremo ad aiutarti.</p></div><div style="display:flex;flex-wrap:wrap;gap:12px"><a class="btn btn--primary" href="contatti.html">{icon('mail', 'icon')} Scrivi alla segreteria</a><a class="btn btn--ghost" href="ricerca.html">Inizia la ricerca {icon('arrow', 'icon')}</a></div></div>
    </div>
  </section>
'''

write('guida.html', 'Come cercare un antenato — CISEI',
      "Guida alla ricerca nell'archivio degli emigranti del CISEI: come funziona, le fonti e i periodi coperti, consigli per trovare un antenato e altre risorse.",
      'ricerca.html', body)

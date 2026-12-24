/* CISEI — espace d'administration (maquette cliquable).
   Interface en italien ou en français. Contenus réels extraits du site (donnees.js).
   Rien n'est enregistré ni envoyé : tout reste dans la page. */
(() => {
  'use strict';

  const D = window.CISEI_DONNEES;
  const LANGS = ['it', 'fr', 'en', 'es', 'pt'];
  const TR = ['fr', 'en', 'es', 'pt'];
  const KEY = 'cisei-admin-ui';
  const store_get = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const store_set = (v) => { try { localStorage.setItem(KEY, v); } catch { /* stockage bloqué : on garde le choix pour la page */ } };
  let ui = store_get() === 'fr' ? 'fr' : 'it';
  let navOpen = false;

  /* ---------- Textes de l'interface ---------- */
  const T = {
    it: {
      band: 'Demo: niente di quello che fai qui viene salvato o inviato.',
      reserved: 'Area riservata', site: 'Vedi il sito', menu: 'Menu',
      gContent: 'Contenuti', gCentre: 'Il Centro',
      dashboard: 'Bacheca', attivita: 'Attività', racconti: 'Racconti', libri: 'Libri', lettere: 'Lettere informative',
      equipe: 'Staff', organizzazione: 'Organizzazione', trasparenza: 'Trasparenza',
      hello: 'Buongiorno', helloEm: 'che cosa pubblichiamo oggi?',
      dashLead: 'Da qui i membri autorizzati aggiungono e modificano i contenuti del sito. Le traduzioni nelle altre lingue si fanno da sole.',
      quick: 'Azioni rapide', quickSub: 'Crea un nuovo contenuto', newAtt: 'Nuova attività', newRac: 'Nuovo racconto', newLib: 'Nuovo libro',
      latest: 'Ultime attività pubblicate', latestSub: 'Le cinque più recenti', docsSub: 'In PDF', seeAll: 'Vedi tutte',
      quota: 'Traduzioni automatiche', quotaSub: 'Questo mese, con Microsoft Translator (offerta gratuita)',
      quotaOf: 'di 2.000.000 caratteri', quotaHint: 'Bastano per circa 100 testi al mese. Se finiscono, le traduzioni ripartono il mese dopo, senza costi.',
      legendTitle: 'Stato delle traduzioni', legendSub: 'Che cosa vogliono dire i colori',
      docs: 'Documenti', 
      search: 'Cerca…', all: 'Tutti', title: 'Titolo', colName: 'Nome', langs: 'Lingue', state: 'Stato',
      published: 'Pubblicato', draft: 'Bozza', edit: 'Modifica', view: 'Apri il PDF', 
      newItem: { attivita: 'Nuova attività', racconti: 'Nuovo racconto', libri: 'Nuovo libro', lettere: 'Nuova lettera informativa', equipe: 'Nuova persona', organizzazione: 'Nuova persona o istituzione', trasparenza: 'Nuovo documento' },
      leads: {
        attivita: 'Mostre, presentazioni di libri, convegni e incontri. Ogni attività compare nella pagina «Attività» del sito.',
        racconti: 'Racconti e profili di migranti. Ogni racconto ha la sua pagina, creata automaticamente.',
        libri: 'I volumi pubblicati o promossi dal CISEI, nella pagina «Pubblicazioni».',
        lettere: 'Le lettere informative in PDF, nella pagina «Pubblicazioni».',
        equipe: 'Le persone che lavorano al Centro, con la loro foto, nella pagina «Il Centro».',
        organizzazione: 'Assemblea, Consiglio e Comitato scientifico, nella pagina «Organizzazione».',
        trasparenza: 'I documenti previsti dagli obblighi di trasparenza, nella pagina «Trasparenza».',
      },
      shown: 'su', results: 'in elenco',
      loading: 'Caricamento della pagina…',
      back: 'Torna all’elenco', original: 'Originale',
      fTitle: 'Titolo', fSub: 'Sottotitolo', fDate: 'Data', fType: 'Tipo', fText: 'Testo', fPhoto: 'Foto', fPdf: 'Documento PDF', fVideo: 'Video YouTube (link)',
      fCover: 'Copertina', fAuthors: 'Autori, anno', fLink: 'Link (facoltativo)', fNum: 'Numero', fWhen: 'Mese e anno', fName: 'Nome e cognome', fRole: 'Ruolo',
      fBio: 'Breve presentazione', fGroup: 'Gruppo', fYear: 'Anno o descrizione',
      dropImg: 'Scegli una foto o trascinala qui', dropImgSub: 'JPG o PNG, larga almeno 1200 pixel',
      dropPdf: 'Scegli un PDF o trascinalo qui', dropPdfSub: 'Massimo 10 MB',
      pdfStays: 'Il PDF resta nella sua lingua: non viene tradotto. Sul sito compare con l’indicazione «PDF in italiano».',
      nameStays: 'I nomi propri non si traducono.',
      notTr: 'Non si traduce', 
      pub: 'Pubblicazione', status: 'Stato', updated: 'Ultima modifica', today: 'oggi', fromSite: 'mai',
      publish: 'Pubblica', update: 'Pubblica le modifiche', saveDraft: 'Salva come bozza', preview: 'Anteprima della pagina',
      trTitle: 'Traduzioni', trSub: 'Togli la spunta per non pubblicare una lingua',
      visitor: 'Come lo vede il visitatore', visitorSub: 'Avviso mostrato sul sito, nella lingua del visitatore',
      noNotice: 'Nessun avviso: la traduzione è stata controllata da una persona.',
      trPlaceholder: 'Qui comparirà il testo tradotto automaticamente.',
      editByHand: 'Correggi a mano', retranslate: 'Ritraduci', translateAnyway: 'Traduci in questa lingua',
      toastSaved: 'Pubblicato, solo in questa demo: se ricarichi la pagina, tutto torna come prima.',
      toastDraft: 'Salvato senza pubblicare, solo in questa demo: se ricarichi la pagina, tutto torna come prima.',
      saveOnly: 'Salva senza pubblicare', seePage: 'Anteprima della pagina', untitled: 'Senza titolo',
      del: 'Elimina', trash: 'Cestino', undo: 'Annulla', cancel: 'Annulla',
      delThis: { attivita: 'Elimina questa attività', racconti: 'Elimina questo racconto', libri: 'Elimina questo libro', lettere: 'Elimina questa lettera informativa', equipe: 'Elimina questa persona', organizzazione: 'Elimina dall’organizzazione', trasparenza: 'Elimina questo documento' },
      delAsk: (n) => `Eliminare «${n}»?`,
      delBody: 'Non comparirà più sul sito, in nessuna lingua. Resta nel cestino per 30 giorni: se è un errore, puoi ripristinarlo.',
      delBodyDraft: 'È una bozza: non è mai stata online. Resta nel cestino per 30 giorni.',
      delDone: (n) => `«${n}» non compare più sul sito.`,
      delDoneDraft: (n) => `«${n}» è nel cestino.`,
      trashLead: 'I contenuti eliminati non sono più sul sito. Restano qui 30 giorni, poi si cancellano da soli.',
      trashEmpty: 'Il cestino è vuoto.', trashToday: 'Eliminato oggi',
      restore: 'Ripristina', restored: (n) => `«${n}» è stato ripristinato.`,
      kill: 'Elimina per sempre', killAsk: (n) => `Eliminare per sempre «${n}»?`, killBody: 'Non si potrà più recuperare, neanche dal cestino.', killed: 'Eliminato per sempre.',
      unsaved: 'Modifiche non salvate', discard: 'Annulla le modifiche',
      leaveAsk: 'Hai modifiche non salvate', leaveBody: 'Se esci adesso, quello che hai scritto va perso.', stay: 'Resta qui', leave: 'Esci senza salvare', saveLeave: 'Salva ed esci',
      pending: 'Ci sono modifiche salvate ma non pubblicate', pendingBody: 'Il sito mostra ancora la versione precedente. Clicca su «Pubblica le modifiche» per metterle online.', pendingShort: 'modifiche da pubblicare', dropPending: 'Torna alla versione online',
      needTitle: 'Scrivi almeno il titolo o il nome prima di pubblicare.',
      swapImg: 'Cambia la foto', clearImg: 'Togli la foto', swapPdf: 'Cambia il PDF', clearPdf: 'Togli il PDF', badFile: 'Questo tipo di file non va bene qui.',
      sum: { all: '5 lingue', some: (n) => `${n} lingue su 5`, only: 'Solo in italiano', wait: (n) => (n > 1 ? `${n} traduzioni in attesa` : '1 traduzione in attesa'), next: 'Da tradurre', nextSub: 'alla pubblicazione', hand: 'traduzioni controllate', auto: 'traduzioni automatiche', autoN: (n) => (n > 1 ? `${n} tradotte automaticamente` : '1 tradotta automaticamente'), miss: 'senza: ' },
      pvTitle: 'Anteprima', pvClose: 'Chiudi', pvDesk: 'Computer', pvPhone: 'Telefono', pvLang: 'Lingua dell’anteprima', pvDevice: 'Schermo',
      pvNow: 'La pagina del sito, con tutte le modifiche fatte qui.', pvItem: 'Così apparirà sul sito: il tuo contenuto è nel riquadro blu.', pvStory: 'Così apparirà la pagina del racconto.', pvTr: 'La traduzione automatica non è attiva nella demo: qui vedi ancora il testo italiano.', pvFail: 'L’anteprima non si può mostrare qui.',
      staleAsk: 'Hai cambiato il testo italiano. Che cosa facciamo con le altre lingue?',
      staleBody: (n) => `Lingue già tradotte: ${n}. «Ritraduci» le rifà da capo e cancella le correzioni a mano. «Tieni le traduzioni» non le tocca: va bene se hai corretto solo un errore di battitura.`,
      staleKeep: 'Tieni le traduzioni', staleRedo: 'Ritraduci', back1: 'Annulla',
      updatedBy: 'Modificato da', at: 'alle',
      gManage: 'Gestione', fShown: 'Data mostrata sul sito', shownHint: 'Si scrive da sola. Per un periodo, scrivila tu: «2 maggio – 5 agosto 2017».', toastSame: 'Nessuna modifica da salvare.', toastRte: 'Demo: grassetto, corsivo, link ed elenchi arrivano con la versione vera.',
      dropAsk: 'Tornare alla versione online?', dropAskBody: 'Le modifiche salvate e non pubblicate di questo contenuto vanno perse.',
      membri: 'Membri', mbLead: 'Chi può entrare in quest’area. Solo i responsabili vedono questa pagina.',
      mbAdd: 'Aggiungi un membro', mbAddSub: 'Riceverà un’e-mail con un link, valido 7 giorni, per scegliere la propria password. Nessun altro la vedrà.',
      mbName: 'Nome e cognome', mbMail: 'E-mail', mbRole: 'Ruolo', mbSend: 'Invia l’invito', mbEx: 'Persona di esempio', mbYou: 'Sei tu', mbYouTip: 'Non puoi togliere il tuo accesso.',
      mbRoles: { memb: 'Membro', resp: 'Responsabile' }, mbRoleSub: { memb: 'Aggiunge, modifica, pubblica ed elimina i contenuti.', resp: 'Come un membro, e in più gestisce gli accessi.' },
      mbSt: { on: 'Attivo', inv: 'Invito inviato', off: 'Accesso tolto' }, mbDemo: 'demo: nessuna e-mail viene inviata',
      mbErrName: 'Scrivi il nome della persona.', mbErrMail: 'Scrivi un indirizzo e-mail valido, per esempio nome@example.org.', mbErrDup: 'Questo indirizzo e-mail è già nella lista.',
      mbInvited: (n) => `Invito inviato a ${n}`, mbResend: 'Invia di nuovo l’invito', mbPwd: 'Nuova password', mbPwdSent: (n) => `Link per la nuova password inviato a ${n}`,
      mbOff: 'Togli l’accesso', mbOffAsk: (n) => `Togliere l’accesso a ${n}?`, mbOffBody: 'Non potrà più entrare, da subito. I contenuti che ha pubblicato restano sul sito e il suo nome resta nella cronologia.', mbOffDone: (n) => `${n} non può più entrare.`,
      mbBack: 'Ridai l’accesso', mbBackDone: (n) => `${n} riceve un nuovo invito`,
      mbRoleAsk: (n, r) => `${n} diventa ${r}?`, mbRoleDone: 'Ruolo cambiato.', mbChange: 'Cambia il ruolo',
      mbNow: 'Persone con accesso', mbNowSub: 'Un membro pubblica i contenuti. Un responsabile gestisce anche gli accessi.', mbPast: 'Persone senza più accesso', mbPastSub: 'Queste persone non possono più entrare. Il loro nome resta nella cronologia.',
      stats: 'Statistiche', stLead: 'Quante visite riceve il sito, da dove arrivano e che cosa si legge.',
      stBand: 'Numeri di esempio, inventati per la demo: non sono le visite vere del sito.',
      stDemo: 'Numeri inventati per la demo', stDemoBody: 'Quelli veri partiranno quando il nuovo sito sarà online.', stSeeEmpty: 'Vedi la pagina senza esempi', stSeeDemo: 'Torna agli esempi',
      stNone: 'Ancora nessun numero', stNoneBody: 'Il conteggio parte il giorno in cui il nuovo sito va online. I primi numeri compaiono qui il giorno dopo.',
      stNow: 'In questo momento', stNowN: (n) => (n === 1 ? 'visitatore' : 'visitatori'), stNowAt: (h) => `stima alle ore ${h}`, stToday: (n) => (n === 1 ? 'visita' : 'visite'), stTodaySub: 'su tutto il sito, da mezzanotte',
      stSet: 'Che cosa vuoi vedere?', stSetSub: 'Scegli qui: tutti i numeri qui sotto seguono le tue scelte.', stMoreSet: 'Paese, pagina, dispositivo…', stReset: 'Ricomincia da capo', stDrop: 'Togli',
      stPeriod: 'Periodo', stPeriods: { d7: '7 giorni', d30: '30 giorni', m12: '12 mesi' }, stYear: 'Anno', stOngoing: 'in corso',
      stAllYear: (y) => `Tutto il ${y}`, stFree: 'Scegli le date', stFrom1: 'Dal', stTo1: 'Al', stBadDate: (a, b) => `Scegli una data tra ${/^(8|11) /.test(a) ? 'l’' : 'il '}${a} e ${/^(8|11) /.test(b) ? 'l’' : 'il '}${b}.`,
      stDims: { c: 'Paese', l: 'Lingua', p: 'Pagina letta', s: 'Come arrivano', d: 'Dispositivo' }, stAll: { c: 'Tutti i paesi', l: 'Tutte le lingue', p: 'Tutte le pagine', s: 'Tutti i modi', d: 'Tutti i dispositivi' },
      stCmp: 'Confronta con', stCmps: { prev: 'Il periodo subito prima', year: 'Lo stesso periodo, un anno prima', none: 'Nessun confronto' },
      stOne: (a) => `${/^(8|11) /.test(a) ? 'L’' : 'Il '}${a}`, stRange: (a, b) => `${/^(8|11) /.test(a) ? 'Dall’' : 'Dal '}${a} ${/^(8|11) /.test(b) ? 'all’' : 'al '}${b}`, stNoToday: 'oggi escluso', stMonths: (a, b) => `Da ${a} ${/^a/.test(b) ? 'ad' : 'a'} ${b}`, stFullMonths: 'solo mesi completi',
      stMore: 'in più', stLess: 'in meno', stEven: 'Quasi lo stesso', stFirst: 'Primo anno contato', stNoCmp: 'Confronto non possibile: non si contava ancora',
      stVsN: (n) => (n === 1 ? 'rispetto al giorno prima' : `rispetto ${/^(8\d?|11)$/.test(n) ? 'agli' : 'ai'} ${n} giorni precedenti`), stVsM12: 'rispetto ai 12 mesi precedenti', stVsAgo: 'rispetto allo stesso periodo di un anno prima', stVsSame: (y) => `rispetto alla stessa data del ${y}`, stVsYear: (y) => `rispetto al ${y}`,
      stLgCur: 'Periodo scelto', stLgN: (n) => (n === 1 ? 'Giorno prima' : `${n} giorni prima`), stLgM12: '12 mesi prima', stLgAgo: 'Un anno prima',
      stVisits: 'Visite', stViews: 'Pagine viste', stSearch: 'Ricerche nell’archivio', stVisitsN: (n) => (n === 1 ? 'visita' : 'visite'), stViewsN: (n) => (n === 1 ? 'pagina vista' : 'pagine viste'), stSearchN: (n) => (n === 1 ? 'ricerca' : 'ricerche'),
      stDef: { n: 'Quante volte qualcuno è arrivato sul sito', v: 'Quante pagine sono state aperte durante queste visite', r: 'Quante volte si è cercato un nome nell’archivio' },
      stBrief: 'In breve', stBriefSub: 'Le risposte alle domande più comuni. Clicca per vedere i dettagli.', stQ: { c: 'Da dove vengono i visitatori?', p: 'Che cosa leggono?', s: 'Come arrivano?', day: 'Qual è il giorno più attivo?' },
      stThen: (x) => `poi ${x}`, stChosen: 'scelto da te', stAvgOn: (n) => `visite in media: ${n}`, stFew: 'Ci sono poche visite con queste scelte: le percentuali danno solo un’idea.',
      stZero: 'Nessuna visita con queste scelte', stZeroBody: 'Togline una qui sopra, oppure allunga il periodo.',
      stEx: 'Numeri di esempio', stChartT: 'Andamento nel tempo', stGr: { day: 'Per giorno', week: 'Per settimana', month: 'Per mese' }, stGrLab: 'Raggruppa', stShow: 'Mostra', stAvg: { day: (n) => `In media ${n} al giorno`, week: (n) => `In media ${n} a settimana`, month: (n) => `In media ${n} al mese` }, stMax: (n, d) => `massimo ${n}, ${d}`,
      stChart: 'grafico', stKeys: 'Frecce sinistra e destra per leggere i valori. I numeri sono anche nella tabella qui sotto.', stPart: { week: 'A strisce: settimana non completa in questo periodo.', month: 'A strisce: mese non completo in questo periodo.' }, stPartS: 'non completo', stWeek: 'settimana', stWeekOne: (a) => `settimana ${/^(8|11) /.test(a) ? 'dell’' : 'del '}${a}`,
      stTable: 'Vedi i numeri in tabella', stDate: 'Giorno', stWeekCol: 'Settimana', stMonthCol: 'Mese', stTotal: 'Totale',
      stLand: 'Paesi', stPages: 'Pagine più lette', stFrom: 'Come arrivano sul sito', stLangs: 'Lingue del sito', stDevs: 'Dispositivi', stOfVisits: 'Quota delle visite, poi il numero', stOfViews: 'Quota delle pagine viste, poi il numero', stShare: 'Quota', stTap: 'clicca una riga per contare solo quella', stHint: 'Tocca una barra per leggere il numero.', stStill: 'tutta la pagina segue la riga in blu; cliccala di nuovo per toglierla', stKeep: 'le altre righe restano per confrontare',
      stLands: ['Italia', 'Argentina', 'Brasile', 'Francia', 'Stati Uniti', 'Uruguay', 'Spagna', 'Svizzera', 'Germania', 'Cile', 'Australia', 'Canada', 'Altri paesi'], stRest: { c: (n) => (n === 1 ? 'Un altro della lista' : `Altri ${n} della lista`), p: (n) => (n === 1 ? 'Un’altra pagina' : `Altre ${n} pagine`) }, stTwoDays: '28 e 29 febbraio', stSameDay: 'La fine non può essere prima dell’inizio: le due date sono ora uguali. Cambia l’altra data.', stOpenAll: { c: (n) => `Vedi tutti i ${n} paesi`, p: (n) => `Vedi tutte le ${n} pagine` }, stFold: 'Mostra solo i primi', stOpen: 'Apri la pagina del sito',
      stSrc: ['Motori di ricerca (Google…)', 'Origine sconosciuta', 'Altri siti', 'Social'], stSrcSub: ['', 'Indirizzo digitato, preferiti, e-mail, messaggi', '', ''], stDev: ['Telefono', 'Computer', 'Tablet'],
      stPgG: ['Pagine principali', 'Storie', 'Banche dati'], stPg: ['Pagina iniziale', 'Archivio online', 'Scheda di una persona', 'Come cercare un antenato', 'Storie (elenco)', 'Attività', 'Il Centro', 'Organizzazione', 'Pubblicazioni', 'Trasparenza', 'Contatti', 'Adesione', 'Note legali'],
      stYears: 'Anno per anno', stYearsSub: 'Segue le tue scelte, tranne il periodo. Clicca su un anno per aprirlo.',
      stCsv: 'Scarica per Excel', stCsvDone: 'File scaricato, con le tue scelte: si apre con Excel.', stCsvAt: 'Scaricato il', stEvo: 'Variazione', stBefore: 'prima',
      stHow: 'Le parole usate qui', stHowSub: 'Per leggere bene i numeri', stHowList: [['Visita', 'un arrivo sul sito. Se una persona torna tre volte, sono tre visite: il numero di persone diverse non si può sapere.'], ['Pagina vista', 'una pagina aperta. In una visita se ne possono aprire più di una.'], ['Origine sconosciuta', 'il sito non può sapere da dove arriva la persona: indirizzo digitato, preferiti, e-mail o messaggio.'], ['Paese e dispositivo', 'sono stime.'], ['Oggi', 'non è compreso nei periodi, perché la giornata non è finita.'], ['Non si contano', 'i robot conosciuti e i membri collegati a quest’area.'], ['Vita privata', 'nessun cookie e nessun nome; l’indirizzo IP non viene conservato.']],
      log: 'Cronologia', logLead: 'Chi ha fatto che cosa, e quando. La cronologia si può leggere, ma nessuno può cambiarla o cancellarla.',
      logEmpty: 'Ancora nessuna modifica. Pubblica, modifica o elimina un contenuto: comparirà qui.', logNone: 'Nessun risultato.', logHere: 'Cronologia di questo contenuto', logAll: 'Vedi tutta la cronologia', logFilter: 'Tipo di azione', logBefore: 'prima', logAfter: 'dopo', logBlank: 'vuoto', logTr: 'Traduzioni',
      acts: { pub: 'ha pubblicato', upd: 'ha modificato', draft: 'ha creato la bozza', save: 'ha salvato senza pubblicare', drop: 'ha annullato le modifiche salvate di', del: 'ha eliminato', restore: 'ha ripristinato', kill: 'ha eliminato per sempre', invite: 'ha invitato', resend: 'ha inviato di nuovo l’invito a', pwd: 'ha inviato un link per la nuova password a', role: 'ha cambiato il ruolo di', off: 'ha tolto l’accesso a', back: 'ha ridato l’accesso a' },
      logTypes: { all: 'Tutto', pub: 'Pubblicazioni', upd: 'Modifiche', del: 'Eliminazioni', restore: 'Ripristini', acc: 'Accessi' },
      todo: 'Da completare', todoSub: 'Bozze e modifiche non ancora online',
      toastTr: 'Demo: qui le traduzioni non partono davvero.',
      toastHand: 'Ora puoi correggere la traduzione a mano.',
      loginTitle: 'Area riservata', loginLead: 'Per i membri del CISEI autorizzati a pubblicare sul sito.',
      email: 'E-mail', password: 'Password', loginBtn: 'Entra nella demo', forgot: 'Password dimenticata? Chiedi a un responsabile del CISEI.',
      demoLogin: 'Demo: non scrivere una vera password. Il pulsante ti fa entrare subito.',
      artTitle: 'Partirono a milioni.', artEm: 'Ogni nome è una storia.', artSub: 'La Commenda di San Giovanni di Prè a Genova, sede del CISEI.<br>Foto: Jensens, pubblico dominio',
      logout: 'Esci', account: 'Account demo',
      types: 'Tipo', crumbs: 'Ti trovi qui', publishedPl: 'Pubblicati', numPrefix: 'n.',
      rte: { bold: 'Grassetto', italic: 'Corsivo', link: 'Link', list: 'Elenco puntato' },
    },
    fr: {
      band: 'Démo : rien de ce que vous faites ici n’est enregistré ni envoyé.',
      reserved: 'Espace réservé', site: 'Voir le site', menu: 'Menu',
      gContent: 'Contenus', gCentre: 'Le Centre',
      dashboard: 'Tableau de bord', attivita: 'Activités', racconti: 'Récits', libri: 'Livres', lettere: 'Lettres d’information',
      equipe: 'Équipe', organizzazione: 'Organisation', trasparenza: 'Transparence',
      hello: 'Bonjour', helloEm: 'que publions-nous aujourd’hui ?',
      dashLead: 'D’ici, les membres autorisés ajoutent et modifient les contenus du site. Les traductions dans les autres langues se font toutes seules.',
      quick: 'Actions rapides', quickSub: 'Créer un nouveau contenu', newAtt: 'Nouvelle activité', newRac: 'Nouveau récit', newLib: 'Nouveau livre',
      latest: 'Dernières activités publiées', latestSub: 'Les cinq plus récentes', docsSub: 'En PDF', seeAll: 'Tout voir',
      quota: 'Traductions automatiques', quotaSub: 'Ce mois-ci, avec Microsoft Translator (offre gratuite)',
      quotaOf: 'sur 2 000 000 caractères', quotaHint: 'Cela suffit pour environ 100 textes par mois. Au-delà, les traductions reprennent le mois suivant, sans frais.',
      legendTitle: 'État des traductions', legendSub: 'Ce que veulent dire les couleurs',
      docs: 'Documents', 
      search: 'Rechercher…', all: 'Tous', title: 'Titre', colName: 'Nom', langs: 'Langues', state: 'État',
      published: 'Publié', draft: 'Brouillon', edit: 'Modifier', view: 'Ouvrir le PDF', 
      newItem: { attivita: 'Nouvelle activité', racconti: 'Nouveau récit', libri: 'Nouveau livre', lettere: 'Nouvelle lettre d’information', equipe: 'Nouvelle personne', organizzazione: 'Nouvelle personne ou institution', trasparenza: 'Nouveau document' },
      leads: {
        attivita: 'Expositions, présentations de livres, colloques et rencontres. Chaque activité apparaît sur la page « Activités » du site.',
        racconti: 'Récits et portraits de migrants. Chaque récit a sa propre page, créée automatiquement.',
        libri: 'Les livres publiés ou soutenus par le CISEI, sur la page « Publications ».',
        lettere: 'Les lettres d’information en PDF, sur la page « Publications ».',
        equipe: 'Les personnes qui travaillent au Centre, avec leur photo, sur la page « Le Centre ».',
        organizzazione: 'Assemblée, Conseil et Comité scientifique, sur la page « Organisation ».',
        trasparenza: 'Les documents liés aux obligations de transparence, sur la page « Transparence ».',
      },
      shown: 'sur', results: 'dans la liste',
      loading: 'Chargement de la page…',
      back: 'Retour à la liste', original: 'Original',
      fTitle: 'Titre', fSub: 'Sous-titre', fDate: 'Date', fType: 'Type', fText: 'Texte', fPhoto: 'Photo', fPdf: 'Document PDF', fVideo: 'Vidéo YouTube (lien)',
      fCover: 'Couverture', fAuthors: 'Auteurs, année', fLink: 'Lien (facultatif)', fNum: 'Numéro', fWhen: 'Mois et année', fName: 'Prénom et nom', fRole: 'Rôle',
      fBio: 'Courte présentation', fGroup: 'Groupe', fYear: 'Année ou description',
      dropImg: 'Choisissez une photo ou glissez-la ici', dropImgSub: 'JPG ou PNG, au moins 1200 pixels de large',
      dropPdf: 'Choisissez un PDF ou glissez-le ici', dropPdfSub: '10 Mo maximum',
      pdfStays: 'Le PDF reste dans sa langue : il n’est pas traduit. Sur le site, il apparaît avec la mention « PDF en italien ».',
      nameStays: 'Les noms propres ne se traduisent pas.',
      notTr: 'Pas traduit', 
      pub: 'Publication', status: 'État', updated: 'Dernière modification', today: 'aujourd’hui', fromSite: 'jamais',
      publish: 'Publier', update: 'Publier les modifications', saveDraft: 'Enregistrer comme brouillon', preview: 'Aperçu de la page',
      trTitle: 'Traductions', trSub: 'Décochez une langue pour ne pas la publier',
      visitor: 'Ce que voit le visiteur', visitorSub: 'Mention affichée sur le site, dans la langue du visiteur',
      noNotice: 'Aucune mention : la traduction a été vérifiée par une personne.',
      trPlaceholder: 'Ici apparaîtra le texte traduit automatiquement.',
      editByHand: 'Corriger à la main', retranslate: 'Retraduire', translateAnyway: 'Traduire dans cette langue',
      toastSaved: 'Publié, seulement dans cette démo : si vous rechargez la page, tout redevient comme avant.',
      toastDraft: 'Enregistré sans publier, seulement dans cette démo : si vous rechargez la page, tout redevient comme avant.',
      saveOnly: 'Enregistrer sans publier', seePage: 'Aperçu de la page', untitled: 'Sans titre',
      del: 'Supprimer', trash: 'Corbeille', undo: 'Annuler', cancel: 'Annuler',
      delThis: { attivita: 'Supprimer cette activité', racconti: 'Supprimer ce récit', libri: 'Supprimer ce livre', lettere: 'Supprimer cette lettre d’information', equipe: 'Supprimer cette personne', organizzazione: 'Supprimer de l’organisation', trasparenza: 'Supprimer ce document' },
      delAsk: (n) => `Supprimer « ${n} » ?`,
      delBody: 'Ce contenu n’apparaîtra plus sur le site, dans aucune langue. Il reste 30 jours dans la corbeille : en cas d’erreur, vous pouvez le restaurer.',
      delBodyDraft: 'C’est un brouillon : il n’a jamais été en ligne. Il reste 30 jours dans la corbeille.',
      delDone: (n) => `« ${n} » n’apparaît plus sur le site.`,
      delDoneDraft: (n) => `« ${n} » est dans la corbeille.`,
      trashLead: 'Les contenus supprimés ne sont plus sur le site. Ils restent ici 30 jours, puis s’effacent tout seuls.',
      trashEmpty: 'La corbeille est vide.', trashToday: 'Supprimé aujourd’hui',
      restore: 'Restaurer', restored: (n) => `« ${n} » a été restauré.`,
      kill: 'Supprimer définitivement', killAsk: (n) => `Supprimer définitivement « ${n} » ?`, killBody: 'On ne pourra plus le récupérer, même depuis la corbeille.', killed: 'Supprimé définitivement.',
      unsaved: 'Modifications non enregistrées', discard: 'Annuler les modifications',
      leaveAsk: 'Vous avez des modifications non enregistrées', leaveBody: 'Si vous quittez maintenant, ce que vous avez écrit sera perdu.', stay: 'Rester ici', leave: 'Quitter sans enregistrer', saveLeave: 'Enregistrer et quitter',
      pending: 'Des modifications sont enregistrées mais pas publiées', pendingBody: 'Le site montre encore la version précédente. Cliquez sur « Publier les modifications » pour les mettre en ligne.', pendingShort: 'modifications à publier', dropPending: 'Revenir à la version en ligne',
      needTitle: 'Écrivez au moins le titre ou le nom avant de publier.',
      swapImg: 'Changer la photo', clearImg: 'Enlever la photo', swapPdf: 'Changer le PDF', clearPdf: 'Enlever le PDF', badFile: 'Ce type de fichier ne convient pas ici.',
      sum: { all: '5 langues', some: (n) => `${n} langues sur 5`, only: 'Seulement en italien', wait: (n) => (n > 1 ? `${n} traductions en attente` : '1 traduction en attente'), next: 'À traduire', nextSub: 'à la publication', hand: 'traductions vérifiées', auto: 'traductions automatiques', autoN: (n) => (n > 1 ? `${n} traduites automatiquement` : '1 traduite automatiquement'), miss: 'sans : ' },
      pvTitle: 'Aperçu', pvClose: 'Fermer', pvDesk: 'Ordinateur', pvPhone: 'Téléphone', pvLang: 'Langue de l’aperçu', pvDevice: 'Écran',
      pvNow: 'La page du site, avec tous les changements faits ici.', pvItem: 'Voici le résultat sur le site : votre contenu est dans le cadre bleu.', pvStory: 'Voici la page du récit sur le site.', pvTr: 'La traduction automatique n’est pas active dans la démo : vous voyez encore le texte italien.', pvFail: 'L’aperçu ne peut pas s’afficher ici.',
      staleAsk: 'Vous avez changé le texte italien. Que faire des autres langues ?',
      staleBody: (n) => `Langues déjà traduites : ${n}. « Retraduire » les refait et efface les corrections à la main. « Garder les traductions » n’y touche pas : parfait si vous avez seulement corrigé une faute de frappe.`,
      staleKeep: 'Garder les traductions', staleRedo: 'Retraduire', back1: 'Annuler',
      updatedBy: 'Modifié par', at: 'à',
      gManage: 'Gestion', fShown: 'Date affichée sur le site', shownHint: 'Elle s’écrit toute seule. Pour une période, écrivez-la vous-même : « 2 maggio – 5 agosto 2017 ».', toastSame: 'Aucun changement à enregistrer.', toastRte: 'Démo : gras, italique, lien et liste arriveront avec la vraie version.',
      dropAsk: 'Revenir à la version en ligne ?', dropAskBody: 'Les modifications enregistrées et pas encore publiées de ce contenu seront perdues.',
      membri: 'Membres', mbLead: 'Qui peut entrer dans cet espace. Seuls les responsables voient cette page.',
      mbAdd: 'Ajouter un membre', mbAddSub: 'La personne recevra un e-mail avec un lien, valable 7 jours, pour choisir son mot de passe. Personne d’autre ne le verra.',
      mbName: 'Prénom et nom', mbMail: 'E-mail', mbRole: 'Rôle', mbSend: 'Envoyer l’invitation', mbEx: 'Personne d’exemple', mbYou: 'C’est vous', mbYouTip: 'Vous ne pouvez pas retirer votre propre accès.',
      mbRoles: { memb: 'Membre', resp: 'Responsable' }, mbRoleSub: { memb: 'Ajoute, modifie, publie et supprime les contenus.', resp: 'Comme un membre, et gère aussi les accès.' },
      mbSt: { on: 'Actif', inv: 'Invitation envoyée', off: 'Accès retiré' }, mbDemo: 'démo : aucun e-mail n’est envoyé',
      mbErrName: 'Écrivez le nom de la personne.', mbErrMail: 'Écrivez une adresse e-mail valide, par exemple nom@example.org.', mbErrDup: 'Cette adresse e-mail est déjà dans la liste.',
      mbInvited: (n) => `Invitation envoyée à ${n}`, mbResend: 'Renvoyer l’invitation', mbPwd: 'Nouveau mot de passe', mbPwdSent: (n) => `Lien pour un nouveau mot de passe envoyé à ${n}`,
      mbOff: 'Retirer l’accès', mbOffAsk: (n) => `Retirer l’accès à ${n} ?`, mbOffBody: 'Cette personne ne pourra plus entrer, dès maintenant. Les contenus qu’elle a publiés restent sur le site et son nom reste dans l’historique.', mbOffDone: (n) => `${n} ne peut plus entrer.`,
      mbBack: 'Redonner l’accès', mbBackDone: (n) => `${n} reçoit une nouvelle invitation`,
      mbRoleAsk: (n, r) => `${n} devient ${r} ?`, mbRoleDone: 'Rôle changé.', mbChange: 'Changer le rôle',
      mbNow: 'Personnes qui ont accès', mbNowSub: 'Un membre publie les contenus. Un responsable gère aussi les accès.', mbPast: 'Personnes qui n’ont plus accès', mbPastSub: 'Ces personnes ne peuvent plus entrer. Leur nom reste dans l’historique.',
      stats: 'Statistiques', stLead: 'Combien de visites reçoit le site, d’où elles viennent et ce qu’on y lit.',
      stBand: 'Chiffres d’exemple, inventés pour la démo : ce ne sont pas les vraies visites du site.',
      stDemo: 'Chiffres inventés pour la démo', stDemoBody: 'Les vrais commenceront quand le nouveau site sera en ligne.', stSeeEmpty: 'Voir la page sans exemples', stSeeDemo: 'Revenir aux exemples',
      stNone: 'Pas encore de chiffres', stNoneBody: 'On commence à compter le jour où le nouveau site est en ligne. Les premiers chiffres arrivent ici le lendemain.',
      stNow: 'En ce moment', stNowN: (n) => (n < 2 ? 'visiteur' : 'visiteurs'), stNowAt: (h) => `estimation à ${h}`, stToday: (n) => (n < 2 ? 'visite' : 'visites'), stTodaySub: 'sur tout le site, depuis minuit',
      stSet: 'Que voulez-vous voir ?', stSetSub: 'Choisissez ici : tous les chiffres en dessous suivent vos choix.', stMoreSet: 'Pays, page, appareil…', stReset: 'Tout remettre à zéro', stDrop: 'Enlever',
      stPeriod: 'Période', stPeriods: { d7: '7 jours', d30: '30 jours', m12: '12 mois' }, stYear: 'Année', stOngoing: 'en cours',
      stAllYear: (y) => `Toute l’année ${y}`, stFree: 'Choisir les dates', stFrom1: 'Du', stTo1: 'Au', stBadDate: (a, b) => `Choisissez une date entre le ${a} et le ${b}.`,
      stDims: { c: 'Pays', l: 'Langue', p: 'Page lue', s: 'Comment ils arrivent', d: 'Appareil' }, stAll: { c: 'Tous les pays', l: 'Toutes les langues', p: 'Toutes les pages', s: 'Tous les moyens', d: 'Tous les appareils' },
      stCmp: 'Comparer avec', stCmps: { prev: 'La période juste avant', year: 'La même période, un an avant', none: 'Ne pas comparer' },
      stOne: (a) => `Le ${a}`, stRange: (a, b) => `Du ${a} au ${b}`, stNoToday: 'sans aujourd’hui', stMonths: (a, b) => `${/^[aeiou]/.test(a) ? 'D’' : 'De '}${a} à ${b}`, stFullMonths: 'mois complets seulement',
      stMore: 'de plus', stLess: 'de moins', stEven: 'Presque autant', stFirst: 'Première année comptée', stNoCmp: 'Comparaison impossible : on ne comptait pas encore',
      stVsN: (n) => (n === 1 ? 'que la veille' : `que les ${n} jours d’avant`), stVsM12: 'que les 12 mois d’avant', stVsAgo: 'qu’à la même période un an avant', stVsSame: (y) => `qu’à la même date en ${y}`, stVsYear: (y) => `qu’en ${y}`,
      stLgCur: 'Période choisie', stLgN: (n) => (n === 1 ? 'La veille' : `Les ${n} jours d’avant`), stLgM12: 'Les 12 mois d’avant', stLgAgo: 'Un an avant',
      stVisits: 'Visites', stViews: 'Pages vues', stSearch: 'Recherches dans les archives', stVisitsN: (n) => (n < 2 ? 'visite' : 'visites'), stViewsN: (n) => (n < 2 ? 'page vue' : 'pages vues'), stSearchN: (n) => (n < 2 ? 'recherche' : 'recherches'),
      stDef: { n: 'Combien de fois quelqu’un est venu sur le site', v: 'Combien de pages ont été ouvertes pendant ces visites', r: 'Combien de fois on a cherché un nom dans les archives' },
      stBrief: 'En bref', stBriefSub: 'Les réponses aux questions les plus courantes. Cliquez pour voir le détail.', stQ: { c: 'D’où viennent les visiteurs ?', p: 'Que lisent-ils ?', s: 'Comment arrivent-ils ?', day: 'Quel est le jour le plus actif ?' },
      stThen: (x) => `puis ${x}`, stChosen: 'votre choix', stAvgOn: (n) => `visites en moyenne : ${n}`, stFew: 'Il y a peu de visites avec ces choix : les pourcentages donnent seulement une idée.',
      stZero: 'Aucune visite avec ces choix', stZeroBody: 'Enlevez-en un au-dessus, ou prenez une période plus longue.',
      stEx: 'Chiffres d’exemple', stChartT: 'Au fil du temps', stGr: { day: 'Par jour', week: 'Par semaine', month: 'Par mois' }, stGrLab: 'Regrouper', stShow: 'Afficher', stAvg: { day: (n) => `En moyenne ${n} par jour`, week: (n) => `En moyenne ${n} par semaine`, month: (n) => `En moyenne ${n} par mois` }, stMax: (n, d) => `maximum ${n}, ${d}`,
      stChart: 'graphique', stKeys: 'Flèches gauche et droite pour lire les valeurs. Les chiffres sont aussi dans le tableau ci-dessous.', stPart: { week: 'Rayé : semaine incomplète dans cette période.', month: 'Rayé : mois incomplet dans cette période.' }, stPartS: 'incomplet', stWeek: 'semaine', stWeekOne: (a) => `semaine du ${a}`,
      stTable: 'Voir les chiffres en tableau', stDate: 'Jour', stWeekCol: 'Semaine', stMonthCol: 'Mois', stTotal: 'Total',
      stLand: 'Pays', stPages: 'Pages les plus lues', stFrom: 'Comment ils arrivent sur le site', stLangs: 'Langues du site', stDevs: 'Appareils', stOfVisits: 'Part des visites, puis leur nombre', stOfViews: 'Part des pages vues, puis leur nombre', stShare: 'Part', stTap: 'cliquez sur une ligne pour ne compter qu’elle', stHint: 'Touchez une barre pour lire le nombre.', stStill: 'toute la page suit la ligne en bleu ; cliquez encore dessus pour l’enlever', stKeep: 'les autres lignes restent pour comparer',
      stLands: ['Italie', 'Argentine', 'Brésil', 'France', 'États-Unis', 'Uruguay', 'Espagne', 'Suisse', 'Allemagne', 'Chili', 'Australie', 'Canada', 'Autres pays'], stRest: { c: (n) => (n === 1 ? 'Un autre de la liste' : `Les ${n} autres de la liste`), p: (n) => (n === 1 ? 'Une autre page' : `Les ${n} autres pages`) }, stTwoDays: '28 et 29 février', stSameDay: 'La fin ne peut pas être avant le début : les deux dates sont maintenant les mêmes. Changez l’autre date.', stOpenAll: { c: (n) => `Voir les ${n} pays`, p: (n) => `Voir les ${n} pages` }, stFold: 'Montrer seulement les premiers', stOpen: 'Ouvrir la page du site',
      stSrc: ['Moteurs de recherche (Google…)', 'Origine inconnue', 'Autres sites', 'Réseaux sociaux'], stSrcSub: ['', 'Adresse tapée, favoris, e‑mail, messages', '', ''], stDev: ['Téléphone', 'Ordinateur', 'Tablette'],
      stPgG: ['Pages principales', 'Récits', 'Bases de données'], stPg: ['Page d’accueil', 'Archives en ligne', 'Fiche d’une personne', 'Comment rechercher un ancêtre', 'Récits (liste)', 'Activités', 'Le Centre', 'Organisation', 'Publications', 'Transparence', 'Contact', 'Adhésion', 'Mentions légales'],
      stYears: 'Année par année', stYearsSub: 'Suit vos choix, sauf la période. Cliquez sur une année pour l’ouvrir.',
      stCsv: 'Télécharger pour Excel', stCsvDone: 'Fichier téléchargé, avec vos choix : il s’ouvre avec Excel.', stCsvAt: 'Téléchargé le', stEvo: 'Évolution', stBefore: 'avant',
      stHow: 'Les mots utilisés ici', stHowSub: 'Pour bien lire les chiffres', stHowList: [['Visite', 'une arrivée sur le site. Si une personne revient trois fois, cela fait trois visites : on ne peut pas savoir le nombre de personnes différentes.'], ['Page vue', 'une page ouverte. On peut en ouvrir plusieurs pendant une visite.'], ['Origine inconnue', 'le site ne peut pas savoir d’où vient la personne : adresse tapée, favoris, e‑mail ou message.'], ['Pays et appareil', 'ce sont des estimations.'], ['Aujourd’hui', 'n’est pas compris dans les périodes, car la journée n’est pas finie.'], ['On ne compte pas', 'les robots connus ni les membres connectés à cet espace.'], ['Vie privée', 'aucun cookie et aucun nom ; l’adresse IP n’est pas conservée.']],
      log: 'Historique', logLead: 'Qui a fait quoi, et quand. On peut lire l’historique, mais personne ne peut le changer ni l’effacer.',
      logEmpty: 'Aucun changement pour l’instant. Publiez, modifiez ou supprimez un contenu : il apparaîtra ici.', logNone: 'Aucun résultat.', logHere: 'Historique de ce contenu', logAll: 'Voir tout l’historique', logFilter: 'Type d’action', logBefore: 'avant', logAfter: 'après', logBlank: 'vide', logTr: 'Traductions',
      acts: { pub: 'a publié', upd: 'a modifié', draft: 'a créé le brouillon', save: 'a enregistré sans publier', drop: 'a annulé les modifications enregistrées de', del: 'a supprimé', restore: 'a restauré', kill: 'a supprimé définitivement', invite: 'a invité', resend: 'a renvoyé l’invitation à', pwd: 'a envoyé un lien de nouveau mot de passe à', role: 'a changé le rôle de', off: 'a retiré l’accès à', back: 'a redonné l’accès à' },
      logTypes: { all: 'Tout', pub: 'Publications', upd: 'Modifications', del: 'Suppressions', restore: 'Restaurations', acc: 'Accès' },
      todo: 'À terminer', todoSub: 'Brouillons et modifications pas encore en ligne',
      toastTr: 'Démo : ici, les traductions ne sont pas vraiment lancées.',
      toastHand: 'Vous pouvez maintenant corriger la traduction à la main.',
      loginTitle: 'Espace réservé', loginLead: 'Pour les membres du CISEI autorisés à publier sur le site.',
      email: 'E-mail', password: 'Mot de passe', loginBtn: 'Entrer dans la démo', forgot: 'Mot de passe oublié ? Demandez à un responsable du CISEI.',
      demoLogin: 'Démo : n’écrivez pas de vrai mot de passe. Le bouton vous fait entrer directement.',
      artTitle: 'Ils sont partis par millions.', artEm: 'Chaque nom est une histoire.', artSub: 'La Commenda di San Giovanni di Prè à Gênes, siège du CISEI.<br>Photo : Jensens, domaine public',
      logout: 'Se déconnecter', account: 'Compte démo',
      types: 'Type', crumbs: 'Vous êtes ici', publishedPl: 'Publiés', numPrefix: 'n°',
      rte: { bold: 'Gras', italic: 'Italique', link: 'Lien', list: 'Liste à puces' },
    },
  };
  const t = (k) => T[ui][k] ?? T.it[k] ?? k;

  /* État d'une traduction : libellé court, explication, et texte vu par le visiteur. */
  const ST = {
    orig: { it: ['Originale', 'Testo scritto dal membro, in italiano.'], fr: ['Original', 'Texte écrit par le membre, en italien.'] },
    auto: { it: ['Tradotto automaticamente', 'Tradotto da Microsoft Translator. Un avviso lo dice al visitatore.'], fr: ['Traduit automatiquement', 'Traduit par Microsoft Translator. Une mention le dit au visiteur.'] },
    hand: { it: ['Controllato', 'Traduzione controllata o corretta da una persona. Nessun avviso sul sito.'], fr: ['Vérifié', 'Traduction vérifiée ou corrigée par une personne. Aucune mention sur le site.'] },
    wait: { it: ['In attesa', 'La traduzione non è ancora arrivata: il sito riprova da solo. Intanto il visitatore vede il testo italiano, con un avviso.'], fr: ['En attente', 'La traduction n’est pas encore arrivée : le site réessaie tout seul. En attendant, le visiteur voit le texte italien, avec une mention.'] },
    none: { it: ['Non pubblicato', 'Il visitatore vede il testo italiano, con l’avviso «Disponibile solo in italiano».'], fr: ['Non publié', 'Le visiteur voit le texte italien, avec la mention « Disponible seulement en italien ».'] },
    new: { it: ['Da tradurre', 'Sarà tradotto automaticamente quando pubblichi.'], fr: ['À traduire', 'Sera traduit automatiquement quand vous publierez.'] },
  };
  const stLabel = (s) => ST[s][ui][0];
  const stHelp = (s) => ST[s][ui][1];
  const stClass = (s) => (s === 'new' ? 'wait' : s);

  /* Mentions affichées aux visiteurs du site (dans leur langue). */
  const VIS = {
    auto: { fr: 'Traduit automatiquement de l’italien.', en: 'Automatically translated from Italian.', es: 'Traducido automáticamente del italiano.', pt: 'Traduzido automaticamente do italiano.' },
    orig: { fr: 'Voir l’original', en: 'See the original', es: 'Ver el original', pt: 'Ver o original' },
    only: { fr: 'Ce contenu n’est disponible qu’en italien.', en: 'This content is only available in Italian.', es: 'Este contenido solo está disponible en italiano.', pt: 'Este conteúdo só está disponível em italiano.' },
    soon: { fr: 'La traduction arrive bientôt.', en: 'A translation is on its way.', es: 'La traducción llegará pronto.', pt: 'A tradução chegará em breve.' },
    pdf: { fr: 'PDF en italien', en: 'PDF in Italian', es: 'PDF en italiano', pt: 'PDF em italiano' },
  };

  const LNAME = {
    it: { it: 'Italiano', fr: 'Francese', en: 'Inglese', es: 'Spagnolo', pt: 'Portoghese' },
    fr: { it: 'Italien', fr: 'Français', en: 'Anglais', es: 'Espagnol', pt: 'Portugais' },
  };
  const flag = (l) => `../img/drapeaux/${['en', 'es', 'pt'].includes(l) ? l + '-petit' : l}.svg`;
  const flagEl = (l) => `<span class="flag" style="background-image:url('${flag(l)}')" aria-hidden="true"></span>`;

  /* ---------- Icônes ---------- */
  const P = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    book: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5"/>',
    feather: '<path d="M20 4c-6 0-12 4-13 13l-3 3"/><path d="M7 17h7"/><path d="M10 13h7"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 010 6.8M18 14.8c1.8.7 3 2.4 3.5 5.2"/>',
    org: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
    doc: '<path d="M14 3H6a1 1 0 00-1 1v16a1 1 0 001 1h12a1 1 0 001-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3"/>',
    
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    chart: '<path d="M4 20h16"/><path d="M7 16v-4M12 16V6M17 16v-7"/>',
    slash: '<circle cx="12" cy="12" r="9"/><path d="M6 18L18 6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
    undo: '<path d="M4 9h10a5 5 0 010 10H9"/><path d="M8 5L4 9l4 4"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
    burger: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    out: '<path d="M15 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4"/><path d="M10 16l-4-4 4-4M6 12h10"/>',
    bold: '<path d="M7 5h6a3.5 3.5 0 010 7H7zM7 12h7a3.5 3.5 0 010 7H7z"/>',
    italic: '<path d="M10 5h8M6 19h8M14 5l-4 14"/>',
    link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
  };
  const icon = (n, cls = '') => `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true">${P[n]}</svg>`;
  const ST_ICON = { orig: 'pen', auto: 'globe', hand: 'check', wait: 'clock', none: 'slash', new: 'clock' };

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const site = (p) => (!p ? '' : /^(https?|blob):/.test(p) ? p : '../' + p);

  /* ---------- Rubriques ---------- */
  // Chaque champ : clé, libellé, type, traduit ou non.
  const SECTIONS = {
    attivita: {
      icon: 'cal', group: 'gContent', page: 'attivita.html',
      fields: [
        { k: 'title', l: 'fTitle', type: 'title', tr: true },
        { k: 'date', l: 'fDate', type: 'date', half: true },
        { k: 'when', l: 'fShown', type: 'text', tr: true, half: true, hint: 'shownHint' },
        { k: 'type', l: 'fType', type: 'text', tr: true },
        { k: 'text', l: 'fText', type: 'area', tr: true },
        { k: 'photo', l: 'fPhoto', type: 'image' },
        { k: 'pdf', l: 'fPdf', type: 'pdf' },
        { k: 'video', l: 'fVideo', type: 'url' },
      ],
      filter: 'type',
      row: (it) => ({ title: it.title, sub: it.type, info: it.when, doc: !!it.pdf }),
    },
    racconti: {
      icon: 'feather', group: 'gContent', page: 'storie.html',
      fields: [
        { k: 'title', l: 'fTitle', type: 'title', tr: true },
        { k: 'sub', l: 'fSub', type: 'text', tr: true },
        { k: 'text', l: 'fText', type: 'area', tr: true },
        { k: 'photo', l: 'fPhoto', type: 'image' },
        { k: 'pdf', l: 'fPdf', type: 'pdf' },
      ],
      row: (it) => ({ title: it.title, sub: it.sub, info: '' }),
    },
    libri: {
      icon: 'book', group: 'gContent', page: 'pubblicazioni.html',
      fields: [
        { k: 'title', l: 'fTitle', type: 'title', name: true },
        { k: 'sub', l: 'fSub', type: 'text', tr: true },
        { k: 'meta', l: 'fAuthors', type: 'text', tr: true },
        { k: 'cover', l: 'fCover', type: 'image' },
        { k: 'link', l: 'fLink', type: 'url' },
        { k: 'pdf', l: 'fPdf', type: 'pdf' },
      ],
      row: (it) => ({ title: it.title, sub: it.sub || it.meta, info: it.sub ? it.meta : '', cover: it.cover }),
    },
    lettere: {
      icon: 'mail', group: 'gContent', page: 'pubblicazioni.html',
      fields: [
        { k: 'num', l: 'fNum', type: 'text', half: true },
        { k: 'when', l: 'fWhen', type: 'text', tr: true, half: true },
        { k: 'title', l: 'fTitle', type: 'title', tr: true },
        { k: 'pdf', l: 'fPdf', type: 'pdf' },
      ],
      row: (it) => ({ title: it.title, sub: it.num ? `${t('numPrefix')} ${it.num}` : '', info: it.when, doc: 'all' }),
    },
    equipe: {
      icon: 'users', group: 'gCentre', page: 'centro.html', grid: true,
      fields: [
        { k: 'name', l: 'fName', type: 'title', name: true },
        { k: 'role', l: 'fRole', type: 'text', tr: true },
        { k: 'text', l: 'fBio', type: 'area', tr: true },
        { k: 'photo', l: 'fPhoto', type: 'image' },
      ],
      row: (it) => ({ title: it.name, sub: it.role, photo: it.photo }),
    },
    organizzazione: {
      icon: 'org', group: 'gCentre', page: 'organizzazione.html',
      fields: [
        { k: 'name', l: 'fName', type: 'title', name: true },
        { k: 'role', l: 'fRole', type: 'text', tr: true },
        { k: 'group', l: 'fGroup', type: 'select' },
      ],
      filter: 'group',
      row: (it) => ({ title: it.name, sub: it.role, info: it.group, initials: true }),
    },
    trasparenza: {
      icon: 'doc', group: 'gCentre', page: 'trasparenza.html',
      fields: [
        { k: 'title', l: 'fYear', type: 'title', tr: true },
        { k: 'pdf', l: 'fPdf', type: 'pdf' },
      ],
      row: (it) => ({ title: it.title, sub: it.meta, info: '', doc: 'all' }),
    },
  };

  /* Contenus : une entrée par élément, avec ses versions par langue et l'état de chaque traduction. */
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const store = {};
  for (const key of Object.keys(SECTIONS)) {
    const per = {};
    for (const l of LANGS) {
      if (key === 'organizzazione') {
        per[l] = D[l].organizzazione.flatMap((g) => g.items.map((p) => ({ name: p.name, role: p.role, group: g.sub ? `${g.group} · ${g.sub}` : g.group, gid: g.id })));
      } else per[l] = D[l][key];
    }
    store[key] = per.it.map((_, i) => {
      const v = Object.fromEntries(LANGS.map((l) => [l, { ...(per[l][i] || {}) }]));
      return { id: i, o: clone(v), v, tr: Object.fromEntries(TR.map((l) => [l, 'hand'])), state: 'pub', fresh: false, next: null, del: false };
    });
  }
  /* Une fiche : id · o = version du site actuel · v/tr = version publiée · next = modifications
     enregistrées mais pas publiées · state = 'pub' ou 'draft' · del = dans la corbeille. */
  const live = (k) => store[k].filter((r) => !r.del);
  const total = (k) => live(k).length;
  const find = (k, id) => store[k].find((r) => r.id === +id);
  const trashed = () => Object.keys(store).flatMap((sec) => store[sec].filter((r) => r.del && !r.gone).map((rec) => ({ sec, rec })));
  /* Dans les listes, un contenu se lit dans la langue de l'écran ; sans traduction, on garde l'italien. */
  const inUi = (sec, v) => {
    if (ui === 'it') return v.it;
    const out = { ...v.it };
    for (const f of SECTIONS[sec].fields) if (f.tr && v[ui][f.k]) out[f.k] = v[ui][f.k];
    if (sec === 'trasparenza' && v[ui].meta) out.meta = v[ui].meta;
    if (out.group) out.group = groupName(out.group);
    return out;
  };
  const groupName = (g) => store.organizzazione.find((r) => r.o && r.o.it.group === g)?.o[ui].group || g;
  const typeName = (x) => (ui === 'it' ? x : store.attivita.find((r) => r.v.it.type === x && r.v[ui].type)?.v[ui].type || x);
  const nameOf = (sec, v) => SECTIONS[sec].row(inUi(sec, v)).title || t('untitled');
  const fmtDate = (d, l) => (d ? new Date(d + 'T12:00').toLocaleDateString({ it: 'it-IT', fr: 'fr-FR', en: 'en-US', es: 'es-AR', pt: 'pt-BR' }[l], { day: 'numeric', month: 'long', year: 'numeric' }) : '');
  const groups = [...new Set(store.organizzazione.map((r) => r.v.it.group))];

  /* ---------- Routage ---------- */
  const route = () => {
    const h = location.hash.replace(/^#\/?/, '');
    const [a, b, c] = h.split('/');
    if (a === 'login') return { name: 'login' };
    if (a === 'cestino') return { name: 'trash' };
    if (a === 'cronologia') return { name: 'log' };
    if (a === 'statistiche') return { name: 'stats' };
    if (a === 'membri') return { name: 'membri' };
    if (a === 's' && SECTIONS[b]) {
      if (c === 'nuovo') return { name: 'edit', sec: b, idx: -1 };
      if (/^\d+$/.test(c || '') && find(b, c) && !find(b, c).del) return { name: 'edit', sec: b, idx: +c };
      return { name: 'list', sec: b };
    }
    return { name: 'dash' };
  };

  const root = document.getElementById('root');
  const band = document.getElementById('demo-band');

  /* ---------- Morceaux réutilisables ---------- */
  /* Toutes les cartes ont le même en-tête : titre, une phrase, un trait. `pad` = marge autour du contenu. */
  const card = (h, sub, body, { extra = '', cls = '', id = '', pad = false } = {}) => `<section class="card ${cls}"${id ? ` id="${id}"` : ''}><div class="card-head"><div><h2>${h}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${extra}</div>${pad ? `<div class="card-body">${body}</div>` : body}</section>`;
  /* Dans les listes : une phrase au lieu de cinq drapeaux. Le détail par langue est dans la fiche. */
  function langSum(tr) {
    const S = t('sum');
    const of = (s) => TR.filter((l) => tr[l] === s);
    const names = (a) => a.map((l) => LNAME[ui][l].toLowerCase()).join(', ');
    const [wait, next, none, auto] = ['wait', 'new', 'none', 'auto'].map(of);
    let c = 'hand', a = S.all, b = S.hand;
    if (wait.length) { c = 'wait'; a = S.wait(wait.length); b = names(wait); }
    else if (none.length === 4) { c = 'none'; a = S.only; b = ''; }
    else if (next.length) { c = 'wait'; a = S.next; b = S.nextSub; }
    else if (none.length) { c = 'none'; a = S.some(5 - none.length); b = S.miss + names(none); }
    else if (auto.length) { c = 'auto'; b = auto.length === 4 ? S.auto : S.autoN(auto.length); }
    return `<span class="ls s-${c}">${icon(ST_ICON[c])}<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span></span>`;
  }
  const statusEl = (r) => `<span class="status${r.state === 'draft' ? ' is-draft' : ''}"><span>${r.state === 'draft' ? t('draft') : t('published')}${r.next ? `<small>${t('pendingShort')}</small>` : ''}</span></span>`;
  const initials = (n) => n.split(/\s+/).filter((w) => /^[A-ZÀ-Ý]/.test(w)).slice(0, 2).map((w) => w[0]).join('');

  function shell(r, inner) {
    const cur = r.sec || r.name;
    const link = (key) => `<a href="#/s/${key}" ${cur === key ? 'aria-current="page"' : ''}>${icon(SECTIONS[key].icon)}<span>${t(key)}</span><span class="count">${total(key)}</span></a>`;
    const crumbs = r.name === 'dash'
      ? `<b>${t('dashboard')}</b>`
      : ['trash', 'log', 'stats', 'membri'].includes(r.name) ? `<a href="#/">${t('dashboard')}</a><span class="sep">/</span><b>${t(r.name)}</b>`
      : r.name === 'list'
        ? `<a href="#/">${t('dashboard')}</a><span class="sep">/</span><b>${t(r.sec)}</b>`
        : `<a href="#/">${t('dashboard')}</a><span class="sep">/</span><a href="#/s/${r.sec}">${t(r.sec)}</a><span class="sep">/</span><b>${r.idx < 0 ? t('newItem')[r.sec] : esc(nameOf(r.sec, find(r.sec, r.idx).v))}</b>`;
    return `
<div class="app${navOpen ? ' nav-open' : ''}">
  <aside class="side" id="side" aria-label="${t('menu')}">
    <a class="brand" href="#/"><img src="../img/logo-cisei.svg" alt=""><span><b>CISEI</b><small>${t('reserved')}</small></span></a>
    <nav class="nav">
      <a href="#/" ${cur === 'dash' ? 'aria-current="page"' : ''}>${icon('home')}<span>${t('dashboard')}</span></a>
      <a href="#/statistiche" ${cur === 'stats' ? 'aria-current="page"' : ''}>${icon('chart')}<span>${t('stats')}</span></a>
      <p class="nav-group">${t('gContent')}</p>${['attivita', 'racconti', 'libri', 'lettere'].map(link).join('')}
      <p class="nav-group">${t('gCentre')}</p>${['equipe', 'organizzazione', 'trasparenza'].map(link).join('')}
      <p class="nav-group">${t('gManage')}</p>
      <a href="#/membri" ${cur === 'membri' ? 'aria-current="page"' : ''}>${icon('users')}<span>${t('membri')}</span><span class="count">${members.filter((m) => m.st !== 'off').length}</span></a>
      <a href="#/cronologia" ${cur === 'log' ? 'aria-current="page"' : ''}>${icon('clock')}<span>${t('log')}</span></a>
      <a href="#/cestino" ${cur === 'trash' ? 'aria-current="page"' : ''}>${icon('trash')}<span>${t('trash')}</span><span class="count">${trashed().length}</span></a>
    </nav>
  </aside>
  <div class="scrim" data-act="close-nav"></div>
  <div class="main">
    <header class="top">
      <button class="burger" type="button" data-act="open-nav" aria-label="${t('menu')}" aria-expanded="${navOpen}" aria-controls="side">${icon('burger')}</button>
      <nav class="crumbs" aria-label="${t('crumbs')}">${crumbs}</nav>
      <div class="top-right">
        ${langSeg()}
        <a class="btn-ghost" href="../${ui === 'fr' ? 'fr/' : ''}index.html" target="_blank" rel="noopener" aria-label="${t('site')}">${icon('ext')}<span class="lbl">${t('site')}</span></a>
        <span class="me"><span class="avatar" aria-hidden="true">${icon('users')}</span>${t('account')}</span>
        <a class="btn-ghost is-icon" href="#/login" title="${t('logout')}" aria-label="${t('logout')}">${icon('out')}</a>
      </div>
    </header>
    <main class="content view" id="main" tabindex="-1">${inner}</main>
  </div>
</div>`;
  }

  const langSeg = () => `<div class="seg" role="group" aria-label="Lingua / Langue">${['it', 'fr'].map((l) => `<button type="button" data-ui="${l}" aria-pressed="${ui === l}">${flagEl(l)}${l.toUpperCase()}</button>`).join('')}</div>`;

  /* ---------- Tableau de bord ---------- */
  function viewDash() {
    const stat = (key, ic, v, s, lab = t(key)) => `<a class="card stat is-row" href="#/s/${key}"><span class="ic">${icon(ic)}</span><span class="v">${v}</span><span class="tx"><b>${lab}</b><small>${s}</small></span></a>`;
    const li = (sec, r, sub) => `<li><span class="ic">${icon(SECTIONS[sec].icon)}</span><a class="t" href="#/s/${sec}/${r.id}"><b>${esc(nameOf(sec, (r.next || r).v))}</b><small>${esc(sub)}</small></a>${r.next || r.state === 'draft' ? statusEl(r) : langSum(r.tr)}</li>`;
    const pub = live('attivita').filter((r) => r.state === 'pub').sort((a, b) => (b.v.it.date || '').localeCompare(a.v.it.date || ''));
    const latest = pub.slice(0, 5).map((r) => li('attivita', r, [inUi('attivita', r.v).when, inUi('attivita', r.v).type].filter(Boolean).join(' · '))).join('');
    const years = pub.map((r) => (r.v.it.date || '').slice(0, 4)).filter(Boolean);
    const todo = Object.keys(SECTIONS).flatMap((sec) => live(sec).filter((r) => r.next || r.state === 'draft').map((r) => li(sec, r, t(sec)))).join('');
    const legend = ['orig', 'auto', 'hand', 'wait', 'none'].map((s) => `<li><span class="lp s-${s}">${icon(ST_ICON[s])}${s === 'orig' ? 'IT' : 'FR'}</span><span><b>${stLabel(s)}</b>. ${stHelp(s)}</span></li>`).join('');
    const now = new Date().toLocaleDateString(ui === 'fr' ? 'fr-FR' : 'it-IT', { weekday: 'long', day: 'numeric', month: 'long' });
    return `
<div class="page-head"><div><p class="eyebrow">${esc(now)}</p><h1>${t('hello')}, <em>${t('helloEm')}</em></h1><p class="lead">${t('dashLead')}</p></div></div>
<div class="stats">
  ${stat('attivita', 'cal', total('attivita'), years.length ? `${years.at(-1)} – ${years[0]}` : '')}
  ${stat('racconti', 'feather', live('racconti').filter((r) => r.state === 'pub').length, t('publishedPl'))}
  ${stat('libri', 'book', total('libri'), '2005 – 2018')}
  ${stat('lettere', 'mail', total('lettere') + total('trasparenza'), t('docsSub'), t('docs'))}
</div>
<div class="dash">
  ${todo ? card(t('todo'), t('todoSub'), `<ul class="feed">${todo}</ul>`, { cls: 'is-wide' }) : ''}
  ${card(t('quick'), t('quickSub'), `<div class="quick">
        <a href="#/s/attivita/nuovo"><span>+</span>${t('newAtt')}</a>
        <a href="#/s/racconti/nuovo"><span>+</span>${t('newRac')}</a>
        <a href="#/s/libri/nuovo"><span>+</span>${t('newLib')}</a>
      </div>`, { cls: 'is-band' })}
  ${card(t('latest'), t('latestSub'), `<ul class="feed">${latest}</ul>`, { extra: `<a class="btn btn-text" href="#/s/attivita">${t('seeAll')}</a>` })}
  ${card(t('legendTitle'), t('legendSub'), `<ul class="legend">${legend}</ul>`, { pad: true })}
  ${card(t('quota'), t('quotaSub'), `<div class="num"><b>0</b><span>${t('quotaOf')}</span></div><div class="bar"><i style="width:0%"></i></div><p class="muted small">${t('quotaHint')}</p>`, { cls: 'quota-big is-band', pad: true })}
</div>`;
  }

  /* ---------- Listes ---------- */
  const listState = { q: '', f: '' };
  function viewList(sec) {
    const S = SECTIONS[sec];
    const head = `<div class="page-head"><div><p class="eyebrow">${t(S.group)}</p><h1>${t(sec)}</h1><p class="lead">${t('leads')[sec]}</p></div><div class="head-actions"><button class="btn btn-line" type="button" data-act="page">${icon('eye')}${t('seePage')}</button><a class="btn btn-primary" href="#/s/${sec}/nuovo">${icon('plus')}${t('newItem')[sec]}</a></div></div>`;
    if (S.grid) {
      const cards = live(sec).map((it) => {
        const r = S.row(inUi(sec, (it.next || it).v));
        const ph = r.photo ? `style="background-image:url('${esc(encodeURI(site(r.photo)))}')"` : '';
        const nm = esc(r.title || t('untitled'));
        return `<div class="person"><a class="ph" href="#/s/${sec}/${it.id}" tabindex="-1" aria-hidden="true" ${ph}>${r.photo ? '' : esc(initials(r.title || ''))}</a>
          <div class="bd"><a class="person-link" href="#/s/${sec}/${it.id}"><b>${nm}</b><small>${esc(r.sub)}</small></a>${it.next || it.state === 'draft' ? statusEl(it) : langSum(it.tr)}</div>
          <div class="person-foot"><a class="btn btn-text" href="#/s/${sec}/${it.id}" aria-label="${t('edit')} ${nm}">${icon('pen')}${t('edit')}</a><button class="btn btn-text is-danger" type="button" data-act="del" data-id="${it.id}" aria-label="${t('del')} ${nm}">${icon('trash')}${t('del')}</button></div></div>`;
      }).join('');
      return head + `<section class="card"><div class="people">${cards}<a class="person is-add" href="#/s/${sec}/nuovo"><span>+</span>${t('newItem')[sec]}</a></div></section>`;
    }
    const values = S.filter ? [...new Set(live(sec).map((it) => (it.next || it).v.it[S.filter]).filter(Boolean))] : [];
    if (S.filter === 'group') values.sort((a, b) => groups.indexOf(a) - groups.indexOf(b)); // même ordre que sur le site
    const chips = values.length ? `<div class="chips" role="group" aria-label="${t(S.filter === 'group' ? 'fGroup' : 'types')}">${['', ...values].map((v) => `<button type="button" class="chip" data-filter="${esc(v)}" aria-pressed="${listState.f === v}">${esc(v ? (S.filter === 'group' ? groupName : typeName)(v) : t('all'))}</button>`).join('')}</div>` : '';
    return head + `
<section class="card">
  <div class="toolbar"><label class="search">${icon('search')}<span class="sr-only">${t('search')}</span><input type="search" id="q" placeholder="${t('search')}" value="${esc(listState.q)}"></label>${chips}</div>
  <table><thead><tr><th>${t(sec === 'organizzazione' ? 'colName' : 'title')}</th><th>${t('langs')}</th><th>${t('state')}</th><th class="col-actions"><span class="sr-only">${t('edit')}</span></th></tr></thead>
  <tbody id="rows">${rows(sec)}</tbody></table>
  <div class="table-foot" id="foot"></div>
</section>`;
  }

  function rows(sec) {
    const S = SECTIONS[sec];
    const q = listState.q.trim().toLowerCase();
    let n = 0;
    const all = live(sec);
    if (sec === 'attivita') all.sort((a, b) => (b.v.it.date || '').localeCompare(a.v.it.date || ''));
    const html = all.map((it) => {
      const r = S.row(inUi(sec, (it.next || it).v));
      const nm = esc(r.title || t('untitled'));
      if (S.filter && listState.f && (it.next || it).v.it[S.filter] !== listState.f) return '';
      const o = S.row((it.next || it).v.it); // on cherche aussi dans l'original italien
      if (q && !(`${r.title} ${r.sub} ${r.info} ${o.title} ${o.sub} ${o.info}`.toLowerCase().includes(q))) return '';
      n++;
      // Une vignette sur toutes les lignes de la liste, ou sur aucune : les titres restent alignés.
      const thumb = sec === 'libri' ? `<span class="thumb is-book"${r.cover ? ` style="background-image:url('${esc(encodeURI(site(r.cover)))}')"` : ''}>${r.cover ? '' : icon('book')}</span>`
        : r.doc === 'all' ? '<span class="thumb is-doc">PDF</span>'
          : r.initials ? `<span class="avatar" aria-hidden="true">${esc(initials(r.title || ''))}</span>` : '';
      return `<tr>
        <td><a class="row-title" href="#/s/${sec}/${it.id}">${thumb}<span><b>${nm}${r.doc === true ? ' <span class="tag-pdf">PDF</span>' : ''}</b>${r.sub || r.info ? `<small>${esc([r.sub, r.info].filter(Boolean).join(' · '))}</small>` : ''}</span></a></td>
        <td>${langSum((it.next || it).tr)}</td>
        <td>${statusEl(it)}</td>
        <td class="col-actions"><a class="icon-btn" href="#/s/${sec}/${it.id}" title="${t('edit')}" aria-label="${t('edit')} ${nm}">${icon('pen')}<span class="lbl">${t('edit')}</span></a><button class="icon-btn is-danger" type="button" data-act="del" data-id="${it.id}" title="${t('del')}" aria-label="${t('del')} ${nm}">${icon('trash')}<span class="lbl">${t('del')}</span></button></td>
      </tr>`;
    }).join('');
    rows.count = n;
    if (!n) return `<tr><td colspan="4"><p class="empty">${icon('search')}${t('logNone')}</p></td></tr>`;
    return html;
  }

  /* ---------- Corbeille ---------- */
  function viewTrash() {
    const items = trashed();
    const li = items.map(({ sec, rec }) => {
      const nm = esc(nameOf(sec, rec.v));
      const k = `data-sec="${sec}" data-id="${rec.id}"`;
      return `<li><span class="ic">${icon(SECTIONS[sec].icon)}</span><span class="t"><b>${nm}</b><small>${t(sec)} · ${t('trashToday')} ${t('at')} ${hour(rec.delBy)} · ${esc(whoOf(rec.delBy))}</small></span><span class="trash-actions"><button class="btn btn-line" type="button" data-act="restore" ${k} aria-label="${t('restore')} ${nm}">${icon('undo')}${t('restore')}</button><button class="btn btn-text is-danger" type="button" data-act="kill" ${k} aria-label="${t('kill')} ${nm}">${t('kill')}</button></span></li>`;
    }).join('');
    return `<div class="page-head"><div><h1>${t('trash')}</h1><p class="lead">${t('trashLead')}</p></div></div>
<section class="card">${li ? `<ul class="feed trash-list">${li}</ul>` : `<p class="empty">${icon('trash')}${t('trashEmpty')}</p>`}</section>`;
  }

  /* ---------- Historique : qui a fait quoi, quand ---------- */
  const journal = []; // du plus récent au plus ancien ; on ajoute, on ne modifie jamais
  const logState = { f: 'all' };
  const LOG_TYPE = { pub: 'pub', upd: 'upd', draft: 'upd', save: 'upd', drop: 'upd', del: 'del', kill: 'del', restore: 'restore', invite: 'acc', resend: 'acc', pwd: 'acc', role: 'acc', off: 'acc', back: 'acc' };
  const LOG_ICON = { pub: 'check', upd: 'pen', draft: 'pen', save: 'pen', drop: 'undo', del: 'trash', kill: 'trash', restore: 'undo', invite: 'users', resend: 'mail', pwd: 'mail', role: 'users', off: 'slash', back: 'users' };
  const stamp = () => ({ who: 'demo', at: new Date() });
  const whoOf = (_mark) => t('account'); // la vraie version affichera le nom du membre connecté
  const hour = (mark) => mark.at.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  function note(act, sec, rec, name, what = null) {
    const mark = stamp();
    journal.unshift({ act, sec, id: rec.id, name, what, ...mark });
    return mark;
  }
  /* Ce qui a changé entre deux versions : champs italiens (avant → après) et langues touchées. */
  function changes(sec, old, cur) {
    const F = SECTIONS[sec].fields;
    const differ = (l, k) => (old.v[l][k] || '') !== (cur.v[l][k] || '');
    const fields = F.filter((f) => differ('it', f.k)).map((f) => ({ l: f.l, ...(['image', 'pdf', 'area'].includes(f.type) ? {} : { a: old.v.it[f.k] || '', b: cur.v.it[f.k] || '' }) }));
    const langs = TR.filter((l) => old.tr[l] !== cur.tr[l] || F.some((f) => f.tr && differ(l, f.k)));
    return { fields, langs };
  }
  const isEmpty = (w) => !w.fields.length && !w.langs.length;
  function whatHtml(w) {
    if (!w || isEmpty(w)) return '';
    const val = (x, lab) => `<span class="sr-only">${lab} </span>${x ? esc(x) : `<i>${t('logBlank')}</i>`}`;
    const fs = w.fields.map((f) => (f.roles ? { l: f.l, ...(f.roles[1] ? { a: t('mbRoles')[f.roles[0]] } : {}), b: t('mbRoles')[f.roles.at(-1)] } : f.l === 'fGroup' ? { ...f, a: groupName(f.a), b: groupName(f.b) } : f)); // le rôle suit la langue de l'écran
    const rows = fs.map((f) => `<li><b>${t(f.l)}</b>${'a' in f ? ` <del>${val(f.a, t('logBefore'))}</del> <span aria-hidden="true">→</span> <ins>${val(f.b, t('logAfter'))}</ins>` : f.b ? ` <ins>${esc(f.b)}</ins>` : ''}</li>`);
    if (w.langs.length) rows.push(`<li><b>${t('logTr')}</b> ${w.langs.map((l) => LNAME[ui][l].toLowerCase()).join(', ')}</li>`);
    return `<ul class="log-what">${rows.join('')}</ul>`;
  }
  function viewLog() {
    const list = journal.filter((e) => logState.f === 'all' || LOG_TYPE[e.act] === logState.f);
    const chips = `<div class="toolbar"><div class="chips" role="group" aria-label="${t('logFilter')}">${Object.entries(t('logTypes')).map(([k, lab]) => `<button type="button" class="chip" data-logf="${k}" aria-pressed="${logState.f === k}">${lab}</button>`).join('')}</div></div>`;
    const day = (e) => e.at.toLocaleDateString(ui === 'fr' ? 'fr-FR' : 'it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    let last = '';
    const html = list.map((e) => {
      const rec = e.sec === 'membri' ? null : find(e.sec, e.id);
      const name = rec ? nameOf(e.sec, (rec.next || rec).v) : e.name;
      const nm = e.sec === 'membri' ? `<a href="#/membri">${esc(memberName(member(e.id)))}</a>` : rec && !rec.del ? `<a href="#/s/${e.sec}/${e.id}">${esc(name)}</a>` : `<b>${esc(name)}</b>`;
      const head = day(e) === last ? '' : `<li class="log-day">${last = day(e)}</li>`;
      return `${head}<li class="log-row"><span class="ic is-${LOG_TYPE[e.act]}">${icon(LOG_ICON[e.act])}</span><div class="log-main"><p><span class="who">${esc(whoOf(e))}</span> ${t('acts')[e.act]} ${nm}</p><small>${t(e.sec)}</small>${whatHtml(e.what)}</div><time datetime="${e.at.toISOString()}">${hour(e)}</time></li>`;
    }).join('');
    const body = html ? `<ol class="log">${html}</ol>` : `<p class="empty">${icon('clock')}${t(journal.length ? 'logNone' : 'logEmpty')}</p>`;
    return `<div class="page-head"><div><h1>${t('log')}</h1><p class="lead">${t('logLead')}</p></div></div><section class="card">${journal.length ? chips : ''}${body}</section>`;
  }
  /* Les dernières actions sur une fiche, dans la colonne de droite. */
  function logCard(sec, rec) {
    const mine = rec ? journal.filter((e) => e.sec === sec && e.id === rec.id) : [];
    if (!mine.length) return '';
    return card(t('logHere'), '', `<ol class="log-mini">${mine.slice(0, 4).map((e) => `<li><b>${t('acts')[e.act].replace(/ (di|de)$/, '')}</b><small>${t('today')} ${t('at')} ${hour(e)} · ${esc(whoOf(e))}</small></li>`).join('')}</ol><a class="btn btn-text" href="#/cronologia">${t('logAll')}</a>`, { pad: true });
  }

  /* ---------- Membres (page réservée aux responsables) ----------
     Personnes d'exemple : l'association choisira les vraies. Un accès retiré garde sa ligne,
     pour que l'historique reste lisible. */
  const members = [
    { id: 0, name: '', mail: '', role: 'resp', st: 'on', me: true },
    { id: 1, name: '', mail: 'esempio1@example.org', role: 'memb', st: 'on' },
    { id: 2, name: '', mail: 'esempio2@example.org', role: 'memb', st: 'inv' },
  ];
  const memberName = (m) => m.name || (m.me ? t('account') : `${t('mbEx')} ${m.id}`);
  const mbForm = { open: false, name: '', mail: '', role: 'memb' };
  const member = (id) => members.find((m) => m.id === +id);
  function viewMembers() {
    const row = (m) => {
      const nm = esc(memberName(m));
      const btn = (act, lab, ic, cls = '') => `<button type="button" class="btn btn-text ${cls}" data-act="${act}" data-id="${m.id}" aria-label="${lab}${colon()}${nm}">${icon(ic)}${lab}</button>`;
      const role = m.me || m.st === 'off' ? `<span class="mb-role">${t('mbRoles')[m.role]}</span>`
        : `<select class="select" data-mbrole="${m.id}" aria-label="${t('mbChange')}${colon()}${nm}">${['memb', 'resp'].map((k) => `<option value="${k}" ${m.role === k ? 'selected' : ''}>${t('mbRoles')[k]}</option>`).join('')}</select>`;
      const acts = m.me ? `<small class="mb-you">${t('mbYouTip')}</small>`
        : m.st === 'off' ? btn('mb-back', t('mbBack'), 'undo')
          : (m.st === 'inv' ? btn('mb-resend', t('mbResend'), 'mail') : btn('mb-pwd', t('mbPwd'), 'mail')) + btn('mb-off', t('mbOff'), 'slash', 'is-danger');
      return `<li class="mb-row${m.st === 'off' ? ' is-off' : ''}"><span class="avatar" aria-hidden="true">${m.me || !m.name ? icon('users') : esc(initials(m.name))}</span>
<div class="mb-who"><b>${nm}</b>${m.me ? ` <span class="mb-tag">${t('mbYou')}</span>` : ''}<small>${esc(m.mail)}</small></div>
<span class="status is-${m.st}">${t('mbSt')[m.st]}</span><div class="mb-r">${role}</div><div class="mb-acts">${acts}</div></li>`;
    };
    const on = members.filter((m) => m.st !== 'off'); const off = members.filter((m) => m.st === 'off');
    const list = (h, sub, items) => card(h, sub, `<ul class="mb"><li class="mb-row mb-top" aria-hidden="true"><b>${t('mbName')}</b><b>${t('state')}</b><b>${t('mbRole')}</b></li>${items.map(row).join('')}</ul>`);
    const field = (id, lab, type) => `<div class="field"><label for="${id}">${lab}</label><input class="input" id="${id}" type="${type}" value="${esc(mbForm[id.slice(3)])}" autocomplete="off" aria-describedby="${id}-e"><span class="mb-err" id="${id}-e" role="alert"></span></div>`;
    const form = !mbForm.open ? '' : card(t('mbAdd'), t('mbAddSub'), `<form id="mb-form" novalidate><div class="mb-two">${field('mb-name', t('mbName'), 'text')}${field('mb-mail', t('mbMail'), 'email')}</div>
<fieldset class="mb-roles"><legend>${t('mbRole')}</legend>${['memb', 'resp'].map((k) => `<label><input type="radio" name="mb-role" value="${k}" ${k === mbForm.role ? 'checked' : ''}><span><b>${t('mbRoles')[k]}</b><small>${t('mbRoleSub')[k]}</small></span></label>`).join('')}</fieldset>
<div class="mb-send"><button class="btn btn-primary" type="submit">${icon('mail')}${t('mbSend')}</button><button class="btn btn-line" type="button" data-act="mb-close">${t('cancel')}</button></div></form>`, { pad: true });
    return `<div class="page-head"><div><h1>${t('membri')}</h1><p class="lead">${t('mbLead')}</p></div>${mbForm.open ? '' : `<button class="btn btn-primary" type="button" data-act="mb-open">${icon('plus')}${t('mbAdd')}</button>`}</div>
<div class="mb-page">${form}${list(t('mbNow'), t('mbNowSub'), on)}${off.length ? list(t('mbPast'), t('mbPastSub'), off) : ''}</div>`;
  }
  const demoSent = (msg) => toast(`${msg} (${t('mbDemo')}).`);
  function addMember() {
    const val = (id) => document.getElementById(id).value.trim();
    const name = val('mb-name'); const mail = val('mb-mail').toLowerCase();
    const errs = {
      'mb-name': name ? '' : t('mbErrName'),
      'mb-mail': !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail) ? t('mbErrMail') : members.some((m) => m.mail === mail) ? t('mbErrDup') : '',
    };
    Object.entries(errs).forEach(([id, msg]) => {
      const inp = document.getElementById(id);
      inp.classList.toggle('is-bad', !!msg); inp.setAttribute('aria-invalid', String(!!msg));
      document.getElementById(`${id}-e`).textContent = msg;
    });
    const bad = Object.keys(errs).find((id) => errs[id]);
    if (bad) { document.getElementById(bad).focus(); return; }
    const role = document.querySelector('[name="mb-role"]:checked').value;
    const m = { id: Math.max(...members.map((x) => x.id)) + 1, name, mail, role, st: 'inv' };
    members.push(m); Object.assign(mbForm, { open: false, name: '', mail: '', role: 'memb' });
    note('invite', 'membri', m, name, { fields: [{ l: 'mbRole', roles: [role] }], langs: [] });
    render(); demoSent(t('mbInvited')(name));
  }
  function memberAct(act, m) {
    const nm = memberName(m);
    if (act === 'mb-resend') { note('resend', 'membri', m, nm); render(); demoSent(t('mbInvited')(nm)); }
    if (act === 'mb-pwd') { note('pwd', 'membri', m, nm); render(); demoSent(t('mbPwdSent')(nm)); }
    if (act === 'mb-back') { m.st = 'inv'; note('back', 'membri', m, nm); render(); demoSent(t('mbBackDone')(nm)); }
    if (act === 'mb-off') {
      const was = m.st;
      ask(t('mbOffAsk')(nm), t('mbOffBody'), [[t('cancel'), 'btn-line'], [t('mbOff'), 'btn-danger', () => {
        m.st = 'off'; note('off', 'membri', m, nm); render();
        toast(t('mbOffDone')(nm), [[t('undo'), () => { m.st = was; note('back', 'membri', m, nm); render(); }]]);
      }]]);
    }
  }
  function changeRole(sel) {
    const m = member(sel.dataset.mbrole); const to = sel.value;
    sel.value = m.role; // ne change vraiment qu'après confirmation
    const R = t('mbRoles');
    ask(t('mbRoleAsk')(memberName(m), R[to].toLowerCase()), t('mbRoleSub')[to], [[t('cancel'), 'btn-line'], [t('mbChange'), 'btn-primary', () => {
      note('role', 'membri', m, memberName(m), { fields: [{ l: 'mbRole', roles: [m.role, to] }], langs: [] });
      m.role = to; render(); toast(t('mbRoleDone'));
    }]]);
  }
  document.addEventListener('submit', (e) => { if (e.target.id === 'mb-form') { e.preventDefault(); addMember(); } });
  document.addEventListener('change', (e) => { if (e.target.dataset?.mbrole) changeRole(e.target); });
  document.addEventListener('input', (e) => { const k = /^mb-(name|mail)$/.exec(e.target.id)?.[1] || (e.target.name === 'mb-role' && 'role'); if (k) mbForm[k] = e.target.value; });

  /* ---------- Statistiques ----------
     Chiffres SIMULÉS : la vraie version lira le compteur du site (sans cookie ni adresse IP).
     Une seule source : une liste de visites, chacune avec son jour, son pays, sa langue, sa provenance,
     son appareil et ses pages. Tous les chiffres de la page, du tableau et du fichier Excel sont comptés
     dans cette liste : ils ne peuvent pas se contredire, quels que soient les choix. */
  const DIMS = ['c', 'l', 'p', 's', 'd']; // pays, langue, page, provenance, appareil
  const statStart = () => ({ p: 'd30', from: '', to: '', f: {}, cmp: 'prev', m: 'n', g: '', open: {}, err: '', table: false, auto: false });
  const statState = { ...statStart(), empty: false, more: false };
  const loc = () => (ui === 'fr' ? 'fr-FR' : 'it-IT');
  const num = (n) => n.toLocaleString(loc(), { useGrouping: 'always' });
  const colon = () => (ui === 'fr' ? '\u00a0: ' : ': ');
  const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  const low = (x) => x.charAt(0).toLowerCase() + x.slice(1);
  const noise = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const dayKey = (d) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);

  /* Les pages du site, dans l'ordre des noms de stPg ; puis les récits et les bases de données. */
  const PG_MAIN = ['index', 'ricerca', 'scheda', 'guida', 'storie', 'attivita', 'centro', 'organizzazione', 'pubblicazioni', 'trasparenza', 'contatti', 'adesione', 'note-legali'];
  const PG_DB = [['cantone', 'Da Isola del Cantone al mondo'], ['cile', 'Italiani in Cile'], ['circolari', 'Notizie di italiani dal mondo: nascite, matrimoni ed eredità'], ['galliera', 'Italiani d’Argentina nell’album del Duca di Galliera'], ['nicaragua', 'Presenze italiane in Nicaragua'], ['rio', 'Passaggi da Rio de Janeiro']];
  const stories = store.racconti.filter((r) => r.o);
  const PAGES = [...PG_MAIN, ...stories.map((r) => r.o.it.href.replace('.html', '')), ...PG_DB.map(([k]) => `banca-dati-${k}`)];
  const PG_AT = [0, PG_MAIN.length, PG_MAIN.length + stories.length, PAGES.length];
  const PG_W = [30, 26, 12, 13, 10, 8, 7, 3, 5, 1.5, 4, 3, 1, ...stories.map((_, i) => [4, 3, 2.6, 3.4, 2.2, 2.8, 2, 1.8][i] || 2), 2, 2.6, 1.6, 3, 1.2, 3.2];
  const pageName = (i) => (i < PG_AT[1] ? t('stPg')[i] : i < PG_AT[2] ? inUi('racconti', stories[i - PG_AT[1]].o).title : PG_DB[i - PG_AT[2]][1]);
  const NAMES = { c: (i) => t('stLands')[i], l: (i) => LNAME[ui][LANGS[i]], p: pageName, s: (i) => t('stSrc')[i], d: (i) => t('stDev')[i] };
  const SIZE = { c: 13, l: LANGS.length, p: PAGES.length, s: 4, d: 3 };

  function demoCount(back) { // combien de visites il y a « back » jours ; ne dépend que de la date
    const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - back);
    const k = dayKey(d);
    const grow = Math.min(1.5, Math.max(0.35, 1 + (k - 20810) / 2600));
    const week = [0.82, 1.08, 1.1, 1.06, 1, 0.94, 0.8][d.getDay()];
    const season = 1 + 0.16 * Math.cos(((d.getMonth() - 1) / 12) * 2 * Math.PI);
    return { d, k, n: Math.round(58 * week * season * (0.8 + 0.4 * noise(k)) * grow) };
  }
  const DEMO_LAND = [40, 15, 12, 7, 7, 4, 3, 2, 2, 2, 1.5, 1.5, 3];
  const DEMO_LANG = [{ it: 94, en: 3, fr: 1, es: 1, pt: 1 }, { es: 80, it: 15, en: 5 }, { pt: 66, it: 28, en: 6 }, { fr: 80, it: 17, en: 3 }, { en: 75, it: 22, es: 3 }, { es: 85, it: 15 }, { es: 80, it: 15, en: 5 }, { it: 50, fr: 30, en: 20 }, { it: 50, en: 50 }, { es: 85, it: 15 }, { en: 80, it: 20 }, { en: 72, it: 18, fr: 10 }, { en: 60, it: 30, es: 10 }].map((w) => LANGS.map((l) => w[l] || 0));
  const DEMO_SRC = [[58, 24, 12, 6], [60, 18, 13, 9], [55, 18, 12, 15]];
  let visitsCache = null;
  /* Du premier jour compté jusqu'à hier. at[i] = rang de la première visite du jour i. */
  function visits() {
    const key = new Date().toDateString();
    if (visitsCache?.key === key) return visitsCache;
    const last = demoCount(1).d; const first = new Date(last.getFullYear() - 3, 0, 1, 12);
    const days = Array.from({ length: dayKey(last) - dayKey(first) + 1 }, (_, i, a) => demoCount(dayKey(last) - dayKey(first) + 1 - i));
    const tot = days.reduce((a, x) => a + x.n, 0);
    const V = { key, days, at: [0], c: new Uint8Array(tot), l: new Uint8Array(tot), s: new Uint8Array(tot), d: new Uint8Array(tot), p: new Uint32Array(tot), v: new Uint8Array(tot), r: new Uint8Array(tot) };
    let i = 0;
    days.forEach((day) => {
      let a = day.k * 2654435761 >>> 0; // hasard fixé par la date : le passé ne bouge jamais
      const rnd = () => { a = (a + 0x6D2B79F5) | 0; let x = Math.imul(a ^ (a >>> 15), 1 | a); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
      const pick = (w) => { let x = rnd() * w.reduce((p, q) => p + q, 0); for (let j = 0; j < w.length; j += 1) { x -= w[j]; if (x < 0) return j; } return w.length - 1; };
      for (let j = 0; j < day.n; j += 1, i += 1) {
        const c = pick(DEMO_LAND); V.c[i] = c; V.l[i] = pick(DEMO_LANG[c]);
        V.s[i] = pick(DEMO_SRC[c] || DEMO_SRC[1]); V.d[i] = pick([56, 38, 6]);
        let mask = 0; const see = (p) => { mask = (mask | (1 << p)) >>> 0; };
        do { const p = pick(PG_W); see(p); if (p === 2) see(1); } while (rnd() < 0.72);
        V.p[i] = mask;
        for (let m = mask; m; m = (m & (m - 1)) >>> 0) V.v[i] += 1;
        if (mask & 2) do V.r[i] += 1; while (rnd() < 0.5 && V.r[i] < 20);
      }
      V.at.push(i);
    });
    visitsCache = V;
    return V;
  }
  const dayAt = (d) => dayKey(d) - visits().days[0].k; // rang d'une date dans la liste des jours
  const dateAt = (i) => visits().days[i].d;
  const yearList = () => { const d = visits().days; return Array.from({ length: d.at(-1).d.getFullYear() - d[0].d.getFullYear() + 1 }, (_, i) => d.at(-1).d.getFullYear() - i); };
  const isRunning = (y) => y === new Date().getFullYear();
  /* Même date un an plus tôt ; pour le 29 février, le 28. */
  const yearAgo = (i) => { const d = dateAt(i); const x = new Date(d.getFullYear() - 1, d.getMonth(), d.getDate(), 12); return dayAt(x.getMonth() === d.getMonth() ? x : new Date(d.getFullYear() - 1, 1, 28, 12)); };
  /* La même période un an plus tôt, pour un morceau [a, b] de [from, to] : les morceaux mis bout à bout redonnent
     toute la période, même quand un 29 février n'existe que d'un côté. */
  const yearBack = (a, b, from, to, end = yearAgo(to)) => {
    const leap = dateAt(a).getMonth() === 1 && dateAt(a).getDate() === 29;
    return [yearAgo(a) + (leap && a !== from ? 1 : 0), b === to ? end : yearAgo(b + 1) - (dateAt(b + 1).getMonth() === 1 && dateAt(b + 1).getDate() === 29 ? 0 : 1)];
  };
  function niceTop(max) {
    const raw = Math.max(1, max / 4); const p = 10 ** Math.floor(Math.log10(raw));
    const step = [1, 2, 2.5, 5, 10].map((x) => x * p).find((x) => x >= raw && Number.isInteger(x)) || 10 * p;
    return { step, top: step * Math.max(1, Math.ceil(max / step)) };
  }
  const dayName = (d, year = true) => {
    const x = d.toLocaleDateString(loc(), { day: 'numeric', month: 'long', ...(year ? { year: 'numeric' } : {}) });
    return d.getDate() === 1 ? x.replace(/^1\S*/, ui === 'fr' ? '1er' : '1º') : x;
  };
  const longDay = (d, year) => `${d.toLocaleDateString(loc(), { weekday: 'long' })} ${dayName(d, year)}`;
  const monthName = (d, year = true) => d.toLocaleDateString(loc(), { month: 'long', ...(year ? { year: 'numeric' } : {}) });
  const rangeName = (a, b) => (iso(a) === iso(b) ? t('stOne')(dayName(a)) : t('stRange')(dayName(a, a.getFullYear() !== b.getFullYear()), dayName(b)));
  const pct = (n, tot) => { const x = tot ? (n / tot) * 100 : 0; return `${x > 0 && x < 1 ? '< 1' : Math.round(x)}\u00a0%`; };
  /* « 14 % de plus que… » : une phrase plutôt qu'un signe. Sur de petits nombres, l'écart en clair plutôt qu'en %. */
  const gapPc = (v, old) => Math.sign(v - old) * Math.round((Math.abs(v - old) / old) * 100); // même arrondi à la hausse et à la baisse
  function evo(v, old, vs) {
    const gap = v - old; const pc = old ? gapPc(v, old) : 0;
    if (!gap || (old >= 30 && !pc)) return `<b>${t('stEven')}</b> ${vs}`;
    return `<b class="${gap > 0 ? 'is-up' : 'is-down'}">${old < 30 ? num(Math.abs(gap)) : `${num(Math.abs(pc))}\u00a0%`} ${t(gap > 0 ? 'stMore' : 'stLess')}</b> ${vs}`;
  }

  /* Tout ce que montre la page pour les choix en cours : sert à l'écran et au fichier Excel. */
  function statData() {
    const V = visits();
    /* Page restée ouverte pendant le changement d'année : le choix gardé peut ne plus exister. */
    if (statState.p[0] === 'y' && !yearList().includes(+statState.p.slice(1))) statState.p = 'd30';
    if (statState.p === 'free') {
      const lo = iso(dateAt(0)); const hi = iso(dateAt(V.days.length - 1)); const fit = (x) => (x < lo ? lo : x > hi ? hi : x);
      if (statState.to < lo) statState.p = 'd30';
      statState.from = fit(statState.from); statState.to = fit(statState.to);
    }
    const { p, f } = statState; const end = V.days.length - 1; const last = dateAt(end);
    const year = p[0] === 'y' ? +p.slice(1) : 0; const running = !!year && isRunning(year);
    let from = end - 29; let to = end;
    if (p === 'd7') from = end - 6;
    else if (p === 'm12') { const n = new Date(); from = dayAt(new Date(n.getFullYear() - 1, n.getMonth(), 1, 12)); to = dayAt(new Date(n.getFullYear(), n.getMonth(), 1, 12)) - 1; }
    else if (year) { from = Math.max(0, dayAt(new Date(year, 0, 1, 12))); to = Math.min(end, dayAt(new Date(year, 11, 31, 12))); }
    else if (p === 'free') { from = dayAt(new Date(`${statState.from}T12:00`)); to = dayAt(new Date(`${statState.to}T12:00`)); }
    const len = to - from + 1;

    /* Un seul passage : les totaux par jour (tous les choix sauf la période), et chaque classement
       (tous les choix sauf le sien, pour garder les autres lignes sous les yeux). */
    const N = V.days.length; const D = { n: new Uint32Array(N), v: new Uint32Array(N), r: new Uint32Array(N) };
    const rank = Object.fromEntries(DIMS.map((k) => [k, new Array(SIZE[k]).fill(0)])); const all = Object.fromEntries(DIMS.map((k) => [k, 0]));
    const on = DIMS.filter((k) => f[k] !== undefined);
    for (let day = 0; day < N; day += 1) {
      const inside = day >= from && day <= to;
      for (let i = V.at[day]; i < V.at[day + 1]; i += 1) {
        let miss = 0; let bad = '';
        for (const k of on) if (k === 'p' ? !((V.p[i] >>> f.p) & 1) : V[k][i] !== f[k]) { miss += 1; bad = k; }
        if (!miss) { D.n[day] += 1; D.v[day] += V.v[i]; D.r[day] += V.r[i]; }
        if (inside && miss < 2) for (const k of miss ? [bad] : DIMS) {
          if (k === 'p') { for (let q = 0; q < PAGES.length; q += 1) if ((V.p[i] >>> q) & 1) { rank.p[q] += 1; all.p += 1; } } else { rank[k][V[k][i]] += 1; all[k] += 1; }
        }
      }
    }
    const sum = (a, b) => { const x = { n: 0, v: 0, r: 0 }; for (let i = Math.max(0, a); i <= b; i += 1) { x.n += D.n[i]; x.v += D.v[i]; x.r += D.r[i]; } return x; };

    /* Regroupement : par jour, semaine ou mois, selon la longueur de la période. */
    const can = ['day', 'week', 'month'].filter((g) => ({ day: len <= 92, week: len >= 21 && len <= 400, month: len >= 60 })[g]);
    const auto = len <= 45 ? 'day' : len <= 200 && !year ? 'week' : 'month';
    const g = can.includes(statState.g) ? statState.g : can.includes(auto) ? auto : can[0];
    const by = statState.cmp === 'none' ? 'none' : year || p === 'm12' ? 'year' : statState.cmp;
    const back = (a, b) => (by === 'year' ? yearBack(a, b, from, to, p === 'm12' ? from - 1 : undefined) : [a - len, b - len]);
    const hasOld = by !== 'none' && back(from, to)[0] >= 0;
    const cur = [];
    for (let a = from; a <= to;) {
      const d = dateAt(a); let b = a;
      if (g === 'week') b = a + ((7 - d.getDay()) % 7);
      if (g === 'month') b = a + new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() - d.getDate();
      const cut = Math.min(b, to); const full = g === 'day' || (cut === b && (g === 'week' ? d.getDay() === 1 : d.getDate() === 1));
      const o = hasOld ? back(a, cut) : null; const none = !o || o[1] < o[0]; // un 29 février n'a pas de jour en face
      cur.push({ d, e: dateAt(cut), part: !full, ...sum(a, cut), old: none ? null : sum(...o), tip: none || p !== 'm12' ? '' : cap(g === 'month' ? monthName(dateAt(o[0])) : rangeName(...o.map(dateAt))), was: none ? '' : by === 'prev' ? rangeName(...o.map(dateAt)) : g === 'day' && o[1] > o[0] ? t('stTwoDays') : '' });
      a = b + 1;
    }
    const name = (x) => (g === 'month' ? monthName(x.d, !year) : g === 'week' ? (x.d < x.e ? `${t('stWeek')} ${low(rangeName(x.d, x.e))}` : t('stWeekOne')(dayName(x.d))) : longDay(x.d, x.d.getFullYear() !== last.getFullYear()));
    const noToday = to === end ? ` (${t('stNoToday')})` : '';
    const range = p === 'm12' ? `${t('stMonths')(monthName(dateAt(from)), monthName(dateAt(to)))} (${t('stFullMonths')})` : rangeName(dateAt(from), dateAt(to)) + noToday;

    /* Le jour le plus actif : en moyenne sur la semaine, ou le meilleur jour si la période est courte. */
    let best = null;
    if (len >= 21) {
      const w = Array.from({ length: 7 }, () => [0, 0]);
      for (let i = from; i <= to; i += 1) { const x = w[dateAt(i).getDay()]; x[0] += D.n[i]; x[1] += 1; }
      const j = w.reduce((a, x, i) => (x[0] / x[1] > w[a][0] / w[a][1] ? i : a), 1);
      best = { l: new Date(2023, 0, 1 + j, 12).toLocaleDateString(loc(), { weekday: 'long' }), sub: t('stAvgOn')((w[j][0] / w[j][1]).toLocaleString(loc(), { maximumFractionDigits: w[j][0] / w[j][1] < 10 ? 1 : 0 })) };
    } else {
      let j = from; for (let i = from; i <= to; i += 1) if (D.n[i] > D.n[j]) j = i;
      best = { l: longDay(dateAt(j), false), sub: `${num(D.n[j])} ${t('stVisitsN')(D.n[j])}` };
    }
    const list = (k) => rank[k].map((n, i) => ({ k, i, l: NAMES[k](i), n, on: f[k] === i, sub: k === 's' ? t('stSrcSub')[i] : '', last: k === 'c' && i === SIZE.c - 1 }))
      .filter((r) => r.n || r.on || SIZE[k] < 8).sort((a, b) => a.last - b.last || b.n - a.n);
    const years = yearList().map((y) => {
      const a = Math.max(0, dayAt(new Date(y, 0, 1, 12))); const b = Math.min(end, dayAt(new Date(y, 11, 31, 12)));
      const o = yearAgo(a) >= 0 ? sum(yearAgo(a), yearAgo(b)) : null;
      return { y, run: isRunning(y), ...sum(a, b), old: o };
    });
    return {
      cur, year, g, can, range, best, years, all, on, len, name, hasOld, by,
      tot: sum(from, to), old: hasOld ? sum(...back(from, to)) : null, from: dateAt(from), to: dateAt(to),
      rank: Object.fromEntries(DIMS.map((k) => [k, list(k)])),
      vs: by === 'prev' ? t('stVsN')(len) : p === 'm12' ? t('stVsM12') : !year ? t('stVsAgo') : running ? t('stVsSame')(year - 1) : t('stVsYear')(year - 1),
      lgOld: by === 'prev' ? t('stLgN')(len) : p === 'm12' ? t('stLgM12') : year ? String(year - 1) : t('stLgAgo'),
      lgCur: year ? String(year) : t('stLgCur'),
    };
  }
  function liveCard() {
    const now = new Date();
    const today = statState.empty ? 0 : Math.round(demoCount(0).n * ((now.getHours() * 60 + now.getMinutes()) / 1440));
    const x = noise(Math.floor(now / 6e4) % 9973);
    const live = Math.min(today, x < 0.15 ? 0 : x < 0.6 ? 1 : x < 0.88 ? 2 : 3);
    const tile = (ic, v, lab, sub) => `<div class="card stat is-row"><span class="ic">${ic}</span><span class="v">${v}</span><span class="tx"><b>${lab}</b><small>${sub}</small></span></div>`;
    return `<div class="stats is-2 st-now">${tile(`<i class="${live ? 'is-on' : ''}" aria-hidden="true"></i>`, num(live), t('stNow'), `<b>${t('stNowN')(live)}</b> · ${t('stNowAt')(hour({ at: now }))}`)}${tile(icon('clock'), num(today), cap(t('today')), `<b>${t('stToday')(today)}</b> ${t('stTodaySub')}`)}</div>`;
  }

  /* Le bloc de réglages : la période en boutons, le reste en listes. */
  function statPanel(S) {
    const { p, f } = statState;
    const chip = (k, lab, ic = '') => `<button type="button" class="chip" data-stp="${k}" aria-pressed="${mo ? k === `y${yy}` : p === k}">${ic}${lab}</button>`;
    const opt = (v, lab, on) => `<option value="${v}" ${on ? 'selected' : ''}>${esc(lab)}</option>`;
    const opts = (k) => {
      const one = (i) => opt(i, NAMES[k](i), f[k] === i); const ids = Array.from({ length: SIZE[k] }, (_, i) => i);
      return opt('', t('stAll')[k], f[k] === undefined) + (k === 'p' ? t('stPgG').map((g, j) => `<optgroup label="${g}">${ids.slice(PG_AT[j], PG_AT[j + 1]).map(one).join('')}</optgroup>`).join('') : ids.map(one).join(''));
    };
    const sel = (k) => `<div class="field"><label for="st-${k}">${t('stDims')[k]}</label><select class="select${f[k] === undefined ? '' : ' is-set'}" id="st-${k}" data-sts="${k}">${opts(k)}</select></div>`;
    const fixed = !!S.year || p === 'm12'; // un an d'avant et période d'avant, c'est alors la même chose
    const cmps = Object.entries(t('stCmps')).filter(([k]) => !fixed || k !== 'prev');
    const cmp = `<div class="field"><label for="st-cmp">${t('stCmp')}</label><select class="select" id="st-cmp" data-stcmp>${cmps.map(([k, lab]) => opt(k, lab, S.by === k)).join('')}</select></div>`;
    const lim = `min="${iso(dateAt(0))}" max="${iso(dateAt(visits().days.length - 1))}"`;
    const free = p !== 'free' ? '' : `<div class="field"><label for="st-from">${t('stFrom1')}</label><input class="input" type="date" id="st-from" data-std="from" value="${statState.from}" ${lim} aria-describedby="st-err"></div><div class="field"><label for="st-to">${t('stTo1')}</label><input class="input" type="date" id="st-to" data-std="to" value="${statState.to}" ${lim} aria-describedby="st-err"></div>`;
    /* Une année choisie : on peut en ouvrir un seul mois. */
    const endD = dateAt(visits().days.length - 1); const m1 = S.from; const m2 = new Date(m1.getFullYear(), m1.getMonth() + 1, 0, 12);
    const mo = p === 'free' && m1.getDate() === 1 && iso(S.to) === iso(m2 < endD ? m2 : endD) ? iso(m1).slice(0, 7) : ''; // un mois entier
    const yy = S.year || +mo.slice(0, 4);
    const months = Array.from({ length: 12 }, (_, i) => new Date(yy, i, 1, 12)).filter((d) => d <= endD);
    const month = !yy ? '' : `<div class="field st-mo"><label for="st-mo">${t('stMonthCol')}</label><select class="select" id="st-mo">${opt(`y${yy}`, t('stAllYear')(yy), !mo)}${months.map((d) => opt(iso(d).slice(0, 7), cap(monthName(d)), iso(d).slice(0, 7) === mo)).join('')}</select></div>`;
    const dates = month || free ? `<div class="st-dates">${month}${free}</div>` : '';
    const tags = S.on.map((k) => `<button type="button" class="st-tag" data-stf="${k}:${f[k]}" aria-label="${t('stDrop')}${colon()}${t('stDims')[k]}, ${esc(NAMES[k](f[k]))}"><span>${t('stDims')[k]}${colon()}</span><b>${esc(NAMES[k](f[k]))}</b>${icon('x')}</button>`).join('');
    const moved = S.on.length || p !== 'd30' || statState.cmp !== 'prev';
    return card(t('stSet'), t('stSetSub'), `<div class="st-row"><div class="chips" role="group" aria-label="${t('stPeriod')}"><span class="st-lab" aria-hidden="true">${t('stPeriod')}</span>${Object.entries(t('stPeriods')).map(([k, lab]) => chip(k, lab)).join('')}</div>
<div class="chips" role="group" aria-label="${t('stYear')}"><span class="st-lab" aria-hidden="true">${t('stYear')}</span>${yearList().map((y) => chip(`y${y}`, y)).join('')}</div>
${chip('free', t('stFree'), icon('cal'))}</div>${dates}<p class="mb-err" id="st-err" role="alert">${statState.err}</p>
<button type="button" class="btn btn-line st-more" data-act="st-more" aria-expanded="${statState.more}" aria-controls="st-sel">${t('stMoreSet')}${S.on.length ? ` (${S.on.length})` : ''}</button>
<div class="st-sel${statState.more ? ' is-open' : ''}" id="st-sel">${DIMS.map(sel).join('')}${cmp}</div>
<div class="st-sum"><b>${S.range}</b>${tags}${moved ? `<button type="button" class="btn btn-text" data-act="st-reset">${icon('undo')}${t('stReset')}</button>` : ''}</div>`, { cls: 'st-set', pad: true, id: 'st-set' });
  }

  /* Graphique : la barre bleue est la période choisie ; la barre pâle derrière, la période comparée. */
  function statChart(S) {
    const { cur, tot, old, g, hasOld } = S; const m = statState.m;
    const unit = { n: 'stVisitsN', v: 'stViewsN', r: 'stSearchN' }[m]; const what = { n: 'stVisits', v: 'stViews', r: 'stSearch' };
    const { step, top } = niceTop(Math.max(...cur.map((x) => Math.max(x[m], x.old?.[m] || 0))));
    const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);
    const many = cur.length > 12; const every = many ? Math.ceil(cur.length / 7) : 1;
    const short = (d) => d.toLocaleDateString(loc(), g === 'month' ? { month: 'short', ...(many ? { year: '2-digit' } : {}) } : { day: 'numeric', month: 'short' });
    const full = (x) => S.name(x) + (x.part ? ` (${t('stPartS')})` : '');
    const h = (n) => `style="height:${(n / top) * 100}%"`;
    const cols = cur.map((x, i) => { const back = cur.length - 1 - i;
      return `<div class="sc-col" data-n="${num(x[m])} ${t(unit)(x[m])}" data-l="${esc(full(x))}" data-o="${x.old ? `${esc(x.was || x.tip || S.lgOld)}${colon()}${num(x.old[m])}` : ''}">${hasOld ? `<i class="is-old" ${h(x.old?.[m] || 0)}></i>` : ''}<i class="${x.part ? 'is-part' : ''}" ${h(x[m])}></i>${back % every === 0 ? `<span class="${(back / every) % 2 ? 'is-alt' : ''}">${short(x.d)}</span>` : ''}</div>`;
    }).join('');
    const whole = cur.filter((x) => !x.part); const base = whole.length ? whole : cur; // la moyenne ne compte pas les morceaux incomplets
    const best = cur.reduce((a, x) => (x[m] > a[m] ? x : a));
    const avg = base.reduce((a, x) => a + x[m], 0) / base.length;
    const sub = `<b>${t('stEx')}</b> · ${t('stAvg')[g](avg.toLocaleString(loc(), { maximumFractionDigits: avg < 10 ? 1 : 0 }))} · ${t('stMax')(num(best[m]), S.name(best))}`;
    const seg = (lab, attr, list, now) => `<div class="seg" role="group" aria-label="${lab}">${list.map(([k, x]) => `<button type="button" data-${attr}="${k}" aria-pressed="${now === k}">${x}</button>`).join('')}</div>`;
    const tools = `<div class="st-tools">${seg(t('stShow'), 'stm', Object.entries(what).map(([k, x]) => [k, k === 'r' ? cap(t('stSearchN')(2)) : t(x)]), m)}${S.can.length > 1 ? seg(t('stGrLab'), 'stg', S.can.map((k) => [k, t('stGr')[k]]), g) : ''}
<ul class="sc-legend"><li><i></i>${S.lgCur}</li>${hasOld ? `<li><i class="is-old"></i>${S.lgOld}</li>` : ''}</ul></div>`;
    const title = `${t('stChartT')}${colon()}${low(t(what[m]))}`;
    const cells = (x, o) => `<td>${num(x.n)}</td>${hasOld ? `<td>${o ? num(o.n) : '–'}${x.was && S.by === 'year' ? ` (${x.was})` : ''}</td>` : ''}<td>${num(x.v)}</td><td>${num(x.r)}</td>`;
    const table = `<details class="st-table"${statState.table ? ' open' : ''}><summary>${t('stTable')}</summary><div class="st-scroll" tabindex="0" role="region" aria-label="${title}"><table><thead><tr><th scope="col">${t({ day: 'stDate', week: 'stWeekCol', month: 'stMonthCol' }[g])}</th><th scope="col">${t('stVisits')}</th>${hasOld ? `<th scope="col">${t('stVisits')}, ${low(S.lgOld)}</th>` : ''}<th scope="col">${t('stViews')}</th><th scope="col">${cap(t('stSearchN')(2))}</th></tr></thead><tbody>${cur.map((x) => `<tr><th scope="row">${esc(cap(full(x)))}</th>${cells(x, x.old)}</tr>`).join('')}</tbody><tfoot><tr><th scope="row">${t('stTotal')}</th>${cells(tot, old)}</tr></tfoot></table></div></details>`;
    return card(title, sub, `${tools}<div class="sc"><div class="sc-y" aria-hidden="true">${ticks.map((v) => `<span style="bottom:${(v / top) * 100}%">${num(v)}</span>`).join('')}</div>
<div class="sc-plot" tabindex="0" role="group" aria-roledescription="${t('stChart')}" aria-label="${title}. ${sub.replace(/<[^>]+>/g, '')}. ${t('stKeys')}">${ticks.map((v) => `<hr style="bottom:${(v / top) * 100}%">`).join('')}<div class="sc-cols">${cols}</div><div class="sc-tip" hidden><b></b><span></span><small></small></div><p class="sc-hint" aria-hidden="true">${t('stHint')}</p></div></div>${cur.some((x) => x.part) ? `<p class="sc-note"><i aria-hidden="true"></i>${t('stPart')[g]}</p>` : ''}<p class="sr-only" id="sc-live" aria-live="polite"></p>${table}`, { id: 'st-chart' });
  }

  /* Classements : la barre entière vaut 100 %. Une ligne est un bouton : elle devient un choix. */
  const TOP = 6;
  function statRank(S, k, h, unit) {
    const rows = S.rank[k]; const all = S.all[k]; const set = statState.f[k] !== undefined;
    const li = (r) => `<li class="${r.rest ? '' : 'is-pick'}${k === 'p' ? ' has-x' : ''}${r.on ? ' is-on' : ''}"><span class="hb-l">${r.rest ? r.l : `<button type="button" data-stf="${k}:${r.i}" aria-pressed="${!!r.on}">${k === 'l' ? flagEl(LANGS[r.i]) : ''}${esc(r.l)}</button>`}${k === 'p' && !r.rest ? `<a class="hb-x" href="../${ui === 'fr' ? 'fr/' : ''}${PAGES[r.i]}.html" target="_blank" rel="noopener" title="${t('stOpen')}" aria-label="${t('stOpen')}${colon()}${esc(r.l)}">${icon('ext')}</a>` : ''}${r.sub ? `<small>${r.sub}</small>` : ''}</span><span class="hb-n"><b>${pct(r.n, all)}</b><small>${num(r.n)}</small></span><span class="hb-t" aria-hidden="true"><i class="${r.rest ? 'is-rest' : ''}" style="width:${all ? (r.n / all) * 100 : 0}%"></i></span></li>`;
    const long = rows.length > TOP + 1; const open = !long || statState.open[k];
    let show = rows;
    if (!open) {
      show = rows.filter((r, i) => i < TOP || r.on); const rest = rows.filter((r) => !show.includes(r));
      show = [...show, { l: t('stRest')[k](rest.length), n: rest.reduce((a, r) => a + r.n, 0), rest: true }];
    }
    const more = long ? `<button type="button" class="btn btn-text hb-more" data-stx="${k}" aria-expanded="${!!open}">${open ? t('stFold') : t('stOpenAll')[k](rows.length)}</button>` : '';
    return card(t(h), `${t(unit)} · ${t(set ? 'stStill' : 'stTap')}`, `<ul class="hb${set ? ' has-on' : ''}">${show.map(li).join('')}</ul>${more}`, { id: `st-r-${k}`, cls: 'st-rank' });
  }
  function statBrief(S) {
    const cell = (to, q, a, sub) => `<button type="button" data-stq="${to}"><small>${q}</small><b>${esc(a)}</b><span>${esc(sub)}</span></button>`;
    const ans = (k) => {
      const f = statState.f[k];
      if (f !== undefined) return [NAMES[k](f), t('stChosen')];
      const [a, b] = S.rank[k]; const x = (r) => `${r.l} (${pct(r.n, S.all[k])})`;
      return [x(a), b?.n ? t('stThen')(x(b)) : ''];
    };
    return card(t('stBrief'), t('stBriefSub'), `<div class="st-brief">${['c', 'p', 's'].map((k) => cell(`st-r-${k}`, t('stQ')[k], ...ans(k))).join('')}${cell('st-chart', t('stQ').day, cap(S.best.l), S.best.sub)}</div>${S.tot.n < 30 ? `<p class="st-few">${icon('info')}${t('stFew')}</p>` : ''}`);
  }
  function viewStats() {
    const { empty } = statState;
    const head = `<div class="page-head"><div><h1>${t('stats')}</h1><p class="lead">${t('stLead')}</p></div>${empty ? '' : `<button type="button" class="btn btn-line" data-act="csv">${icon('doc')}${t('stCsv')}</button>`}</div>
<div class="notice s-wait st-demo">${icon('info')}<div><b>${t(empty ? 'stNone' : 'stDemo')}</b>${t(empty ? 'stNoneBody' : 'stDemoBody')}</div><button type="button" class="btn btn-line" data-act="st-empty">${t(empty ? 'stSeeDemo' : 'stSeeEmpty')}</button></div>
${liveCard()}`;
    const how = card(t('stHow'), t('stHowSub'), `<dl class="st-how">${t('stHowList').map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`, { pad: true });
    if (empty) return `<div class="stack">${head}${how}</div>`;

    const S = statData(); const { tot, old } = S;
    const say = `<p class="sr-only" id="st-say" aria-live="polite"></p>`;
    if (!tot.n) return `<div class="stack">${head}${statPanel(S)}${say}<section class="card"><p class="empty">${icon('search')}<b>${t('stZero')}</b>${t('stZeroBody')}</p></section>${how}</div>`;
    const why = S.by === 'none' ? '' : t(S.year ? 'stFirst' : 'stNoCmp');
    const tile = (ic, lab, k) => `<div class="card stat"><span class="k">${icon(ic)}${lab}</span><span class="v">${num(tot[k])}</span>${old || why ? `<span class="s">${old ? evo(tot[k], old[k], S.vs) : why}</span>` : ''}<span class="s st-def">${t('stDef')[k]}</span></div>`;
    const maxY = Math.max(1, ...S.years.map((x) => x.n));
    const years = `<ul class="hb hb-y">${S.years.map((x) => `<li class="is-pick${S.year === x.y ? ' is-on' : ''}"><span class="hb-l"><button type="button" data-stp="y${x.y}" aria-pressed="${S.year === x.y}">${x.y}${x.run ? ` (${t('stOngoing')})` : ''}</button><small>${x.old ? evo(x.n, x.old.n, t(x.run ? 'stVsSame' : 'stVsYear')(x.y - 1)) : t('stFirst')}</small></span><span class="hb-n"><b>${num(x.n)}</b><small>${t('stVisitsN')(x.n)}</small></span><span class="hb-t is-free" aria-hidden="true"><i class="${x.run ? 'is-part' : ''}" style="width:${(x.n / maxY) * 100}%"></i></span></li>`).join('')}</ul>`;
    return `<div class="stack">${head}
${statPanel(S)}${say}
<div class="stats is-3">${tile('chart', t('stVisits'), 'n')}${tile('doc', t('stViews'), 'v')}${tile('search', t('stSearch'), 'r')}</div>
${statBrief(S)}
${statChart(S)}
${card(t('stYears'), t('stYearsSub'), years)}
<div class="st-grid">${statRank(S, 'c', 'stLand', 'stOfVisits')}${statRank(S, 'p', 'stPages', 'stOfViews')}</div>
<div class="st-grid">${statRank(S, 'l', 'stLangs', 'stOfVisits')}${statRank(S, 's', 'stFrom', 'stOfVisits')}</div>
${statRank(S, 'd', 'stDevs', 'stOfVisits')}
${how}</div>`;
  }
  /* Après un choix : on redessine sans bouger la page, et on annonce le nouveau total aux lecteurs d'écran. */
  function statSet(change) {
    const inPanel = !!document.activeElement?.closest?.('#st-set');
    document.getElementById('toast').classList.remove('is-on'); // le message d'un choix précédent ne vaut plus
    Object.assign(statState, 'p' in change || 'from' in change ? { err: '' } : {}, change); render();
    if (inPanel && !document.activeElement?.closest('#st-set')) document.querySelector('#st-set [data-stp][aria-pressed="true"]').focus({ preventScroll: true });
    const n = statData().tot.n;
    setTimeout(() => { const el = document.getElementById('st-say'); if (el) el.textContent = `${num(n)} ${t('stVisitsN')(n)}`; }, 150);
  }
  function statPick(k, i) { // une ligne ou une étiquette : choisir, ou enlever si c'est déjà choisi
    const f = { ...statState.f }; const was = f[k] === i;
    if (was) delete f[k]; else f[k] = i;
    statSet({ f });
    if (!was) toast(`${t('stDims')[k]}${colon()}${NAMES[k](i)}`, [[t('stDrop'), () => { const g = { ...statState.f }; delete g[k]; statSet({ f: g }); }]]);
  }
  function statPeriod(p) {
    if (p !== 'free') { statSet({ p, ...(statState.auto ? { cmp: 'prev', auto: false } : {}) }); return; } // la comparaison choisie par la page, pas par la personne, est rendue
    const S = statData(); statSet({ p, from: iso(S.from), to: iso(S.to), cmp: S.by, auto: statState.auto || S.by !== statState.cmp }); // on part de la période affichée
    document.getElementById('st-from').focus();
  }
  document.addEventListener('change', (e) => {
    const { sts, std } = e.target.dataset || {};
    if (sts) { const f = { ...statState.f }; if (e.target.value === '') delete f[sts]; else f[sts] = +e.target.value; statSet({ f }); } else if (e.target.id === 'st-cmp') statSet({ cmp: e.target.value, auto: false });
    else if (e.target.id === 'st-mo') {
      const v = e.target.value;
      if (v[0] === 'y') { statSet({ p: v }); return; }
      const [y, m] = v.split('-').map(Number); const max = iso(dateAt(visits().days.length - 1)); const to = iso(new Date(y, m, 0, 12));
      statSet({ p: 'free', from: `${v}-01`, to: to > max ? max : to, ...(statState.cmp === 'none' ? {} : { cmp: 'year', auto: true }) });
    }
    else if (std && !dateTyped) statDate(e.target); // choisie au calendrier
  });
  /* Date tapée au clavier : on attend Entrée ou la sortie du champ, sinon chaque chiffre changerait la page. */
  let dateTyped = false; let dateWait = false; let byPointer = false;
  function statDate(el, later) {
    const v = el.value; const k = el.dataset.std; dateTyped = false;
    if (!v || (v === statState[k] && !dateWait)) return;
    dateWait = false;
    const min = iso(dateAt(0)); const max = iso(dateAt(visits().days.length - 1));
    if (v < min || v > max) { document.getElementById('st-err').textContent = t('stBadDate')(dayName(dateAt(0)), dayName(dateAt(visits().days.length - 1))); return; }
    const x = { from: statState.from, to: statState.to, [k]: v };
    if (x.from > x.to) { x[k === 'from' ? 'to' : 'from'] = v; x.err = t('stSameDay'); }
    if (later) { Object.assign(statState, { err: '' }, x); later(() => { if (route().name === 'stats') render(); }); } else statSet(x);
  }
  document.addEventListener('pointerdown', (e) => { byPointer = true; if (e.target.dataset?.std) dateTyped = false; }, true);
  document.addEventListener('keydown', (e) => {
    byPointer = false;
    if (!e.target.dataset?.std) return;
    if (e.key === 'Enter') { e.preventDefault(); statDate(e.target); } else if (!['Tab', ' ', 'F4', 'Escape'].includes(e.key)) dateTyped = true; // Espace et F4 ouvrent le calendrier
  }, true);
  document.addEventListener('focusout', (e) => {
    if (!e.target.dataset?.std || !e.target.isConnected) return;
    const to = e.relatedTarget;
    if (!e.target.value) e.target.value = statState[e.target.dataset.std]; // date incomplète : on remet celle des chiffres affichés
    if (to?.dataset?.std) { // de « Du » à « Au » : on garde la date, on redessine quand les deux sont remplies
      if (e.target.value !== statState[e.target.dataset.std]) statDate(e.target, () => { dateWait = true; to.value = statState[to.dataset.std]; });
      return;
    }
    if (e.target.value === statState[e.target.dataset.std] && !dateWait) { dateTyped = false; return; }
    if (!byPointer) statDate(e.target, (draw) => setTimeout(draw, 0));
    else if (to?.tagName === 'SELECT') statDate(e.target, (draw) => to.addEventListener('blur', () => setTimeout(draw, 0), { once: true })); // sa liste est ouverte : on ne redessine pas dessous
    else statDate(e.target, (draw) => document.addEventListener('pointerup', () => setTimeout(draw, 60), { once: true })); // laisser passer le clic
  });
  document.addEventListener('toggle', (e) => { if (e.target.matches?.('.st-table')) statState.table = e.target.open; }, true);

  /* Fichier pour Excel : point-virgule et marque UTF-8, comme l'attend Excel en italien et en français. */
  function csvText() {
    const S = statData(); const { f } = statState;
    const line = (l, x, o) => [l, x.n, ...(S.hasOld ? [o ? o.n : '', o?.n ? `${gapPc(x.n, o.n)} %` : ''] : []), x.v, x.r];
    const lines = [[`CISEI · ${t('stats')}`], [S.range], ...S.on.map((k) => [`${t('stDims')[k]}: ${NAMES[k](f[k])}`]), [t('stBand')], [`${t('stCsvAt')} ${dayName(new Date())}`], [],
      [t({ day: 'stDate', week: 'stWeekCol', month: 'stMonthCol' }[S.g]), t('stVisits'), ...(S.hasOld ? [`${t('stVisits')}, ${low(S.lgOld)}`, t('stEvo')] : []), t('stViews'), t('stSearch')],
      ...S.cur.map((x) => line((S.g === 'day' ? x.d.toLocaleDateString(loc(), { day: '2-digit', month: '2-digit', year: 'numeric' }) : S.g === 'month' ? monthName(x.d) : S.name(x)) + (x.part ? ` (${t('stPartS')})` : '') + (x.was && S.by === 'year' ? ` (${t('stBefore')}${colon()}${x.was})` : ''), x, x.old)),
      line(t('stTotal'), S.tot, S.old)];
    [['c', 'stLand', 'stVisits'], ['p', 'stPages', 'stViews'], ['l', 'stLangs', 'stVisits'], ['s', 'stFrom', 'stVisits'], ['d', 'stDevs', 'stVisits']].forEach(([k, h, unit]) => {
      lines.push([], [t(h) + (f[k] === undefined ? '' : ` (${t('stKeep')})`), t(unit), t('stShare')], ...S.rank[k].map((r) => [r.l, r.n, pct(r.n, S.all[k]).replace('\u00a0', ' ')]));
    });
    lines.push([], [t('stYears'), t('stVisits')], ...S.years.map((x) => [x.y + (x.run ? ` (${t('stOngoing')})` : ''), x.n]));
    return '\ufeff' + lines.map((l) => l.map((c) => (typeof c === 'number' ? c : `"${String(c).replace(/"/g, '""')}"`)).join(';')).join('\r\n');
  }
  function downloadCsv() {
    if (visitsCache?.key !== new Date().toDateString()) render(); // minuit est passé : l'écran d'abord
    const S = statData();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csvText()], { type: 'text/csv;charset=utf-8' }));
    a.download = `cisei-${t('stats').toLowerCase()}-${iso(S.from)}_${iso(S.to)}.csv`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast(t('stCsvDone'));
  }
  /* « En ce moment » se met à jour seul, chaque minute. */
  setInterval(() => {
    const el = document.querySelector('.st-now'); if (!el || document.hidden) return;
    if (visitsCache && visitsCache.key !== new Date().toDateString() && !dateTyped) render(); else el.outerHTML = liveCard();
  }, 60000);
  /* Lecture d'une colonne : souris, doigt ou flèches du clavier. */
  function pickCol(plot, col, say) {
    plot.querySelector('.sc-col.is-on')?.classList.remove('is-on');
    const tip = plot.querySelector('.sc-tip');
    tip.hidden = !col;
    if (!col) return;
    col.classList.add('is-on');
    const parts = [col.dataset.n, col.dataset.l, col.dataset.o];
    [...tip.children].forEach((el, i) => { el.textContent = parts[i]; });
    /* À côté de la colonne, dans le graphique : ne cache ni la légende ni les boutons. */
    const w = tip.offsetWidth; const right = col.offsetLeft + col.offsetWidth + 8; const left = col.offsetLeft - w - 8;
    tip.style.left = `${right + w <= plot.clientWidth ? right : Math.max(0, left)}px`;
    if (say) document.getElementById('sc-live').textContent = [col.dataset.l, col.dataset.n, col.dataset.o].filter(Boolean).join(', ');
  }
  document.addEventListener('pointerover', (e) => {
    const plot = document.querySelector('.sc-plot'); if (!plot) return;
    const col = e.target.closest?.('.sc-col');
    if (col || !plot.contains(e.target)) pickCol(plot, col);
  });
  document.addEventListener('focusout', (e) => { if (e.target.matches?.('.sc-plot')) pickCol(e.target, null); });
  document.addEventListener('keydown', (e) => {
    if (!e.target.matches?.('.sc-plot') || !['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Escape'].includes(e.key)) return;
    e.preventDefault();
    const cols = [...e.target.querySelectorAll('.sc-col')];
    const at = cols.findIndex((c) => c.classList.contains('is-on'));
    const to = { ArrowLeft: at < 0 ? cols.length - 1 : Math.max(0, at - 1), ArrowRight: Math.min(cols.length - 1, at + 1), Home: 0, End: cols.length - 1, Escape: -1 }[e.key];
    pickCol(e.target, cols[to], true);
  });

  /* ---------- Éditeur ---------- */
  const ed = { tab: 'it', pv: 'fr', hand: {}, was: {} };
  /* Copie de travail : rien ne touche la liste ni le site tant qu'on n'a pas enregistré ou publié. */
  let work = null;
  const sig = (it) => JSON.stringify([it.v, it.tr], (_, x) => (x === '' ? undefined : x)); // un champ vidé vaut un champ jamais rempli
  const dirty = () => !!work && sig(work.item) !== work.base;
  function openWork(sec, idx) {
    const rec = idx < 0 ? null : find(sec, idx);
    const src = rec ? rec.next || rec : { v: Object.fromEntries(LANGS.map((l) => [l, {}])), tr: Object.fromEntries(TR.map((l) => [l, 'new'])) };
    const item = clone({ v: src.v, tr: src.tr });
    if (!rec && sec === 'organizzazione') item.v.it.group = groups[0];
    work = { sec, idx, rec, item, base: sig(item), hash: location.hash };
    ed.hand = {}; ed.was = {};
  }
  const markDirty = () => document.body.classList.toggle('is-dirty', dirty());

  function viewEdit(sec, idx) {
    const S = SECTIONS[sec];
    const isNew = idx < 0;
    if (!work || work.sec !== sec || work.idx !== idx) openWork(sec, idx);
    const { item, rec } = work;
    const state = rec ? rec.state : 'draft';
    const v = item.v.it;
    const title = isNew ? t('newItem')[sec] : nameOf(sec, item.v);
    const tab = ed.tab;
    const st = tab === 'it' ? 'orig' : item.tr[tab];
    const tabs = LANGS.map((l) => {
      const s = l === 'it' ? 'orig' : item.tr[l];
      return `<button type="button" class="tab" role="tab" data-tab="${l}" aria-selected="${tab === l}">${flagEl(l)}${LNAME[ui][l]}<span class="dot s-${stClass(s)}" title="${esc(stLabel(s))}"></span><span class="sr-only">${stLabel(s)}</span></button>`;
    }).join('');

    let notice = '';
    if (tab === 'it') {
      notice = `<div class="notice s-orig">${icon('pen')}<div><b>${t('original')}</b>${stHelp('orig')}</div></div>`;
    } else {
      const acts = {
        auto: `<button type="button" data-act="hand">${t('editByHand')}</button><button type="button" data-act="retr">${t('retranslate')}</button>`,
        hand: `<button type="button" data-act="retr">${t('retranslate')}</button>`,
        wait: `<button type="button" data-act="retr">${t('retranslate')}</button>`,
        none: `<button type="button" data-act="enable">${t('translateAnyway')}</button>`,
        new: '',
      }[st];
      notice = `<div class="notice s-${stClass(st)}">${icon(ST_ICON[st])}<div><b>${stLabel(st)}</b>${stHelp(st)}${acts ? `<div class="actions">${acts}</div>` : ''}</div></div>`;
    }

    const editable = tab === 'it' || st === 'hand' || ed.hand[tab];
    const fields = S.fields.filter((f) => tab === 'it' || f.tr || f.name || f.type === 'pdf').map((f) => field(f, item, tab, editable)).join('');

    const trList = LANGS.map((l) => {
      const s = l === 'it' ? 'orig' : item.tr[l];
      const toggle = l === 'it' ? '' : `<input type="checkbox" data-lang-toggle="${l}" ${s !== 'none' ? 'checked' : ''} aria-label="${esc(LNAME[ui][l])}">`;
      const tag = toggle ? 'label' : 'span';
      return `<li><${tag}>${flagEl(l)}<span class="nm">${LNAME[ui][l]}</span><span class="st s-${stClass(s)}">${stLabel(s)}</span>${toggle}</${tag}></li>`;
    }).join('');

    const pvTabs = TR.map((l) => `<button type="button" class="chip" data-pv="${l}" aria-pressed="${ed.pv === l}">${l.toUpperCase()}</button>`).join('');

    return `
<div class="page-head"><div><p class="eyebrow"><a href="#/s/${sec}" style="text-decoration:none">← ${t('back')}</a></p><h1>${esc(title)}</h1></div></div>
${rec?.next ? `<div class="notice s-wait">${icon('clock')}<div><b>${t('pending')}</b>${t('pendingBody')}<div class="actions"><button type="button" data-act="drop-pending">${t('dropPending')}</button></div></div></div>` : ''}
<div class="editor">
  <section class="card">
    <div class="tabs" role="tablist">${tabs}</div>
    <div class="pane" role="tabpanel" aria-label="${esc(LNAME[ui][tab])}">${notice}${fields}</div>
  </section>
  <div class="aside">
    <section class="card"><div class="card-head"><h2>${t('pub')}</h2></div><div class="card-body">
      <div class="pub-row"><span>${t('status')}</span><b class="status${state === 'draft' ? ' is-draft' : ''}">${state === 'draft' ? t('draft') : t('published')}</b></div>
      <div class="pub-row"><span>${t('updated')}</span><b>${rec?.mod ? `${t('today')} ${t('at')} ${hour(rec.mod)}` : isNew ? t('today') : t('fromSite')}</b></div>
      ${rec?.mod ? `<div class="pub-row"><span>${t('updatedBy')}</span><b>${esc(whoOf(rec.mod))}</b></div>` : ''}
      <p class="unsaved" role="status">${icon('info')}${t('unsaved')}</p>
      <div class="pub-actions">
        <button class="btn btn-line" type="button" data-act="preview">${icon('eye')}${t('preview')}</button>
        <button class="btn btn-primary" type="button" data-act="publish">${icon('check')}${state === 'draft' ? t('publish') : t('update')}</button>
        <button class="btn btn-line" type="button" data-act="save">${state === 'draft' ? t('saveDraft') : t('saveOnly')}</button>
        <button class="btn btn-text dirty-only" type="button" data-act="discard">${icon('undo')}${t('discard')}</button>
      </div>
      ${rec ? `<div class="pub-del"><button class="btn btn-text is-danger" type="button" data-act="del" data-id="${rec.id}">${icon('trash')}${t('delThis')[sec]}</button></div>` : ''}
    </div></section>
    ${logCard(sec, rec)}
    ${card(t('trTitle'), t('trSub'), `<ul class="tr-list">${trList}</ul>`)}
    <section class="card preview" id="pv"><div class="card-head"><div><h2>${t('visitor')}</h2><p>${t('visitorSub')}</p></div></div>
      <div class="toolbar" style="border:0;padding-bottom:0"><div class="chips">${pvTabs}</div></div>
      <div class="preview-site">${visitor(item, sec)}</div>
    </section>
  </div>
</div>
<div class="savebar"><span>${icon('info')}${t('unsaved')}</span><button class="btn btn-line" type="button" data-act="preview" aria-label="${t('preview')}">${icon('eye')}</button><button class="btn btn-primary" type="button" data-act="publish">${t('publish')}</button></div>`;
  }

  function field(f, item, tab, editable) {
    const id = `f-${f.k}`;
    const val = (tab === 'it' || f.name) ? item.v.it[f.k] : item.v[tab][f.k];
    const ro = !editable || (tab !== 'it' && f.name) ? 'readonly' : '';
    const ph = tab !== 'it' && !val ? t('trPlaceholder') : '';
    const tag = tab === 'it' ? '' : f.name ? `<span class="hint">${t('nameStays')}</span>` : '';
    const lab = `<label for="${id}">${t(f.l)}</label>`;
    const wrap = (inner, extra = '') => `<div class="field${f.half && tab === 'it' ? ' half' : ''}">${lab}${inner}${tag}${extra}</div>`;
    if (f.type === 'title') return wrap(`<input class="input is-title" id="${id}" value="${esc(val)}" placeholder="${esc(ph)}" ${ro}>`);
    if (f.type === 'text' || f.type === 'date') {
      const tp = f.type === 'date' && tab === 'it' ? 'date' : 'text';
      return wrap(`<input class="input" type="${tp}" id="${id}" value="${esc(val)}" placeholder="${esc(ph)}" ${ro}>`, f.hint && tab === 'it' ? `<span class="hint">${t(f.hint)}</span>` : '');
    }
    if (f.type === 'select') return wrap(`<select class="select" id="${id}">${groups.map((g) => `<option value="${esc(g)}" ${g === val ? 'selected' : ''}>${esc(groupName(g))}</option>`).join('')}</select>`);
    if (f.type === 'area') {
      const tools = ['bold', 'italic', 'link', 'list'].map((n) => `<button type="button" data-act="rte" aria-label="${t('rte')[n]}" title="${t('rte')[n]}" ${ro ? 'disabled' : ''}>${icon(n)}</button>`).join('');
      return wrap(`<div><div class="rte">${tools}</div><textarea class="area" id="${id}" placeholder="${esc(ph)}" ${ro}>${esc(val)}</textarea></div>`);
    }
    if (f.type === 'url') return wrap(`<input class="input" type="url" id="${id}" value="${esc(val)}" placeholder="${f.k === 'video' ? 'https://www.youtube.com/watch?v=…' : 'https://'}">`, `<span class="hint">${t('notTr')}</span>`);
    if (f.type === 'image') {
      const src = item.v.it[f.k];
      if (!src) return `<div class="field"><span class="lab">${t(f.l)}</span><label class="drop"><span class="ic">${icon('upload')}</span><span><b>${t('dropImg')}</b><small>${t('dropImgSub')}</small></span><input type="file" id="${id}" data-file="${f.k}" accept="image/*"></label></div>`;
      return `<div class="field"><span class="lab">${t(f.l)}</span><div class="cover is-photo" style="background-image:url('${esc(encodeURI(site(src)))}')"></div>
        <div class="file-actions"><label class="btn btn-line drop-btn">${icon('upload')}${t('swapImg')}<input type="file" id="${id}" data-file="${f.k}" accept="image/*"></label><button class="btn btn-text is-danger" type="button" data-act="clear" data-k="${f.k}">${icon('trash')}${t('clearImg')}</button></div></div>`;
    }
    if (f.type === 'pdf') {
      const src = item.v.it[f.k];
      const file = src ? `<div class="file"><span class="doc">PDF</span><span class="meta"><b>${esc(item.v.it[f.k + 'Name'] || src.split('/').pop())}</b><small>${esc(item.v.it.meta || '')}</small></span><a class="icon-btn" href="${esc(site(src))}" target="_blank" rel="noopener" title="${t('view')}">${icon('eye')}</a></div>` : '';
      const drop = tab !== 'it' ? '' : src
        ? `<div class="file-actions"><label class="btn btn-line drop-btn">${icon('upload')}${t('swapPdf')}<input type="file" id="${id}" data-file="${f.k}" accept="application/pdf"></label><button class="btn btn-text is-danger" type="button" data-act="clear" data-k="${f.k}">${icon('trash')}${t('clearPdf')}</button></div>`
        : `<label class="drop"><span class="ic">${icon('upload')}</span><span><b>${t('dropPdf')}</b><small>${t('dropPdfSub')}</small></span><input type="file" id="${id}" data-file="${f.k}" accept="application/pdf"></label>`;
      if (tab !== 'it' && !src) return '';
      return `<div class="field"><span class="lab">${t(f.l)}</span>${file}${drop}<span class="hint">${t('pdfStays')}</span></div>`;
    }
    return '';
  }

  function visitor(item, sec) {
    const l = ed.pv;
    const s = item.tr[l];
    const f = SECTIONS[sec].fields.find((x) => x.type === 'title');
    const ttl = f.name || ['none', 'wait', 'new'].includes(s) ? item.v.it[f.k] : item.v[l][f.k] || item.v.it[f.k];
    let n = '';
    if (s === 'auto') n = `<div class="pv-notice">${icon('globe')}<span>${VIS.auto[l]} <a href="#pv" data-act="pv">${VIS.orig[l]}</a></span></div>`;
    else if (s === 'none') n = `<div class="pv-notice is-only">${icon('info')}<span>${VIS.only[l]}</span></div>`;
    else if (s === 'wait' || s === 'new') n = `<div class="pv-notice is-only">${icon('clock')}<span>${VIS.only[l]} ${VIS.soon[l]}</span></div>`;
    else n = `<p class="muted small" style="margin:0">${t('noNotice')}</p>`;
    const pdf = item.v.it.pdf || sec === 'lettere' || sec === 'trasparenza' ? `<span class="pv-chip">${flagEl('it')}${VIS.pdf[l]}</span>` : '';
    return `${n}<p class="pv-title">${esc(ttl || '…')}</p>${pdf}`;
  }

  /* ---------- Boîte de question ---------- */
  const askBox = document.getElementById('ask');
  // choices : [libellé, style, action]. Le premier bouton est toujours le choix sans risque.
  function ask(title, body, choices) {
    askBox.innerHTML = `<h2 id="ask-t">${esc(title)}</h2><p>${esc(body)}</p><div class="ask-actions">${choices.map(([lab, cls], i) => `<button type="button" class="btn ${cls}" data-choice="${i}" ${i ? '' : 'autofocus'}>${esc(lab)}</button>`).join('')}</div>`;
    askBox.onclick = (e) => {
      const b = e.target.closest('[data-choice]');
      if (!b && e.target !== askBox) return;
      askBox.close();
      if (b) choices[+b.dataset.choice][2]?.();
    };
    if (!askBox.open) askBox.showModal();
  }

  /* ---------- Aperçu de la vraie page ---------- */
  const pvBox = document.getElementById('pvd');
  const pv = { sec: '', item: false, lang: 'it', phone: false };
  function openPreview(sec, withItem) {
    Object.assign(pv, { sec, item: withItem, lang: withItem ? ed.tab : 'it' });
    drawPreview();
    pvBox.showModal();
  }
  function drawPreview() {
    const seg = (lab, k, list) => `<div class="seg" role="group" aria-label="${lab}">${list.map(([v, on, html, name]) => `<button type="button" data-${k}="${v}" aria-pressed="${on}" aria-label="${name}">${html}</button>`).join('')}</div>`;
    pvBox.innerHTML = `<div class="pvd-bar"><b class="pvd-t">${t('pvTitle')}</b>
      ${seg(t('pvLang'), 'pvl', LANGS.map((l) => [l, pv.lang === l, flagEl(l) + `<span class="code">${l.toUpperCase()}</span>`, LNAME[ui][l]]))}
      ${seg(t('pvDevice'), 'pvs', [['desk', !pv.phone, icon('screen') + `<span class="lbl">${t('pvDesk')}</span>`, t('pvDesk')], ['phone', pv.phone, icon('phone') + `<span class="lbl">${t('pvPhone')}</span>`, t('pvPhone')]])}
      <button type="button" class="btn btn-line" data-act="pv-close">${icon('x')}${t('pvClose')}</button></div>
      <p class="pvd-note">${icon('info')}<span id="pvd-note"></span></p><div class="pvd-stage${pv.phone ? ' is-phone' : ''}"></div>`;
    loadPreview();
  }
  function loadPreview() {
    const S = SECTIONS[pv.sec];
    const cur = pv.item ? { ...work.item, o: work.rec?.o || null, id: work.idx } : null;
    const records = store[pv.sec].filter((r) => !cur || r.id !== cur.id).map((r) => ({ id: r.id, o: r.o, v: r.v, tr: r.tr, hidden: r.del || r.state === 'draft' }));
    if (cur) records.unshift(cur);
    const note = document.getElementById('pvd-note');
    const noText = cur && pv.lang !== 'it' && cur.tr[pv.lang] !== 'none' && S.fields.some((f) => f.tr && cur.v.it[f.k] && !cur.v[pv.lang][f.k]);
    note.textContent = !cur ? t('pvNow') : (pv.sec === 'racconti' ? t('pvStory') : t('pvItem')) + (noText ? ' ' + t('pvTr') : '');
    const stage = pvBox.querySelector('.pvd-stage');
    const fr = document.createElement('iframe');
    fr.title = t('pvTitle');
    fr.addEventListener('load', () => {
      try {
        window.CISEI_ANTEPRIMA.apply(fr.contentDocument, {
          sec: pv.sec, lang: pv.lang, records, cur, groups,
          isTr: (k) => !!S.fields.find((f) => f.k === k)?.tr,
          mention: (s, l) => ({ auto: [VIS.auto[l], VIS.orig[l]], none: [VIS.only[l]], wait: [`${VIS.only[l]} ${VIS.soon[l]}`], new: [VIS.auto[l], VIS.orig[l]] }[s]),
        });
      } catch (err) { console.error(err); note.textContent = t('pvFail'); }
      fr.classList.add('is-ready');
      stage.querySelector('.pvd-wait')?.remove();
    }, { once: true });
    fr.src = window.CISEI_ANTEPRIMA.url(pv.sec, cur, pv.lang);
    stage.innerHTML = `<p class="pvd-wait">${t('loading')}</p>`;
    stage.append(fr);
  }

  /* ---------- Enregistrer, publier, supprimer ---------- */
  /* Langues déjà traduites que le nouveau texte italien rend peut-être fausses.
     On laisse de côté celles que le membre vient lui-même de corriger. */
  function staleLangs() {
    const { rec, item, sec } = work;
    if (!rec || rec.state !== 'pub') return { keys: [], langs: [] };
    const trKeys = SECTIONS[sec].fields.filter((f) => f.tr).map((f) => f.k);
    // Une date simple s'écrit toute seule dans chaque langue : elle n'est ni à retraduire, ni une correction.
    const autoDate = (l, k) => k === 'when' && !!item.v.it.date && item.v[l].when === fmtDate(item.v.it.date, l);
    const diff = (l) => trKeys.filter((k) => (item.v[l][k] || '') !== (rec.v[l][k] || '') && !autoDate(l, k));
    const keys = diff('it');
    return { keys, langs: keys.length ? TR.filter((l) => ['hand', 'auto'].includes(item.tr[l]) && item.tr[l] === rec.tr[l] && !diff(l).length) : [] };
  }
  function publish() {
    const { keys, langs } = staleLangs();
    const changed = dirty() || work.rec?.state !== 'pub' || !!work.rec.next;
    const done = () => { if (save(true)) { render(); toast(t(changed ? 'toastSaved' : 'toastSame')); } };
    const key = SECTIONS[work.sec].fields.find((f) => f.type === 'title').k;
    if (!langs.length || !(work.item.v.it[key] || '').trim()) { done(); return; }
    ask(t('staleAsk'), t('staleBody')(langs.map((l) => LNAME[ui][l].toLowerCase()).join(', ')), [
      [t('back1'), 'btn-line'],
      [t('staleKeep'), 'btn-line', done],
      [t('staleRedo'), 'btn-primary', () => { langs.forEach((l) => { work.item.tr[l] = 'auto'; keys.forEach((k) => { work.item.v[l][k] = ''; }); }); done(); }],
    ]);
  }
  function save(publish) {
    const { sec, item } = work;
    const key = SECTIONS[sec].fields.find((f) => f.type === 'title').k;
    if (publish && !(item.v.it[key] || '').trim()) {
      ed.tab = 'it'; render();
      const inp = document.getElementById('f-' + key);
      inp.classList.add('is-bad'); inp.setAttribute('aria-invalid', 'true'); inp.focus();
      toast(t('needTitle'));
      return false;
    }
    let rec = work.rec;
    if (!rec) {
      rec = { id: Math.max(-1, ...store[sec].map((r) => r.id)) + 1, o: null, v: null, tr: null, state: 'draft', next: null, del: false };
      store[sec].unshift(rec);
    }
    const wasPub = work.rec?.state === 'pub';
    if (publish) TR.forEach((l) => { if (item.tr[l] === 'new') item.tr[l] = 'auto'; });
    const old = work.rec ? clone(publish || !rec.next ? { v: rec.v, tr: rec.tr } : rec.next) : null;
    const what = old && (wasPub || !publish) ? changes(sec, old, item) : null;
    if (publish || rec.state === 'draft') { Object.assign(rec, clone(item)); rec.next = null; } else rec.next = isEmpty(changes(sec, rec, item)) ? null : clone(item);
    if (publish) rec.state = 'pub';
    // « Mettre à jour » sans rien avoir changé ne laisse pas de trace.
    if (!what || !isEmpty(what)) { rec.fresh = true; rec.mod = note(publish ? (wasPub ? 'upd' : 'pub') : old ? 'save' : 'draft', sec, rec, nameOf(sec, item.v), what); }
    const hash = `#/s/${sec}/${rec.id}`;
    if (location.hash !== hash) { history.replaceState(null, '', hash); lastHash = hash; }
    openWork(sec, rec.id);
    return true;
  }
  function remove(sec, id) {
    const rec = find(sec, id);
    const nm = nameOf(sec, rec.v);
    const was = rec.state === 'pub';
    ask(t('delAsk')(nm), t(was ? 'delBody' : 'delBodyDraft'), [
      [t('cancel'), 'btn-line'],
      [t('del'), 'btn-danger', () => {
        rec.del = true; rec.delBy = note('del', sec, rec, nm); work = null;
        if (route().name === 'list' && location.hash === `#/s/${sec}`) render(); else location.hash = `#/s/${sec}`;
        const acts = [[t('undo'), () => { rec.del = false; note('restore', sec, rec, nm); render(); }]];
        if (was) acts.push([t('seePage'), () => openPreview(sec, false)]);
        toast(t(was ? 'delDone' : 'delDoneDraft')(nm), acts);
        document.getElementById('main')?.focus({ preventScroll: true });
      }],
    ]);
  }
  function askLeave(to) {
    const go = () => { work = null; location.hash = to; };
    ask(t('leaveAsk'), t('leaveBody'), [
      [t('stay'), 'btn-line'],
      [t('leave'), 'btn-text is-danger', go],
      [t('saveLeave'), 'btn-primary', () => { save(false); go(); toast(t('toastDraft')); }],
    ]);
  }
  function setFile(k, file) {
    const f = SECTIONS[work.sec].fields.find((x) => x.k === k);
    if (!file) return;
    if (!(f.type === 'image' ? /^image\// : /^application\/pdf$/).test(file.type)) { toast(t('badFile')); return; }
    // Le fichier reste dans le navigateur : rien n'est envoyé.
    work.item.v.it[k] = URL.createObjectURL(file);
    work.item.v.it[k + 'Name'] = file.name;
    render();
  }

  /* ---------- Connexion ---------- */
  function viewLogin() {
    return `
<div class="login view">
  <figure class="login-art"><figcaption><p>${t('artTitle')}<br><em>${t('artEm')}</em></p><small>${t('artSub')}</small></figcaption></figure>
  <div class="login-side">
    <div class="login-top"><a class="brand" href="#/login"><img src="../img/logo-cisei.svg" alt=""><span><b>CISEI</b><small>${t('reserved')}</small></span></a>${langSeg()}</div>
    <div class="login-box">
      <h1>${t('loginTitle')}</h1>
      <p class="lead">${t('loginLead')}</p>
      <form id="login-form" novalidate>
        <div class="field"><label for="em">${t('email')}</label><input class="input" id="em" type="email" autocomplete="off"></div>
        <div class="field"><label for="pw">${t('password')}</label><input class="input" id="pw" type="password" autocomplete="off"></div>
        <button class="btn btn-primary btn-block" type="submit">${t('loginBtn')}</button>
      </form>
      <div class="notice s-orig">${icon('info')}<div>${t('demoLogin')}</div></div>
      <p class="login-help">${t('forgot')}</p>
    </div>
  </div>
</div>`;
  }

  /* ---------- Rendu ---------- */
  let lastHash = null;
  const FOCUS_KEYS = ['data-ui', 'data-tab', 'data-pv', 'data-act', 'data-lang-toggle', 'data-filter', 'data-logf', 'data-stp', 'data-stf', 'data-stm', 'data-stg', 'data-stx', 'data-mbrole'];
  const DIALOG_FOCUS = '#ask, #pvd';
  function focusKey() {
    const el = document.activeElement;
    if (!el || el === document.body || el.closest(DIALOG_FOCUS)) return null;
    if (el.id) return '#' + CSS.escape(el.id);
    const k = FOCUS_KEYS.find((a) => el.hasAttribute(a));
    const id = ['id', 'sec'].map((x) => (el.dataset[x] ? `[data-${x}="${CSS.escape(el.dataset[x])}"]` : '')).join('');
    const box = el.closest('.card[id]'); // le même bouton peut exister dans deux blocs
    return k ? `${box ? `#${box.id} ` : ''}[${k}="${CSS.escape(el.getAttribute(k))}"]${id}` : null;
  }
  function render() {
    document.documentElement.lang = ui;
    band.innerHTML = `${icon('info')}<span>${t(route().name === 'stats' && !statState.empty ? 'stBand' : 'band')}</span>`;
    const r = route();
    document.title = `CISEI — ${r.name === 'login' ? t('loginTitle') : r.sec ? t(r.sec) : t(['trash', 'log', 'stats', 'membri'].includes(r.name) ? r.name : 'dashboard')}`;
    const fk = focusKey();
    if (r.name === 'login') { root.innerHTML = viewLogin(); lastHash = location.hash; markDirty(); restoreFocus(fk); return; }
    const inner = r.name === 'list' ? viewList(r.sec) : r.name === 'edit' ? viewEdit(r.sec, r.idx) : r.name === 'trash' ? viewTrash() : r.name === 'log' ? viewLog() : r.name === 'stats' ? viewStats() : r.name === 'membri' ? viewMembers() : viewDash();
    root.innerHTML = shell(r, inner);
    // L'animation d'entrée ne joue qu'au changement de page, pas à chaque clic.
    if (location.hash === lastHash) document.getElementById('main')?.classList.remove('view');
    lastHash = location.hash;
    if (r.name === 'list') updateFoot(r.sec);
    markDirty();
    restoreFocus(fk);
  }
  function restoreFocus(fk) {
    if (fk) (document.querySelector(fk) || document.getElementById('main'))?.focus({ preventScroll: true });
  }
  function updateFoot(sec) {
    const foot = document.getElementById('foot');
    if (foot) foot.textContent = `${rows.count} ${t('shown')} ${total(sec)} ${t('results')}`;
  }

  let toastTimer;
  function toast(msg, acts = []) {
    const el = document.getElementById('toast');
    el.innerHTML = `${icon('info')}<span>${esc(msg)}</span>${acts.map(([lab], i) => `<button type="button" data-i="${i}">${esc(lab)}</button>`).join('')}`;
    el.onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) { el.classList.remove('is-on'); acts[+b.dataset.i][1](); } };
    el.classList.toggle('has-acts', acts.length > 0);
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), acts.length ? 10000 : 5000);
  }

  /* ---------- Événements ---------- */
  document.addEventListener('click', (e) => {
    const go = e.target.closest('a[href^="#/"]');
    if (go && dirty() && go.getAttribute('href') !== location.hash) { e.preventDefault(); askLeave(go.getAttribute('href')); return; }
    if (navOpen && e.target.closest('.side a')) { navOpen = false; if (e.target.closest('.side a').getAttribute('href') === location.hash) render(); }
    const el = e.target.closest('[data-ui],[data-act],[data-tab],[data-filter],[data-pv],[data-pvl],[data-pvs],[data-logf],[data-stp],[data-stf],[data-stm],[data-stg],[data-stx],[data-stq]');
    if (!el) return;
    if (el.dataset.ui) { ui = el.dataset.ui; store_set(ui); document.getElementById('toast').classList.remove('is-on'); render(); return; }
    if (el.dataset.stp) {
      const fromList = el.closest('.hb-y'); // choisi en bas de page : on remonte aux chiffres de l'année
      statPeriod(el.dataset.stp);
      if (fromList) { document.getElementById('st-set').scrollIntoView({ block: 'start' }); document.querySelector(`#st-set [data-stp="${statState.p}"]`)?.focus({ preventScroll: true }); }
      return;
    }
    if (el.dataset.stf) { const [k, i] = el.dataset.stf.split(':'); statPick(k, +i); return; }
    if (el.dataset.stm) { statSet({ m: el.dataset.stm }); return; }
    if (el.dataset.stg) { statSet({ g: el.dataset.stg }); return; }
    if (el.dataset.stx) { statState.open[el.dataset.stx] = !statState.open[el.dataset.stx]; render(); return; }
    if (el.dataset.stq) {
      const to = document.getElementById(el.dataset.stq);
      to.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      to.setAttribute('tabindex', '-1'); to.focus({ preventScroll: true }); return;
    }
    if (el.dataset.logf) { logState.f = el.dataset.logf; render(); return; }
    if (el.dataset.pvl) { pv.lang = el.dataset.pvl; drawPreview(); pvBox.querySelector(`[data-pvl="${pv.lang}"]`).focus(); return; }
    if (el.dataset.pvs) { pv.phone = el.dataset.pvs === 'phone'; drawPreview(); pvBox.querySelector(`[data-pvs="${el.dataset.pvs}"]`).focus(); return; }
    if (el.dataset.tab) { ed.tab = el.dataset.tab; render(); return; }
    if (el.dataset.pv) { ed.pv = el.dataset.pv; render(); document.getElementById('pv')?.scrollIntoView({ block: 'nearest' }); return; }
    if (el.dataset.filter !== undefined) {
      listState.f = el.dataset.filter;
      const sec = route().sec;
      document.getElementById('rows').innerHTML = rows(sec);
      document.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.filter === listState.f));
      updateFoot(sec);
      return;
    }
    const act = el.dataset.act;
    const r = route();
    const item = r.name === 'edit' && work ? work.item : null;
    const trState = work?.rec?.state === 'pub' ? 'auto' : 'new';
    if (act === 'open-nav') { navOpen = true; render(); }
    else if (act === 'close-nav') { navOpen = false; render(); }
    else if (act === 'pv') { e.preventDefault(); document.getElementById('pv')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    else if (act === 'csv') downloadCsv();
    else if (act === 'rte') toast(t('toastRte'));
    else if (act === 'st-reset') statSet(statStart());
    else if (act === 'st-more') { statState.more = !statState.more; render(); }
    else if (act === 'st-empty') { statState.empty = !statState.empty; render(); }
    else if (act === 'mb-open') { mbForm.open = true; render(); document.getElementById('mb-name').focus(); }
    else if (act === 'mb-close') { Object.assign(mbForm, { open: false, name: '', mail: '', role: 'memb' }); render(); document.querySelector('[data-act="mb-open"]').focus(); }
    else if (act?.startsWith('mb-')) memberAct(act, member(el.dataset.id));
    else if (act === 'publish' && item) publish();
    else if (act === 'save' && item) { const changed = dirty() || !work.rec; save(false); render(); toast(t(changed ? 'toastDraft' : 'toastSame')); }
    else if (act === 'discard' && item) { openWork(r.sec, r.idx); ed.hand = {}; render(); }
    else if (act === 'drop-pending' && item) ask(t('dropAsk'), t('dropAskBody'), [[t('cancel'), 'btn-line'], [t('dropPending'), 'btn-danger', () => {
      work.rec.next = null; work.rec.mod = note('drop', r.sec, work.rec, nameOf(r.sec, work.rec.v)); openWork(r.sec, r.idx); render();
    }]]);
    else if (act === 'preview' && item) openPreview(r.sec, true);
    else if (act === 'page') openPreview(r.sec, false);
    else if (act === 'pv-close') pvBox.close();
    else if (act === 'del') remove(r.sec, el.dataset.id);
    else if (act === 'restore') { const x = find(el.dataset.sec, el.dataset.id); x.del = false; note('restore', el.dataset.sec, x, nameOf(el.dataset.sec, x.v)); render(); toast(t('restored')(nameOf(el.dataset.sec, x.v)), x.state === 'pub' ? [[t('seePage'), () => openPreview(el.dataset.sec, false)]] : []); }
    else if (act === 'kill') {
      const { sec, id } = el.dataset;
      const x = find(sec, id);
      ask(t('killAsk')(nameOf(sec, x.v)), t('killBody'), [[t('cancel'), 'btn-line'], [t('kill'), 'btn-danger', () => {
        // Un contenu du site actuel reste connu comme « supprimé », pour que l'aperçu continue de le masquer.
        x.gone = true; note('kill', sec, x, nameOf(sec, x.v)); render(); toast(t('killed'));
      }]]);
    } else if (act === 'clear' && item) { item.v.it[el.dataset.k] = ''; delete item.v.it[el.dataset.k + 'Name']; render(); }
    else if (act === 'hand' && item) { ed.hand[ed.tab] = true; item.tr[ed.tab] = 'hand'; render(); toast(t('toastHand')); }
    else if (act === 'retr' && item) {
      // L'ancien texte s'efface : il ne doit pas repartir en ligne comme « traduit automatiquement ».
      SECTIONS[r.sec].fields.filter((f) => f.tr).forEach((f) => { item.v[ed.tab][f.k] = f.k === 'when' && item.v.it.when === fmtDate(item.v.it.date, 'it') ? fmtDate(item.v.it.date, ed.tab) : ''; });
      item.tr[ed.tab] = trState; ed.hand[ed.tab] = false; render(); toast(t('toastTr'));
    }
    else if (act === 'enable' && item) { item.tr[ed.tab] = trState; render(); toast(t('toastTr')); }
  });

  document.addEventListener('change', (e) => {
    if (e.target.dataset?.file && work) { setFile(e.target.dataset.file, e.target.files[0]); return; }
    const l = e.target.dataset?.langToggle;
    if (!l || !work) return;
    if (!e.target.checked) ed.was[l] = work.item.tr[l];
    const back = ed.was[l] || work.rec?.tr[l];
    work.item.tr[l] = !e.target.checked ? 'none' : back && back !== 'none' ? back : work.rec?.state === 'pub' ? 'auto' : 'new';
    render();
  });
  // Glisser-déposer un fichier sur la zone prévue
  document.addEventListener('dragover', (e) => { if (e.target.closest?.('.drop')) e.preventDefault(); });
  document.addEventListener('drop', (e) => {
    const inp = e.target.closest?.('.drop')?.querySelector('[data-file]');
    if (inp && work) { e.preventDefault(); setFile(inp.dataset.file, e.dataTransfer.files[0]); }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'q') {
      listState.q = e.target.value;
      const sec = route().sec;
      document.getElementById('rows').innerHTML = rows(sec);
      updateFoot(sec);
      return;
    }
    // Garde ce que le membre tape dans la version italienne (et les corrections à la main).
    const m = e.target.id && e.target.id.match(/^f-(\w+)$/);
    if (!work || !m || e.target.type === 'file') return;
    e.target.classList.remove('is-bad');
    const val = e.target.value;
    if (m[1] === 'date') {
      // Remettre la date d'origine rend aussi la période d'origine (« 2 maggio – 5 agosto 2017 »).
      const src = work.rec && (work.rec.next || work.rec).v;
      LANGS.forEach((l) => Object.assign(work.item.v[l], { date: val, when: src && src.it.date === val ? src[l].when : fmtDate(val, l) }));
      const shown = document.getElementById('f-when'); if (shown) shown.value = work.item.v.it.when || '';
    }
    else work.item.v[ed.tab][m[1]] = val;
    markDirty();
  });

  document.addEventListener('submit', (e) => {
    if (e.target.id === 'login-form') { e.preventDefault(); location.hash = '#/'; }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navOpen) { navOpen = false; render(); document.querySelector('.burger')?.focus(); }
  });

  window.addEventListener('hashchange', () => {
    if (location.hash !== work?.hash) { pvBox.close(); askBox.close(); } // pas de fenêtre ouverte au-dessus d'une autre page
    // Bouton « Précédent » du navigateur avec des modifications non enregistrées : on revient et on demande.
    if (dirty()) {
      if (location.hash === work.hash) return;
      const to = location.hash;
      location.hash = work.hash;
      askLeave(to);
      return;
    }
    if (location.hash === lastHash) return;
    navOpen = false; work = null;
    const r = route();
    if (r.name === 'list') { listState.q = ''; listState.f = ''; }
    if (r.name === 'edit') { ed.tab = 'it'; ed.hand = {}; }
    render();
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  });
  window.addEventListener('beforeunload', (e) => { if (dirty()) e.preventDefault(); });
  window.addEventListener('scroll', () => document.querySelector('.top')?.classList.toggle('is-scrolled', scrollY > 4), { passive: true });

  if (!location.hash) location.hash = '#/login';
  render();
})();

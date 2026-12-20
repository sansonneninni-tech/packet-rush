# Dentro · Documentari interattivi

La radice ospita sette capitoli, con 67 scene. Il vecchio gioco rimane in classico/ con i salvataggi originali. GitHub Pages pubblica la radice di main sotto /packet-rush/. Mantenere relativi tutti i percorsi. Per le prove avviare un server HTTP nella cartella del progetto, per esempio con `python3 -m http.server 8834`. Aprendo direttamente il file index.html il browser può bloccare i moduli e i dati della voce.

- Il racconto deve essere comprensibile a chi parte da zero. Mostrare prima l’esempio quotidiano, dare il nome al fenomeno e proporre un gesto con un risultato visibile.
- film.js coordina audio, scorrimento e prove. Per la prima storia, voice.json si trova nella radice e i dieci MP3 in audio/. Per ogni nuovo capitolo i dati della voce e gli MP3 partono da audio/<id>/. La durata deve corrispondere alla traccia, il testo a scenes[i].text. In Chrome il server locale può riavviare la voce dopo uno spostamento se non supporta richieste parziali. Conservare il caricamento delle tracce in memoria e aggiornare goalScroll anche durante lo scorrimento manuale, altrimenti tornando in cima può restare visibile la seconda scena.
- studio.js gestisce i modelli in phone.js, micro.js e network.js. lib/three.js comprende anche RoomEnvironment e RoundedBoxGeometry. Non sostituirlo con la sola libreria di base. Su WebKit mantenere overflow clip su #film per evitare uno spostamento laterale al tocco.
- Prima della pubblicazione verificare in Chrome e WebKit la sequenza completa, pausa e ripresa, scorrimento fino in cima, selezione dal menu, tre luci e otto interruttori sia sul modello sia dai comandi, nuovo invio del terzo pacchetto e prova finale. Guardare sia 1280 × 720 sia uno schermo stretto. Ripetere sul collegamento pubblico e aprire classico/.

## Come aggiungere un capitolo

- In corso.js il campo id corrisponde al nome del file JS e della copertina WebP in copertine/. Esempio di collegamento diretto `?capitolo=algoritmi&scena=5`. Nell’indirizzo le scene iniziano da 1, nei modelli e nei file audio da 0. I progressi restano nel browser con chiave dentro.v1.<id>. Il menu offre la ripresa della scena e il titolo riapre il racconto dall’inizio.
- Ogni modulo esporta scenes, challenge e makeChapter. Tenere DOM e oggetti 3D dentro makeChapter per consentire anche la verifica dei testi da Node. La durata del capitolo e il numero di segmenti dipendono dai dati del capitolo, senza presumere che ci siano sempre dieci scene. Le prove finali attuali hanno quattro o cinque passi.
- Per gli esperimenti action.auto(t) indica il valore durante il racconto. Il gesto dell’utente mette in pausa e passa al modello il valore scelto con t vicino a 1. Verificare anche la selezione da menu e la riduzione del movimento con time uguale a 0.
- Su un server HTTP locale con coda piccola molte richieste in parallelo possono causare connection reset. Precaricare gli MP3 due alla volta, partendo dalla scena scelta. Nei test di riproduzione contare gli eventi play. Un evento playing può ripetersi a metà traccia se il browser attende altri dati.
- Controllare numeri delle scene, audio, pulsanti e cursori dei nuovi capitoli, passaggio al successivo, ripresa dopo ricarica e corrispondenza tra voci, modelli e anteprime. Conservare il primo capitolo e classico/.

- In percorsi.js i sette ripiani e in sito.js i comandi sul modello usano userData.choice. Studio deve accettare anche il valore 0. Provare il clic sul cuore guasto, la riparazione con JS e il cambio del livello tramite il ripiano. Verificare il risultato dopo il disegno del fotogramma, perché il testo si aggiorna prima del modello.
- Il confronto dei quattro casi si trova nella scena 7 di algoritmi.js. A 64 foto verificare 1 accesso, 7 confronti dimezzando, 64 in fila, 2016 confronti a coppie. Mostrare le formule solo su richiesta. I dati dei tre mesi in imparare.js sono esempi. Non usare il test finale per scegliere la soglia.
- Dopo una modifica coordinata a copione, modelli e navigazione, aggiornare i suffissi di versione degli indirizzi in index.html e film.js. Verificare anche la pagina pubblicata e le miniature dal menu.

## Packet Rush in classico/

Gioco statico in italiano, senza compilazione. Pubblicato su GitHub Pages dalla radice di main. Conservare i percorsi relativi perché il sito è sotto /packet-rush/. Niente chiavi o credenziali nel client.

- Eseguire i controlli in Chrome e WebKit, aprendo anche il diario e una missione a schermo stretto. Nei gestori onclick scritti nell’HTML, id è l’attributo del pulsante. Passare l’indice numerico già risolto, altrimenti il diario e il riavvio ricevono una stringa vuota.
- I progressi locali in packetV1 usano gli indici di worlds.js. Migrare i salvataggi se si cambia l’ordine. Le note restano locali.
- Il modello integrato del browser può non supportare l’italiano. Mantenere autoverifica e copia manuale anche quando LanguageModel esiste. Non inviare appunti a servizi esterni automaticamente.
- Verificare che gli input a cursore restino presenti durante il trascinamento. Aggiornare le etichette durante input e ricostruire il pannello al rilascio.
- Verificare il sito pubblicato e la mappa roadmap.html. Controllare che la soglia e i tempi della prima gara corrispondano.

## Lezioni interattive
La mappa, il primo ingresso e Continua chiamano lesson(indice), che introduce la scena quotidiana. start(indice) avvia solo la prova. Non confondere i due punti di ingresso. Prima di pubblicare provare il ritorno da «Rivedi esempio» a metà di un esercizio, il campionamento dei pixel su HTTP e la modalità di riduzione del movimento. Durante la lezione le frecce della tastiera non devono avviare la pista.

## Modalità guidata
- play.js indica il prossimo gesto. Verificare che ogni evidenziazione apra davvero il passo successivo. Sui cursori, aggiornare la guida durante input senza rimpiazzare l’elemento. Nel laboratorio dei gruppi selezionare .scatter, perché il secondo figlio può essere il titolo.
- Iniziare senza sigle non spiegate. Tenere le formule nel pannello facoltativo di fine prova. Verificare sempre che in 1280 × 720 sia visibile la reazione al gesto.
- packetV1 conserva anche la prova in corso. Cambiando la struttura dei dati, aggiornare la versione di resume. Controllare nuova partita e riapertura di una vecchia sessione.

I collegamenti #inizio e #foto devono funzionare anche cambiando solo la parte dopo il cancelletto in una scheda già aperta. Provare entrambi senza ricaricare il sito.

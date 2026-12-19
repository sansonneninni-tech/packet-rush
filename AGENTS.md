# Dentro · Il viaggio di una foto

La radice ospita il primo capitolo, con dieci scene. Il vecchio gioco rimane in classico/ con i salvataggi originali. GitHub Pages pubblica la radice di main sotto /packet-rush/. Mantenere relativi tutti i percorsi. Per le prove avviare un server HTTP nella cartella del progetto, per esempio con `python3 -m http.server 8834`. Aprendo direttamente il file index.html il browser può bloccare i moduli e i dati della voce.

- Il racconto deve essere comprensibile a chi parte da zero. Mostrare prima l’esempio quotidiano, dare il nome al fenomeno e proporre un gesto con un risultato visibile.
- film.js coordina audio, scorrimento e prove. Le durate di voice.json devono corrispondere a quelle delle dieci tracce in audio/. In Chrome il server locale può riavviare la voce dopo uno spostamento se non supporta richieste parziali. Conservare il caricamento delle tracce in memoria e aggiornare goalScroll anche durante lo scorrimento manuale, altrimenti tornando in cima può restare visibile la seconda scena.
- studio.js gestisce i modelli in phone.js, micro.js e network.js. lib/three.js comprende anche RoomEnvironment e RoundedBoxGeometry. Non sostituirlo con la sola libreria di base. Su WebKit mantenere overflow clip su #film per evitare uno spostamento laterale al tocco.
- Prima della pubblicazione verificare in Chrome e WebKit la sequenza completa, pausa e ripresa, scorrimento fino in cima, selezione dal menu, tre luci e otto interruttori sia sul modello sia dai comandi, nuovo invio del terzo pacchetto e prova finale. Guardare sia 1280 × 720 sia uno schermo stretto. Ripetere sul collegamento pubblico e aprire classico/.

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

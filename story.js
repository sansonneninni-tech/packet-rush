let studying=false,step=0,pausedLab=null
// Ogni scena descrive un gesto, mostra una conseguenza e introduce un solo concetto.
const tasks=[
'Sei il pacchetto giallo. Clicca la pista che impiega al massimo <strong>50 millisecondi</strong>. Somma i tempi se ci sono due tratti.',
'Premi <strong>Avanza di un passo</strong> più volte. Quando riconosci il giro, cambia strada e avanza fino a Fine.',
'Apri la casella centrale. Cerca il numero giallo in quattro tentativi, dimezzando l’area ogni volta.',
'Trascina il cursore a destra fino a 1.024. Scegli un metodo e premi <strong>Cerca</strong>. Hai 12 controlli.',
'Fai uscire i file nell’ordine giallo. Ogni clic prende un file a sinistra o a destra.',
'Segui il lavoro in azzurro. Clicca sulla sigla del componente che può svolgerlo.',
'Parti da A. Clicca un nodo alla volta seguendo le frecce. Arriva a S spendendo al massimo 9 millisecondi.',
'Tocca due lettere per stendere un cavo. Usa 4 cavi e prova a romperne uno con <strong>Simula i guasti</strong>.',
'Dividi i 3 arrivi tra A e B. Premi <strong>Invia turno</strong> quattro volte. Devono passare tutti e 12.',
'Guarda l’indirizzo sotto il pacchetto. Scegli se consegnarlo direttamente o passare dal router.',
'Clicca il livello che svolge il compito azzurro. Costruisci la pila dal basso verso l’alto.',
'Tocca le 3 righe sospette della mail. Puoi deselezionarle. Poi premi <strong>Segnala e isola</strong>.',
'Attiva il filtro in un punto del percorso e prova la linea. Deve ricevere soltanto i 4 clienti.',
'Tocca il nuovo server per aggiornare la rubrica. Fai scadere la vecchia copia e apri il sito.',
'Leggi l’azione azzurra. Tocca lo strumento che la realizza per scaricare l’album in sicurezza.',
'Tocca un componente alla volta per costruire la galleria e salvare una foto tra i preferiti.',
'Guarda il simbolo nella scheda illuminata. Scegli giorno o notte per ciascuna foto, poi prova il modello.',
'Trascina un cursore verso i punti a sinistra e l’altro verso quelli a destra. Aggiorna le medie.',
'Clicca ogni blocco più volte per cambiare gruppo. Tieni unite le lettere uguali. Servono 2 eventi per imparare, 1 per scegliere e 1 per il test.',
'Tocca i mesi in ordine cronologico. Poi scegli il modello con più risposte corrette in validazione.'
]
const stories=[
[
['Cosa succede quando invii una foto?','Hai appena fotografato il tramonto. Vuoi mandarlo a Giulia. Rallentiamo quel secondo per vedere cosa fa il telefono.','Invia la foto a Giulia'],
['Dentro la foto ci sono numeri','Ogni puntino dell’immagine si chiama <b>pixel</b>. Tre numeri indicano quanto rosso (R), verde (G) e blu (B) contiene. Sono un esempio di <b>dati</b>, informazioni che il telefono può elaborare.','Dividi i dati in pacchetti'],
['Come tanti piccoli pacchi','Per viaggiare in rete, i dati del file vengono divisi in parti. Ogni <b>pacchetto</b> porta anche informazioni per raggiungere la destinazione. Qui ne mostriamo solo quattro.','Fai partire i pacchetti'],
['Dove passano davvero?','Il Wi-Fi usa onde radio per arrivare al <b>router</b>, l’apparecchio che smista i dati. Da lì possono proseguire come impulsi di luce nella fibra fino al <b>server</b>, il computer del servizio di chat.','Consegna la foto'],
['La foto riappare','Il servizio inoltra i dati. L’app di Giulia li ricompone e mostra la foto. La tua copia è ancora sul tuo telefono.','Confronta due strade'],
['Più tappe, meno tempo?','Un <b>millisecondo</b> è un millesimo di secondo. Si scrive <b>ms</b>. Guarda i due viaggi rallentati. Sulla seconda strada devi sommare il tempo delle due tappe.','Prova a guidare tu']
],
[
['L’esportazione non finisce','Immagina che il programma continui a controllare lo stesso file. Una sequenza di regole da seguire si chiama <b>algoritmo</b>. Cosa succede se una regola ti rimanda sempre indietro?','Esegui le regole'],
['Sei tornato al punto di partenza','Se lo stato si ripete identico, il giro continua. Qui lo vediamo. La <b>calcolabilità</b> studia quali problemi possiamo risolvere con un algoritmo. Nessun programma sa prevedere per tutti i programmi possibili se si fermeranno.','Interrompi il giro']
],
[
['Qual è lo scatto numero 6?','Immagina sette scatti ordinati dal primo all’ultimo. Potresti aprirli uno alla volta. Invece guarda cosa succede partendo dal centro.','Apri il quarto scatto'],
['Hai escluso quattro foto','Il 6 viene dopo il 4. Ora restano 5, 6 e 7. Ripeti il gesto al centro. Si chiama <b>ricerca binaria</b>, perché ogni volta dividi in due la zona da cercare.','Cerca in 15 scatti']
],
[
['Se raddoppi le foto, quanto aspetti?','Con 8 foto ordinate, aprendole una per volta potresti doverle controllare tutte. Se dimezzi ogni volta la ricerca bastano al massimo 4 controlli.','Raddoppia le foto'],
['Il lavoro cresce a ritmi diversi','Ora una ricerca passa da 8 a 16 controlli, l’altra da 4 a 5. La <b>O grande</b> descrive come può crescere il lavoro. Scriviamo <b>O(n)</b> per la scansione e <b>O(log n)</b> per i dimezzamenti. Qui n è il numero di foto.','Aumenta ancora le foto']
],
[
['La stampante o il tasto Annulla?','Hai inviato tre foto alla stampante. In una <b>coda</b> passa prima la prima arrivata. Pensa invece alle modifiche che hai fatto su una foto. Quale toglie Annulla?','Confronta le uscite'],
['Stessi file, ordine diverso','Annulla toglie l’ultima modifica. È una <b>pila</b>, come i piatti che prendi dall’alto. Una struttura dati è un modo di organizzare le informazioni che rende certi gesti più semplici.','Organizza le consegne']
],
[
['Apri un video sul Mac','Immagina l’<b>SSD</b> come un armadio che conserva il video anche a Mac spento. La <b>RAM</b> è il piano di lavoro temporaneo su cui appoggi i fotogrammi che ti servono.','Applica un effetto'],
['Chi fa i calcoli?','La <b>CPU</b> coordina le operazioni generali. La <b>GPU</b> può fare lo stesso calcolo su moltissimi pixel insieme, per esempio per schiarire la scena.','Entra nel Mac']
],
[
['Una mappa per la foto','Le lettere sono incroci, le linee sono strade. In informatica si chiamano <b>nodi</b> e <b>archi</b>. L’insieme è un <b>grafo</b>. Una freccia indica un senso unico.','Segui le frecce'],
['Somma i tempi, come sulla pista','Tre millisecondi per raggiungere B, altri quattro per raggiungere C. Costo totale 7. Anche se sei arrivato a C, non puoi percorrere la stessa freccia al contrario.','Trova il percorso minimo']
],
[
['Quattro studi, un solo centro','In una rete a <b>stella</b> tutti dipendono da un punto centrale. Se salta il cavo di uno studio, quello studio resta isolato.','Rompi un cavo e confronta'],
['Una strada di riserva','In un <b>anello</b> puoi passare dall’altro lato. Avere un’alternativa si chiama ridondanza. La forma della rete si chiama <b>topologia</b>.','Costruisci la tua rete']
],
[
['La fila alla cassa','Tre clienti arrivano insieme. La prima cassa può servirne due per turno. Se vanno tutti lì, uno aspetta anche se l’altra cassa è libera.','Apri la seconda cassa'],
['Nessuno aspetta','Anche sulle linee di rete c’è un limite ai dati che possono passare. Se ne arrivano troppi si crea una coda. È la <b>congestione</b>.','Distribuisci il traffico']
],
[
['Stesso palazzo o un’altra via?','Un indirizzo <b>IP</b> indica dove recapitare i dati. In questa rete, la scritta <b>/24</b> significa che i primi tre numeri identificano il quartiere.','Cambia il destinatario'],
['Qui serve il router','Prima cambiava solo l’ultimo numero. Ora il quartiere è diverso. Il Mac consegna il pacchetto al <b>router</b> perché lo inoltri fuori dalla rete locale.','Consegna quattro pacchetti']
],
[
['La videochiamata si blocca','Il cavo è scollegato o è l’app che si è bloccata? Per capire dove cercare, il modello <b>ISO/OSI</b> divide il viaggio in sette compiti, detti livelli.','Separa i sette compiti'],
['Dal segnale alla videochiamata','Leggi dal basso. I primi livelli spostano i dati. Quelli superiori organizzano lo scambio e li rendono utilizzabili dalle app. Il modello è una guida per ragionare sui guasti.','Ricostruisci i livelli']
],
[
['Una mail dal tuo studio?','Il messaggio sembra arrivare da chi gestisce il tuo archivio. Dice che perderai le foto. Prima di reagire, guarda bene chi scrive e cosa ti chiede.','Evidenzia i segnali'],
['Un nome quasi identico','Il mittente imita il servizio, mette fretta e chiede la password. È un tentativo di <b>phishing</b>. Controlla dal sito che conosci e segnala il messaggio.','Esamina una nuova mail']
],
[
['La porta dello studio è bloccata','Immagina 16 finti visitatori che impediscono a 4 clienti di entrare. In un attacco <b>DDoS</b> molte sorgenti sovraccaricano un servizio con traffico.','Sposta il controllo a monte'],
['Il filtro deve precedere la strettoia','Se la linea è già piena, filtrare solo sul server è troppo tardi. Qui il fornitore riconosce e ferma il traffico ostile prima che imbocchi la linea.','Proteggi lo studio']
],
[
['Cambi numero, ma hai lo stesso nome','Nel telefono cerchi Giulia per nome. La rubrica trova il numero. Anche per un sito serve passare da un nome, il <b>dominio</b>, a un indirizzo IP.','Cambia server'],
['La rubrica è aggiornata. E la copia?','Il <b>DNS</b> aiuta a trovare il nuovo indirizzo. Per risparmiare tempo il computer conserva anche una copia temporanea, la <b>cache</b>. Finché è valida può usare il vecchio indirizzo.','Aggiorna il portfolio']
],
[
['Apri l’album privato','Come fai a sapere che stai parlando con il sito giusto? Il browser, l’app con cui navighi, trova il server e apre un collegamento. In questo esempio usa <b>TCP</b> per trasportare i dati in ordine.','Proteggi il collegamento'],
['Ora puoi chiedere la foto','<b>TLS</b> verifica il certificato del sito e protegge i dati in viaggio. <b>HTTP</b> regola la domanda e la risposta. Quando lo proteggi con TLS si chiama HTTPS.','Scarica l’album']
],
[
['Tocchi il cuore su una foto','La parte che vedi è il <b>frontend</b>. HTML mette il pulsante, CSS gli dà forma e colore, JavaScript lo fa reagire al clic.','Salva il preferito'],
['Chi se lo ricorda domani?','Il <b>backend</b> lavora sul server. Riceve la richiesta secondo regole chiamate API e controlla i permessi. Può usare il linguaggio SQL per leggere il <b>database</b>, l’archivio delle scelte.','Ricostruisci la galleria']
],
[
['Il computer riconosce la notte?','Mostri alla macchina una foto scura con l’etichetta “notte” e una chiara con l’etichetta “giorno”. Imparare da esempi con risposte si chiama <b>apprendimento supervisionato</b>.','Mostra una notte illuminata'],
['Ha sbagliato. Perché?','Questo modello confronta solo la luminosità. I fari rendono la notte più simile al suo esempio di giorno. Il modello non vede ciò che non abbiamo scelto di misurare.','Addestra il modello']
],
[
['E senza suggerire la risposta?','Ogni punto rappresenta uno scatto. A sinistra trovi quelli scuri, a destra quelli chiari. Mettiamo due riferimenti, chiamati <b>centri</b>.','Raggruppa per vicinanza'],
['Gruppi senza nomi','Ogni scatto va al centro più vicino. Poi il centro si sposta verso la media del gruppo. È <b>apprendimento non supervisionato</b>. Nessuno ha detto alla macchina cosa siano il giorno e la notte.','Sposta i centri']
],
[
['Un esame con le domande già viste','Se una raffica di scatti finisce sia negli esempi sia nell’esame, la macchina può sembrare bravissima solo perché le immagini sono quasi identiche.','Separa i servizi fotografici'],
['Studiare, scegliere, verificare','Con il <b>training</b> il modello impara. Con la <b>validazione</b> confronti le versioni. Il <b>test</b> è la verifica finale su immagini nuove. Le foto di uno stesso evento restano insieme.','Dividi il tuo archivio']
],
[
['Puoi prevedere il mese prossimo?','Per simulare il futuro, usa il mese più vecchio per imparare. Tieni quello successivo per confrontare due versioni. L’ultimo resta chiuso.','Confronta le versioni'],
['L’ultima busta resta chiusa','Scegli usando la validazione. Solo dopo apri il test per scoprire come va su dati nuovi. Se usassi il test per scegliere, avresti già sbirciato l’esame.','Prova con tre mesi']
]
]
function lesson(i,k=0){
 if(drive)return
 if(pausedLab?.id!==i)pausedLab=null
 modal.close();studying=true;arcade=null;roadOff();step=k;id=state.id=i;w=worlds[i];s={}
 state.introduced=true;save()
 let a=stories[i],last=k===a.length-1,[title,body,label]=a[k]
 $('game').className='lesson'
 let go=last?'resumeLesson('+i+')':'lesson('+i+','+(k+1)+')'
 arena.innerHTML='<article class="story"><div class="visual" id="visual">'+picture(i,k)+'</div><div class="script"><div class="eyebrow">'+w[0]+'　·　'+(k+1)+' / '+a.length+'</div><div class="progress">'+a.map((_,j)=>'<i class="'+(j<=k?'lit':'')+'"></i>').join('')+'</div><h1 tabindex="-1">'+title+'</h1><p>'+body+'</p>'+btn((pausedLab&&last?'Riprendi la prova':label)+ic('arrow-right'),go,'btn advance')+'<div class="under">'+(k?btn('← Indietro','lesson('+i+','+(k-1)+')','back'):'')+btn(ic('rotate-ccw')+'Rivedi','lesson('+i+','+k+')','replay')+(last?'':btn(pausedLab?'Riprendi la prova':'Vai alla prova','resumeLesson('+i+')','skip'))+'</div></div></article>'
 tools.innerHTML='';window.scrollTo(0,0)
 if(!i&&k===1)sample()
 if(!i&&k===2)arena.querySelectorAll('.parcel').forEach((el,j)=>{
 el.outerHTML=btn(j+1,'inspectParcel('+j+')','parcel')
 })
 if(!i&&k===3&&!mutedMotion.matches){
 let panel=arena.querySelector('.routeDemo')
 panel.insertAdjacentHTML('afterend',btn('Pausa','toggleTrip(this)','pauseTrip'))
 }
 if(i===2&&k===1)arena.querySelectorAll('.digit').forEach((el,j)=>{if(j<4)el.style.animationDelay=(j*.15)+'s'})

 if(i===7&&k===1)arena.querySelector('.netdemo').insertAdjacentHTML('afterend',btn('Ripara il cavo','switchCable(this)','pauseTrip'))
 if(i===17&&k===1)arena.querySelector('.dots').classList.add('separate')

}
function sample(){
 let el=$('snapshot')
 function pick(e){
 if(!el.isConnected||!el.naturalWidth)return
 let r=el.getBoundingClientRect(),x=e?(e.clientX-r.left)/r.width:.62,y=e?(e.clientY-r.top)/r.height:.72
 let ctx=document.createElement('canvas').getContext('2d')
 try{ctx.drawImage(el,Math.floor(x*el.naturalWidth),Math.floor(y*el.naturalHeight),1,1,0,0,1,1)
 let rgb=ctx.getImageData(0,0,1,1).data
 $('pixel').innerHTML='<b style="background:rgb('+[...rgb].slice(0,3).join(',')+')"></b>R '+rgb[0]+'　G '+rgb[1]+'　B '+rgb[2]
 $('pin').style.cssText='left:'+x*100+'%;top:'+y*100+'%'}catch{$('pixel').textContent='Rosso · Verde · Blu'}
 }
 el.onclick=pick;el.onload=()=>pick();if(el.complete)pick()
}
function picture(i,k){
 const photo='<img class="shot" src="tramonto.webp" alt="Tramonto sul mare a Polignano">'
 const phone=(label,inside)=>'<div class="mobile"><b>'+label+'</b>'+inside+'<i></i></div>'
 const group=(...x)=>'<div class="objects">'+x.join('')+'</div>'
 const box=(v,hi=false)=>'<div class="tile '+(hi?'hi':'')+'">'+v+'</div>'
 const note=v=>'<div class="legend">'+v+'</div>'
 const chain=(...x)=>group(...x.map((v,j)=>box(v,j===x.length-1)).flatMap((b,j)=>j?['➜',b]:[b]))
 const bars=(a,b)=>'<div class="bars"><span>Una per volta</span><i style="--width:'+a*6+'%">'+a+'</i><span>Dimezzando</span><i style="--width:'+b*6+'%">'+b+'</i></div>'
 const pack=(j)=>'<span class="parcel" style="--j:'+j+'">'+j+'</span>'
 const diagram=(edges,on)=>'<svg class="netdemo" viewBox="0 0 300 190">'+edges.map(([a,b,c,d],j)=>'<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+(j===0&&on?'#fb6597':'#4df5ff')+'" stroke-width="4" '+(j===0&&on?'stroke-dasharray="6"':'')+'/>').join('')+[[40,40],[260,40],[260,150],[40,150]].map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="20" fill="#192653" stroke="#90fbff" stroke-width="2"/><text x="'+x+'" y="'+(y+6)+'" fill="white" text-anchor="middle">'+'ABCD'[j]+'</text>').join('')+'</svg>'
 switch(i){
 case 0:
 if(k===0)return phone('Giulia',photo+'<div class="chat">Guarda che tramonto!</div>')+note('Simulazione · La foto resta qui')
 if(k===1)return '<div class="sample"><img src="tramonto.webp" id="snapshot" alt="Scegli un colore della foto"><i id="pin"></i></div><div id="pixel"></div>'+note('Tocca il cielo o il mare per leggere il colore')
 if(k===2)return '<div class="file">'+photo+'<div>tramonto.jpg</div></div><div class="fork">↓</div>'+group(...[1,2,3,4].map(pack))+note('Tocca un pacchetto per guardare dentro')+'<div id="parcelInfo"></div>'
 if(k===3)return '<div class="routeDemo">'+[box('Telefono'),box('Router'),box('Server')].join('')+'<div class="wireDemo">'+[1,2,3,4].map(pack).join('')+'</div></div>'+note('Onde radio　→　Fibra ottica')
 if(k===4)return '<div class="twins">'+phone('Tu',photo)+'<strong>→</strong>'+phone('Giulia',photo)+'</div>'+note('Una foto, due copie')
 return '<div class="races"><b>A · Una tappa</b><div><span>40 ms</span></div><b>B · Due tappe</b><div><span>10 ms</span><span>15 ms</span></div></div>'+note('B arriva prima　·　10 + 15 = 25 ms')
 case 1:return '<div class="repeatDemo">'+chain('Apri','Controlla','Ripeti')+(k?'<div class="return">↶ Torna al controllo</div>':'')+'</div>'+note(k?'Stesse regole, stesso risultato':'Un file da esportare')
 case 2:return group(...[1,2,3,4,5,6,7].map(n=>'<div class="tile digit '+(k?n<5?'fade':n===6?'hi':'':'')+'">'+n+'</div>'))+note(k?'Restano 5, 6 e 7. Il centro è 6.':'L’album è già in ordine')
 case 3:return bars(k?16:8,k?5:4)+note((k?16:8)+' foto · controlli nel caso peggiore')
 case 4:return note('Stampante · coda')+group(...[1,2,3].map(n=>box(n,k&&n===1)))+note(k?'Esce il file 1':'Il file 1 è arrivato per primo')+'<hr>'+note('Annulla · pila')+group(...[1,2,3].map(n=>box(n,k&&n===3)))+note(k?'Esce il file 3':'Il file 3 è arrivato per ultimo')
 case 5:return '<div class="film '+(k?'light':'')+'">'+photo.repeat(3)+'</div>'+chain(...(k?['CPU','GPU','Effetto']:['SSD','RAM']))+note(k?'Schiarisci ogni fotogramma':'Dal disco al piano di lavoro')
 case 6:return chain('A','B','C')+note(k?'3 ms + 4 ms = 7 ms':'A → B in 3 ms　·　B → C in 4 ms')+(k?'<div class="travelDot"></div>':'')
 case 7:return diagram(k?[[40,40,260,40],[260,40,260,150],[260,150,40,150],[40,150,40,40]]:[[40,40,260,40],[40,40,260,150],[40,40,40,150]],k)+note(k?'Cavo A–B rotto. Resta A → D → C → B.':'Stella · tutti i cavi passano da A')
 case 8:return note('Cassa A · due posti')+group(box('1',true),box('2',true),k?'':box('3 in attesa'))+note('Cassa B · un posto')+group(box(k?'3':'Libera',k))+note(k?'Tutti serviti':'Una persona in coda')
 case 9:return group(box('192.0.2.7'))+'<div class="fork">↓</div>'+group(box(k?'Passa dal router':'Consegna diretta',true))+'<div class="fork">↓</div>'+group(box(k?'198.51.100.8':'192.0.2.8'))+note(k?'I primi tre numeri sono diversi':'Stesso prefisso · 192.0.2')
 case 10:return k?'<div class="stack">'+['7　Applicazione · servizio','6　Presentazione · formato','5　Sessione · dialogo','4　Trasporto · consegna','3　Rete · percorso','2　Collegamento · rete locale','1　Fisico · segnali'].map((l,j)=>'<div style="--j:'+(6-j)+'">'+l+'</div>').join('')+'</div>':phone('Videochiamata',photo+'<div class="chat">Connessione persa…</div>')
 case 11:return '<div class="mail '+(k?'warn':'')+'">Da　amici@<b>studi0</b>.example<hr>Il tuo album scade <b>tra un minuto</b>.<br><br><b>Conferma la password</b> per salvarlo.</div>'+note('Il sito vero è studio.example')
 case 12:return chain(k?'Filtro':'20 arrivi',k?'4 passano':'10 posti',k?'Online':'Blocco')+note(k?'16 fermati prima della linea':'La linea è piena')
 case 13:return note('Rubrica DNS')+chain('studio.example',k?'192.0.2.42':'192.0.2.8')+note('Copia sul Mac')+group(box('192.0.2.8',!k))+note(k?'La copia è ancora vecchia':'Gli indirizzi coincidono')
 case 14:return k?chain('Browser','TLS 🔒','Server')+note('Richiesta → album　·　Risposta → foto'):chain('Nome','DNS','IP')+note('TCP apre la connessione')
 case 15:return '<div class="favorite">'+photo+'<b>'+(k?'♥':'♡')+'</b></div>'+chain(...(k?['API','Backend','Database']:['HTML','CSS','JavaScript']))
 case 16:return k?'<div class="night">☾　✦<br>🚗　☄</div>'+note('Luce 75%　·　Previsione errata “giorno”'):group(box('☾<br>10%<br>Notte'),box('☀<br>80%<br>Giorno',true))+note('Esempi con etichette')
 case 17:return '<div class="dots">'+[4,10,14,20,24,66,74,78,88,96].map(x=>'<b style="left:'+x+'%;color:'+(k?x<50?'cyan':'hotpink':'white')+'">●</b>').join('')+'<i style="left:'+(k?14:32)+'%">▲</i><i style="left:'+(k?80:60)+'%">▲</i></div>'+note('Scuro　←　Luminosità　→　Chiaro')
 case 18:return group(box('Studio<br>A + B',true),box('Scelta<br>'+(k?'C':'A')),box('Test<br>'+(k?'D':'B')))+note(k?'Ogni evento compare una volta':'A e B appaiono anche nelle prove')
 case 19:return group(box('Aprile<br>Studio'),box('Maggio<br>'+(k?'A 6/10<br>B 8/10':'Scelta'),k),box('Giugno<br>🔒'))+note(k?'B vince in validazione':'Il futuro resta nascosto')
 }
}
function inspectParcel(j){
 arena.querySelectorAll('.parcel').forEach((v,i)=>v.classList.toggle('picked',i===j))
 $('parcelInfo').innerHTML='Destinazione · server della chat<br>Contenuto · parte '+(j+1)+' di 4 del file'
}
function toggleTrip(el){
 let paused=$('visual').classList.toggle('paused')
 el.textContent=paused?'Riprendi':'Pausa'
}
function switchCable(el){
 let cut=arena.querySelector('.netdemo line')
 let repaired=cut.hasAttribute('stroke-dasharray')
 if(repaired)cut.removeAttribute('stroke-dasharray')
 else cut.setAttribute('stroke-dasharray','6')
 cut.setAttribute('stroke',repaired?'#4df5ff':'#fb6597')
 el.textContent=repaired?'Rompi il cavo A–B':'Ripara il cavo'
 arena.querySelector('.legend').textContent=repaired?'Ora A può raggiungere B direttamente.':'Cavo A–B rotto. Resta A → D → C → B.'
}
function pauseLab(){pausedLab={id,s};lesson(id)}
function resumeLesson(i){
 let prev=pausedLab
 start(i)
 if(prev?.id===i){s=prev.s;paint()}
}

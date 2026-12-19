let studying=false,step=0,pausedLab=null
// Ogni scena descrive un gesto, mostra una conseguenza e introduce un solo concetto.
const stories=[
[
['Cosa succede quando invii una foto?','Giulia aspetta lo scatto del tramonto. Premi il pulsante giallo per seguirne il viaggio. Se qualcosa si perde, toccherà a te recuperarlo.','Invia la foto a Giulia'],
['Dentro la foto ci sono numeri','Ogni puntino dell’immagine si chiama <b>pixel</b>. Tre numeri indicano quanto rosso (R), verde (G) e blu (B) contiene. Sono un esempio di <b>dati</b>, informazioni che il telefono può elaborare.','Dividi i dati in pacchetti'],
['Dentro un pacchetto','La foto è salvata in un insieme di dati, un <b>file</b>. Per inviarlo il telefono lo divide in parti. Ciascun <b>pacchetto</b> porta anche un indirizzo. Qui ne simuliamo quattro. Tocca uno dei blocchi per aprirlo.','Fai partire i pacchetti'],
['Dove passano davvero?','Il telefono manda i pacchetti via radio al <b>router</b>, la scatola del Wi-Fi. Da lì possono viaggiare come segnali luminosi in un cavo di vetro sottile, la fibra, fino al <b>server</b>, il computer della chat.','Consegna la foto'],
['Manca un pacchetto!','Il server ha ricevuto solo tre parti su quattro. Guarda i numeri arrivati e <b>tocca il pacchetto mancante</b> per rispedirlo.','Confronta due strade'],
['Più tappe, meno tempo?','Un <b>millisecondo</b> è un millesimo di secondo. Si scrive <b>ms</b>. Guarda i due viaggi al rallentatore. Sulla seconda strada devi sommare il tempo delle due tappe.','Prova a guidare tu']
],
[
['Il video si è bloccato?','Chiedi al computer di salvare un video. Lui segue una serie di istruzioni, come una ricetta. In questo caso una regola dice sempre “controlla di nuovo”.','Segui la regola'],
['Di nuovo qui?','Il computer torna allo stesso punto e trova tutto identico. Ripeterà il giro per sempre. Per finire ha bisogno di una regola che lo faccia uscire.','Aiutalo a uscire']
],
[
['Giulia cerca la foto numero 6','Le foto sono in ordine, dalla 1 alla 7. Puoi cominciare dalla prima, ma c’è una scorciatoia. Prova a guardare quella di mezzo.','Apri la foto centrale'],
['È la 4. Dove può essere la 6?','Di sicuro dopo la 4. Con un gesto hai escluso quattro foto. Restano 5, 6 e 7. Se riparti dal centro trovi subito la 6.','Prova con gli orari delle foto']
],
[
['Chi apre meno foto?','Due persone cercano uno scatto conoscendo solo l’ora. Una sfoglia le foto dall’inizio. L’altra parte dal centro e ogni volta esclude metà delle foto rimaste. In questo esempio lo scatto giusto è in fondo.','Passa da 8 a 16 foto'],
['Quanto lavoro in più?','Guarda quanti scatti aprono. Chi sfoglia dall’inizio passa da 8 a 16. Chi divide a metà passa da 4 a 5. Con lo stesso archivio, il metodo cambia la fatica.','Guarda i due metodi in azione']
],
[
['Quale foto viene stampata prima?','Mandi alla stampante la foto 1, poi la 2 e infine la 3. La stampante serve la prima arrivata. È come la <b>coda</b> alla cassa.','Prova il comando Annulla'],
['Quale modifica sparisce?','Hai fatto tre modifiche. Annulla toglie la terza, quella appena fatta. È come una <b>pila</b> di piatti. Prendi per primo quello che hai messo per ultimo.','Scegli da quale lato prendere']
],
[
['Dove sta il video?','Anche a Mac spento il video resta sul disco, chiamato <b>SSD</b>. Quando lo apri, il Mac mette le immagini che sta usando in una memoria temporanea, la <b>RAM</b>. Pensa a un armadio e al tavolo da lavoro.','Schiarisci le immagini'],
['Chi modifica il video?','La <b>CPU</b> è la parte del computer che coordina il lavoro. La <b>GPU</b> può schiarire tanti punti dell’immagine insieme. Sono due modi di lavorare sullo stesso video.','Tocca i pezzi del Mac']
],
[
['Una strada a senso unico','Pensa a tre incroci. Puoi andare da A a B e da B a C. Le frecce ti dicono in che verso puoi muoverti. I numeri dicono quanto dura il viaggio.','Fai il viaggio da A a C'],
['Tre più quattro fa sette','Per arrivare a C hai impiegato 7 millisecondi. Questa mappa si chiama <b>grafo</b>. Gli incroci sono i nodi. I collegamenti sono gli archi. Se ogni freccia ha un verso, il grafo è orientato.','Trova la strada più veloce']
],
[
['Un solo studio collega tutti','Ogni lettera indica uno studio fotografico. B, C e D hanno un solo cavo ciascuno, collegato ad A. Questa forma si chiama <b>stella</b>. Se si rompe il cavo di B, B rimane isolato.','Collegali in cerchio'],
['C’è un’altra strada','Ora gli studi formano un <b>anello</b>. Il cavo tra A e B è rotto, ma puoi ancora arrivare a B passando per D e C. Ripara il cavo e osserva la differenza.','Costruisci la tua rete']
],
[
['Tre clienti, una cassa','Alla cassa A possono pagare due clienti per volta. Arrivano in tre. Il terzo aspetta. Che cosa cambia se lo sposti alla cassa B?','Sposta il terzo cliente'],
['La fila è sparita','I pezzetti della foto che viaggiano su Internet si chiamano <b>pacchetti</b>. Come i clienti, aspettano se arrivano tutti sulla stessa linea e non c’è abbastanza posto.','Fai passare i pacchetti']
],
[
['Devi consegnare una foto','Ogni dispositivo ha un recapito numerico, chiamato <b>indirizzo IP</b>. Guarda i due indirizzi. I primi tre numeri sono uguali. Qui è come abitare nella stessa via, a numeri civici diversi.','Scegli un’altra via'],
['Stavolta serve un passaggio','La destinazione è fuori dalla tua rete. Il Mac passa i dati al <b>router</b>, il dispositivo che li inoltra alle altre reti. In questa prova la scritta /24 ti dice di confrontare i primi tre numeri.','Prova quattro consegne']
],
[
['La videochiamata si ferma','Il cavo è staccato? O l’app non capisce il formato del video? Vedi lo stesso schermo fermo, ma per risolvere il problema devi capire dove si è interrotto il lavoro.','Guarda chi fa cosa'],
['Sette lavori diversi','Leggi dal basso. Il primo compito riguarda i segnali sul cavo. L’ultimo riguarda il servizio usato dall’app. Questa mappa dei sette compiti si chiama <b>ISO/OSI</b>. Ogni riga è un livello.','Rimetti in ordine i compiti']
],
[
['“Stai per perdere le tue foto”','Un messaggio sembra arrivare dal tuo studio. Prima di fare quello che chiede, confronta il nome di chi scrive con <b>studio.example</b>. Vedi una differenza?','Mostra le parti sospette'],
['Uno zero al posto della o','Qualcuno ha imitato il nome dello studio. Ti mette fretta e chiede la password. È un tentativo di truffa chiamato <b>phishing</b>. Puoi segnalarlo senza aprire il collegamento.','Controlla una nuova mail']
],
[
['Troppa gente alla porta','Quattro clienti vogliono entrare nel tuo studio. Sedici finti visitatori bloccano l’ingresso. Controllare le persone dentro la sala non libera la porta.','Controlla prima dell’ingresso'],
['Ora i clienti passano','Immagina che la porta sia la linea Internet. Il fornitore della connessione può filtrare il traffico prima che arrivi alla linea. Il computer che ospita il sito, il <b>server</b>, è dopo la linea.','Scegli dove filtrare']
],
[
['Giulia cambia numero','Sul telefono cerchi Giulia per nome e la rubrica trova il numero. Su Internet scrivi il nome del sito, il <b>dominio</b>. Un sistema chiamato <b>DNS</b> ti aiuta a trovare il suo recapito numerico, l’indirizzo IP.','Cambia il recapito del sito'],
['Il Mac ricorda il vecchio numero','Per fare prima il Mac conserva per un po’ la risposta della rubrica. Questa copia si chiama <b>cache</b>. Quando la copia scade, il Mac può chiedere di nuovo il numero.','Fai riaprire il sito']
],
[
['Come arriva l’album a Safari?','Safari è un <b>browser</b>, un’app per navigare. Trova l’indirizzo del sito con la rubrica DNS. In questo esempio usa <b>TCP</b>, un insieme di regole per ricevere i dati in ordine.','Proteggi il collegamento'],
['Sei collegato al sito giusto?','Il sito presenta un documento digitale, il <b>certificato</b>. Il browser lo verifica e protegge lo scambio con regole chiamate <b>TLS</b>. Ora può chiedere l’album senza che altri lungo la strada leggano la richiesta.','Apri l’album protetto']
],
[
['Metti un cuore alla foto','Il sito ha una parte che vedi e tocchi, il <b>frontend</b>. HTML mette il pulsante nella pagina. CSS gli dà forma e colore. JavaScript lo fa reagire quando lo premi.','Guarda cosa succede al clic'],
['Domani lo ritroverai?','Dietro le quinte lavora il <b>backend</b>. Riceve la tua scelta seguendo regole chiamate API. Controlla se puoi salvare la foto e registra la scelta in un archivio chiamato <b>database</b>.','Costruisci la galleria']
],
[
['Come riconosci la notte?','Tu puoi guardare la luna. Il nostro piccolo programma conosce solo la quantità di luce. Gli mostriamo due esempi e gli diciamo quale è giorno e quale è notte.','Accendi i fari di notte'],
['Il programma dice “giorno”','Con i fari accesi la foto assomiglia di più all’esempio chiaro. La regola imparata dal programma si chiama <b>modello</b>. Guarda solo la luce, quindi può sbagliare.','Fagli provare altre luci']
],
[
['Ordina le foto senza nomi','Immagina le foto appoggiate su un tavolo, dalle più scure a sinistra alle più chiare a destra. Ogni punto è una foto. I due triangoli indicano dove iniziare due gruppi.','Avvicina le foto ai triangoli'],
['Come si formano i gruppi?','Ogni foto va con il triangolo più vicino. Poi spostiamo il triangolo al centro delle sue foto. Il computer ha trovato due gruppi senza sapere cosa significhino giorno e notte.','Sposta tu i triangoli']
],
[
['La stessa foto anche all’esame?','Hai fatto una raffica a un matrimonio. Se il programma si allena su uno scatto e all’esame vede il successivo, potrebbe riconoscere la scena a memoria. Ogni lettera indica un matrimonio diverso.','Tieni insieme gli scatti simili'],
['Tre usi diversi per le foto','Su due matrimoni il programma <b>impara</b>. Sul terzo confronti le versioni e <b>scegli</b> la migliore. Il quarto resta nascosto per l’<b>esame</b> finale.','Separa le foto dei matrimoni']
],
[
['Come andrà il mese prossimo?','Per fare una prova realistica parti dalle foto più vecchie. Immagina di avere aprile per imparare, maggio per scegliere tra due programmi e giugno per l’esame finale.','Guarda i risultati di maggio'],
['Quale prenderesti?','A indovina 6 volte su 10. B ne indovina 8. Scegli B prima di guardare giugno. Così le foto di giugno saranno davvero una sorpresa.','Ora prova con altri tre mesi']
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
 enrichStory(i,k)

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
 if(k===0)return phone('Giulia',photo+'<div class="chat">Guarda che tramonto!</div>')+note('È un gioco. Nessuna foto viene inviata.')
 if(k===1)return '<div class="sample"><img src="tramonto.webp" id="snapshot" alt="Scegli un colore della foto"><i id="pin"></i></div><div id="pixel"></div>'+note('Tocca un punto per misurare il colore')
 if(k===2)return '<div class="file">'+photo+'<div>tramonto.jpg</div></div><div class="fork">↓</div>'+group(...[1,2,3,4].map(pack))+note('Tocca un pacchetto per guardare dentro')+'<div id="parcelInfo"></div>'
 if(k===3)return '<div class="routeDemo">'+[box('Telefono'),box('Router'),box('Server')].join('')+'<div class="wireDemo">'+[1,2,3,4].map(pack).join('')+'</div></div>'+note('Onde radio　→　Fibra ottica')
 if(k===4)return '<div class="twins">'+phone('Tu',photo)+'<strong>→</strong>'+phone('Giulia',photo)+'</div>'+note('Una foto, due copie')
 return '<div class="races"><b>A · Una tappa</b><div><span>40 ms</span></div><b>B · Due tappe</b><div><span>10 ms</span><span>15 ms</span></div></div>'+note('B arriva prima　·　10 + 15 = 25 ms')
 case 1:return '<div class="repeatDemo">'+chain('Apri','Controlla','Ripeti')+(k?'<div class="return">↶ Torna al controllo</div>':'')+'</div>'+note(k?'Stesse regole, stesso risultato':'Un file da esportare')
 case 2:return group(...[1,2,3,4,5,6,7].map(n=>'<div class="tile digit '+(k?n<5?'fade':n===6?'hi':'':'')+'">'+n+'</div>'))+note(k?'Restano 5, 6 e 7. Il centro è 6.':'L’album è già in ordine')
 case 3:return bars(k?16:8,k?5:4)+note((k?16:8)+' foto · aperture per trovare l’ultima')
 case 4:return note('Stampante · coda')+group(...[1,2,3].map(n=>box(n,k&&n===1)))+note(k?'Esce il file 1':'Il file 1 è arrivato per primo')+'<hr>'+note('Annulla · pila')+group(...[1,2,3].map(n=>box(n,k&&n===3)))+note(k?'Esce il file 3':'Il file 3 è arrivato per ultimo')
 case 5:return '<div class="film '+(k?'light':'')+'">'+photo.repeat(3)+'</div>'+chain(...(k?['CPU','GPU','Effetto']:['SSD','RAM']))+note(k?'Schiarisci ogni fotogramma':'Dal disco alla memoria di lavoro')
 case 6:return chain('A','B','C')+note(k?'3 ms + 4 ms = 7 ms':'A → B in 3 ms　·　B → C in 4 ms')+(k?'<div class="travelDot"></div>':'')
 case 7:return diagram(k?[[40,40,260,40],[260,40,260,150],[260,150,40,150],[40,150,40,40]]:[[40,40,260,40],[40,40,260,150],[40,40,40,150]],k)+note(k?'Cavo A–B rotto. Resta A → D → C → B.':'Stella · tutti i cavi passano da A')
 case 8:return note('Cassa A · due posti')+group(box('1',true),box('2',true),k?'':box('3 in attesa'))+note('Cassa B · un posto')+group(box(k?'3':'Libera',k))+note(k?'Tutti serviti':'Una persona in coda')
 case 9:return group(box('192.0.2.7'))+'<div class="fork">↓</div>'+group(box(k?'Passa dal router':'Consegna diretta',true))+'<div class="fork">↓</div>'+group(box(k?'198.51.100.8':'192.0.2.8'))+note(k?'I primi tre numeri cambiano':'Stessi primi numeri · 192.0.2')
 case 10:return k?'<div class="stack">'+['7　Applicazione · servizio','6　Presentazione · formato','5　Sessione · dialogo','4　Trasporto · dati in ordine','3　Rete · strada','2　Collegamento · vicini','1　Fisico · segnali'].map((l,j)=>'<div style="--j:'+(6-j)+'">'+l+'</div>').join('')+'</div>':phone('Videochiamata',photo+'<div class="chat">Connessione persa…</div>')
 case 11:return '<div class="mail '+(k?'warn':'')+'">Da　amici@<b>studi0</b>.example<hr>Il tuo album scade <b>tra un minuto</b>.<br><br><b>Conferma la password</b> per salvarlo.</div>'+note('Il sito vero è studio.example')
 case 12:return chain(k?'Filtro':'20 arrivi',k?'4 passano':'10 posti',k?'Online':'Blocco')+note(k?'16 fermati prima della linea':'La linea è piena')
 case 13:return note('Rubrica DNS')+chain('studio.example',k?'192.0.2.42':'192.0.2.8')+note('Copia sul Mac')+group(box('192.0.2.8',!k))+note(k?'La copia è ancora vecchia':'Gli indirizzi coincidono')
 case 14:return k?chain('Browser','TLS 🔒','Server')+note('Richiesta → album　·　Risposta → foto'):chain('Nome','DNS','IP')+note('TCP aiuta a ricevere i dati in ordine')
 case 15:return '<div class="favorite">'+photo+'<b>'+(k?'♥':'♡')+'</b></div>'+chain(...(k?['Richiesta','Controllo','Archivio']:['HTML','CSS','JavaScript']))
 case 16:return k?'<div class="night">☾　✦<br>🚗　☄</div>'+note('Luce 75%　·　Risposta errata “giorno”'):group(box('☾<br>10%<br>Notte'),box('☀<br>80%<br>Giorno',true))+note('Esempi con etichette')
 case 17:return '<div class="dots">'+[4,10,14,20,24,66,74,78,88,96].map(x=>'<b style="left:'+x+'%;color:'+(k?x<50?'cyan':'hotpink':'white')+'">●</b>').join('')+'<i style="left:'+(k?14:32)+'%">▲</i><i style="left:'+(k?80:60)+'%">▲</i></div>'+note('Scuro　←　Luminosità　→　Chiaro')
 case 18:return group(box('Studio<br>A + B',true),box('Scelta<br>'+(k?'C':'A')),box('Esame<br>'+(k?'D':'B')))+note(k?'Ogni matrimonio compare una volta':'A e B appaiono anche nelle prove')
 case 19:return group(box('Aprile<br>Studio'),box('Maggio<br>'+(k?'A 6/10<br>B 8/10':'Scelta'),k),box('Giugno<br>🔒'))+note(k?'B ha indovinato più volte':'Il futuro resta nascosto')
 }
}
function inspectParcel(j){
 arena.querySelectorAll('.parcel').forEach((v,i)=>v.classList.toggle('picked',i===j))
 $('parcelInfo').innerHTML='Destinazione · computer della chat<br>Contenuto · parte '+(j+1)+' di 4 del file'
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
function pauseLab(){s.independent=false;pausedLab={id,s,solo:state.solo};lesson(id)}
function resumeLesson(i){
 let prev=pausedLab
 start(i,prev?.solo||false)
 if(prev?.id===i){s=prev.s;paint()}
}

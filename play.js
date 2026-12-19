// La simulazione non trasferisce alcun file. I numeri distinguono le parti di questo esempio.
function enrichStory(i,k){
 state.scene=k
 if(!pausedLab)delete state.resume
 save()
 if(i!==0)return
 const visual=$('visual'),button=arena.querySelector('.advance')
 if(k===0){
   const phone=visual.querySelector('.mobile')
   phone.setAttribute('role','button');phone.tabIndex=0;phone.setAttribute('aria-label','Invia la foto a Giulia')
   phone.onclick=()=>button.click()
   phone.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();button.click()}}
   phone.querySelector('.chat').innerHTML='Guarda che tramonto! '+ic('arrow-right')
 }
 if(k===1){
   const pick=(u,v)=>{
     let img=$('snapshot'),r=img.getBoundingClientRect()
     img.dispatchEvent(new MouseEvent('click',{clientX:r.left+r.width*u,clientY:r.top+r.height*v}))
   }
   visual.insertAdjacentHTML('beforeend',row(btn('Cielo','','skyPick chip'),btn('Mare','','seaPick chip')))
   arena.querySelector('.skyPick').onclick=()=>pick(.74,.18)
   arena.querySelector('.seaPick').onclick=()=>pick(.68,.82)
 }
 if(k===2){
   visual.querySelectorAll('.parcel').forEach((el,j)=>{el.setAttribute('aria-label','Apri pacchetto '+(j+1));el.addEventListener('click',()=>beep(450+j*75))})
 }
 if(k===3){
   button.innerHTML='Verifica la consegna '+ic('arrow-right')
   visual.querySelectorAll('.tile').forEach((tile,j)=>{
    let b=document.createElement('button');b.className='tile';b.textContent=tile.textContent
    b.onclick=()=>{visual.querySelector('.legend').textContent=['Il telefono invia i dati via radio al router di casa.','Il router legge la destinazione e sceglie dove inoltrare i pacchetti.','Il server riceve i dati per poi passarli a Giulia.'][j];beep()}
    tile.replaceWith(b)
   })
 }
 if(k!==4)return
 const lost=1+Math.floor(Math.random()*4)
 button.hidden=true
 visual.innerHTML='<div class="inbox"><div class="envelope">'+ic('server')+' Server della chat</div><div class="bins">'+[1,2,3,4].map(n=>'<span class="'+(n===lost?'hole':'')+'">'+(n===lost?'?':n)+'</span>').join('')+'</div><div class="progress"><i class="lit"></i><i class="lit"></i><i class="lit"></i><i></i></div></div><div id="parcelHint" role="status">Arrivati 3 su 4 · Quale rispedisci?</div><div class="objects">'+[1,2,3,4].map(n=>btn(n,'','parcel')).join('')+'</div>'
 visual.querySelectorAll('button').forEach((b,j)=>{
   b.onclick=()=>{
    if(j+1!==lost){beep(200);$('parcelHint').textContent='Il '+(j+1)+' è già arrivato. Quale numero manca in alto?';b.disabled=true;return}
    beep(800)
    visual.innerHTML=picture(0,4)
    arena.querySelector('.script h1').textContent='È arrivata!'
    arena.querySelector('.script p').innerHTML='Hai rispedito soltanto la parte '+lost+'. Questo recupero si chiama <b>ritrasmissione</b>. Nella nostra chat il servizio inoltra i dati e l’app di Giulia ricostruisce la foto.'
    button.hidden=false;button.focus({preventScroll:true})
   }
 })
}
function remember(){
 if(!id||s.won||studying)return
 state.resume={version:3,id,s}
 save()
}
function restore(){
 const old=state.resume
 if(/^#(inizio|foto)$/.test(location.hash)){
    const index=location.hash==='#foto'?3:0
    history.replaceState(null,'',location.pathname+location.search);lesson(index);return
 }
 if(old?.version===3&&old.id===state.id&&!old.s.won){
    start(old.id,state.solo);s=old.s;paint();return
 }
 let i=state.introduced?state.id:0
 lesson(i,stories[i][state.scene]?state.scene:0)
}
const prompts=['','Fai un passo e osserva dove arrivi.','Le foto vanno dalla più vecchia alla più recente, da sinistra a destra e poi a capo.','Confronta i contatori mentre cambi il numero di foto.','La coda estrae il primo file, la pila l’ultimo.','Ogni componente acceso ha già fatto il suo lavoro.','Parti dal cerchio viola e segui le frecce. Somma i millisecondi.','Prova a disegnare una rete che abbia sempre una via di riserva.','I quadrati colorati sono i pacchetti. Ogni linea ha un numero limitato di posti.','Il tuo Mac è 192.0.2.7. In questa rete contano i primi tre numeri.','La pila parte dal livello più vicino al cavo.','Il dominio autentico è studio.example. Tocca di nuovo una riga per toglierla.','Il traffico va dal fornitore alla linea, poi al server.','Prova ad aprire il sito dopo ogni modifica.','Segui la richiesta dal nome del sito alla foto ricevuta.','Guarda come cambia la pagina a ogni passaggio.','Dai un esempio di notte e uno di giorno.','Ogni punto va al triangolo più vicino. Il primo gruppo ha pallini e il secondo ha rombi.','Due blocchi con la stessa lettera appartengono allo stesso servizio.','Il modello deve imparare dal passato.']
function drawLab(tag,html){
 const focus=arena.contains(document.activeElement)?document.activeElement:null
 const handler=focus?.getAttribute('onclick')
 arena.innerHTML='<div class="lab '+w[2]+'"><div class="tag">'+tag+'</div>'+html+'<div role="status" id="msg" class="'+(s.msg?'changed':'')+'"><img class="mini" src="hero.svg" alt=""><span>'+(s.msg||prompts[id])+'</span></div></div>'
 let buttons=arena.querySelectorAll('button,.vertex')
 buttons.forEach(el=>{if(el.classList.contains('used'))el.disabled=true})
 if(handler){
  let active=Array.from(buttons).find(e=>e.getAttribute('onclick')===handler&&!e.disabled)
  if(active)active.focus({preventScroll:true})
 }
 if(s.msg&&!s.won&&$('msg').getBoundingClientRect().bottom>innerHeight)$('msg').scrollIntoView({block:'nearest'})
 remember()
}
function setupPlay(){
 let at=16*60+Math.floor(Math.random()*60)
 s.times=Array.from({length:15},()=>{at+=1+Math.floor(Math.random()*6);return padTime(at)})
 s.target=mix([1,3,5,7,9,11,13,15])[0]
 s.plan=[[2,1],[1,2],[3,0],mix([[0,3],[2,1]])[0]]
 s.centers=[6,18]
 s.brightness=40
}
function padTime(t){return Math.floor(t/60)+'∶'+String(t%60).padStart(2,'0')}
function searchLab(){
 const tiles=s.times.map((time,j)=>{
  let seen=s.arr.includes(j+1),off=j+1<s.lo||j+1>s.hi
  let text=seen?time:off?'×':'?'
  return '<button aria-label="'+(seen?'Ore '+time:off?'Scartata':'Apri foto '+(j+1))+'" class="negative '+(off?'discard ':'')+(seen?'seen ':'')+'" '+(off||seen?'disabled':'')+' onclick="act('+(j+1)+')" style="--crop:'+Math.round(j*100/14)+'%"><span>'+text+'</span></button>'
 })
 layout('CERCA LE '+s.times[s.target-1]+'　·　'+s.n+' / 4 APERTURE',grid(tiles,5))
}
function openPhoto(j){
 if(j<s.lo||j>s.hi)return
 s.arr.push(j);s.n++
 if(j===s.target)return finish('Scatto delle '+s.times[j-1]+' trovato in '+s.n+' aperture.')
 let diff=j<s.target?'più tardi':'prima',old=s.hi-s.lo+1
 if(j<s.target)s.lo=j+1;else s.hi=j-1
 const left=s.hi-s.lo+1
 s.msg='Questa foto è delle '+s.times[j-1]+'. Quella che cerchi è stata scattata '+diff+'. Restano '+left+' foto su '+old+'.'
 if(left===1)s.msg='Resta una sola foto. Aprila per verificarne l’ora.'
 if(s.n>=4){s.msg='Hai finito le 4 aperture. Riparti dal centro per escludere più foto con un solo clic.';s.lo=1;s.hi=15;s.n=0;s.arr=[]}
 paint()
}
function loopLab(){
 const node=(n,text,x,y)=>'<g transform="translate('+x+' '+y+')"><rect x="-63" y="-25" width="126" height="50" rx="14" fill="'+(s.k===n?'#ffdf47':'#282d58')+'" stroke="'+(s.k===n?'#fff':'#626fa0')+'"/><text dominant-baseline="central" text-anchor="middle" fill="'+(s.k===n?'#121532':'white')+'" font-size="21" font-weight="700">'+text+'</text></g>'
 const arrow=(d,on)=>'<path d="'+d+'" stroke="'+(on?'#63efff':'#515678')+'" stroke-width="4" fill="none" marker-end="url(#arrow)" '+(!on?'stroke-dasharray="6"':'')+'/>'
 const pic='<svg class="loopPic" viewBox="0 0 550 190" role="img" aria-label="Da avvio al controllo. Il controllo porta a '+(s.sel===1?'fine':'ripeti')+'"><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" fill="#a2c5ef"/></marker></defs>'+arrow('M138 45H207',true)+arrow('M338 45H407',s.sel===1)+arrow('M305 70V119',s.sel!==1)+arrow('M246 122V73',true)+node(0,'Avvio',74,45)+node(1,'Controllo',274,45)+node(2,'Ripeti',274,148)+node(3,'Fine',474,45)+'</svg>'
 layout('PASSI · '+s.n,pic+row(s.n>=3?choice(s.sel===1?'Uscita attiva':'Devia verso Fine',4,s.sel===1):'',run('Avanza')))
}
function trafficLab(){
 const cap=s.plan[Math.min(s.turn,3)]
 const lane=(j,n)=>'<div class="channel"><b>Linea '+(j?'B':'A')+'</b><div class="slots">'+Array.from({length:3},(_,k)=>'<span class="'+(k<cap[j]?'open':'blocked')+'">'+(k<n?packets(1,j?'pink':''):k<cap[j]?'':'×')+'</span>').join('')+'</div><strong>'+cap[j]+(cap[j]===1?' posto':' posti')+'</strong></div>'
 layout('TURNO '+Math.min(s.turn+1,4)+' / 4　·　'+s.n+' SU 12 CONSEGNATI',lane(0,s.k)+lane(1,3-s.k)+'<p>Distribuisci 3 pacchetti</p>'+row(...[0,1,2,3].map(n=>choice(n+' su A · '+(3-n)+' su B',n,n===s.k)))+row(run('Invia')))
}
function sendTraffic(j){
 if(j!==99){s.k=j;s.msg='Linea A riceve '+j+' pacchetti. Linea B ne riceve '+(3-j)+'.'}
 else{
  let cap=s.plan[s.turn][0]
  if(s.k!==cap){
    const d=Math.abs(s.k-cap),lane=s.k>cap?'A':'B'
    s.msg='In coda su '+lane+' → '+d+' '+(d===1?'pacchetto. Spostalo':'pacchetti. Spostali')+' sull’altra linea e riprova questo turno.'
    beep(170)
  }else{
    s.turn++;s.n+=3
    if(s.turn===4)return finish('Tutti i 12 pacchetti consegnati! Hai adattato il flusso alla capacità disponibile.')
    s.msg='Tre consegne riuscite. Controlla i posti disponibili nel nuovo turno.';beep(800)
  }
 }
 paint()
}
function trainLab(){
 let view
 if(s.k<2){
 view=grid([10,80].map((n,j)=>'<div class="cell '+(s.k===j?'active':'')+'"><div class="trainingPhoto" style="--light:'+n+'%">'+(j?'☀':'☾')+'</div>'+n+'% · '+(s.arr[j]|| (j===s.k?'Etichetta ora':'Prossimo scatto'))+'</div>'),2)+row(choice('Giorno',0),choice('Notte',1))
 }else{
 view='<div class="lightScene"><div class="trainingPhoto" id="nightPic">☾</div></div><p>È notte. Regola la luce dei fari.</p>'+range(10,95,s.brightness,'adjustLight')+'<div id="prediction"></div>'+row(run('Verifica la previsione'))
 }
 layout(s.k<2?'ESEMPI · '+s.k+' / 2':'TROVA UN ERRORE DEL MODELLO',view)
 if(s.k===2)adjustLight(s.brightness)
}
function adjustLight(v){
 s.brightness=v
 $('nightPic').style.setProperty('--light',v+'%')
 $('prediction').innerHTML='Luce <b>'+v+'%</b>　→　Il modello dice <b>'+(v>45?'giorno':'notte')+'</b>'
 guide();remember()
}
function sceneLab(key){
 if(key==='growth')growthLab();else if(key==='search')searchLab()
 else if(key==='loop')loopLab()
 else if(key==='traffic')trafficLab()
 else if(key==='learn')trainLab()
 else return false
 return true
}
function growthLab(){
 const n=s.large?16:8
 const path= n===8?[4,6,7,8]:[8,12,14,15,16]
 let b=Math.min(path.length,s.n),last=path[b-1]||0
 const strip=(name,count,selected,exclude)=>'<div class="stripLabel"><strong>'+name+'</strong><span>Foto aperte · '+count+'</span></div><div class="strip">'+Array.from({length:n},(_,i)=>'<div class="'+(selected.includes(i+1)?'looked':i+1<exclude?'out':'')+'" style="--crop:'+i*6+'%">'+(selected.includes(i+1)?i+1:'')+'</div>').join('')+'</div>'
 const end=s.n===n
 layout('ALBUM DI '+n+' FOTO　·　'+(s.large?'2 / 2':'1 / 2'),
 strip('Una per volta',s.n,Array.from({length:s.n},(_,i)=>i+1),0)+strip('Dal centro',b,path.slice(0,b),last)+
 '<p>Cerchiamo l’ultimo scatto. Il numero indica una foto aperta.</p>'+
 (end?row(run(s.large?'Guarda il risultato':'Raddoppia le foto',97)):row(run('Un passo',99),choice('Vai alla fine',98))))
}
function growthAct(j){
 const n=s.large?16:8
 if(j===97&&s.n===n){
   if(s.large)return finish('Con 16 foto, cercando dal centro ne hai aperte 5 invece di 16.')
   s.large=true;s.n=0;s.msg='Prima erano 8 foto. Adesso sono 16. Guarda dopo quanti passi finiscono le due ricerche.'
 }else{
   s.n=j===98?n:Math.min(n,s.n+1)
   const steps=n===8?[4,6,7,8]:[8,12,14,15,16]
   const x=steps[s.n-1]
   s.msg=s.n===n?(s.large?'Ora servono 16 aperture contro 5. Prima erano 8 contro 4.':'Una persona ha aperto 8 foto. L’altra soltanto 4.'):x===n?'Chi parte dal centro ha già trovato la foto! L’altra persona sta ancora cercando.':x?'La foto '+x+' è stata scattata troppo presto. Foto da controllare dopo questa → '+(n-x)+'.':'La seconda persona ha finito. La prima continua una foto alla volta.'
 }
 paint()
}
function bigO(){
 popup('Come si leggono le formule?', '<p>La <b>n</b> conta le foto. La <b>O</b> è una lettera, si legge “o grande”. Indica un limite a quanto può crescere il lavoro. Guarda come cambiano gli esempi passando da 8 a 16 foto.</p>'+
 [['O(1) · Sempre un gesto','Sai già dove si trova la foto. La apri direttamente.','1 → 1'],['O(log n) · Dimezza','Si legge “o grande di logaritmo di enne”. Qui log ricorda che a ogni apertura escludi circa metà delle foto.','4 → 5'],['O(n) · Una alla volta','Apri ogni foto fino all’ultima. Con il doppio delle foto fai il doppio dei gesti.','8 → 16'],['O(n²) · Tutti con tutti','Si legge “enne al quadrato”. Per ciascuna foto scorri tutte le foto, compresa sé stessa. Prima 8 volte 8, poi 16 volte 16.','64 → 256']].map(([title,t,ex])=>'<h3>'+title+'</h3><p>'+t+'</p><strong>'+ex+' gesti</strong>').join('')+'<p>I numeri contano i gesti di questi esempi. Le formule descrivono come cresce il lavoro, non i secondi che aspetti.</p>'+row(btn('Torna al gioco','modal.close()','btn')))
}
const explainNames={
hardware:['Disco · conserva il file','Memoria di lavoro','Coordina il lavoro','Modifica molti punti insieme'],
osi:['Segnali sul cavo','Tra vicini','Da una rete all’altra','Consegna in ordine','Tiene aperto il dialogo','Traduce il formato','Offre il servizio'],
https:['Trova il numero del sito','Apre il collegamento','Protegge i dati','Chiede le foto','Tutto è andato bene'],
web:['Inserisce i contenuti','Cambia l’aspetto','Reagisce ai clic','Regole della richiesta','Controlla chi sei','Legge e scrive nell’archivio']
}
function nextMove(){
 let puzzle=puzzles[w[2]]
 if(puzzle&&s.k<puzzle.length)return [s.k,'Tocca «'+puzzle[s.k][0]+'». '+explainNames[w[2]][s.k]+'.']
 switch(w[2]){
 case 'loop':return s.n>=3&&s.sel!==1?[4,'Sei tornato al controllo. Premi «Devia verso Fine» per cambiare la regola.']:[99,['Premi «Avanza». Il riquadro giallo indica dove sei.','Avanza ancora. La regola ti manda a Ripeti.','Avanza per scoprire dove ti riporta Ripeti.'][s.n]||'Ora avanza. La nuova regola ti fa uscire.']
 case 'search':return [Math.floor((s.lo+s.hi)/2),s.lo===s.hi?'Resta una sola foto. Aprila.':'Apri la foto con il bordo giallo. È al centro di quelle rimaste. La sua ora ci dirà quale metà escludere.']
 case 'growth':return s.n===(s.large?16:8)?[97,s.large?'Confronta i due risultati.':'Premi «Raddoppia le foto». Vediamo se raddoppia anche il lavoro.']:[s.n>=(s.large?5:4)?98:99,s.n>=(s.large?5:4)?'In basso hai già finito. Premi «Vai alla fine» per vedere quanto manca in alto.':'Premi «Un passo». In alto si apre una foto alla volta. In basso si parte dal centro.']
 case 'queue':return s.arr.length===0?[0,'La foto 1 è la prima arrivata. Prendila a sinistra.']:[1,'Ora serve la foto '+s.queue.at(-1)+'. Prendila dal lato destro, come il piatto in cima alla pila.']
 case 'graph':{
 const j=s.route.at(-1)
 return j===0?[2,'Tocca C. Per arrivare a C spendi 3 millisecondi, per B ne spenderesti 8.']:j===2?[1,'Tocca B. Passando da B spendi 2 e poi 4. Andando direttamente a S ne servirebbero 9.']:[3,s.sum>5?'Tocca S e controlla il totale. Poi potrai provare una strada diversa.':'Tocca S per consegnare. Aggiungi 4 al tempo già speso.']}
 case 'build':{
 const ring=[[0,1],[1,3],[3,2],[2,0]]
 let done=s.edges.length===4&&s.edges.every((_,j)=>survives(j))
 if(done)return [99,'Ora premi «Simula i guasti». Il gioco proverà a rompere i cavi uno per volta.']
 const extra=s.edges.find(e=>!ring.some(r=>r.includes(e[0])&&r.includes(e[1])))
 const pair=extra||ring.find(r=>!s.edges.some(e=>e.includes(r[0])&&e.includes(r[1])))
 let [a,b]=pair
 if(s.sel<0)return [a,'Tocca '+'ABCS'[a]+' e poi '+'ABCS'[b]+(extra?' per togliere questo cavo e ridisegnare un anello.':' per mettere un cavo. Vogliamo chiudere un cerchio.')]
 if(!pair.includes(s.sel))return [s.sel,'Tocca di nuovo la stessa lettera per deselezionarla.']
 let dest=s.sel===a?b:a
 return [dest,'Ora tocca '+'ABCS'[dest]+' per '+(extra?'rimuovere':'posare')+' il cavo.']}
 case 'traffic':{
 const n=s.plan[s.turn]?.[0]
 return n===s.k?[99,'Ogni pacchetto ha un posto libero. Premi «Invia» per farli passare.']:[n,'Scegli '+n+' su A e '+(3-n)+' su B. I quadrati barrati sono chiusi.']}
 case 'ip':return [0,1,1,0][s.k]?[1,'I primi tre numeri cambiano. Tocca «Router» per uscire dalla rete di casa.']:[0,'Leggi 192, 0 e 2 su entrambi. Tocca «Consegna diretta».']
 case 'phish':{
 let bad=s.arr.find(n=>![0,2,4].includes(n))
 if(bad!==undefined)return [bad,'Tocca di nuovo questa riga per toglierla. Non contiene una minaccia o una richiesta sospetta.']
 let j=[0,2,4].find(n=>!s.arr.includes(n))
 return j===undefined?[99,'Hai trovato i tre segnali. Ora segnala la mail.']:[j,({0:'Guarda il nome dopo @. C’è uno zero al posto della o. Tocca il mittente.',2:'Chi scrive vuole metterti fretta. Tocca la riga dei cinque minuti.',4:'Tocca la richiesta della password. Non aprire collegamenti per inserirla.'})[j]]}
 case 'ddos':return s.sel===0?[99,'Ora passano soltanto i 4 clienti. Prova la linea.']:[0,'Scegli il fornitore. Può filtrare le richieste prima che arrivino alla linea.']
 case 'dns':return !s.k?[1,'Tocca il nuovo computer, quello che finisce per 42.'] : !s.phase?[2,'Il Mac ricorda ancora il vecchio numero. Fai scadere la copia.']:[99,'Ora apri il sito. Il Mac dovrà chiedere di nuovo l’indirizzo.']
 case 'learn':return s.k<2?[1-s.k,s.k?'Il sole indica giorno. Tocca «Giorno».':'La luna indica notte. Tocca «Notte».']:s.brightness<=45?['input','Sposta la luce a destra, oltre metà. Guarda quando compare “giorno”.']:[99,'Il computer dice giorno, ma vedi la luna. Verifica la previsione.']
 case 'cluster':return s.centers[0]>30?['first','Sposta il primo triangolo vicino ai punti di sinistra, intorno a 15.']:s.centers[1]<65?['last','Sposta la seconda barra verso destra, fino a circa 80.']:[99,'Ora chiedi al gioco di mettere i triangoli al centro dei rispettivi gruppi.']
 case 'split':{
 const plan=[0,0,1,0,2,1],idx=plan.findIndex((v,j)=>s.sets[j]!==v)
 return idx<0?[99,'Gli eventi sono separati. Premi «Controlla».']:[idx,'Tocca il blocco evidenziato finché leggi «'+['Impara','Scegli','Esame'][plan[idx]]+'». Tieni insieme le lettere uguali.']}
 case 'eval':return s.phase?[4,'B ha indovinato 9 volte. A solo 7. Scegli B prima di guardare marzo.']:[[1,2,0][s.arr.length],['Tocca gennaio. È il primo mese e serve per imparare.','Tocca febbraio. Ti servirà per confrontare i due programmi.','Tocca marzo per metterlo da parte per l’esame.'][s.arr.length]]
 }
}
function guide(){
 let el=$('subtitle')
 if(!id||studying||s.won)return
 let targets=arena.querySelectorAll('.suggest')
 targets.forEach(e=>e.classList.remove('suggest'))
 let move=nextMove()
 if(!state.solo&&move&&move[1]){
    let [n,tip]=move
    el.innerHTML='<b>Ti guido io</b> · '+tip
    let pick=n==='last'?'input:last-of-type':typeof n==='string'?'input':'[onclick="act('+n+')"]'
    arena.querySelector(pick)?.classList.add('suggest')
 }else el.innerHTML=tasks[id]
}
function mode(){
 state.solo=!state.solo;s.independent=false;remember();guide()
 let t=$('toggle')
 t.textContent=state.solo?'Guidami':'Provo da solo'
}
function computability(){
 popup('Che cos’è un algoritmo?', '<p>È una serie di istruzioni precise per eseguire un compito. Per esempio, apri la prima foto, controlla l’ora, se è quella giusta fermati, altrimenti passa alla successiva. Se le foto finiscono, segnala che manca.</p><p>Nel gioco continuavi a ripetere la stessa istruzione. Si chiama <b>ciclo infinito</b>.</p><p>La <b>calcolabilità</b> studia quali problemi possiamo risolvere con istruzioni che arrivano sempre a una risposta. Per esempio, non esiste un metodo universale capace di dire per qualunque programma e qualunque dato iniziale se il programma finirà oppure no.</p>'+row(btn('Torna al gioco','modal.close()','btn')))
}
function moreTests(){
 popup('Come scegliere le foto per la prova?', '<p>In inglese trovi spesso tre parole. <b>Training</b> vuol dire allenamento. <b>Validazione</b> è il confronto tra i programmi. Il <b>test</b> è l’esame finale.</p><p>Se le foto sono indipendenti puoi mescolarle a caso. Per mantenere la stessa proporzione di giorno e notte in ogni gruppo puoi dividerle per categoria. Si chiama stratificazione.</p><p>Se invece hai molte foto dello stesso evento, tienile insieme. Per fare previsioni future, rispetta le date.</p><p>Puoi anche dividere le foto di allenamento in gruppi e usarne uno diverso a turno per confrontare i programmi. Si chiama validazione incrociata. Conserva sempre un esame finale separato.</p>'+row(btn('Torna al gioco','modal.close()','btn')))
}
window.addEventListener('hashchange',()=>{
 if(location.hash==='#inizio'||location.hash==='#foto'){
  roadOff()
  pausedLab=null
  restore()
 }
})

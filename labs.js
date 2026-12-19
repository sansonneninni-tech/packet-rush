const grid=(a,n=4)=>'<div class="grid" style="--cols:'+n+'">'+a.join('')+'</div>',cell=(l,j,cls='')=>btn(l,'act('+j+')','cell '+cls)
const choice=(l,j,on=false)=>btn(l,'act('+j+')',on?'chip active':'chip'),run=(l,j=99)=>btn(l,'act('+j+')','btn')
const path=a=>'<div class="path">'+a.map(v=>'<span>'+v+'</span>').join(' → ')+'</div>',hero='<img alt="Tu" src="hero.svg">'
const meter=(l,x,max,col='#46efff',label=x)=>'<div class="meter"><span>'+l+'</span><i><b style="width:'+Math.min(100,x/max*100)+'%;background:'+col+'"></b></i><span>'+label+'</span></div>'
const packets=(n,col='')=>('<i class="packet '+col+'"></i>').repeat(n)
const range=(min,max,val,method='act')=>'<input aria-label="'+(method==='adjustLight'?'Luce dei fari':method==='center0'?'Triangolo 1':'Triangolo 2')+'" type="range" min="'+min+'" max="'+max+'" value="'+val+'" oninput="'+method+'(+this.value)">'
const mix=a=>{let b=[...a];for(let j=b.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[b[j],b[k]]=[b[k],b[j]]}return b}
function layout(tag,html){drawLab(tag,html);guide()}
function finish(msg){s.msg=msg;paint();win(msg)}
function initLab(){
 s={k:0,n:0,sel:-1,arr:[],msg:'',target:[3,5,7,9,11,13][Math.floor(Math.random()*6)],lo:1,hi:15,exp:4,queue:[1,2,3,4],turn:0,edges:[],route:[0],sum:0,centers:[38,60],phase:0,sets:Array(6).fill(-1)}
 setupPlay()
 if(puzzles[w[2]])s.order=mix(puzzles[w[2]].map((_,i)=>i))
 paint()
}
const puzzles={
hardware:[['SSD','Apri il file conservato anche a Mac spento','Disco'],['RAM','Carica i fotogrammi nella memoria di lavoro temporanea','Memoria'],['CPU','Coordina le istruzioni generali del montaggio','Processore'],['GPU','Applica lo stesso effetto a migliaia di pixel in parallelo','Grafica']],
osi:[['Fisico','Trasforma i dati in segnali che viaggiano sul cavo'],['Collegamento','Porta i dati dal Mac al dispositivo vicino'],['Rete','Trova la strada da una rete a un’altra'],['Trasporto','Rimetti in ordine i pezzi arrivati'],['Sessione','Mantieni aperta la conversazione tra le app'],['Presentazione','Traduci i dati in un formato che il programma capisce'],['Applicazione','Offri la videochiamata a chi usa l’app']],
https:[['DNS','Trova l’indirizzo numerico del sito studio.example'],['TCP','Collega il browser al computer che ospita l’album'],['TLS','Controlla il documento digitale del sito e proteggi lo scambio'],['GET /album','Chiedi al sito la pagina delle foto'],['200 OK','Conferma che la pagina è stata trovata']],
web:[['HTML','Inserisci titolo, foto e pulsante'],['CSS','Disponi le foto in griglia'],['JavaScript','Reagisci al clic sul cuore'],['API','Usa le regole del sito per inviare la scelta'],['Backend','Verifica sul server che il cliente possa scegliere la foto'],['SQL','Scrivi la scelta nell’archivio dei preferiti']]
}
const dots=[7,11,15,23,29,68,72,81,84,90]
function paint(){
 let key=w[2],p=puzzles[key]
 if(sceneLab(key))return
 if(p){
 let art=''
 if(key==='hardware')art=machine()
 else if(key==='web'&&s.k)art=grid(['◩ Montagna','◩ Mare','◩ Città'].map(t=>'<div class="cell">'+t+(s.k>=3?' ♥':'')+'</div>'),s.k>=2?3:1)
 else if(key==='osi')art='<div class="osiSteps">'+p.slice(0,s.k).map(([v],i)=>'<span>'+(i+1)+' · '+v+'</span>').join('')+'</div>'
 else art=path(['INIZIO',...p.slice(0,s.k).map(v=>v[0])])
 return layout('FASE '+Math.min(s.k+1,p.length)+' / '+p.length,art+'<h3>'+(p[s.k]?.[1]||'Catena completa')+'</h3>'+(key==='hardware'?'<p>Tocca il componente sulla scheda.</p>':grid(s.order.map(i=>cell(p[i][0]+'<small>'+explainNames[key][i]+'</small>',i,i<s.k?'used':'')),p.length>5?3:2)))
 }
 switch(key){
 case 'queue':
 layout('OBIETTIVO · 1 → 4 → 3 → 2',path(s.queue)+'<p>File rimasti, dal primo arrivato all’ultimo</p>'+row(choice('Coda · prendi a sinistra',0),choice('Pila · prendi a destra',1))+'<h3>Consegnati</h3>'+path(s.arr));break
 case 'graph':case 'build':return graph(key==='build')
 case 'ip':
 layout('POSTA · '+s.k+' / 4','<img width="80" src="hero.svg" alt="Pacchetto"><p>Il tuo Mac · 192.0.2.7</p><h3>Destinazione · '+(['192.0.2.18','198.51.100.2','192.0.20.7','192.0.2.100'][s.k]||'raggiunta')+'</h3>'+grid([cell('Consegna diretta<br>Stessa rete',0),cell('Router<br>Fuori dalla rete',1)],2));break
 case 'phish':
 layout('POSTA IN ARRIVO · '+s.arr.length+' / 3 INDIZI','<p>Il vero studio scrive da studio.example.</p>'+['Da　supporto@studi0.example','Oggetto　Album di dicembre','Hai solo 5 minuti prima della cancellazione!','Ciao,','Inserisci la tua password dal link allegato.','Il team'].map((v,i)=>btn(v,'act('+i+')','entry '+(s.arr.includes(i)?'active':''))).join('')+row(run('Segnala e isola')));break
 case 'ddos':
 layout('LINEA · 10 POSTI','<p>Clienti '+packets(4)+'</p><p>Visitatori finti già riconosciuti</p>'+packets(16,'pink')+path(['Fornitore','Linea','Server'])+meter('Linea',s.sel===0?4:20,10,s.sel===0?'cyan':'hotpink',(s.sel===0?4:20)+' / 10')+'<p>Dove attivi il filtro simulato?</p>'+row(choice('Dal fornitore',0,s.sel===0),choice('Sul server',1,s.sel===1),run('Prova la linea')));break
 case 'dns':
 layout('NOME · studio.example',path(['Mac','Copia · '+(s.phase?'scaduta':'192.0.2.8'),'Rubrica · 192.0.2.'+(s.k?42:8)])+'<p>Quale indirizzo deve dare la rubrica?</p>'+grid([cell('Vecchio · 192.0.2.8',0,!s.k?'active':''),cell('Nuovo · 192.0.2.42',1,s.k?'active':'')],2)+row(choice('Fai scadere la copia',2),run('Apri il sito')));break
 case 'cluster':
 layout('LUMINOSITÀ · DA 0 A 100','<div class="scatter" style="height:84px;position:relative;margin:24px 12px;border-bottom:1px solid #626798">'+dots.map((x,j)=>'<div style="position:absolute;top:'+(j%2)*18+'px;left:'+x+'%;color:'+(Math.abs(x-s.centers[0])<=Math.abs(x-s.centers[1])?'cyan':'hotpink')+'">'+(Math.abs(x-s.centers[0])<=Math.abs(x-s.centers[1])?'●':'◆')+'</div>').join('')+s.centers.map((x,i)=>'<span style="position:absolute;bottom:2px;left:'+x+'%;color:'+(i?'hotpink':'cyan')+';transform:translateX(-40%)">▲</span>').join('')+'</div>'+s.centers.map((x,i)=>'<p>Triangolo '+(i+1)+' · '+x+'%</p>'+range(0,100,x,'center'+i)).join('')+row(run('Centra i triangoli')));break
 case 'split':
 layout('6 BLOCCHI · 4 MATRIMONI','<p>Tocca più volte per cambiare. Stessa lettera, stesso matrimonio.</p>'+grid(['A · foto 1','B','C · foto 1','A · foto 2','D','C · foto 2'].map((v,i)=>cell('<b>'+v+'</b>'+(['Impara','Scegli','Esame'][s.sets[i]]||'Da assegnare'),i,['active','pink',''][s.sets[i]])),3)+row(run('Controlla i dati')));break
 case 'eval':
 layout('LA PROVA DEI TRE MESI',s.phase===0?'<p>Disponi i mesi in ordine di utilizzo.</p>'+path(['Impara','Scegli','Esame'])+row(...['Marzo','Gennaio','Febbraio'].map((m,i)=>choice(m,i,s.arr.includes(i))))+path(s.arr.map(i=>['Marzo','Gennaio','Febbraio'][i])):meter('Programma A',7,10,'cyan','7 / 10')+meter('Programma B',9,10,'hotpink','9 / 10')+'<p>Quante volte ha indovinato ciascun programma a febbraio? Scegli il migliore.</p>'+row(choice('Scegli A',3),choice('Scegli B',4)));break
 }
}
function center0(n){s.centers[0]=n;updateCenters()}
function center1(n){s.centers[1]=n;updateCenters()}
const coords=[[55,126],[245,38],[245,213],[435,126]],arcs=[[0,1,8],[0,2,3],[2,1,2],[1,3,4],[2,3,9]]
function graph(build){
 let edges=build?s.edges:arcs
 let pic='<svg viewBox="0 0 490 256" class="graph" aria-label="Rete di quattro nodi"><defs><marker id="tip" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#ffdb4a"/></marker></defs>'
 edges.forEach(([a,b,c],i)=>{
 let [x,y]=coords[a],[u,v]=coords[b],r=Math.hypot(u-x,v-y),dx=(u-x)*31/r,dy=(v-y)*31/r
 let used=s.route.some((j,k)=>j===a&&s.route[k+1]===b)
 pic+='<line x1="'+(x+dx)+'" y1="'+(y+dy)+'" x2="'+(u-dx)+'" y2="'+(v-dy)+'" stroke="'+(i===s.cut?'#ff388c':used?'#ffdb4a':'#5bf6ff')+'" stroke-width="3" '+(build?i===s.cut?'stroke-dasharray="6 6"':'':'marker-end="url(#tip)"')+'/>'
 if(!build)pic+='<text x="'+((x+u)/2+17)+'" y="'+((y+v)/2-15)+'">'+c+'</text>'
 })
 coords.forEach(([x,y],j)=>{
 let on=build?s.sel===j:s.route.at(-1)===j
 pic+='<g class="vertex" tabindex="0" role="button" aria-label="Nodo '+('ABCS'[j])+'" onclick="act('+j+')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();act('+j+')}"><circle cx="'+x+'" cy="'+y+'" r="27" fill="'+(on?'#78369a':'#1e2d55')+'" stroke="'+(on?'#ffdf47':'#79e5ff')+'" stroke-width="3"/><text x="'+x+'" y="'+y+'">'+'ABCS'[j]+'</text></g>'
 })
 layout(build?'CAVI · '+edges.length+' / 4':'TEMPO · '+s.sum+' ms',pic+'</svg>'+(build?'<p>Per togliere un cavo, tocca di nuovo le due lettere che collega.</p>'+row(run('Simula i guasti')):path(s.route.map(i=>'ABCS'[i]))+'<p>I numeri indicano il tempo di viaggio in millisecondi.</p>'))
}
function survives(cut){
 let visited=new Set([0])
 for(let i=0;i<4;i++)s.edges.forEach(([a,b],j)=>{if(j!==cut&&(visited.has(a)||visited.has(b))){visited.add(a);visited.add(b)}})
 return visited.size===4
}
function act(j){
 if(s.won||modal.open)return
 beep(420+j%10*33);s.msg=''
 let p=puzzles[w[2]]
 if(p){
 if(j===s.k){s.msg=p[j][0]+' · '+explainNames[w[2]][j]+'.';if(++s.k===p.length)return finish('Hai completato tutti i passaggi.')}
 else s.msg=j<s.k?'Questo passaggio è già attivo.':'Hai scelto '+p[j][0]+'. Questo è il suo lavoro → '+explainNames[w[2]][j].toLowerCase()+'. Riprova.'
 return paint()
 }
 switch(w[2]){
 case 'loop':
 if(j===4){s.sel=1;s.msg='Hai cambiato la regola. Al controllo il video potrà finire.';break}
 if(j!==99){s.msg='Usa Avanza per eseguire un passo.';break}
 s.n++;s.k=s.k===0?1:s.k===1?s.sel===1?3:2:1
 if(s.k===3)return finish('Hai raggiunto Fine in '+s.n+' passi.')
 s.msg=s.n===1?'Il computer controlla se può finire. La regola lo manda a Ripeti.':s.n===2?'Ripeti lo rimanda al controllo.':'È lo stesso punto di prima. Senza cambiare la regola gireresti all’infinito.';break
 case 'search':return openPhoto(j)
 case 'growth':return growthAct(j)
 case 'queue':{
 let x=j?s.queue.at(-1):s.queue[0]
 if(x!==[1,4,3,2][s.arr.length])s.msg='Uscirebbe il file '+x+'. Prova dall’altro lato.'
 else {s.arr.push(j?s.queue.pop():s.queue.shift());s.msg='Hai preso la foto '+x+(j?' dalla fine, come in una pila.':' dall’inizio, come in una coda.')}
 if(s.arr.length===4)return finish('Hai usato prima una coda e poi una pila.');break}
 case 'graph':{
 let edge=arcs.find(([a,b])=>a===s.route.at(-1)&&b===j)
 if(!edge){s.msg='Non c’è una freccia in quel verso.';break}
 s.route.push(j);s.sum+=edge[2];s.msg='Hai percorso un tratto da '+edge[2]+' millisecondi. Ne hai ancora '+(9-s.sum)+' a disposizione.'
 if(j===3){if(s.sum<=9)return finish('Arrivato in '+s.sum+' ms con tre tratti.')
 s.msg='Percorso '+s.route.map(k=>'ABCS'[k]).join(' → ')+' in '+s.sum+' millisecondi. Hai superato il limite di 9. Riparti da A.';s.route=[0];s.sum=0}break}
 case 'build':{
 s.cut=-1
 if(j===99){
 if(s.edges.length<4){s.msg='Hai ancora cavi da usare.';break}
 s.cut=s.edges.findIndex((e,i)=>!survives(i))
 if(s.cut===-1)return finish('Ho interrotto ciascuno dei quattro cavi a turno. Tutte le sedi restano raggiungibili.')
 s.msg='Se salta il cavo tratteggiato una sede resta isolata. Crea una via alternativa.';break
 }
 if(s.sel===-1){s.sel=j;s.msg='Hai scelto '+'ABCS'[j]+'. Ora tocca una seconda lettera.';break}
 if(s.sel!==j){
 let k=s.edges.findIndex(e=>e.includes(s.sel)&&e.includes(j))
 if(k>=0)s.edges.splice(k,1)
 else if(s.edges.length===4)s.msg='Hai usato tutti i cavi. Per toglierne uno tocca le due lettere che collega.'
 else {s.edges.push([s.sel,j]);s.msg='Collegamento creato tra '+'ABCS'[s.sel]+' e '+'ABCS'[j]+'.'}
 }
 s.sel=-1;break}
 case 'traffic':return sendTraffic(j)
 case 'ip':
 if(j===[0,1,1,0][s.k]){s.k++;s.msg=j?'Il router ha inoltrato il messaggio all’altra rete.':'Il messaggio è arrivato direttamente nella tua rete.';}else s.msg='Confronta un numero alla volta con 192, 0 e 2. Devono essere tutti uguali per la consegna diretta.'
 if(s.k===4)return finish('Quattro indirizzi, quattro consegne corrette.');break
 case 'phish':
 if(j===99){if(s.arr.length===3&&s.arr.every(i=>[0,2,4].includes(i)))return finish('Messaggio isolato. Hai riconosciuto il nome falso, la fretta e la richiesta della password.')
 s.msg='Cerca tre segnali precisi. Un saluto generico da solo non basta.'}
 else {s.arr=s.arr.includes(j)?s.arr.filter(i=>i!==j):[...s.arr,j];s.msg=s.arr.length===3?'Hai scelto tre righe. Verifica la segnalazione.':s.arr.length>3?'Troppi indizi. Tocca una riga per rimuoverla.':'Cerca chi ti scrive, come ti mette fretta e cosa vuole da te.'}break
 case 'ddos':
 if(j!==99){s.sel=j;s.msg=j?'Il traffico raggiunge la linea prima del filtro.':'Alla linea arrivano solo i quattro clienti.'}
 else if(s.sel===0)return finish('Il filtro del fornitore lascia passare i 4 clienti.')
 else s.msg='Tutti e 20 provano a entrare nella linea prima di arrivare al server. Ferma i finti visitatori prima della linea.';break
 case 'dns':
 if(j<2){s.k=j;s.msg='Hai cambiato la rubrica. Controlla se il Mac conserva ancora la vecchia copia.'}
 else if(j===2){s.phase=1;s.msg='Ora il Mac deve leggere il numero dalla rubrica.'}
 else if(s.phase&&s.k)return finish('La rubrica dà il numero giusto. Le foto si aprono.')
 else {s.phase=0;s.msg=s.k?'Il Mac usa ancora la copia vecchia. Falla scadere.':'La rubrica manda ancora al vecchio computer.'}break
 case 'learn':
 if(j===99){if(s.brightness>45)return finish('Hai ingannato il computer. La luce è più vicina a 80 che a 10, ma è ancora notte.');s.msg='Per ora ha indovinato. Aumenta la luce dei fari finché cambia idea.';break}
 if(j!==1-s.k)s.msg='Guarda il simbolo. Questa etichetta confonderebbe il modello.'
 else{s.arr.push(j?'Notte':'Giorno');s.k++;s.msg=j?'Il programma associa poca luce alla notte.':'Ora conosce due esempi. Sperimenta con i fari.'}break
 case 'cluster':{
 if(!s.moved){s.msg='Muovi le barre sotto il disegno per separare i due gruppi.';break}
 let [a,b]=s.centers,groups=[[],[]]
 dots.forEach(x=>groups[Math.abs(x-a)<=Math.abs(x-b)?0:1].push(x))
 if(groups.some(g=>!g.length)){s.msg='Un triangolo non ha foto vicine. Spostalo verso uno dei due gruppi.';break}
 s.centers=groups.map(g=>Math.round(g.reduce((t,x)=>t+x,0)/g.length))
 
 if(groups.every(g=>g.length===5))return finish('Due gruppi con centri a '+s.centers.join('% e ')+'%. Nessuna etichetta fornita.')
 s.msg='I centri si sono spostati. Aggiornali ancora.';break}
 case 'split':
 if(j!==99){s.sets[j]=(s.sets[j]+1)%3;s.msg=['Queste foto servono a insegnare al programma.','Queste foto servono per scegliere tra due programmi.','Queste foto resteranno nascoste fino alla fine.'][s.sets[j]]}
 else if(s.sets.includes(-1))s.msg='Assegna ogni blocco.'
 else if(s.sets[0]!==s.sets[3]||s.sets[2]!==s.sets[5])s.msg='Hai diviso foto dello stesso evento. Il modello potrebbe riconoscerle e sembrare più bravo.'
 else if([0,1,2].every((v,k)=>[0,1,2,4].filter(i=>s.sets[i]===v).length===[2,1,1][k]))return finish('Ogni matrimonio è stato usato per un solo scopo.')
 else s.msg='Scegli due matrimoni per imparare, uno per il confronto e uno per l’esame.';break
 case 'eval':
 if(!s.phase){if(j===[1,2,0][s.arr.length]){s.arr.push(j);s.msg=['Marzo resta chiuso per l’esame.','Con gennaio i programmi imparano.','Febbraio ci aiuta a scegliere.'][j]}else s.msg='Segui il calendario dal mese più vecchio.';if(s.arr.length===3)s.phase=1}
 else if(j===4)return finish('Il programma B indovina 8 volte su 10 a marzo, una in meno di febbraio.')
 else s.msg='A ha indovinato solo 7 volte. B ne ha indovinate 9.';break
 }
 paint()
}
function updateCenters(){
 s.moved=true
 let inputs=[...arena.querySelectorAll('input')]
 s.centers.forEach((v,i)=>{inputs[i].previousElementSibling.textContent='Triangolo '+(i+1)+' · '+v+'%';inputs[i].setAttribute('aria-label','Triangolo '+(i+1))})
 let plot=arena.querySelector('.scatter')
 plot.querySelectorAll('span').forEach((el,i)=>el.style.left=s.centers[i]+'%')
 plot.querySelectorAll('div').forEach((el,i)=>{let a=Math.abs(dots[i]-s.centers[0])<=Math.abs(dots[i]-s.centers[1]);el.style.color=a?'cyan':'hotpink';el.textContent=a?'●':'◆'})
 $('msg').querySelector('span').textContent='Ogni punto segue il triangolo più vicino. I rombi seguono il secondo.';guide();remember()
}
function machine(){
 return '<div class="machine"><div class="board3d">'+['SSD','RAM','CPU','GPU'].map((l,i)=>'<button aria-label="'+l+'" class="part part'+i+(i<s.k?' powered':'')+'" onclick="act('+i+')"><span>'+l+'</span></button>').join('')+'</div></div>'
}

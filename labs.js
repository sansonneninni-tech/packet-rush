const grid=(a,n=4)=>'<div class="grid" style="--cols:'+n+'">'+a.join('')+'</div>',cell=(l,j,cls='')=>btn(l,'act('+j+')','cell '+cls)
const choice=(l,j,on=false)=>btn(l,'act('+j+')',on?'chip active':'chip'),run=(l,j=99)=>btn(l,'act('+j+')','btn')
const path=a=>'<div class="path">'+a.map(v=>'<span>'+v+'</span>').join(' → ')+'</div>',hero='<img alt="Tu" src="hero.svg">'
const meter=(l,x,max,col='#46efff',label=x)=>'<div class="meter"><span>'+l+'</span><i><b style="width:'+Math.min(100,x/max*100)+'%;background:'+col+'"></b></i><span>'+label+'</span></div>'
const packets=(n,col='')=>('<i class="packet '+col+'"></i>').repeat(n)
const range=(min,max,val,method='act')=>'<input aria-label="Regola valore" type="range" min="'+min+'" max="'+max+'" value="'+val+'" oninput="'+method+'(+this.value)">'
const mix=a=>{let b=[...a];for(let j=b.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[b[j],b[k]]=[b[k],b[j]]}return b}
function layout(tag,html){arena.innerHTML='<div class="lab"><img class="mini" src="hero.svg" alt=""><div class="tag">'+tag+'</div>'+html+'<div role="status" id="msg">'+(s.msg||'')+'</div></div>'}
function finish(msg){s.msg=msg;paint();win(msg)}
function initLab(){
 s={k:0,n:0,sel:-1,arr:[],msg:'',target:[3,5,7,9,11,13][Math.floor(Math.random()*6)],lo:1,hi:15,exp:4,queue:[1,2,3,4],turn:0,edges:[],route:[0],sum:0,centers:[38,60],phase:0,sets:Array(6).fill(-1)}
 if(puzzles[w[2]])s.order=mix(puzzles[w[2]].map((_,i)=>i))
 paint()
}
const puzzles={
hardware:[['SSD','Apri il file conservato anche a Mac spento','Disco'],['RAM','Carica i fotogrammi nella memoria di lavoro temporanea','Memoria'],['CPU','Coordina le istruzioni generali del montaggio','Processore'],['GPU','Applica lo stesso effetto a migliaia di pixel in parallelo','Grafica']],
osi:[['Fisico','Trasmetti segnali sul cavo'],['Collegamento','Consegna una trama nella rete locale'],['Rete','Scegli una strada tra reti usando IP'],['Trasporto','Gestisci consegna affidabile e ordine con TCP'],['Sessione','Gestisci il dialogo tra due applicazioni'],['Presentazione','Rendi leggibile il formato dei dati'],['Applicazione','Offri il servizio richiesto dal browser']],
https:[['DNS','Trova l’IP di studio.example'],['TCP','Apri il collegamento per questa sessione HTTP/1.1'],['TLS','Verifica il certificato e stabilisci la protezione'],['GET /album','Chiedi la galleria tramite la connessione protetta'],['200 OK','Consegna la pagina trovata al browser']],
web:[['HTML','Inserisci titolo, foto e pulsante'],['CSS','Disponi le foto in griglia'],['JavaScript','Reagisci al clic sul cuore'],['API','Specifica come chiedere il salvataggio'],['Backend','Verifica sul server che il cliente possa scegliere la foto'],['SQL','Interroga la tabella delle preferenze nel database']]
}
const dots=[7,11,15,23,29,68,72,81,84,90]
function paint(){
 let key=w[2],p=puzzles[key]
 if(p){
 let art=''
 if(key==='hardware')art=machine()
 else if(key==='web'&&s.k)art=grid(['◩ Montagna','◩ Mare','◩ Città'].map(t=>'<div class="cell">'+t+(s.k>=3?' ♥':'')+'</div>'),s.k>=2?3:1)
 else if(key==='osi')art='<div style="display:flex;flex-direction:column-reverse;gap:4px">'+p.slice(0,s.k).map(([v],i)=>'<div style="background:hsl('+(180+17*i)+' 55% 32%);border-radius:8px;padding:5px">'+(i+1)+' · '+v+'</div>').join('')+'</div>'
 else art=path(['INIZIO',...p.slice(0,s.k).map(v=>v[0])])
 return layout('FASE '+Math.min(s.k+1,p.length)+' / '+p.length,art+'<h3>'+(p[s.k]?.[1]||'Catena completa')+'</h3>'+(key==='hardware'?'<p>Tocca il componente sulla scheda.</p>':grid(s.order.map(i=>cell(p[i][0],i,i<s.k?'used':'')),p.length>5?3:2)))
 }
 switch(key){
 case 'loop':
 layout('PASSI · '+s.n,grid(['Avvio','Controllo','Ripeti','Fine'].map((l,i)=>cell((s.k===i?hero:'<b>'+['→',s.sel===1?'↘':'→','↶','⚑'][i]+'</b>')+l,i,s.k===i?'active':'')),4)+'<p>Al controllo '+(s.sel===1?'vai a Fine':'passi da Ripeti e torni al controllo')+'.</p>'+row(choice('Devia verso Fine',4,s.sel===1),run('Avanza di un passo')));break
 case 'search':
 layout('SCATTO '+s.target+'　·　'+s.n+' / 4 APERTURE',grid(Array.from({length:15},(_,i)=>cell(i+1<s.lo||i+1>s.hi?'×':s.arr.includes(i+1)?'📷 '+(i+1):'<b>?</b>',i+1,i+1<s.lo||i+1>s.hi?'used':'')),5)+'<p>Foto da 1 a 15, in ordine crescente. Apri una casella.</p>');break
 case 'growth':
 layout('ARCHIVIO ORDINATO · <span id="count"></span> FOTO',range(2,10,s.exp,'grow')+'<div id="bars"></div><p>Controlli nel caso peggiore. L’ultima riga simula tutte le coppie ordinate, inclusi i confronti con sé stessi.</p>'+row(...['Una alla volta','Dimezza','Tutte le coppie'].map((v,j)=>choice(v,j,s.sel===j)),run('Cerca')));grow(s.exp);break
 case 'queue':
 layout('OBIETTIVO · 1 → 4 → 3 → 2',path(s.queue)+'<p>File rimasti, dal primo arrivato all’ultimo</p>'+row(choice('Coda · prendi a sinistra',0),choice('Pila · prendi a destra',1))+'<h3>Consegnati</h3>'+path(s.arr));break
 case 'graph':case 'build':return graph(key==='build')
 case 'traffic':
 layout('TURNO '+Math.min(s.turn+1,4)+' / 4　·　CONSEGNATI '+s.n+' / 12','<p>In arrivo '+packets(3)+'</p><p>Linea A · può inviarne 2</p><div class="lane">'+packets(s.k)+'</div><p>Linea B · può inviarne 1</p><div class="lane">'+packets(3-s.k,'pink')+'</div>'+'<p>Ripartisci i tre nuovi pacchetti</p>'+row(...[0,1,2,3].map(j=>choice(j+' A / '+(3-j)+' B',j,s.k===j)))+row(run('Invia turno'))+'<p>In coda A '+packets(s.a||0)+'　 B '+packets(s.b||0,'pink')+'</p>');break
 case 'ip':
 layout('POSTA · '+s.k+' / 4','<img width="80" src="hero.svg" alt="Pacchetto"><h3>Destinazione '+(['192.0.2.18','198.51.100.2','192.0.20.7','192.0.2.100'][s.k]||'raggiunta')+'</h3>'+grid([cell('Rete locale<br>192.0.2.0/24',0),cell('Router<br>Altre reti',1)],2));break
 case 'phish':
 layout('POSTA IN ARRIVO · '+s.arr.length+' / 3 INDIZI','<p>Seleziona le parti sospette del messaggio.</p>'+['Da　supporto@studi0.example','Oggetto　Album di dicembre','Hai solo 5 minuti prima della cancellazione!','Ciao,','Inserisci la tua password dal link allegato.','Il team'].map((v,i)=>btn(v,'act('+i+')','entry '+(s.arr.includes(i)?'active':''))).join('')+row(run('Segnala e isola')));break
 case 'ddos':
 layout('SIMULAZIONE · LINEA DA 10 UNITÀ','<p>Clienti '+packets(4)+'</p><p>Traffico ostile già identificato</p>'+packets(16,'pink')+path(['Fornitore','Linea','Server'])+meter('Linea',s.sel===0?4:20,10,s.sel===0?'cyan':'hotpink',(s.sel===0?4:20)+' / 10')+'<p>Dove attivi il filtro simulato?</p>'+row(choice('Dal fornitore',0,s.sel===0),choice('Sul server',1,s.sel===1),run('Prova la linea')));break
 case 'dns':
 layout('NOME · studio.example',path(['Browser','Cache · '+(s.phase?'vuota':'vecchio IP'),'DNS · 192.0.2.'+(s.k?42:8)])+'<p>Collega il dominio a un server</p>'+grid([cell('Vecchio · 192.0.2.8',0,!s.k?'active':''),cell('Nuovo · 192.0.2.42',1,s.k?'active':'')],2)+row(choice('Fai scadere la cache',2),run('Apri il sito')));break
 case 'learn':
 layout('DATI DI ADDESTRAMENTO','<p>Etichetta il cielo selezionato guardando il simbolo.</p>'+grid(['☾','☀'].map((v,i)=>'<div class="cell '+(s.k===i?'active':'')+'" style="background:'+(i?'#417aa4':'#090936')+'"><b>'+v+'</b>Luce '+(i?80:10)+'% · '+(s.arr[i]||'?')+'</div>'),2)+(s.k<2?row(choice('Giorno',0),choice('Notte',1)):'<h3>Nuova foto · notte con fari, luce 75%</h3>'+row(run('Prova il modello'))));break
 case 'cluster':
 layout('LUMINOSITÀ · DA 0 A 100','<div style="height:84px;position:relative;margin:24px 12px;border-bottom:1px solid #626798">'+dots.map((x,j)=>'<div style="position:absolute;top:'+(j%2)*18+'px;left:'+x+'%;color:'+(Math.abs(x-s.centers[0])<=Math.abs(x-s.centers[1])?'cyan':'hotpink')+'">●</div>').join('')+s.centers.map((x,i)=>'<span style="position:absolute;bottom:2px;left:'+x+'%;color:'+(i?'hotpink':'cyan')+';transform:translateX(-40%)">▲</span>').join('')+'</div>'+s.centers.map((x,i)=>'<p>Centro '+(i+1)+' · '+x+'%</p>'+range(0,100,x,'center'+i)).join('')+row(run('Aggiorna le medie')));break
 case 'split':
 layout('6 BLOCCHI DI FOTO · 4 SERVIZI','<p>Tocca un blocco per spostarlo tra i tre insiemi. Due blocchi con la stessa lettera vengono dallo stesso evento.</p>'+grid(['A₁','B','C₁','A₂','D','C₂'].map((v,i)=>cell('<b>'+v+'</b>'+(['Training','Validazione','Test'][s.sets[i]]||'Da assegnare'),i,['active','pink',''][s.sets[i]])),3)+row(run('Controlla i dati')));break
 case 'eval':
 layout('MODELLO · PREVISIONE DI DOMANI',s.phase===0?'<p>Disponi i mesi in ordine di utilizzo.</p>'+path(['Training','Validazione','Test'])+row(...['Marzo','Gennaio','Febbraio'].map((m,i)=>choice(m,i,s.arr.includes(i))))+path(s.arr.map(i=>['Marzo','Gennaio','Febbraio'][i])):meter('Modello A',7,10,'cyan','7 / 10')+meter('Modello B',9,10,'hotpink','9 / 10')+'<p>Previsioni corrette in validazione. Blocca il modello migliore prima di aprire il test.</p>'+row(choice('Scegli A',3),choice('Scegli B',4)));break
 }
}
function grow(n){
 s.exp=n;let v=2**n
 $('count').textContent=v
 $('bars').innerHTML=[['O(1)',1],['O(log n)',n+1],['O(n)',v],['O(n²)',v*v]].map(([l,x],i)=>meter(l,Math.log2(x)+1,21,['#ffdb4a','cyan','#9e87ff','hotpink'][i],x.toLocaleString('it'))).join('')+'<small>Scala logaritmica · ogni tacca di crescita raddoppia il lavoro. O(1) vale qui se conosci già la posizione.</small>'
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
 layout(build?'CAVI · '+edges.length+' / 4':'TEMPO · '+s.sum+' ms',pic+'</svg>'+(build?'<p>Tocca due nodi per posare o rimuovere un cavo.</p>'+row(run('Simula i guasti')):path(s.route.map(i=>'ABCS'[i]))+'<p>Tocca il prossimo nodo. Ogni numero indica millisecondi.</p>'))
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
 if(j===s.k){if(++s.k===p.length)return finish('Ogni componente è al suo posto.')}
 else s.msg=j<s.k?'Questo passaggio è già attivo.':p[j][0]+' serve per un altro compito. '+p[j][1]+'.'
 return paint()
 }
 switch(w[2]){
 case 'loop':
 if(j===4||j===1){s.sel=s.sel===1?-1:1;break}
 if(j!==99){s.msg='Usa Avanza per eseguire un passo.';break}
 s.n++;s.k=s.k===0?1:s.k===1?s.sel===1?3:2:1
 if(s.k===3)return finish('Hai raggiunto Fine in '+s.n+' passi.')
 if(s.n>2)s.msg='Stai ripetendo gli stessi stati. Cambia la direzione al controllo.';break
 case 'search':
 if(j<s.lo||j>s.hi)return
 s.arr.push(j);s.n++
 if(j===s.target)return finish('Hai trovato lo scatto in '+s.n+' aperture.')
 if(s.n>=4){s.n=0;s.lo=1;s.hi=15;s.arr=[];s.msg='Quattro aperture esaurite. Riprova partendo dal centro.';break}
 if(j<s.target)s.lo=j+1;else s.hi=j-1
 s.msg='Hai aperto '+j+'. Cerca '+(j<s.target?'tra i numeri più alti.':'tra i numeri più bassi.');break
 case 'growth':
 if(j!==99){s.sel=j;break}
 if(s.exp<10)s.msg='Sposta il cursore fino a 1.024.'
 else if(s.sel===1)return finish('Al massimo 11 controlli su 1.024 foto ordinate.')
 else s.msg=['1.024 controlli nel caso peggiore. Puoi scartare metà archivio ogni volta.','','1.048.576 confronti. Confrontare ogni coppia è eccessivo per questa ricerca.'][s.sel]||'Scegli un metodo.';break
 case 'queue':{
 let x=j?s.queue.at(-1):s.queue[0]
 if(x!==[1,4,3,2][s.arr.length])s.msg='Uscirebbe il file '+x+'. Prova dall’altro lato.'
 else s.arr.push(j?s.queue.pop():s.queue.shift())
 if(s.arr.length===4)return finish('Hai usato prima una coda e poi una pila.');break}
 case 'graph':{
 let edge=arcs.find(([a,b])=>a===s.route.at(-1)&&b===j)
 if(!edge){s.msg='Non c’è una freccia in quel verso.';break}
 s.route.push(j);s.sum+=edge[2]
 if(j===3){if(s.sum<=9)return finish('Arrivato in '+s.sum+' ms con tre tratti.')
 s.msg='Hai impiegato '+s.sum+' ms. Prova un altro percorso da A.';s.route=[0];s.sum=0}break}
 case 'build':{
 s.cut=-1
 if(j===99){
 if(s.edges.length<4){s.msg='Hai ancora cavi da usare.';break}
 s.cut=s.edges.findIndex((e,i)=>!survives(i))
 if(s.cut===-1)return finish('Ho interrotto ciascuno dei quattro cavi a turno. Tutte le sedi restano raggiungibili.')
 s.msg='Se salta il cavo tratteggiato una sede resta isolata. Crea una via alternativa.';break
 }
 if(s.sel===-1){s.sel=j;break}
 if(s.sel!==j){
 let k=s.edges.findIndex(e=>e.includes(s.sel)&&e.includes(j))
 if(k>=0)s.edges.splice(k,1)
 else if(s.edges.length===4)s.msg='Cavi esauriti. Tocca gli estremi di uno esistente per rimuoverlo.'
 else s.edges.push([s.sel,j])
 }
 s.sel=-1;break}
 case 'traffic':{
 if(j!==99){s.k=j;break}
 let a=(s.a||0)+s.k,b=(s.b||0)+3-s.k
 s.n+=Math.min(a,2)+Math.min(b,1);s.a=Math.max(0,a-2);s.b=Math.max(0,b-1);s.turn++
 if(s.n===12)return finish('Tutti consegnati, senza code residue.')
 if(s.turn===4||s.a>2||s.b>2){
 s.msg=(s.a>2||s.b>2?'Memoria piena. Pacchetti persi.':'Tempo scaduto. '+s.n+' consegnati.')+' Riprova riempiendo entrambe le linee.';s.a=s.b=s.n=s.turn=0;s.k=0
 }else s.msg=s.a+s.b?'La coda cresce. Ogni linea ha solo due posti di attesa.':'Ottimo, nessun pacchetto in attesa.';break}
 case 'ip':
 if(j===[0,1,1,0][s.k])s.k++;else s.msg='Confronta i primi tre numeri con 192.0.2.'
 if(s.k===4)return finish('Quattro indirizzi, quattro consegne corrette.');break
 case 'phish':
 if(j===99){if(s.arr.length===3&&s.arr.every(i=>[0,2,4].includes(i)))return finish('Messaggio isolato. Hai trovato lo zero nel mittente, l’urgenza e la richiesta della password.')
 s.msg='Cerca tre segnali precisi. Un saluto generico da solo non basta.'}
 else s.arr=s.arr.includes(j)?s.arr.filter(i=>i!==j):[...s.arr,j];break
 case 'ddos':
 if(j!==99)s.sel=j
 else if(s.sel===0)return finish('Il filtro a monte lascia passare le 4 unità dei clienti.')
 else s.msg='La linea si satura prima di arrivare al server. Filtra prima del collo di bottiglia.';break
 case 'dns':
 if(j<2)s.k=j
 else if(j===2)s.phase=1
 else if(s.phase&&s.k)return finish('Il browser trova il nuovo IP e il portfolio si apre.')
 else {s.phase=0;s.msg=s.k?'Il browser usa ancora la copia vecchia. Falla scadere.':'Il DNS indica ancora il vecchio server.'}break
 case 'learn':
 if(j===99)return finish('Il modello prevede giorno perché 75 è vicino a 80. La risposta reale è notte. Hai scoperto un limite del modello!')
 if(j!==1-s.k)s.msg='Guarda il simbolo. Questa etichetta confonderebbe il modello.'
 else{s.arr.push(j?'Notte':'Giorno');s.k++}break
 case 'cluster':{
 if(!s.moved){s.msg='Sposta prima i centri con i cursori.';break}
 let [a,b]=s.centers,groups=[[],[]]
 dots.forEach(x=>groups[Math.abs(x-a)<=Math.abs(x-b)?0:1].push(x))
 if(groups.some(g=>!g.length)){s.msg='Un gruppo è vuoto. Separa i due centri.';break}
 s.centers=groups.map(g=>Math.round(g.reduce((t,x)=>t+x,0)/g.length))
 
 if(groups.every(g=>g.length===5))return finish('Due gruppi con centri a '+s.centers.join('% e ')+'%. Nessuna etichetta fornita.')
 s.msg='I centri si sono spostati. Aggiornali ancora.';break}
 case 'split':
 if(j!==99)s.sets[j]=(s.sets[j]+1)%3
 else if(s.sets.includes(-1))s.msg='Assegna ogni blocco.'
 else if(s.sets[0]!==s.sets[3]||s.sets[2]!==s.sets[5])s.msg='Hai diviso foto dello stesso evento. Il modello potrebbe riconoscerle e sembrare più bravo.'
 else if([0,1,2].every((v,k)=>[0,1,2,4].filter(i=>s.sets[i]===v).length===[2,1,1][k]))return finish('Nessun servizio compare in due insiemi.')
 else s.msg='Usa 2 eventi per il training, 1 per la validazione e 1 per il test.';break
 case 'eval':
 if(!s.phase){if(j===[1,2,0][s.arr.length])s.arr.push(j);else s.msg='Segui il calendario dal mese più vecchio.';if(s.arr.length===3)s.phase=1}
 else if(j===4)return finish('Modello B bloccato. Sul test di marzo indovina 8 volte su 10, una in meno rispetto alla validazione.')
 else s.msg='Il modello A ha meno risposte corrette in validazione.';break
 }
 paint()
}
function updateCenters(){
 s.moved=true
 let inputs=[...arena.querySelectorAll('input')]
 s.centers.forEach((v,i)=>{inputs[i].previousElementSibling.textContent='Centro '+(i+1)+' · '+v+'%';inputs[i].onchange=()=>{s.msg='';paint()}})
 let plot=arena.querySelector('.lab>div:nth-child(2)')
 plot.querySelectorAll('span').forEach((el,i)=>el.style.left=s.centers[i]+'%')
 plot.querySelectorAll('div').forEach((el,i)=>el.style.color=Math.abs(dots[i]-s.centers[0])<=Math.abs(dots[i]-s.centers[1])?'cyan':'hotpink')
}
function machine(){
 return '<div class="machine"><div class="board3d">'+['SSD','RAM','CPU','GPU'].map((l,i)=>'<button aria-label="'+l+'" class="part part'+i+(i<s.k?' powered':'')+'" onclick="act('+i+')"><span>'+l+'</span></button>').join('')+'</div></div>'
}

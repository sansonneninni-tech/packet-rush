export const scenes=[
 {
  name:'Come funziona un sito',title:'Come funziona <br><em>un sito</em>',topic:'La galleria di Giulia',
  intro:'Apri la galleria di Giulia e metti un cuore al tramonto. Come fa quel cuore a seguirti dal telefono al computer?',
  text:'Giulia ha pubblicato una galleria con le tue foto. Dal telefono metti un cuore al tramonto. La sera riapri la galleria sul computer. Il cuore è ancora lì. Chi se lo ricorda?',
  detail:'Seguiamo una visita a una galleria immaginaria. Sul telefono e sul computer hai già fatto l’accesso con lo stesso profilo. La galleria è progettata per conservare i tuoi preferiti anche quando cambi dispositivo. Vediamo come ci riesce.'
 },
 {
  name:'Chi apre la pagina?',title:'Chi <em>chiede</em> e chi <em>risponde?</em>',topic:'Due ruoli',
  text:'Tocchi il collegamento di Giulia. Sul telefono si apre un programma per visitare i siti, il browser. Dall’altra parte c’è un computer che risponde alle sue richieste. Si chiama server.',
  detail:'Safari e Chrome sono due esempi di browser. Il browser chiede ciò che serve, poi costruisce la pagina sul tuo schermo. Il programma che fa la richiesta si chiama anche client. Sul server gira un altro programma, che riceve la richiesta e prepara la risposta. Un sito molto visitato può distribuire questo lavoro fra tanti computer.',
  action:{options:['Browser','Server'],initial:0,auto:t=>t<.62?0:1,
   hint:'Segui la freccia nei due sensi.',feedback:v=>v?'Il server risponde al telefono':'Il browser chiede la galleria'}
 },
 {
  name:'Trovare il sito',title:'Dal nome <em>all’indirizzo</em>',topic:'La ricerca',
  text:'Ma dove mandare la richiesta? Hai un nome, ti serve un indirizzo di rete, detto indirizzo IP. Una specie di rubrica, chiamata DNS, aiuta il browser a trovarlo.',
  detail:'Il nome galleria.test e l’indirizzo 192.0.2.7 sono esempi inventati. Il DNS permette di cercare gli indirizzi associati a un nome. Il browser può anche ricordare per un po’ una risposta precedente. Se sbagli una lettera, il nome può risultare inesistente oppure portare a un sito diverso.',
  action:{options:['Nome corretto','Con errore'],initial:0,
   hint:'Togli una lettera dal nome. Cosa trova la rubrica?',feedback:v=>v?'galeria.test non compare nella rubrica':'galleria.test → 192.0.2.7'}
 },
 {
  name:'Una richiesta protetta',title:'Il viaggio <em>della richiesta</em>',topic:'La connessione',
  text:'Il browser chiede la pagina e il server risponde. Le regole di questo scambio si chiamano HTTP. Con HTTPS il messaggio viaggia cifrato, così chi lo intercetta non può leggerne il contenuto.',
  detail:'Le regole condivise per scambiarsi messaggi si chiamano protocollo. HTTP è un protocollo. Qui chiediamo la pagina /mare. La scritta GET significa che il browser vuole ricevere qualcosa. HTTPS usa una protezione chiamata TLS, che permette al browser di verificare l’identità del sito e protegge il contenuto durante il viaggio. Alcune informazioni, come l’indirizzo di rete, restano visibili. Il lucchetto da solo non garantisce che tutto quello che leggi sul sito sia vero.',
  action:{options:['Nel browser','In viaggio','Sul server'],initial:1,auto:t=>t<.384?0:t<.881?1:2,
   hint:'Confronta lo stesso messaggio prima, durante e dopo.',feedback:v=>['Il browser prepara la richiesta','Il contenuto è cifrato','Il server legge la richiesta'][v]}
 },
 {
  name:'I pezzi della pagina',title:'Titolo, foto <em>e pulsante</em>',topic:'La struttura',
  text:'Nella risposta trovi le istruzioni per costruire la pagina. Qui va un titolo, sotto una foto, poi un pulsante. Il linguaggio che descrive questi pezzi e il loro ordine si chiama HTML.',
  detail:'Il browser legge il documento HTML. Un elemento h1 indica il titolo principale, img indica un’immagine e button un pulsante. Di solito nel documento c’è l’indirizzo della foto. Il browser usa quell’indirizzo per chiedere il file con un’altra richiesta. Qui vedi il risultato una volta arrivata anche la foto.',
  action:{label:'Pezzi',min:1,max:3,initial:3,unit:'',auto:t=>t<.36?1:t<.52?2:3,
   hint:'Aggiungi i pezzi della pagina, uno per volta.',feedback:v=>['','h1 · Il titolo della galleria','img · Il posto della fotografia','button · Il pulsante per il cuore'][v]}
 },
 {
  name:'Cambiare l’aspetto',title:'Stessa foto, <em>altro stile</em>',topic:'La grafica',
  text:'Giulia vuole uno sfondo scuro e la foto più grande. Tiene gli stessi pezzi e cambia solo le regole del loro aspetto. Queste regole si scrivono in un linguaggio chiamato CSS.',
  detail:'Con i CSS puoi scegliere il colore di sfondo, la dimensione del titolo, i margini e la posizione delle immagini. Il browser applica queste regole agli elementi della pagina. Puoi anche dare regole diverse per gli schermi stretti, così sul telefono la foto rimane visibile senza dover scorrere di lato.',
  action:{options:['Senza stile','Stile di Giulia'],initial:1,auto:t=>t<.31?0:1,
   hint:'Cambia stile e guarda cosa resta uguale.',feedback:v=>v?'Sfondo scuro e foto grande · Stessi tre pezzi':'Titolo, foto e pulsante nello stile del browser'}
 },
 {
  name:'Un cuore bloccato',title:'Il cuore <em>non risponde</em>',topic:'L’interazione',
  text:'Tocchi il cuore. Niente. Qui manca il piccolo programma che ascolta il tuo tocco e colora il cuore. È scritto in JavaScript e gira nel browser. Proviamo a rimetterlo in funzione.',
  detail:'Quando tocchi il pulsante, il browser segnala che c’è stato un clic. Nel nostro esempio un programma in JavaScript reagisce a quel segnale e cambia subito il colore del cuore. Se il programma non viene caricato, il pulsante si vede ma non reagisce. Anche quando il cuore si colora, resta ancora da comunicare la scelta al server.',
  action:{options:['Tocca il cuore','Ripara e tocca'],initial:0,auto:t=>t<.83?0:1,
   hint:'Tocca il cuore. Per ripararlo, tocca JS, la scheda di JavaScript.',feedback:v=>v?'Il programma risponde · Cuore acceso qui':'Programma assente · Il cuore resta vuoto'}
 },
 {
  name:'Avvisare il server',title:'Come lo dici <em>al sito?</em>',topic:'Il messaggio',
  text:'Per ora il cuore si vede solo qui. Il browser deve dire al server quale foto hai scelto. L’accordo su come fare questa richiesta e cosa aspettarsi in risposta si chiama API.',
  detail:'Il programma della galleria sa a quale indirizzo mandare la scelta e quali dati includere. La foto ha un numero, 7. Il server riconosce il tuo profilo perché hai già fatto l’accesso. Controlla la richiesta e, in questo esempio, invia la conferma solo dopo aver salvato la scelta. Se la conferma non arriva, il browser non può essere sicuro del risultato.',
  action:{options:['Richiesta','Conferma'],initial:0,auto:t=>t<.69?0:1,
   hint:'Leggi prima la richiesta e poi la risposta.',feedback:v=>v?'Server → browser · Foto 7 salvata':'Browser → server · Aggiungi la foto 7'}
 },
 {
  name:'Chi lo ricorda?',title:'Il cuore <em>è tuo</em>',topic:'La memoria del sito',
  text:'Dietro le quinte, il server ha registrato il numero della foto accanto al tuo profilo. Questa raccolta organizzata di dati si chiama database. Se Giulia apre il suo profilo, trova i suoi preferiti.',
  detail:'Immagina una tabella con due colonne. Una identifica il profilo e l’altra la foto preferita. Ogni riga lega una persona a una foto. Quando apri la galleria, il server cerca le righe del tuo profilo e invia al browser i numeri delle tue foto preferite. Può farlo senza duplicare le fotografie per ogni persona.',
  action:{options:['Tu','Giulia'],initial:0,auto:t=>t<.77?0:1,
   hint:'Tocca un profilo e controlla quale foto ha il cuore.',feedback:v=>v?'Giulia · Foto 3, la barca':'Tu · Foto 7, il tramonto'}
 },
 {
  name:'Dal telefono al computer',title:'Eccolo, <em>anche qui</em>',topic:'Il ritorno',
  text:'La sera apri il sito sul computer con lo stesso profilo. Il server ritrova la tua scelta e la comunica al browser. Sullo schermo si accende il cuore, proprio sul tramonto.',
  detail:'La parte del sito con cui interagisci nel browser si chiama frontend. Qui disegna la galleria e colora il cuore. La parte che lavora sul server si chiama backend. Qui controlla chi sei, salva il preferito e lo ritrova quando cambi dispositivo. Il modo in cui dividi questi compiti e fai comunicare le parti è un esempio di architettura software.'
 }
]
export const challenge={
 title:'Ritrova il tuo cuore',prompt:'Tocca in ordine le tappe della prima visita, dalla ricerca dell’indirizzo al salvataggio.',
 steps:[['Ricerca DNS','Dal nome della galleria trovi l’indirizzo di rete.'],['Richiesta della pagina','Il browser chiede la pagina al server tramite HTTPS.'],['Galleria sullo schermo','Il browser costruisce la pagina con il titolo, la foto e il pulsante.'],['Tocco sul cuore','Il programma colora il cuore e comunica la tua scelta al server.'],['Salvataggio','Il server registra nel database la foto 7 fra i tuoi preferiti.']]
}

// Tutti gli oggetti utilizzano lo stesso spazio tridimensionale, anche durante il trascinamento.
export function makeChapter(T,photo,Rounded){
 const root=new T.Group(),smooth=T.MathUtils.smoothstep,pi=Math.PI
 const vec=(x,y,z)=>new T.Vector3(x,y,z)
 function put(p,o,x=0,y=0,z=0){
  p.add(o);o.position.set(x,y,z);return o
 }
 const group=(p,...v)=>put(p,new T.Group(),...v)
 const mesh=(p,g,m,...v)=>put(p,new T.Mesh(g,m),...v)
 const metal=(color,metalness=.81,roughness=.29)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const lit=color=>new T.MeshBasicMaterial({color})
 const alloy=metal(0x9ea8b6),chrome=metal(0xebf3ff,.96,.15),copper=metal(0xdc8852,.8,.23)
 const graphite=metal(0x323640),black=metal(0x141821,.37),glass=metal(0x12244c,.65,.085)
 const charcoal=lit(0x0d1018),paper=lit(0xfffaf2),gray=lit(0x323a48),orange=lit(0xffa270),aqua=lit(0x75edff)
 const red=metal(0xff412a,.09,.57)
 red.emissive.setHex(0x731005)
 const cache=new Map(),plane=new T.PlaneGeometry(),cube=new T.BoxGeometry()
 function block(p,m,x,y,z,w,h,d,r=.02){
  if(!r){
   const b=mesh(p,cube,m,x,y,z);b.scale.set(w,h,d);return b
  }
  const key=[w,h,d,r].join()
  if(!cache.has(key))cache.set(key,new Rounded(w,h,d,2,r))
  return mesh(p,cache.get(key),m,x,y,z)
 }
 function repeat(p,m,cells){
  const obj=put(p,new T.InstancedMesh(cube,m,cells.length))
  cells.forEach(([x,y,z,w,h,d],n)=>obj.setMatrixAt(n,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z)))
  return obj
 }
 function disc(p,m,x,y,z,r,d){
  const o=mesh(p,new T.CylinderGeometry(r,r,d,36),m,x,y,z);o.rotation.x=pi/2;return o
 }
 function rim(p,m,x,y,z,r,t){
  return mesh(p,new T.TorusGeometry(r,t,8,64),m,x,y,z)
 }
 function wire(p,m,points,r){
  const path=new T.CatmullRomCurve3(points.map(pos=>vec(...pos)))
  return mesh(p,new T.TubeGeometry(path,48,r,8),m)
 }
 function label(p,x,y,z,w,h,text,color='#fffbf6',font='bold 86px Arial'){
  const c=document.createElement('canvas')
  c.width=Math.ceil(108*w/h);c.height=108
  const ctx=c.getContext('2d')
  ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font=font;ctx.fillText(text,c.width/2,58,c.width*.96)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const o=mesh(p,plane,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z)
  o.scale.set(w,h,1);return o
 }
 function shot(p,x,y,z,w,h,boat=false){
  const map=photo.clone(),size=boat?.255:Math.min(1,1.25*w/h),height=size*.8*h/w
  map.repeat.set(size,height)
  map.offset.set((boat?.858:.5)-size/2,Math.min(1-height,(boat?.462:.584)-height/2))
  const o=mesh(p,plane,new T.MeshBasicMaterial({map}),x,y,z)
  o.scale.set(w,h,1);return o
 }
 const shape=new T.Shape()
 shape.moveTo(0,.224)
 shape.bezierCurveTo(-.236,.629,-.726,.225,-.36,-.123)
 shape.lineTo(0,-.453);shape.lineTo(.36,-.123)
 shape.bezierCurveTo(.726,.225,.236,.629,0,.224)
 const icon=new T.ExtrudeGeometry(shape,{depth:.085,bevelSize:.038,bevelThickness:.043,bevelSegments:4,curveSegments:18})
 function heart(p,x,y,z,s,m=red){
  const o=mesh(p,icon,m,x,y,z)
  o.scale.setScalar(s);return o
 }
 function bezel(p,w,h){
  block(p,graphite,0,0,-.116,w,h,.256,.124)
  block(p,chrome,0,0,-.018,w-.016,h-.016,.117,.058)
  block(p,black,0,0,.011,w-.052,h-.052,.111,.055)
  block(p,charcoal,0,0,.055,w-.154,h-.154,.048,.024)
 }
 function camera(p,x,y,z,r){
  disc(p,alloy,x,y,z,r,.082)
  disc(p,charcoal,x,y,z+.046,r*.937,.024)
  disc(p,glass,x,y,z+.063,r*.623,.014)
  disc(p,charcoal,x,y,z+.071,r*.409,.009)
  disc(p,aqua,x-r*.22,y+r*.25,z+.077,r*.064,.004)
 }
 // La fotografia e la barra degli indirizzi passano dal telefono al monitor.
 const phone=group(root),desk=group(root)
 bezel(phone,2.658,5.08)
 const back=group(phone,0,0,-.261)
 back.rotation.y=pi
 block(back,black,-.584,1.798,.034,1.135,1.238,.155,.077)
 camera(back,-.813,2.044,.13,.291);camera(back,-.376,1.536,.131,.291)
 disc(back,paper,-.397,2.099,.129,.094,.035)
 for(const s of [-1,1]){
  block(phone,alloy,s*1.335,.672,-.111,.05,.534,.157,.021)
  for(const y of [-1.992,1.992])block(phone,graphite,s*1.329,y,-.101,.01,.03,.16,0)
 }
 repeat(phone,charcoal,Array.from({length:12},(_,n)=>[(n<6?-1:1)*(.38+.089*(n%6)),-2.541,-.11,.041,.013,.047]))
 block(phone,charcoal,0,-2.541,-.11,.412,.01,.076)
 block(phone,gray,0,2.086,.092,2.179,.369,.033)
 label(phone,0,2.089,.117,1.788,.279,'galleria.test')
 block(phone,gray,0,2.363,.091,.636,.089,.02)
 disc(phone,glass,.223,2.363,.109,.04,.01)
 const page=group(phone),loader=group(phone,0,0,.104)
 rim(loader,gray,0,0,0,.408,.06)
 mesh(loader,new T.TorusGeometry(.408,.063,8,28,2.139),aqua,0,0,.036)
 label(page,0,1.538,.092,2.17,.54,'Mare','white','italic 96px Georgia')
 shot(page,0,-.087,.092,2.325,2.596)
 block(phone,paper,0,-2.274,.095,.883,.041,.017)
 const phoneLike=heart(page,0,-1.774,.128,.586)
 const sides=[]
 for(const s of [-1,1]){
  for(let n=0;n<3;n++)sides.push([s*.722,(n-1)*.063-1.785,.111,.324-.042*n,.021,.012])
 }
 repeat(page,gray,sides)
 bezel(desk,4.52,3.456)
 block(desk,alloy,0,-1.969,-.29,.681,1.019,.211,.065)
 block(desk,chrome,0,-2.422,-.274,2.093,.125,1.336,.061)
 block(desk,gray,0,1.366,.091,3.995,.309,.021)
 label(desk,0,1.366,.114,2,.289,'galleria.test')
 for(let n=0;n<3;n++)disc(desk,[orange,paper,aqua][n],-1.825+n*.172,1.361,.115,.049,.015)
 shot(desk,-.532,-.22,.091,2.937,2.545)
 label(desk,1.517,.378,.091,1.041,.411,'Mare','#fff8ec','italic 96px Georgia')
 const deskLike=heart(desk,1.53,-.431,.126,.568)
 const rack=group(root)
 block(rack,graphite,0,0,-.267,1.966,3.157,1.774,.091)
 block(rack,black,0,0,.589,1.876,3.069,.224,.104)
 const vents=[],fins=[]
 for(let j=0;j<5;j++){
  const y=(j-2)*.572
  block(rack,alloy,0,y,.699,1.734,.486,.146,.069)
  block(rack,black,0,y,.758,1.574,.408,.111,.052)
  for(let n=0;n<13;n++)vents.push([-.663+n*.069,y,.821,.037,.264,.021])
  for(let n=0;n<3;n++)disc(rack,n===0?orange:aqua,.342+n*.145,y,.833,.049,.021)
  for(let s of [-1,1])for(let n=0;n<15;n++)fins.push([s*.981,y,n*.079-.845,.022,.38,.032])
 }
 repeat(rack,charcoal,vents);repeat(rack,black,fins)
 block(rack,black,0,0,-1.141,1.693,2.908,.099)
 for(let s of [-1,1]){
  disc(rack,alloy,0,s*.667,-1.216,.535,.068)
  disc(rack,charcoal,0,s*.667,-1.258,.485,.053)
  for(let n=1;n<6;n++)rim(rack,graphite,0,s*.667,-1.289,n*.077,.026)
 }
 const exchange=group(root)
 label(exchange,-1.764,-1.989,.214,1.895,.426,'Browser','#98f5ff')
 label(exchange,1.679,-1.989,.214,1.753,.426,'Server','#ffc08a')
 const arrow=group(exchange,0,0,.368)
 block(arrow,aqua,-.175,0,0,.974,.092,.063)
 for(let s of [-1,1])block(arrow,aqua,.222,s*.135,0,.397,.106,.067).rotation.z=-s*.746
 const sparkle=disc(arrow,paper,0,0,.045,.089,.052)
 const notices=['Richiesta','Risposta','Aggiungi la foto 7','Foto 7 salvata'].map((text,j)=>{
  const o=group(exchange,0,2.096,.154)
  block(o,black,0,0,0,j<2?2.798:4.639,.732,.142,.069)
  block(o,charcoal,0,0,.072,j<2?2.708:4.549,.646,.01)
  label(o,0,0,.082,j<2?2.417:4.268,.456,text,j%2?'#ffc18d':'#94efff')
  return o
 })
 // Il nome sul cartellino superiore corrisponde a un indirizzo nella rubrica.
 const lookup=group(root),globe=group(lookup,0,.643,-.571)
 mesh(globe,new T.SphereGeometry(1.776,40,28),metal(0x152a3a,.35,.47))
 for(let i=0;i<8;i++)rim(globe,alloy,0,0,0,1.785,.013).rotation.y=i*pi/8
 for(let j=-3;j<=3;j++){
  const y=Math.sin(j*pi/8)*1.782
  rim(globe,copper,0,y,0,Math.cos(j*pi/8)*1.785,.017).rotation.x=pi/2
 }
 for(let n=0;n<16;n++){
  const t=n*pi/8
  const p=mesh(globe,new T.SphereGeometry(.062,14,9),n%3?aqua:orange,Math.cos(t)*1.792,0,Math.sin(t)*1.792)
  p.position.applyAxisAngle(vec(1,0,0),n%2?pi/8:-pi/4)
 }
 const lookupPanels=Array.from({length:2},(_,j)=>{
  const panel=group(lookup,0,.105,1.318)
  bezel(panel,4.114,.866)
  label(panel,0,0,.094,3.763,.499,j?'galeria.test':'galleria.test',j?'#ff966e':'#fffbf6')
  return panel
 })
 const resolve=group(lookup,0,-1.546,.468)
 bezel(resolve,5.041,1.261)
 label(resolve,-1.687,0,.104,1.198,.455,'DNS','#9aefff')
 block(resolve,gray,-.928,0,.092,.03,.815,.027,0)
 const addresses=['192.0.2.7','Nessun dato'].map((name,n)=>label(resolve,.742,0,.104,2.911,.47,name,n?'#ff996f':'#a2f5ff'))
 const bus=[]
 for(let n=-2;n<=2;n++){
  const x=n*.319
  wire(lookup,copper,[[x,-.235,1.233],[x,-.612,1.156],[x,-.754,.704],[x,-1.127,.437]],.033)
  bus.push(disc(lookup,aqua,x,-.621,1.099,.059,.048))
 }
 // La richiesta rimane la stessa ai due estremi del canale protetto.
 const message=group(root),pad=group(message,0,-.214,0),loop=group(pad,0,.614,-.215)
 const hoop=[[-.826,-.21,0],[-.826,1.087,0]]
 for(let n=1;n<=12;n++)hoop.push([-.826*Math.cos(n*pi/12),1.087+.826*Math.sin(n*pi/12),0])
 hoop.push([.826,.058,0])
 wire(loop,chrome,hoop,.163)
 block(pad,copper,0,.011,0,2.944,1.788,.751,.223)
 block(pad,black,0,.011,.351,2.809,1.634,.156,.073)
 block(pad,graphite,0,.011,.424,2.63,1.468,.093,.046)
 for(const s of [-1,1]){
  disc(pad,copper,s*1.117,0,.481,.091,.022)
  block(pad,black,s*1.117,0,.495,.094,.018,.009,0).rotation.z=s*.517
 }
 const keyhole=group(pad,0,.122,.487)
 disc(keyhole,charcoal,0,.062,0,.249,.031)
 block(keyhole,charcoal,0,-.235,0,.154,.448,.031)
 const request=group(message,0,-1.992,.361)
 bezel(request,4.881,1.086)
 const payload=['GET /mare','8F 41 DA 92 …','GET /mare'].map((str,j)=>label(request,0,0,.11,4.267,.56,str,j===1?'#8feeff':'#ffc094','bold 86px monospace'))
 const endpoints=['Browser','HTTPS','Server'].map((str,j)=>label(pad,0,-.477,.486,1.863,.284,str))
 // La stessa finestra serve per costruire la pagina, vestirla e provarne il pulsante.
 const web=group(root),paperWin=group(web),elements=group(web)
 bezel(paperWin,4.802,4.51)
 block(paperWin,gray,0,1.844,.087,4.443,.395,.019)
 for(let j=0;j<3;j++)disc(paperWin,[orange,paper,aqua][j],-1.959+j*.157,1.847,.119,.052,.016)
 label(paperWin,0,1.844,.119,2.816,.334,'galleria.test/mare')
 const surface=block(paperWin,paper,0,-.252,.087,4.511,3.717,.013)
 const heading=group(elements),art=group(elements),button=group(elements)
 const names=[
  label(heading,0,0,.015,2.191,.507,'Mare','#171922','bold 92px Georgia'),
  label(heading,0,0,.015,2.191,.537,'Mare','#fff8ef','italic 96px Georgia')
 ]
 const wall=block(art,alloy,0,0,0,3.939,2.174,.043)
 shot(art,0,0,.03,3.897,2.134)
 const btnBody=block(button,alloy,0,0,0,1.061,.481,.151,.074)
 const like=heart(button,0,0,.113,.368)
 const mark=heart(button,0,.003,.138,.272)
 const hand=group(web)
 const pointer=new T.Shape()
 pointer.moveTo(0,0)
 for(const [x,y] of [[.103,-.646],[.225,-.477],[.364,-.717],[.509,-.633],[.352,-.395],[.553,-.379],[0,0]])pointer.lineTo(x,y)
 for(const [r,m,z] of [[.033,charcoal,.012],[.009,paper,.063]]){
  mesh(hand,new T.ExtrudeGeometry(pointer,{depth:.027,bevelSize:r,bevelSegments:2,bevelThickness:.017}),m,0,0,z)
 }
 const touch=rim(web,orange,0,-1.651,.424,.326,.032)
 // Una scheda rappresenta il programma caricato nel browser.
 const script=group(web,1.553,-1.693,.425)
 script.userData.choice=1
 hand.userData.choice=touch.userData.choice=0
 block(script,graphite,0,0,0,1.053,.767,.127,.061)
 block(script,charcoal,0,0,.076,.985,.685,.058)
 label(script,0,0,.111,.617,.416,'JS')
 const circuitLamp=disc(script,orange,.349,.229,.114,.06,.021)
 const connector=group(web,0,-1.657,.216)
 wire(connector,copper,[[.465,0,0],[.651,0,.028],[.793,0,.164],[1.127,0,.164]],.043)
 const tabs=Array.from({length:3},(_,n)=>{
  const tag=group(web,0,-2.548,.147)
  block(tag,black,0,0,0,2.747,.557,.149,.063)
  label(tag,0,0,.086,2.332,.399,['<h1>','<img>','<button>'][n],'#ffc693','bold 86px monospace')
  return tag
 })
 // Ogni riga associa un profilo al numero della fotografia, senza duplicare il file.
 const storage=group(root),drum=group(storage,0,1.274,-.214),rows=[]
 for(let j=0;j<3;j++){
  const y=(j-1)*.477
  mesh(drum,new T.CylinderGeometry(1.579,1.579,.431,64),graphite,0,y,0)
  mesh(drum,new T.CylinderGeometry(1.536,1.536,.055,64),j?copper:alloy,0,y-.244,0)
  rim(drum,alloy,0,y+.171,0,1.566,.026).rotation.x=pi/2
  for(let n=0;n<3;n++)disc(drum,n===2?orange:aqua,(n-1)*.154,y,1.576,.048,.016)
 }
 mesh(drum,new T.CylinderGeometry(1.452,1.452,.064,64),alloy,0,.717,0)
 mesh(drum,new T.CylinderGeometry(1.379,1.379,.067,64),black,0,.727,0)
 for(let n=1;n<9;n++)rim(drum,copper,0,.761,0,.14*n,.01).rotation.x=pi/2
 for(let j=0;j<2;j++){
  const row=group(storage,0,-.498-j*1.268,.065)
  row.userData.choice=j
  const border=block(row,orange,0,0,-.041,4.981,1.193,.219,.098)
  block(row,charcoal,0,0,.051,4.899,1.114,.133,.066)
  label(row,-1.689,0,.137,1.279,.407,j?'Giulia':'Tu')
  block(row,gray,-.932,0,.133,.022,.764,.023,0)
  label(row,-.251,0,.133,1.134,.361,j?'Foto 3':'Foto 7','#b8efff')
  shot(row,1.072,0,.129,1.307,.867,!!j)
  const favorite=heart(row,2.053,0,.214,.431)
  rows.push({row,border,favorite})
 }
 function update(i,t,v,time=0){
  const drift=Math.sin(time*.723),move=1-smooth(t,.028,.72)
  const transfer=i===1||i===7,open=i===0||i===9
  phone.visible=transfer||open
  desk.visible=open
  rack.visible=exchange.visible=transfer
  lookup.visible=i===2;message.visible=i===3
  web.visible=i>=4&&i<=6;storage.visible=i===8
  root.rotation.set(-.107+.027*drift,.091-.284*move,.028-.066*move)
  root.position.y=.034*drift
  root.scale.setScalar(i===9?.965:i===0?1-.035*smooth(t,.383,.761):1)
  page.visible=i!==1||v===1
  loader.visible=!page.visible
  loader.rotation.z=-time*2.7
  if(open){
   const reveal=i===9?1:smooth(t,.448,.796)
   const appear=smooth(t,i===9?.718:.818,.943)
   desk.position.set(.131+.681*reveal,.153,-1.764+1.123*reveal)
   desk.rotation.set(-.021,-.245,-.019)
   desk.scale.setScalar(.78+.242*reveal)
   desk.visible=reveal>.006
   phone.position.set(-1.633*reveal,.045,1.035*reveal)
   phone.rotation.set(-.163+.057*drift,.443-.212*reveal,-.249+.174*reveal)
   phone.scale.setScalar(1-.362*reveal)
   phoneLike.material=red
   phoneLike.scale.setScalar(.626+.273*(1-reveal)+.155*Math.sin(pi*appear))
   phoneLike.position.z=.133+.281*(1-reveal)
   deskLike.material=appear>.122?red:gray
   deskLike.scale.setScalar(.562+.228*Math.sin(pi*appear))
  }
  if(transfer){
   phone.position.set(-1.788,.042,0)
   phone.scale.setScalar(.596)
   phone.rotation.set(.012,.277,-.051)
   phoneLike.scale.setScalar(.596)
   phoneLike.position.z=.125
   phoneLike.material=i===7?red:gray
   rack.position.set(1.627,.031,-.108)
   rack.rotation.y=-.248
   arrow.rotation.z=v?pi:0
   arrow.scale.x=.872
   arrow.position.x=-.123+(v?-.091:.091)*Math.sin(time*3)
   sparkle.position.x=-.632+.984*((time*1.385+.32)%1)
   notices.forEach((card,j)=>card.visible=j===v+(i===7?2:0))
  }
  if(i===2){
   globe.rotation.set(.17,time*.16+t*1.433,.348)
   addresses.forEach((o,j)=>o.visible=j===v)
   lookupPanels.forEach((o,j)=>o.visible=j===v)
   bus.forEach((o,j)=>{
    const f=(time*1.381+j*.251)%1
    o.visible=!v
    o.position.y=-.326-.642*f
    o.position.z=1.294-.615*smooth(f,.09,.99)
   })
  }
  if(i===3){
   loop.position.y=v===1?.587:.982
   loop.rotation.y=v===1?0:-.292
   loop.position.x=v===1?0:-.033
   pad.rotation.y=(v-1)*.31
   keyhole.rotation.z=v===1?0:-.472
   payload.forEach((o,j)=>o.visible=j===v)
   endpoints.forEach((o,j)=>o.visible=j===v)
  }
  if(web.visible){
   button.userData.choice=i===6?0:undefined
   const style=i===6||i===5&&v===1,repaired=i===6&&v===1
   const pushed=i===6?Math.max(0,Math.sin(time*3.93))**6:0
   web.position.y=i===4?.165:0
   web.rotation.y=i===4?-.338:.094
   surface.material=style?charcoal:paper
   heading.position.set(style?0:-1.355,1.254,.147)
   names.forEach((o,j)=>o.visible=j===Number(style))
   art.visible=i!==4||v>=2
   art.position.set(style?0:-.588,style?-.125:0,i===4&&v===2?.487:.143)
   art.scale.setScalar(style?1:.754)
   wall.material=style?graphite:paper
   button.visible=i!==4||v===3
   button.position.set(style?0:-1.554,style?-1.659:-1.307,.216-pushed*.051)
   btnBody.material=style?gray:alloy
   like.material=repaired?red:style?paper:charcoal
   mark.material=style?gray:paper
   mark.visible=!repaired
   touch.visible=hand.visible=script.visible=i===6
   hand.position.set(.211,-1.666,.553+.157*(1-pushed))
   touch.material=repaired?aqua:orange
   touch.scale.setScalar(1+.48*pushed)
   connector.visible=repaired
   circuitLamp.material=repaired?aqua:orange
   script.rotation.z=repaired?0:-.155
   tabs.forEach((tag,j)=>tag.visible=i===4&&j+1===v)
  }
  if(i===8){
   drum.rotation.x=.397
   rows.forEach(({row,border,favorite},j)=>{
    row.position.z=v===j?.476:-.126
    border.material=v===j?orange:graphite
    favorite.material=v===j?red:gray
   })
  }
 }
 return {root,update}
}

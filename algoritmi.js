// Le stesse ore guidano le miniature, il racconto e i comandi.
const hours=['18:30','18:40','18:50','19:00','19:10','19:20','19:30','19:40','19:50']
const middle=[4,6,7]
const stage=(t,...cuts)=>cuts.filter(c=>t>=c).length
const sizes=[8,16,32,64,128,256]

export const scenes=[
 {
  name:'Come ritrovi una foto?',title:'Come ritrovi<br><em>una foto?</em>',topic:'La ricerca',
  intro:'Giulia vuole stampare il tramonto delle 19:40. Come lo ritrovi fra tutti gli scatti della serata?',
  text:'Ti ricordi il tramonto che hai mandato a Giulia? Vuole stamparlo. Ti chiede l’originale e ti dà un indizio. L’hai scattato alle diciannove e quaranta.',
  detail:'Hai fatto nove foto la stessa sera. La macchina fotografica ha registrato l’ora di ogni scatto. La trovi accanto a ciascuna immagine. Per rendere semplice la ricerca, qui ogni foto ha un orario diverso e l’orologio della macchina è regolato bene.'
 },
 {
  name:'Le istruzioni',title:'Da dove <em>cominci?</em>',topic:'Le istruzioni',
  text:'Immagina di guidare un amico al telefono. Leggi l’ora sulla prima foto. Sono le 19:40? Se sì, fermati. Altrimenti passa alla prossima, finché ce ne sono. Hai appena descritto un algoritmo.',
  detail:'Un algoritmo è una serie di istruzioni precise per risolvere un problema in un numero finito di passi. “Cerca il tramonto più bello” lascia al tuo amico una scelta di gusto. “Cerca la foto delle 19:40” gli dà una regola che può seguire anche un computer.',
  action:{options:['Prima','Seconda','Terza'],initial:0,hint:'Leggi le ore sui primi tre scatti.',
   auto:t=>stage(t,.65,.82),feedback:v=>hours[v]+(v===2?' · Serve un’altra foto.':' · È ancora presto. Vai avanti.')}
 },
 {
  name:'Una foto alla volta',title:'Una foto <em>alla volta</em>',topic:'La ripetizione',
  text:'Ogni volta fai la stessa cosa. Leggi l’ora e la confronti con quella che cerchi. Questa ripetizione si chiama ciclo. Alla foto numero otto, finalmente, le 19:40. Ti fermi.',
  detail:'Partire dalla prima foto e controllarne una dopo l’altra si chiama ricerca lineare. Sulla tavola leggi le foto da sinistra a destra, una riga alla volta. La cornice indica dove stai guardando. Le foto già superate restano al loro posto, in ombra. Anche con le foto in disordine il metodo funziona.',
  action:{label:'Foto',min:1,max:8,initial:1,unit:'',hint:'Sposta la barra fino a trovare le 19:40.',
   auto:t=>1+stage(t,.08,.18,.27,.39,.49,.59,.78),
   feedback:v=>hours[v-1]+(v===8?' · Trovata dopo 8 controlli!':' · Non è quella. Passa alla prossima.')}
 },
 {
  name:'Se la foto manca',title:'E se <em>non c’è?</em>',topic:'Quando fermarsi',
  text:'Ora cerca le 20:00. Superi l’ultima foto senza trovarla. E adesso? Puoi fermarti comunque. A ogni giro resta una foto in meno da controllare. Prima o poi finiscono.',
  detail:'Il ciclo ha due uscite. Hai trovato l’ora giusta oppure hai esaurito le foto. Ma serve anche fare progressi. Se dimentichi di passare alla foto successiva, potresti leggere per sempre la stessa ora. La calcolabilità si occupa di una domanda. Esiste un procedimento che dà sempre la risposta corretta e si ferma? Per cercare un orario in un album finito, sì. Ogni volta che avanzi resta una foto in meno. La complessità riguarda un’altra domanda. Quanto lavoro servirà?',
  action:{options:['Avanza','Resta sulla prima'],initial:0,hint:'Prova a restare sulla prima. La ricerca finirà?',
   feedback:v=>v?'Sempre le 18:30. Non finirai mai.':'9 controlli · Nessuna foto delle 20:00.'}
 },
 {
  name:'A metà strada',title:'Parti <em>dal centro</em>',topic:'La ricerca per orario',
  text:'Torniamo alle 19:40. Le foto sono in ordine di orario. Al centro leggi 19:10. Puoi saltare tutte le precedenti! Riparti dal centro delle quattro rimaste. Poi ancora. Trovata in tre controlli.',
  detail:'Questo metodo si chiama ricerca binaria. A ogni controllo puoi escludere almeno metà delle foto rimaste, se quella centrale non è la tua. Fra due foto centrali scegliamo la prima. Dopo le 19:10 restano quattro foto. Dopo le 19:30 ne restano due. La prima delle due è proprio il tramonto delle 19:40.',
  action:{label:'Passo',min:1,max:3,initial:1,unit:'',hint:'Avanza di un passo. Guarda quali foto restano in luce.',
   auto:t=>1+stage(t,.73,.86),feedback:v=>['19:10 · Cerca tra le ultime quattro.','19:30 · Restano solo due foto.','19:40 · Tre controlli invece di otto!'][v-1]}
 },
 {
  name:'L’ordine conta',title:'Mescola <em>gli scatti</em>',topic:'La regola nascosta',
  text:'Spostiamo il tramonto in prima posizione. Al centro leggi ancora 19:10. Se scarti le prime foto, perdi proprio quella che cerchi! Per dimezzare così, le ore devono essere in ordine.',
  detail:'Sapere che una foto al centro è stata scattata prima delle 19:40 non basta. Devi essere sicuro che anche tutte quelle che la precedono siano precedenti alle 19:40. Con le foto mescolate puoi sempre controllarle una a una. Metterle in ordine richiede lavoro, ma può convenire se fai tante ricerche.',
  action:{options:['In ordine','Mescolate'],initial:0,hint:'Cambia l’ordine. Le 19:40 finiscono nella zona esclusa?',
   auto:t=>stage(t,.18),feedback:v=>v?'Sì! Hai escluso il tramonto insieme alle prime foto.':'No. Le 19:40 sono fra le ultime quattro.'}
 },
 {
  name:'Se raddoppi le foto',title:'Quanto <em>lavoro?</em>',topic:'Il confronto',
  text:'Cerchiamo l’ultima foto nell’album ordinato. Con otto foto servono otto controlli in fila, oppure quattro dimezzando. Con sedici, diventano sedici oppure cinque. La complessità descrive come cresce il lavoro.',
  detail:'Ogni luce accesa è un controllo. Chiamiamo n il numero di foto. La O grande indica un limite superiore alla crescita del lavoro per grandi raccolte, senza contare i fattori costanti. Nel caso peggiore la ricerca lineare richiede O(n) controlli. La ricerca binaria ne richiede O(log n). Qui “log” sta per logaritmo e richiama quante volte puoi dimezzare la raccolta prima di restare con una sola foto. Contiamo i controlli, senza includere il lavoro per ordinare le foto.',
  action:{label:'Album',min:1,max:6,unit:'',initial:1,hint:'Raddoppia le foto. Ogni luce accesa è un controllo.',
   auto:t=>1+stage(t,.56),feedback:v=>sizes[v-1]+' foto · '+sizes[v-1]+' in fila, '+(v+3)+' dimezzando.'}
 },
 {
  name:'Annulla una modifica',title:'L’ultima <em>per prima</em>',topic:'Il ritocco',
  text:'Ritagli il tramonto, poi lo trasformi in bianco e nero. Premi Annulla. Torna il colore, ma il ritaglio resta. È come togliere la foto in cima a una pila.',
  detail:'Immagina di appoggiare una stampa sopra l’altra dopo ogni modifica. Per tornare indietro togli sempre quella più in alto, l’ultima che hai aggiunto. In informatica la pila è un modo di organizzare i dati, cioè una struttura dati. Un programma può tenere in pila le informazioni per annullare le modifiche, senza salvare ogni volta una foto intera.',
  action:{options:['Due ritocchi','Annulla','Annulla ancora'],initial:0,hint:'Annulla i ritocchi e osserva cosa rimane.',
   auto:t=>t<.14?2:t<.27?1:t<.43?0:1,feedback:v=>['Prima il taglio, poi il bianco e nero.','È tornato il colore. Resta il ritaglio.','Ecco la foto originale.'][v]}
 },
 {
  name:'In attesa di stampa',title:'La prima <em>arrivata</em>',topic:'La stampa',
  text:'Ora mandi in stampa tre foto. Prima il tramonto, poi la barca, poi le case. La stampante serve chi arriva prima, come in fila al bar. Questa si chiama coda.',
  detail:'Nella nostra stampante ogni foto si aggiunge in fondo alla fila e si prende sempre quella in testa. Anche la coda è una struttura dati. Con la pila annullavi la modifica più recente. Qui la prima che hai mandato entra subito in stampa e le altre aspettano il proprio turno.',
  action:{label:'Stampa',min:1,max:3,unit:'',initial:1,hint:'Vai avanti di una stampa e guarda chi prende il posto del tramonto.',
   auto:t=>1+stage(t,.63,.85),feedback:v=>['Il tramonto esce per primo.','Tocca alla barca. Le case aspettano.','Le case per ultime. Coda vuota!'][v-1]}
 },
 {
  name:'La stampa di Giulia',title:'Pronta <em>per Giulia</em>',topic:'Il risultato',
  text:'Hai ritrovato il tramonto in tre controlli grazie all’ordine delle foto. Per annullare sei partito dall’ultima modifica. Per stampare, dalla prima foto in coda. Ora puoi consegnare a Giulia il suo tramonto.',
  detail:'Un algoritmo descrive i passi da seguire e quando fermarsi. Il modo in cui sono organizzati i dati cambia ciò che puoi fare. In un album ordinato per ora puoi cercare a metà. Da una pila prendi l’ultimo elemento aggiunto. Da una coda prendi il primo arrivato.'
 }
]

export const challenge={
 title:'Ritrova il tramonto',
 prompt:'Cerchi le 19:40 tra nove foto. Tocca in ordine i passaggi per trovare il tramonto in tre controlli, partendo dal centro.',
 steps:[
  ['Verifica l’ordine delle ore','Le ore crescono da sinistra a destra, riga dopo riga.'],
  ['Leggi la quinta foto','Sono le 19:10. Il tramonto deve essere più avanti.'],
  ['Tieni le ultime quattro','La sesta, la settima, l’ottava e la nona sono ancora in gioco.'],
  ['Leggi la settima foto','Sono le 19:30. Restano solo l’ottava e la nona.'],
  ['Leggi l’ottava foto','Le 19:40! Hai trovato il tramonto in tre controlli.']
 ]
}

export function makeChapter(T,photo,Rounded){
 const root=new T.Group(),smooth=T.MathUtils.smoothstep,pi=Math.PI
 function put(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
 const group=(p,...a)=>put(p,new T.Group(),...a)
 const mesh=(p,g,m,...a)=>put(p,new T.Mesh(g,m),...a)
 const steel=(color,metalness=.82,roughness=.28)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const ink=(color,map=null)=>new T.MeshBasicMaterial({color,map,toneMapped:false})
 const black=ink(0x08090e),body=steel(0x20232b,.32,.52),rubber=steel(0x13151b,.14,.56)
 const rim=steel(0xb5c2cf,.96,.2),shell=steel(0x383c46),copper=steel(0xdd8b4e)
 const orange=ink(0xffaf70),cyan=ink(0x8beaff),ivory=ink(0xfaf2df)
 const cache=new Map()
 function box(p,m,x,y,z,w,h,d,r=.02){
  const k=[w,h,d,r].join()
  if(!cache.has(k))cache.set(k,new Rounded(w,h,d,2,Math.min(w/2,h/2,d/2,r)))
  return mesh(p,cache.get(k),m,x,y,z)
 }
 const cylinder=new T.CylinderGeometry(1,1,1,64)
 function drum(p,m,x,y,z,r,h,upright=false){
  const o=mesh(p,cylinder,m,x,y,z)
  o.scale.set(r,h,r);o.rotation.x=upright?0:pi/2;return o
 }
 function texture(w,h,paint){
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  paint(canvas.getContext('2d'),w,h)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return map
 }
 const plane=new T.PlaneGeometry()
 function face(p,m,x,y,z,w,h){
  const o=mesh(p,plane,m,x,y,z);o.scale.set(w,h,1);return o
 }
 const type=new Map()
 function label(p,x,y,z,w,h,s,color=0xffffff){
  const key=s+w+'/'+h
  if(!type.has(key))type.set(key,texture(512,Math.round(512*h/w),(c,W,H)=>{
   c.font='bold '+H*.97+'px Arial';c.fillStyle='white'
   c.textAlign='center';c.textBaseline='middle'
   c.fillText(s,W/2,H*.54,W*.95)
  }))
  const mat=ink(color,type.get(key));mat.transparent=true;mat.depthWrite=false
  return face(p,mat,x,y,z,w,h)
 }
 // Nove inquadrature della costa, tutte ricavate dalla fotografia del capitolo 1.
 const crops=[[.18,.27,.34],[.62,.35,.47],[.85,.58,.29],[.49,.62,.65],[.42,.34,.68],[.16,.52,.29],[.86,.54,.2],[.5,.5,1],[.89,.31,.22]]
 function print(p,j,w,h,x=0,y=0,z=0,stamp=hours[j]){
  const frame=group(p,x,y,z)
  const base=box(frame,ivory,0,0,0,w,h,.058,.024)
  const margin=w*.052,foot=stamp?w*.317:margin
  const fw=w-2*margin,fh=h-margin-foot
  const [u,v,size]=crops[j],aspect=(fw/fh)/.8
  const du=size*Math.min(1,aspect),dv=size*Math.min(1,1/aspect)
  const geo=new T.PlaneGeometry(),uv=geo.attributes.uv
  for(let k=0;k<4;k++){
   uv.setXY(k,T.MathUtils.clamp(u,du/2,1-du/2)+(uv.getX(k)-.5)*du,
    T.MathUtils.clamp(1-v,dv/2,1-dv/2)+(uv.getY(k)-.5)*dv)
  }
  const pic=mesh(frame,geo,ink(0xffffff,photo),0,(foot-margin)/2,.031)
  pic.scale.set(fw,fh,1)
  const tag=stamp?label(frame,0,(-h+foot)/2,.033,w*.88,foot*.98,stamp,0x151821):null
  return {frame,pic,base,tag}
 }
 // Molettatura delle ghiere: una sola chiamata grafica per tutte le scanalature.
 function grooves(p,x,y,z,r,d,up=false){
  const unit=group(p,x,y,z);if(!up)unit.rotation.x=pi/2
  const n=80,bars=new T.InstancedMesh(new T.BoxGeometry(.022,d,.024),shell,n)
  unit.add(bars)
  for(let k=0;k<n;k++){
   const a=k*2*pi/n
   bars.setMatrixAt(k,new T.Matrix4().makeRotationY(a).setPosition(r*Math.sin(a),0,r*Math.cos(a)))
  }
 }
 function camera(){
  const rig=group(root),cam=group(rig,0,-1),lens=group(cam,.16,0,.62)
  box(cam,shell,0,0,0,4.55,2.52,1.24,.24)
  box(cam,rubber,0,-.08,.036,4.59,1.88,1.22,.13)
  box(cam,rim,0,1.055,0,4.56,.405,1.25,.148)
  box(cam,body,0,1.125,0,4.58,.35,1.27,.13)
  box(cam,rubber,-1.79,-.08,.52,.94,2.02,.92,.28)
  box(cam,copper,-1.79,.891,.52,.9,.16,.89,.074)
  box(cam,body,-1.79,.987,.52,.9,.178,.89,.082)
  drum(cam,rim,-1.79,1.095,.56,.317,.113,true)
  drum(cam,black,-1.79,1.16,.56,.277,.047,true)
  drum(cam,steel(0xe85626,.36,.33),-1.79,1.2,.56,.248,.082,true)
  box(cam,black,0,1.3,-.25,3.05,.055,.18)
  drum(cam,shell,1.864,1.412,0,.313,.271,true)
  grooves(cam,1.864,1.412,0,.319,.22,true)
  drum(cam,rim,1.864,1.542,0,.302,.027,true)
  drum(cam,black,1.864,1.56,0,.28,.017,true)
  box(cam,rim,1.864,1.58,.196,.035,.01,.131)
  for(const [z,r,d,m] of [[.06,1.088,.15,black],[.16,1.048,.105,rim],[.235,1.022,.059,copper],[.358,.974,.203,body],[.507,.974,.105,shell],[.655,.937,.198,rubber],[.778,.958,.053,rim],[.855,.962,.11,shell],[.918,.909,.027,black],[.936,.724,.028,copper],[.953,.698,.027,shell],[.971,.626,.024,black]]){
   drum(lens,m,0,0,z,r,d)
  }
  grooves(lens,0,0,.365,.981,.18)
  grooves(lens,0,0,.661,.94,.175)
  const glass=texture(512,512,c=>{
   const g=c.createRadialGradient(241,245,80,256,256,252)
   for(const [s,k] of [[0,'#03060a'],[.47,'#110e23'],[.72,'#183b43'],[.9,'#171732'],[1,'#080d19']])g.addColorStop(s,k)
   c.fillStyle=g;c.fillRect(0,0,512,512)
   for(const [x,y,a,b,k] of [[138,138,113,42,'#9bfff29c'],[160,138,77,22,'#fffdec77'],[310,314,45,33,'#668bea58'],[313,144,19,19,'#fff2e9be'],[174,349,25,25,'#f3716746']]){
    c.fillStyle=k;c.beginPath();c.ellipse(x,y,a,b,-.75,0,2*pi);c.fill()
   }
  })
  mesh(lens,new T.CircleGeometry(.588,64),ink(0xffffff,glass),0,0,.99)
  label(lens,0,.795,.951,.61,.112,'1 : 1.8   35 mm')
  label(lens,0,-.795,.951,.63,.104,'Ø 58 mm')
  box(cam,rim,1.751,.806,.652,.756,.584,.197,.09)
  box(cam,black,1.751,.806,.755,.675,.502,.123,.06)
  box(cam,steel(0x164264,.45,.1),1.751,.806,.81,.509,.304,.075)
  drum(cam,orange,1.76,.18,.674,.069,.08)
  label(cam,1.741,-.669,.658,.7,.134,'D E N T R O')
  for(const sign of [-1,1]){
   const ring=mesh(cam,new T.TorusGeometry(.136,.032,10,36),rim,sign*2.35,.476,0)
   ring.rotation.y=.36*sign
   box(cam,rim,sign*2.289,.476,0,.12,.16,.203)
  }
  const rear=group(cam,0,0,-.624)
  rear.rotation.y=pi
  box(rear,rim,-.487,0,.026,3.184,2.167,.143,.071)
  box(rear,black,-.487,0,.084,3.126,2.122,.087,.043)
  face(rear,ink(0xffffff,photo),-.487,0,.13,1.56,1.95)
  label(rear,.668,.801,.13,.558,.17,'19:40')
  label(rear,-1.661,.801,.13,.536,.17,'08 / 09')
  for(const [m,r,z] of [[rim,.452,.057],[body,.411,.109],[shell,.246,.16],[black,.201,.194]]){
   drum(rear,m,1.66,-.139,z,r,.082)
  }
  label(rear,1.66,-.139,.237,.309,.163,'OK')
  for(const x of [1.357,1.938]){
   drum(rear,shell,x,.676,.073,.189,.132)
   drum(rear,x<1.6?black:ink(0xe55932),x,.676,.143,.131,.056)
  }
  const card=print(rig,7,2.6,3.14)
  return (t,v,time)=>{
   const out=smooth(t,.23,.74)
   rig.rotation.set(.22+.045*Math.cos(time*.7),-.408+.23*out+.035*Math.sin(time*.6),-.16+.08*out,'ZXY')
   rig.scale.setScalar(.887)
   rig.position.set(0,-.222+.031*Math.sin(time),0)
   card.frame.position.set(0,1.776+.061*out,-.25)
   card.frame.rotation.x=-.051
  }
 }
 function reel(){
  const rig=group(root),reel=group(rig)
  const cards=hours.slice(0,3).map((_,j)=>{
   const slot=group(reel)
   box(slot,shell,0,0,-.12,3,4,.208,.08)
   box(slot,copper,0,0,-.031,2.95,3.95,.126)
   box(slot,black,0,0,.024,2.91,3.91,.068)
   print(slot,j,2.67,3.62,0,0,.096)
   return slot
  })
  return (t,v,time)=>{
   rig.rotation.set(.076,-.12+.05*Math.sin(time),-.054)
   cards.forEach((card,j)=>{
    const a=j-v
    card.position.set(Math.sin(a*.84)*2.72,-.16*Math.abs(a),.28-1.13*Math.abs(a))
    card.rotation.set(.04,-a*.51,-a*.146)
   })
   rig.scale.setScalar(.769)
   rig.position.x=(v-1)*.35
  }
 }
 function table(){
  const rig=group(root)
  box(rig,shell,0,0,-.24,5.19,5.46,.395,.18)
  box(rig,rim,0,0,-.106,5.16,5.43,.206,.103)
  box(rig,body,0,0,-.016,5.08,5.35,.124,.062)
  for(const s of [-1,1])for(const q of [-1,1]){
   drum(rig,rim,s*2.39,q*2.534,.045,.061,.045)
   box(rig,black,s*2.39,q*2.534,.07,.08,.019,.01).rotation.z=q*s
  }
  const absent=group(rig,0,0,.648)
  box(absent,copper,0,0,0,4.47,.982,.203,.094)
  box(absent,black,0,0,.067,4.34,.844,.163,.074)
  label(absent,0,0,.156,4.03,.547,'20:00 · Assente',0xffaf70)
  const slots=hours.map((_,j)=>{
   const x=(j%3-1)*1.557,y=(1-Math.floor(j/3))*1.686
   box(rig,black,x,y,.048,1.51,1.65,.079)
   const card=print(rig,j,1.344,1.481)
   card.base.material=ivory.clone()
   const border=box(card.frame,orange,0,0,-.05,1.461,1.598,.094,.035)
   return {...card,border,x,y}
  })
  let restart=null
  return (t,v,time,i)=>{
   rig.rotation.set(.118+.027*Math.sin(time),-.127+.092*smooth(t,.14,.74),-.027)
   const mix=i===5?v:0
   // Se si torna su «Avanza», mostra i passi fino all'ultima foto anche in pausa.
   if(i!==3||!time||t<.98||last!==i)restart=null
   else if(v>.5)restart=time
   const walk=restart===null?t*13:(time-restart)*5
   const current=i===2?Math.round(v)-1:i===3?(v>.5?0:Math.min(9,Math.floor(walk))):i===4?middle[Math.round(v)-1]:4
   absent.visible=current===9
   slots.forEach(({frame,pic,base,border,x,y},j)=>{
    const dest=j===7?0:j===0?7:j
    const slot=(mix>.5?dest:j)
    const active=slot===current,excluded=slot<current
    const error=i===5&&j===7&&excluded
    const found=active&&j===7&&i!==3
    base.material.color.setHex(error?0xff9763:found?0x8beaff:active?0xffbb83:excluded?0x969da7:0xfaf2df)
    pic.material.color.setScalar(excluded?.079:1)
    border.material=error||active?(found?cyan:orange):shell
    const loop=i===3&&v>.5&&time?.076*Math.sin(time*7):0
    const lift=active?.265+loop:excluded?0:.062
    frame.position.set(x+(slots[dest].x-x)*mix,y+(slots[dest].y-y)*mix,
     .163+lift+(j===7?1.14:j===0?.55:0)*Math.sin(mix*pi))
    frame.scale.setScalar(active?1.038:excluded?.932:1)
   })
  }
 }
 function compare(){
  const rig=group(root)
  box(rig,shell,0,0,-.268,5.63,4.36,.562,.212)
  box(rig,copper,0,0,-.058,5.61,4.34,.182,.087)
  box(rig,body,0,0,.019,5.56,4.29,.17,.082)
  box(rig,black,0,0,.069,5.36,4.071,.144,.069)
  // Una spia per foto. A destra si accendono soltanto gli indici visitati.
  const sides=[-1,1].map((s,side)=>{
   const x=s*1.29,color=side?0x8beaff:0xffaf70
   box(rig,shell,x,0,.135,2.482,3.83,.113,.053)
   box(rig,black,x,0,.173,2.423,3.77,.078,.032)
   label(rig,x,1.477,.224,2.102,.422,side?'A METÀ':'IN FILA',color)
   const leds=new T.InstancedMesh(new T.BoxGeometry(),ink(0xffffff),256)
   rig.add(leds)
   const digits=sizes.map((n,j)=>label(rig,x,-1.37,.23,1.97,.896,String(side?j+4:n),color))
   let index=-1
   const on=new T.Color(color),off=new T.Color(0x353942)
   return v=>{
    if(index===v)return
    index=v
    const n=sizes[index],cols=2**Math.ceil((index+3)/2)
    const w=2.1/cols,h=2.1*cols/n
    leds.count=n
    const hits=[]
    for(let start=0;start<n;){
     const center=Math.floor((n-1+start)/2)
     hits.push(center);start=center+1
    }
    for(let k=0;k<n;k++){
     const hit=!side||hits.includes(k)
     leds.setColorAt(k,hit?on:off)
     leds.setMatrixAt(k,new T.Matrix4().makeScale(.79*w,.79*h,hit?.081:.028)
      .setPosition(x-1.05+(k%cols+.5)*w,1.18-(Math.floor(k/cols)+.5)*h,.226))
    }
    leds.instanceMatrix.needsUpdate=leds.instanceColor.needsUpdate=true
    leds.computeBoundingSphere()
    digits.forEach((o,j)=>o.visible=j===index)
   }
  })
  return (t,v,time)=>{
   rig.rotation.set(.195+.048*Math.sin(time),.16-.274*smooth(t,.16,.78),.037)
   sides.forEach(draw=>draw(Math.round(v)-1))
  }
 }
 function stack(){
  const rig=group(root)
  const pile=['Originale','Ritaglio','Bianco e nero'].map((name,j)=>{
   const card=print(rig,j?8:7,3.42,3.86,0,0,0,name)
   if(j===2){
    card.pic.material=new T.MeshBasicMaterial({map:photo})
    card.pic.material.onBeforeCompile=shader=>{
     shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      diffuseColor.rgb=vec3(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)));
     `)
    }
   }
   card.tag.scale.y=.563
   box(card.frame,shell,0,0,-.098,3.5,3.94,.163,.068)
   box(card.frame,copper,0,0,-.125,3.525,3.964,.039)
   return card.frame
  })
  return (t,v,time)=>{
   rig.rotation.set(.262+.064*Math.sin(time),-.325+.079*smooth(t,.08,.72),.04)
   pile.forEach((card,j)=>{
    const remove=smooth(v,2-j,3-j)
    card.visible=remove<1
    const delta=j-1+.5*v
    card.position.set(.351*delta+4*remove,.303*delta+.7*remove,.445*delta+1.06*remove)
    card.rotation.z=-delta*.108-.47*remove
    card.scale.setScalar(1-remove)
   })
  }
 }
 function printer(){
  const rig=group(root)
  box(rig,body,0,.118,0,4.66,1.725,2.13,.263)
  box(rig,rim,0,.687,.06,4.69,.55,2.14,.161)
  box(rig,shell,0,.753,.079,4.73,.42,2.16,.135)
  box(rig,copper,0,.465,.092,4.7,.048,2.161)
  box(rig,black,0,-.172,1.034,3.63,.656,.134,.061)
  box(rig,shell,0,-.357,1.118,3.43,.144,.142,.062)
  for(const s of [-1,1]){
   box(rig,rubber,s*1.453,-.136,1.119,.325,.247,.176,.085)
   box(rig,rubber,s*1.717,-.786,.613,.692,.143,.383)
  }
  for(let j=0;j<7;j++)box(rig,black,-2.015,-.44+j*.103,1.067,.229,.046,.054)
  drum(rig,rim,2.032,-.023,1.06,.153,.127)
  drum(rig,cyan,2.032,-.023,1.13,.104,.026)
  label(rig,0,.779,1.164,1.301,.23,'D E N T R O')
  box(rig,black,0,.992,-.372,3.637,.084,.524)
  const queue=[7,6,0].map((id,j)=>{
   const input=print(rig,id,1.048,1.434,0,0,0,String(j+1))
   input.base.material=cyan
   const output=print(rig,id,2.412,2.086,0,0,0,'')
   return {input:input.frame,output:output.frame}
  })
  return (t,v,time)=>{
   rig.rotation.set(.341+.034*Math.cos(time),-.211+.109*smooth(t,0,.48),-.068)
   rig.scale.setScalar(.934)
   rig.position.set(0,.154,0)
   const progress=v-1+smooth(t,.14,.399)
   queue.forEach(({input,output},j)=>{
    const send=smooth(progress,j,j+.5)
    input.position.set(1.192*(j-1),1.747-1.61*send,-.38)
    input.visible=send<1
    const amount=smooth(progress,j+.287,j+.971)
    const remove=smooth(progress,j+1,j+1.411)
    output.visible=amount>0&&remove<1
    output.scale.y=amount
    output.rotation.x=-.682
    output.position.set(3.84*remove,-.124-.808*amount-.96*remove,1.09+.66*amount+.35*remove)
   })
  }
 }
 function gift(){
  const rig=group(root)
  const framed=print(rig,7,3.846,4.94,0,0,0,'Per Giulia')
  framed.tag.scale.y=.74
  box(rig,copper,0,0,-.161,4.071,5.168,.348,.096)
  box(rig,black,0,0,-.051,3.914,5.012,.133)
  const stand=box(rig,body,0,-.726,-.879,1.546,3.75,.144,.07)
  stand.rotation.x=.32
  return (t,v,time)=>{
   rig.rotation.set(.154,-.503+.672*smooth(t,.06,.915)+.042*Math.sin(time),-.048)
  }
 }
 const makers=[camera,reel,table,table,table,table,compare,stack,printer,gift]
 const models=new Map()
 let last=-1,previous=0,value=0
 function update(i,t,v,time=0){
  const make=makers[i]
  if(!models.has(make)){
   const draw=make()
   models.set(make,{draw,object:root.children.at(-1)})
  }
  for(const [key,m] of models)m.object.visible=key===make
  v??=scenes[i].action?.initial??0
  const rate=i===8?4.8:i===5||i===7?8:15
  const k=last===i&&time>previous?1-Math.exp(-rate*(time-previous)):1
  value+=(v-value)*k
  if(Math.abs(v-value)<.00001)value=v
  models.get(make).draw(t,value,time,i)
  last=i;previous=time
 }
 return {root,update}
}

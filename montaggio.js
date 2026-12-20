const pace=[30,20,10]
export const scenes=[
 {
  name:'Dentro il montaggio',title:'Dentro il <br><em>montaggio</em>',topic:'Il computer',
  intro:'Hai girato un tramonto sul mare. Perché appena aggiungi un effetto il video comincia ad andare a scatti?',
  text:'Hai girato un tramonto sul mare. Al computer scaldi i colori e premi play. Un attimo prima il video scorreva benissimo. Adesso va a scatti. Dove si è inceppato il lavoro?',
  detail:'Seguiamo un secondo di ripresa, da quando il computer legge il video a quando salvi il montaggio finito. I componenti sono ingranditi e separati per vederli in azione. Sul tuo computer alcuni possono trovarsi insieme, anche sullo stesso pezzetto di silicio.'
 },
 {
  name:'Un secondo di video',title:'Un secondo <em>di video</em>',topic:'Il movimento',
  text:'Guarda la barca. Sembra che ci avviciniamo, ma stai vedendo una serie di immagini ferme. Ciascuna si chiama fotogramma. In questa ripresa, in un solo secondo ne passano venticinque.',
  detail:'Facciamo una zoomata sulla barca. Nella prima immagine vedi le case, nell’ultima quasi solo la barca. Fai scorrere le immagini una dopo l’altra e percepisci un movimento continuo. La sigla fps indica quanti fotogrammi passano ogni secondo. Nel nostro esempio sono 25. Un minuto di video contiene quindi 25 × 60, cioè 1.500 immagini.',
  action:{label:'Foto',min:1,max:25,initial:1,unit:'',auto:t=>1+Math.round(24*Math.min(1,t/.85)),
   hint:'Scorri le 25 immagini e fermati sulla barca.',feedback:v=>'Fotogramma '+v+' di 25'+(v===25?' · Fine del primo secondo':'')}
 },
 {
  name:'Il filmato e la copia',title:'Cosa resta <em>se spegni?</em>',topic:'Due memorie',
  text:'Hai salvato il video sul disco, qui un SSD. Quando premi play, il computer copia i dati che servono in una memoria veloce, la RAM. Se spegni, la copia sparisce. L’originale resta.',
  detail:'Pensa al disco come a uno scaffale e alla RAM come al tavolo su cui lavori. L’SSD è un tipo di disco che conserva i file anche senza corrente. La RAM tiene a portata di mano i dati in uso, spesso solo una parte del video. Se spegni il computer, la RAM si svuota. Ecco perché conviene salvare anche il progetto con i tuoi tagli.',
  action:{options:['In montaggio','Spento'],initial:0,auto:t=>t<.29||t>.79?1:0,
   hint:'Spegni il computer e guarda dove resta il video.',feedback:v=>v?'RAM vuota · Originale ancora sul disco':'Disco e RAM contengono i dati della ripresa'}
 },
 {
  name:'Ricostruire la scena',title:'Dai dati <em>all’immagine</em>',topic:'Il processore',
  text:'Per risparmiare spazio, la camera ha registrato il video in forma compressa. Per rivederlo bisogna ricostruire le immagini. Qui se ne occupa il processore centrale, chiamato anche CPU.',
  detail:'Immagina di descrivere cento punti azzurri uguali. Puoi dire “cento volte azzurro” invece di ripetere la parola cento volte. È un esempio di compressione. Ricavare i punti dalla descrizione si chiama decodifica. Qui mostriamo il risultato a blocchi, al rallentatore. La CPU esegue le istruzioni del programma. Su molti computer può affidare la decodifica a un circuito specializzato.',
  action:{label:'Blocchi',min:0,max:12,initial:12,unit:'',auto:t=>Math.round(12*Math.max(0,Math.min(1,(t-.15)/.62))),
   hint:'Sposta la barra per seguire la ricostruzione.',feedback:v=>v===12?'Fotogramma pronto per il colore':v+' blocchi ricostruiti su 12'}
 },
 {
  name:'Scaldare il tramonto',title:'Scalda <em>il tramonto</em>',topic:'Il colore',
  text:'Vuoi un tramonto più caldo. Bisogna cambiare il colore di tantissimi punti. Il processore grafico, detto GPU, può fare lo stesso calcolo su molti punti contemporaneamente. Si dice che lavora in parallelo.',
  detail:'Ogni punto dell’immagine è un pixel. Qui, per scaldare la scena, aumentiamo il rosso e riduciamo il blu. Il nuovo colore di un punto si può calcolare senza aspettare quello del vicino. La GPU può quindi spartire il lavoro tra molte unità. Le tessere che vedi rappresentano gruppi di punti, ingranditi per seguire il cambiamento.',
  action:{label:'Calore',min:0,max:100,initial:80,unit:'%',auto:t=>Math.round(80*Math.min(1,t/.52)),
   hint:'Cambia il calore e osserva tutte le tessere.',feedback:v=>v===0?'Luce fredda':v===50?'Colori originali':v<50?'Più blu su tutta l’immagine':'Più rosso su tutta l’immagine'}
 },
 {
  name:'Perché va a scatti?',title:'Chi <em>rallenta</em> tutti?',topic:'L’anteprima',
  text:'Per mostrarti l’anteprima servono venticinque immagini al secondo. Qui, con tre effetti, la parte grafica ne prepara solo dieci. Anche se gli altri sono veloci, lei rallenta tutti. È il collo di bottiglia.',
  detail:'La fila di luci mostra quanti fotogrammi al secondo può preparare ogni parte in questo esempio inventato. Il disco fornisce i dati per 40, il processore ne ricostruisce 35. Con tre effetti la GPU arriva solo a 10. Il programma può saltare immagini per stare al passo con il suono. In altri progetti il limite può essere il disco o la decodifica.',
  action:{label:'Effetti',min:1,max:3,initial:3,unit:'',auto:t=>t<.29?1:t<.37?2:3,
   hint:'Togli gli effetti uno alla volta. Quando torna fluido?',feedback:v=>v===1?'25 su 25 · Anteprima fluida':pace[v-1]+' su 25 · L’anteprima salta immagini'}
 },
 {
  name:'Una copia leggera',title:'Una copia <em>leggera</em>',topic:'La soluzione',
  text:'Proviamo a montare con una copia più piccola del filmato. Si chiama proxy. Con meno punti da elaborare, la grafica ora tiene il passo. L’originale resta al sicuro sul disco.',
  detail:'Dimezza la larghezza e l’altezza dell’immagine e rimane un quarto dei punti. Nel nostro esempio basta per usare tutti e tre gli effetti senza scatti. La copia proxy può apparire meno nitida. Qui esageriamo la differenza per renderla visibile. Il programma registra i tagli e le correzioni nel progetto, così potrai applicarli agli originali quando prepari il video finale.',
  action:{options:['Originale','Proxy'],initial:1,auto:t=>t<.36?0:1,
   hint:'Confronta la stessa zoomata con tre effetti attivi.',feedback:v=>v?'25 su 25 · Meno dettaglio, movimento fluido':'10 su 25 · Più dettaglio, movimento a scatti'}
 },
 {
  name:'Il video finito',title:'Pronto <em>per Giulia</em>',topic:'L’esportazione',
  text:'Per esportare il video torniamo agli originali. Il computer applica i tuoi tagli e i colori, poi salva un nuovo file. Può metterci più di un secondo per preparare tutti e venticinque i fotogrammi.',
  detail:'L’anteprima deve starti dietro mentre lavori. Quando esporti, invece, il computer può aspettare che ogni immagine sia pronta. Anche se il calcolo richiede più tempo, il secondo di video dura sempre un secondo. Per la consegna controlla che gli originali siano disponibili e che il programma li usi al posto delle copie leggere.'
 }
]
export const challenge={
 title:'Dal disco alla consegna',prompt:'Tocca in ordine le tappe del nostro montaggio. Parti da dove hai salvato la ripresa.',
 steps:[['Disco SSD','Qui trovi il filmato originale anche dopo aver spento il computer.'],['Memoria RAM','Tiene a portata di mano i dati che servono adesso.'],['Processore CPU','Nel nostro esempio ricostruisce le immagini dai dati compressi.'],['Grafica GPU','Applica la correzione di colore a tanti punti insieme.'],['Esportazione','Ecco il nuovo video per Giulia, con tutti i fotogrammi.']]
}

// Tutte le inquadrature usano la stessa ripresa, una zoomata sulla barca.
export function makeChapter(T,photo,Rounded){
 const root=new T.Group(),pi=Math.PI,smooth=T.MathUtils.smoothstep
 function put(p,o,x=0,y=0,z=0){
  p.add(o);o.position.set(x,y,z);return o
 }
 const group=(p,...xyz)=>put(p,new T.Group(),...xyz)
 const mesh=(p,g,m,...xyz)=>put(p,new T.Mesh(g,m),...xyz)
 const metal=(color,metalness=.82,roughness=.28)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const lit=color=>new T.MeshBasicMaterial({color})
 const black=metal(0x15161c,.35),casework=metal(0x373c48),silver=metal(0xb7bdca),polish=metal(0xeeeef1,.95,.16)
 const copper=metal(0xe6984c),board=metal(0x12363d,.36,.48),dark=lit(0x080a10)
 const aqua=lit(0x68eaff),peach=lit(0xffad6c),white=lit(0xfff7eb)
 const cache=new Map(),plane=new T.PlaneGeometry(),cube=new T.BoxGeometry()
 function block(p,m,x,y,z,w,h,d,r=.02){
  if(!r){
   const b=mesh(p,cube,m,x,y,z);b.scale.set(w,h,d);return b
  }
  const key=[w,h,d,r].join()
  if(!cache.has(key))cache.set(key,new Rounded(w,h,d,2,r))
  return mesh(p,cache.get(key),m,x,y,z)
 }
 function repeat(p,m,list,g=cube){
  const set=put(p,new T.InstancedMesh(g,m,list.length))
  list.forEach(([x,y,z,w=1,h=1,d=1],n)=>set.setMatrixAt(n,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z)))
  return set
 }
 function disc(p,m,x,y,z,r,d){
  const o=mesh(p,new T.CylinderGeometry(r,r,d,48),m,x,y,z)
  o.rotation.x=pi/2;return o
 }
 function paint(p,x,y,z,w,h,painter,px=640){
  const c=document.createElement('canvas')
  c.width=px;c.height=Math.ceil(px*h/w)
  painter(c.getContext('2d'),px,c.height)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const o=mesh(p,plane,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z)
  o.scale.set(w,h,1);return o
 }
 function label(p,x,y,z,w,h,text,color='#fffbf6'){
  return paint(p,x,y,z,w,h,(c,W,H)=>{
   c.fillStyle=color;c.textAlign='center';c.textBaseline='middle'
   c.font='bold '+Math.floor(H*.9)+'px Arial';c.fillText(text,W/2,H*.54,W*.96)
  },384)
 }
 function screws(p,w,h,z){
  for(const s of [-1,1])for(const u of [-1,1]){
   disc(p,silver,s*w,u*h,z,.06,.02)
   block(p,dark,s*w,u*h,z+.011,.08,.019,.004,0).rotation.z=u*.59
  }
 }
 function frame(p,w,h){
  block(p,casework,0,0,-.139,w,h,.29,.135)
  block(p,polish,0,0,-.022,w-.018,h-.018,.105,.05)
  block(p,black,0,0,.017,w-.062,h-.062,.105,.05)
  block(p,dark,0,0,.054,w-.151,h-.151,.053,.024)
 }
 // Il ritaglio avviene sulla scheda grafica senza ridisegnare una texture a ogni fotogramma.
 function film(p,x,y,z,w,h,col=0,row=0,nx=1,ny=1){
  const u={photo:{value:photo},f:{value:0},heat:{value:.5},proxy:{value:0},tile:{value:new T.Vector4(col,row,nx,ny)}}
  const o=mesh(p,plane,new T.ShaderMaterial({
   uniforms:u,
   vertexShader:`varying vec2 v;
    void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`
    varying vec2 v;
    uniform sampler2D photo;
    uniform vec4 tile;
    uniform float f,heat,proxy;
    void main(){
     vec2 q=(v+tile.xy)/tile.zw;
     if(proxy>.5) q=(floor(q*vec2(80.,45.))+.5)/vec2(80.,45.);
     vec2 crop=mix(vec2(.5,.611),vec2(.855,.46),f);
     vec2 uv=crop+(q-.5)*vec2(1.,.450)*mix(1.,.228,f);
     vec3 col=texture2D(photo,uv).rgb;
     col*=exp2((heat-.5)*vec3(2.6,.19,-2.35));
     gl_FragColor=vec4(col,1.);
     #include <colorspace_fragment>
    }`
  }),x,y,z)
  o.scale.set(w,h,1)
  return (f,heat=.5,proxy=0)=>{u.f.value=f;u.heat.value=heat;u.proxy.value=proxy}
 }
 const laptop=group(root),lid=group(laptop,0,.65,-1),deck=group(laptop,0,-1.03,-1)
 frame(lid,5.41,3.54)
 disc(lid,casework,0,1.685,.082,.046,.006);disc(lid,dark,0,1.685,.086,.029,.006)
 const playback=film(lid,0,.366,.086,4.36,2.452)
 // Striscia di montaggio, righello del tempo e forma d'onda del suono.
 paint(lid,0,-1.246,.087,5.13,.77,(c,w,h)=>{
  c.fillStyle='#192330';c.fillRect(0,0,w,h)
  for(let n=0;n<100;n++){
   c.fillStyle='#a0bbd0';c.fillRect(n*w/100,0,2,n%5?7:13)
  }
  for(let n=0;n<12;n++){
   const k=n/11
   c.drawImage(photo.image,800*k,225+430*k,1122-850*k,633-478*k,n*w/12,20,w/12-2,h*.46)
  }
  for(let n=0;n<w;n+=3){
   const m=5+Math.abs(Math.sin(.024*n)*Math.cos(1.34*n))*.11*h
   c.fillStyle='#60dbf4';c.fillRect(n,h*.815-m,2,2*m)
  }
 },1024)
 const head=group(lid,0,-1.24,.099),meters=[]
 block(head,white,0,0,0,.026,.755,.007,0)
 block(head,peach,0,.33,.007,.128,.09,.014)
 for(const s of [-1,1]){
  const bars=[]
  for(let j=0;j<20;j++)bars.push([s*2.365,-.643+j*.108,.09,.094,.069,.009])
  repeat(lid,casework,bars)
  const low=repeat(lid,aqua,bars.slice(0,12)),high=repeat(lid,peach,bars.slice(12))
  low.position.z=high.position.z=.01
  meters.push({low,high})
 }
 deck.rotation.x=-1.24
 block(deck,silver,0,-1.64,-.115,5.41,3.36,.222,.102)
 block(deck,casework,0,-1.05,-.015,4.69,1.82,.042,.02)
 block(deck,casework,0,-2.567,-.004,2.14,1.18,.009)
 block(deck,silver,0,-2.567,.001,2.09,1.137,.009)
 const keys=[],vents=[]
 for(let j=0;j<6;j++)for(let n=0;n<15;n++){
  if(j===5&&n>=5&&n<=9)continue
  keys.push([(n-7)*.308,-.293-j*.294,.036])
 }
 repeat(deck,black,keys,new Rounded(.277,.257,.081,1,.028))
 block(deck,black,0,-1.763,.036,1.51,.257,.081,.028)
 for(const s of [-1,1]){
  for(let j=0;j<24;j++)vents.push([s*2.513,-.231-.071*j,0,.17,.028,.009])
  for(let n=0;n<2;n++)block(deck,dark,s*2.705,-.514-.45*n,-.115,.012,.274,.079,.006)
 }
 repeat(deck,black,vents)
 paint(deck,0,-1.028,.079,4.62,1.764,(c,w,h)=>{
  const rows=['◉◁▷▽△▯▢◀▶●±+−◆⌾','|1234567890ÀÌ←⌫','↹QWERTYUIOPÈ+↵↑','⇪ASDFGHJKLÒÀÙ↵↓','⇧<ZXCVBNM,.-⇧↑⇧','⌃⌥◆◉↖     ↘◆←↓→']
  c.font='bold 23px Arial';c.textAlign='center';c.textBaseline='middle'
  rows.forEach((row,j)=>Array.from(row).forEach((ch,n)=>{
   c.fillStyle='JKL'.includes(ch)?'#ffb86b':'#d7e2ee'
   c.fillText(ch,(n+.5)*w/15,(j+.5)*h/6,38)
  }))
 },960)
 const badge=group(lid,0,0,-.292)
 badge.rotation.y=pi;badge.scale.z=.018
 for(let n=0;n<3;n++)mesh(badge,new T.TorusGeometry(.264,.014,6,40),copper).rotation.set(1.05,0,n*pi/3,'ZXY')
 disc(badge,copper,0,0,0,.063,.024)

 const machine=group(root),screen=group(machine)
 frame(screen,5.02,2.928)
 const picture=film(screen,0,0,.086,4.78,2.689)
 const strip=group(machine,0,-1.382,.102)
 frame(strip,5.49,1.29)
 const holes=[]
 for(let n=0;n<27;n++)for(const s of [-1,1])holes.push([(n-13)*.193,s*.453,.088,.106,.082,.01])
 repeat(strip,silver,holes)
 const thumbnails=Array.from({length:5},(_,n)=>{
  const o=group(strip,(n-2)*1.038,0,.106)
  block(o,n===2?peach:casework,0,0,0,1.025,.64,.04)
  return film(o,0,0,.024,.955,.538)
 })
 const index=group(machine,0,-2.286,.05)
 const ticks=Array.from({length:25},(_,j)=>[(j-12)*.198,0,0,.149,.106,.01])
 repeat(index,casework,ticks)
 const mark=block(index,peach,0,0,.009,.155,.211,.024)
 // Due moduli separati e piste luminose per seguire la copia.
 const memory=group(root),power=group(memory)
 let copy
 for(let j=0;j<2;j++){
  const m=group(memory,0,j?-1.368:1.368,0)
  block(m,j?board:casework,0,0,0,5.025,1.76,.14,.069)
  const pads=[],traces=[]
  for(let n=0;n<64;n++){
   if(n===28)continue
   if(j)pads.push([(n-31.5)*.074,-.751,.075,.051,.23,.016])
   else if(n<17)pads.push([-2.373,(n-8)*.081,.075,.267,.048,.016])
   traces.push([(n-31.5)*.073,.678,.075,.016,.27,.01])
  }
  repeat(m,copper,pads);repeat(m,silver,traces)
  for(const s of [-1,1]){
   for(let n=0;n<4;n++){
    block(m,black,s*1.903,(n-1.5)*.309,.145,.75,.242,.145,.028)
    for(const k of [-1,1])block(m,copper,s*1.903+k*.362,(n-1.5)*.309,.136,.083,.194,.11)
   }
  }
  block(m,black,0,0,.135,2.964,1.293,.182,.062)
  block(m,dark,0,0,.225,2.90,1.188,.009)
  label(m,-.746,.015,.231,1.22,.508,j?'RAM':'SSD',j?'#87f3ff':'#ffc28f')
  const pic=group(m,.669,0,.245)
  film(pic,0,0,0,1.445,.813)(.03)
  if(j)copy=pic
  screws(m,2.373,.519,.077)
 }
 const pulses=[]
 for(let n=-3;n<=3;n++){
  block(memory,copper,n*.396,0,0,.037,1.03,.026,0)
  pulses.push(block(power,n%2?aqua:white,n*.396,0,.023,.072,.197,.038))
 }
 // Un unico fotogramma, visto durante la decodifica e durante la correzione.
 const processor=group(root),grid=group(processor,0,1.003,0)
 frame(grid,4.52,2.666)
 const tiles=[]
 for(let j=0;j<12;j++){
  const col=j%4,row=2-Math.floor(j/4)
  const cell=group(grid,(col-1.5)*1.062,(row-1)*.605,.101)
  block(cell,casework,0,0,0,1.058,.602,.062)
  const image=group(cell,0,0,.039)
  tiles.push({cell,image,show:film(image,0,0,0,1.04,.585,col,row,4,3)})
 }
 const cpu=group(processor,0,-1.546,.095),gpu=group(processor,0,-1.588,.095)
 block(cpu,board,0,0,0,2.264,1.938,.147,.061)
 const contacts=[]
 for(let n=0;n<22;n++)for(const s of [-1,1]){
  contacts.push([s*1.021,(n-10.5)*.076,.079,.151,.044,.026])
  contacts.push([(n-10.5)*.081,s*.858,.079,.047,.145,.026])
 }
 repeat(cpu,copper,contacts)
 block(cpu,polish,0,0,.167,1.812,1.507,.228,.106)
 block(cpu,casework,0,0,.261,1.643,1.343,.101,.05)
 label(cpu,0,.002,.327,1.286,.56,'CPU')
 for(const s of [-1,1])block(cpu,peach,0,s*.422,.32,1.17,.029,.012,0)
 const conductors=[]
 for(let n=0;n<8;n++){
  const x=(n-3.5)*.233
  block(processor,copper,x,-.454,.089,.056,.47,.02,0)
  conductors.push(block(processor,aqua,x,-.45,.107,.051,.13,.024))
 }
 // Radiatore e due ventole della scheda video.
 block(gpu,board,0,.006,0,5.058,1.616,.125,.055)
 repeat(gpu,copper,Array.from({length:60},(_,n)=>[(n-30)*.074,-.877,.035,.057,.225,.093]))
 block(gpu,casework,0,.054,.12,4.996,1.565,.307,.14)
 block(gpu,black,0,.056,.258,4.843,1.421,.133,.066)
 block(gpu,silver,-2.562,.067,.041,.086,1.936,.51)
 repeat(gpu,casework,Array.from({length:26},(_,n)=>[(n-12.5)*.067,.056,.332,.024,1.311,.123]))
 block(gpu,dark,0,.035,.416,1.501,.751,.12,.06)
 label(gpu,0,.04,.48,1.26,.526,'GPU','#8cf2ff')
 const fans=[]
 const blade=new T.Shape()
 blade.moveTo(.12,0);blade.bezierCurveTo(.31,.03,.419,.03,.597,.239)
 blade.lineTo(.635,.044);blade.quadraticCurveTo(.41,-.16,.124,-.06);blade.closePath()
 const blades=new T.ExtrudeGeometry(blade,{depth:.057,bevelThickness:.009,bevelSize:.007,bevelSegments:1,curveSegments:5})
 for(const s of [-1,1]){
  const fan=group(gpu,s*1.607,.051,.36)
  disc(fan,dark,0,0,-.014,.683,.029)
  mesh(fan,new T.TorusGeometry(.678,.029,8,48),copper,0,0,.038)
  const rot=group(fan)
  const set=put(rot,new T.InstancedMesh(blades,casework,11))
  for(let n=0;n<11;n++)set.setMatrixAt(n,new T.Matrix4().makeRotationZ(n*2*pi/11))
  disc(rot,silver,0,0,.053,.198,.103)
  disc(rot,black,0,0,.106,.157,.028)
  fans.push(rot)
 }
 const gauge=group(machine,0,-1.364,.135)
 frame(gauge,5.37,2.019)
 const rates=[]
 for(let j=0;j<3;j++){
  const y=(1-j)*.546
  label(gauge,-1.918,y,.1,.945,.357,['SSD','CPU','GPU'][j])
  const cells=Array.from({length:40},(_,n)=>[-1.222+n*.079,y,.104,.057,.283,.014])
  repeat(gauge,casework,cells)
  const lights=repeat(gauge,j===2?peach:aqua,cells)
  lights.position.z=.016
  rates.push(lights)
  if(j<2)label(gauge,2.188,y,.1,.545,.375,String(40-5*j))
 }
 const scores=pace.map(n=>label(gauge,2.188,-.546,.1,.545,.375,String(n),'#ffb476'))
 block(gauge,white,.714,0,.135,.023,1.598,.017,0)
 const goal=group(machine,.714,-.275,.237)
 block(goal,dark,0,0,0,.796,.395,.039)
 label(goal,0,0,.024,.529,.388,'25')
 // Ingrandimento volutamente esagerato della perdita di dettaglio nel proxy.
 const comparison=group(machine,0,-1.501,.166)
 const previews=[]
 for(let j=0;j<2;j++){
  const preview=group(comparison,(j-.5)*2.65,0,0)
  const rim=block(preview,peach,0,0,-.091,2.548,1.965,.11,.053)
  block(preview,black,0,0,-.023,2.451,1.864,.111,.04)
  film(preview,0,.219,.044,2.295,1.291)(.878,.671,j)
  label(preview,0,-.647,.05,j?1.12:1.75,.338,j?'Proxy':'Originale')
  previews.push({preview,rim})
 }
 const output=group(machine,0,-1.504,.185)
 frame(output,4.676,1.718)
 const exported=film(output,-1.136,0,.094,2,1.125)
 label(output,1.008,.263,.093,2.039,.332,'Tramonto.mp4')
 const bars=Array.from({length:25},(_,n)=>[.056+n*.081,-.208,.103,.059,.236,.01])
 repeat(output,casework,bars)
 const filled=repeat(output,aqua,bars);filled.position.z=.012
 const progress=group(machine,0,-.05,.092)
 for(const x of [-.356,0,.356]){
  block(progress,copper,x,0,0,.039,.545,.026,0)
  block(progress,aqua,x,0,.018,.062,.141,.04)
 }
 function update(i,t,v,time=0){
  const drift=Math.sin(time*.74),entrance=1-smooth(t,0,.63)
  laptop.visible=i===0;machine.visible=i===1||i>=5
  memory.visible=i===2;processor.visible=i===3||i===4
  root.rotation.set(-.121+.025*drift,.126-.29*entrance,.032-.06*entrance)
  root.position.y=.044*drift
  // L'anteprima ripete la zoomata anche mentre si confrontano le opzioni.
  const second=(time||.5)%2
  const zoom=fps=>Math.floor((second>1?2-second:second)*fps)/fps
  if(i===0){
   laptop.rotation.set(.156,-.458+.217*entrance,-.052+.034*drift)
   laptop.scale.setScalar(.817)
   laptop.position.set(.325,.042,0)
   const f=t>0&&time?zoom(t>.726?10:25):.105
   playback(f,.5+.336*smooth(t,.205,.425));head.position.x=(f-.5)*5.027
   meters.forEach(({low,high},n)=>{
    const level=t?Math.round(13+3*Math.sin(time*17+n)+3*Math.cos(time*7)):16
    low.count=Math.min(12,level);high.count=Math.max(0,level-12)
   })
  }
  if(i===2){
   root.rotation.z=.09+.028*drift
   power.visible=!v
   copy.visible=!v
   pulses.forEach((o,j)=>{o.position.y=.446-.892*((time*1.52+j*.682)%1)})
  }
  if(processor.visible){
   cpu.visible=i===3;gpu.visible=i===4
   const spread=i===4?.12+.05*entrance:0
   grid.scale.setScalar(1+spread)
   tiles.forEach(({cell,image,show},j)=>{
    const done=i===4||j<v
    image.visible=done
    cell.position.z=done?.139+.108*spread:.093
    cell.scale.setScalar(i===4?.955:1)
    show(.115,i===3?.5:v/100)
   })
   fans.forEach(o=>o.rotation.z=time*1.773)
   conductors.forEach((o,j)=>{o.position.y=-.578+.251*((time*2+j*.103)%1)})
  }
  if(machine.visible){
   screen.position.y=i===1?.731:1.146
   screen.scale.setScalar(i===1?1.06:.92)
   strip.visible=index.visible=i===1
   gauge.visible=goal.visible=i===5
   comparison.visible=i===6
   output.visible=progress.visible=i===7
   if(i===1){
    const f=(v-1)/24
    picture(f)
    thumbnails.forEach((show,j)=>show(Math.max(0,Math.min(1,f+(j-2)/24))))
    mark.position.x=(v-13)*.198
   }
   if(i===5){
    const speed=pace[v-1]
    picture(zoom(Math.min(speed,25)),.5+.07*v)
    rates.forEach((o,j)=>{o.count=[40,35,speed][j]})
    scores.forEach((o,j)=>o.visible=j===v-1)
   }
   if(i===6){
    picture(zoom(v?25:10),.71,v)
    previews.forEach(({preview,rim},j)=>{
     preview.position.z=j===v?.18:-.155
     rim.material=j===v?peach:casework
    })
   }
   if(i===7){
    const f=smooth(t,.135,.818)
    picture(f,.71);exported(.119,.71)
    filled.count=Math.floor(f*25)
    output.position.z=.178+smooth(t,.782,.953)*.82
    progress.position.y=-.416
    progress.children.forEach((o,j)=>{if(j%2)o.position.y=.23-.46*((time*1.25+j*.33)%1)})
   }
  }
 }
 return {root,update}
}

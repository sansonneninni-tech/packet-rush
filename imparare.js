// Album di esempio. Le misure sono inventate, le previsioni vengono calcolate.
const shot=(id,sun,light,warm)=>({id,sun,light,warm})
const april=[shot('mare',false,2,1),shot('case',false,4,3),shot('sole',true,8,7),shot('costa',true,10,9)]
const may=[shot('rosa',false,4,8),shot('azzurro',true,9,2),shot('oro',true,10,9),shot('isola',false,3,2)]
const june=[shot('vela',false,3,1),shot('porto',true,8,7),shot('faro',false,9,2),
 shot('nebbia',true,4,5),shot('onde',false,2,2),shot('sera',true,10,8)]
const learn=key=>{
 const low=Math.max(...april.filter(p=>!p.sun).map(p=>p[key]))
 const high=Math.min(...april.filter(p=>p.sun).map(p=>p[key]))
 return (low+high)/2
}
const predict=(p,key='light',threshold=learn(key))=>p[key]>=threshold
const errors=(set,key,threshold)=>set.filter(p=>predict(p,key,threshold)!==p.sun)
const keys=['warm','light']
const winner=keys.reduce((a,b)=>errors(may,a).length<errors(may,b).length?a:b)
const misses=errors(june,winner)
const stage=(t,...cuts)=>cuts.filter(c=>t>=c).length
const count=n=>n===1?'1 errore':n+' errori'

export const scenes=[
 {
  name:'Come impara una macchina?',title:'Come impara<br><em>una macchina?</em>',topic:'Intelligenza artificiale',
  intro:'Giulia cerca gli scatti in cui si vede il sole. Come insegni al computer a sceglierli?',
  text:'Giulia vuole fare un album. Ti chiede tutte le foto in cui si vede il disco del sole. Hai centinaia di scatti. Potresti insegnare al computer a fare una prima selezione?',
  detail:'Qui proviamo un metodo molto semplice di apprendimento automatico, un campo dell’intelligenza artificiale. Nelle prossime scene useremo poche immagini e misure inventate per seguire ogni scelta. La macchina farà delle previsioni. Alla fine controlleremo se coincidono con quello che Giulia ha chiesto.'
 },
 {
  name:'Dai tu le risposte',title:'Si vede <em>il sole?</em>',topic:'Gli esempi',
  text:'Apri quattro foto di aprile. Su ciascuna scrivi sì oppure no. Queste risposte si chiamano etichette. Quando la macchina impara da esempi con la risposta giusta, parliamo di apprendimento supervisionato.',
  detail:'Per Giulia conta vedere il disco del sole. Il suo riflesso sull’acqua da solo non basta. Scrivi “sì” su due foto e “no” sulle altre due. Più chiara è la domanda, più è facile dare risposte coerenti. La macchina userà queste risposte come guida per cercare una regola.',
  action:{options:['Solo foto','Mostra le risposte'],initial:0,hint:'Guarda gli scatti e poi scopri le etichette.',
   auto:t=>stage(t,.29),feedback:v=>v?'Due sì e due no.':'Cerca il disco del sole nelle quattro foto.'}
 },
 {
  name:'Senza risposte',title:'Chi si <em>assomiglia?</em>',topic:'I gruppi',
  text:'In un altro album nessuno ha scritto sì o no. Il computer può avvicinare le foto dai colori simili. È un esempio di apprendimento non supervisionato. Ha trovato i gruppi, ma cosa significano?',
  detail:'Qui chiediamo due gruppi. La macchina guarda quanto arancione c’è in ogni foto e avvicina le immagini con valori simili. In un gruppo trovi sia il sole sia un cielo arancione senza sole. Il nome e il significato dei gruppi li dai tu. Questo modo di cercare somiglianze si chiama raggruppamento.',
  action:{options:['Mescolate','Raggruppa'],initial:0,hint:'Raggruppa gli scatti. Il sole compare in entrambi i gruppi?',
   auto:t=>stage(t,.37),feedback:v=>v?'Sì. Il colore da solo non basta.':'Le foto di questo album non hanno etichette.'}
 },
 {
  name:'Tre mesi, tre compiti',title:'Tieni <em>da parte</em>',topic:'Le sessioni',
  text:'Torniamo al lavoro per Giulia. Usi aprile per imparare due regole. A maggio scegli quale funziona meglio. Conservi giugno, il mese più recente, per una prova finale su scatti mai visti.',
  detail:'Separiamo le uscite fotografiche in ordine di tempo, come se dovessimo scegliere le foto di domani avendo a disposizione quelle di ieri. Aprile è l’insieme di addestramento. Maggio serve alla validazione, cioè alla scelta fra le regole. Giugno serve al test, cioè alla verifica finale. Anche per maggio e giugno prepariamo le risposte corrette per controllare le previsioni.',
  action:{options:['Aprile','Maggio','Giugno'],initial:0,hint:'Scegli un mese per vedere a cosa serve.',
   auto:t=>stage(t,.37,.57),feedback:v=>['Addestramento · Impara dagli esempi.','Validazione · Confronta le regole.','Test · Tieni le foto chiuse fino alla fine.'][v]}
 },
 {
  name:'Attenzione alle copie',title:'Una foto <em>già vista</em>',topic:'Le copie',
  text:'Nella cartella di giugno è finita la copia di una foto di aprile. Se la lasci lì, la macchina rivedrà una foto che conosce. Il risultato potrebbe sembrare migliore di quanto sia davvero.',
  detail:'La data della copia può trarre in inganno. Conta quando e in quale sessione hai scattato la foto. Per simulare un lavoro nuovo tieni insieme anche le raffiche e le versioni ritoccate dello stesso scatto. Escludere la copia dal test lascia intatti sia l’originale sia il file copiato.',
  action:{options:['Con la copia','Escludi la copia'],initial:0,hint:'Escludi dalla prova lo scatto già usato per imparare.',
   auto:t=>stage(t,.84),feedback:v=>v?'Restano sei scatti nuovi per la prova.':'La stessa foto è in aprile e in giugno.'}
 },
 {
  name:'La regola della luce',title:'Quanto <em>brilla?</em>',topic:'Imparare una regola',
  text:'Ad aprile diamo un voto da zero a dieci al punto più luminoso di ogni foto. I no arrivano a quattro. I sì partono da otto. La macchina sceglie la metà, sei.',
  detail:'La colonna di destra mostra le risposte della macchina. Il rosso segnala gli errori. La macchina cerca il valore più alto fra i no e quello più basso fra i sì. Poi sceglie il punto a metà strada. Questo confine si chiama soglia. Da sei in su prevede “sì”. Sotto sei prevede “no”. Altre soglie possono dare le stesse risposte su aprile. Servono nuove foto per capire se la regola è utile.',
  action:{label:'Soglia',min:0,max:10,unit:'',initial:learn('light'),hint:'Sposta la soglia. Da quale voto la macchina dice sì?',
   feedback:v=>'Da '+v+' in su · '+count(errors(april,'light',v).length)+' su quattro.'}
 },
 {
  name:'Quale regola scegli?',title:'Luce o <em>colore?</em>',topic:'La scelta',
  text:'Da aprile ricaviamo allo stesso modo una seconda regola, basata sulla quantità di arancione. Proviamole su maggio. Il colore sbaglia due volte. La luce le indovina tutte. Questa scelta si chiama validazione.',
  detail:'Le foto di aprile senza sole hanno uno e tre punti di arancione. Quelle col sole ne hanno sette e nove. A metà fra tre e sette c’è cinque. Da cinque in su la regola del colore dice sì. A maggio sbaglia con un cielo arancione senza sole e con il sole in un cielo azzurro. Scegliamo la regola della luce con la soglia di sei.',
  action:{options:['Colore','Luce'],initial:0,hint:'Sotto ogni foto leggi il voto e la risposta. Confronta gli errori.',
   auto:t=>stage(t,.62),feedback:v=>(v?'Luce da 6':'Arancione da 5')+' · '+count(errors(may,keys[v]).length)+' su quattro.'}
 },
 {
  name:'Una nuova uscita',title:'La prova <em>di giugno</em>',topic:'Il test',
  text:'Teniamo ferma la regola della luce. Ora apriamo giugno e confrontiamo le previsioni con le tue risposte. Su sei foto, quattro sono giuste e due sbagliate. Questo è il test finale.',
  detail:'La macchina aveva già visto gli scatti di aprile. Quelli di maggio ci hanno aiutato a scegliere la regola. Solo a giugno proviamo la regola scelta su una nuova uscita rimasta fuori da entrambe le decisioni. Sei foto sono poche. Questo risultato racconta com’è andata qui e potrebbe cambiare alla prossima uscita.',
  action:{options:['Previsioni','Controlla'],initial:0,hint:'Il numero è il voto di luce. Controlla se i sì e i no sono giusti.',
   auto:t=>stage(t,.51),feedback:v=>v?(june.length-misses.length)+' giuste · '+count(misses.length)+' su sei.':'Sì significa che la macchina terrebbe la foto.'}
 },
 {
  name:'Due errori diversi',title:'Un faro <em>per sole</em>',topic:'Gli errori',
  text:'La macchina ha tenuto una foto del faro. La lampada è luminosa come il sole! E ha scartato il sole dietro la foschia. Una foto in più e una in meno.',
  detail:'Un sì sbagliato si chiama falso positivo. Qui devi togliere il faro dalla selezione. Un no sbagliato è un falso negativo. Devi recuperare la foto del sole nella foschia. Se usi questi errori per cambiare la regola, per valutarla di nuovo serviranno altri scatti mai usati, per esempio quelli di luglio.',
  action:{options:['In più','Mancante'],initial:0,hint:'Esamina i due errori. Quale foto devi recuperare?',
   auto:t=>stage(t,.51),feedback:v=>v?'Sole nella foschia · Da recuperare.':'Luce del faro · Da togliere.'}
 },
 {
  name:'L’album di Giulia',title:'L’ultima scelta <em>è tua</em>',topic:'La consegna',
  text:'Per Giulia recuperi il sole nella foschia e togli il faro. Hai insegnato alla macchina una regola, l’hai scelta fra due e l’hai messa alla prova. Ora l’album è pronto.',
  detail:'La macchina ha imparato dai tuoi esempi di aprile. Hai scelto la regola sui dati di maggio. Gli scatti di giugno ti hanno mostrato i limiti di quella scelta. Dopo le due correzioni, per l’album di giugno hai tre foto in cui si vede il sole.'
 }
]
export const challenge={
 title:'Un album nuovo',
 prompt:'Per la prossima selezione hai tre mesi di foto. Tocca in ordine i passaggi per provare la macchina su scatti nuovi.',
 steps:[
  ['Separa le uscite','Tieni ogni sessione in un solo gruppo. Togli dal test le copie di foto già usate.'],
  ['Impara dal primo mese','Usa le foto con le risposte corrette per ricavare le regole.'],
  ['Scegli sul secondo mese','Confronta le regole e scegli quella con meno errori.'],
  ['Prova sul terzo mese','Tieni ferma la regola e conta gli errori sui nuovi scatti.'],
  ['Correggi la selezione','Recupera gli scatti mancanti ed escludi quelli di troppo.']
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
 const paper=ink(0xece7da),blue=steel(0x1d5269,.32,.61),brown=steel(0x6a3621,.29,.67)
 const red=ink(0xff8464),yes=p=>p?'Sì':'No'
 const maps=new Map()
 const crops={mare:[.718,.806,.36],case:[.191,.298,.36],sole:[.851,.341,.29],costa:[.5,.5,1]}
 // Le uscite successive sono ricostruzioni illustrative. Il paesaggio non
 // entra nel classificatore, che riceve solo i due voti dichiarati sopra.
 function coast(p){
  if(maps.has(p.id))return maps.get(p.id)
  const map=texture(704,512,(c,w,h)=>{
   const id=p.id,light=id==='faro',mist=id==='nebbia'
   let seed=id.charCodeAt(1)*81
   function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
   const x=({porto:218,sera:524,azzurro:202,oro:480,freddo:444,caldo:330})[id]??424
   const y=({sera:247,nebbia:182,azzurro:110,oro:196,caldo:122})[id]??162
   const warm=p.warm>=5
   function grad(top,bottom,...colors){
    const g=c.createLinearGradient(0,top,0,bottom)
    colors.forEach((v,j)=>g.addColorStop(j/(colors.length-1),v))
    c.fillStyle=g;c.fillRect(0,top,w,bottom-top)
   }
   if(mist)grad(0,320,'#536275','#b4afb4','#dfb196')
   else if(id==='onde')grad(0,320,'#13253c','#363d6a','#846387')
   else if(id==='azzurro')grad(0,320,'#123b7b','#4a91c6','#c3e4ee')
   else if(id==='caldo')grad(0,320,'#d65644','#fb9755','#ffdf7b')
   else if(warm)grad(0,320,...(id==='rosa'?['#703e6a','#e77955','#ffb04e']:['#7c3e69','#ef7534','#ffc05d']))
   else grad(0,320,...(light?['#09111d','#193855','#52637d']:['#153450','#2d7290','#91c5cc']))
   for(let j=0;j<800;j++){
    const u=random()*w,v=random()*318
    c.fillStyle='rgba(255,244,232,'+random()*.085+')'
    c.beginPath();c.ellipse(u,v,random()*134,random()*3,-.05,0,2*pi);c.fill()
   }
   if(p.sun||light){
    const g=c.createRadialGradient(x,y,10,x,y,145)
    g.addColorStop(0,mist?'#e1c0ac':'#fff895')
    g.addColorStop(1,'rgba(255,202,67,0)')
    c.fillStyle=g;c.fillRect(0,0,w,320)
   }
   if(p.sun){
    c.fillStyle=mist?'#ffe9c3':'#fffff8'
    c.beginPath();c.arc(x,y,47,0,2*pi);c.fill()
   }
   function poly(color,...points){
    c.fillStyle=color;c.beginPath();points.forEach(([a,b])=>c.lineTo(a,b));c.closePath();c.fill()
   }
   for(let j=0;j<2;j++){
    const points=[],phase=(id.charCodeAt(0)+id.charCodeAt(1)*.21)*.93
    for(let k=0;k<=176;k++){
     const a=k*4,b=(Math.cos(a*.012+j*2+phase)+1)*(14+9*j+(id==='isola'?19:0))
     points.push([a,322-b-Math.sin(a*.06)*4-random()*3])
    }
    poly(j?'#112030bb':'#34304769',[0,330],...points,[704,330])
   }
   grad(320,h,...(warm?['#bc704a','#542f3a','#121628']:['#40617a','#1a394f','#091827']))
   for(let j=0;j<4400;j++){
    const u=random()*w,v=320+random()*192
    const reflects=Math.abs(u-x)<random()*(v-260)*.61
    c.fillStyle='rgba('+(reflects&&(p.sun||light)?'255,220,122,':'144,171,193,')+random()*(reflects?.66:.29)+')'
    c.fillRect(u,v,random()*47,random()*2.75)
   }
   if(id==='vela'||id==='porto'){
    poly('#081220',[120,371],[267,371],[239,397],[154,397])
    poly('#c3baac',[197,355],[197,216],[129,355])
    poly('#f2e3ca',[205,355],[205,239],[251,355])
   }
   if(['azzurro','ramato','onde'].includes(id)){
    const start=id==='azzurro'?338:40
    for(let n=0;n<3;n++){
     const a=start+n*51,b=107+Math.sin(n*2)*31
     c.strokeStyle='#121b29';c.lineWidth=5
     c.beginPath();c.moveTo(a-22,b-4)
     c.quadraticCurveTo(a-7,b-10,a,b+8);c.quadraticCurveTo(a+6,b-7,a+23,b-11);c.stroke()
    }
   }
   if(light){
    poly('#090e1a',[175,370],[300,306],[474,276],[704,315],[704,412])
    poly('#161829',[369,308],[397,178],[452,178],[479,308])
    poly('#a7a29a',[377,308],[397,178],[422,178],[415,308])
    for(const [a,b,l,m] of [[377,178,94,12],[387,123,74,9],[391,129,7,50],[450,129,7,50]]){
     c.fillStyle='#131422';c.fillRect(a,b,l,m)
    }
    poly('#211826',[377,123],[424,88],[471,123])
    c.fillStyle='#fff9bb';c.fillRect(402,132,44,45)
    poly('#ffe89c55',[424,147],[0,32],[0,232],[424,168])
   }
   if(mist)grad(0,h,'#b3b0a32a','#c9beb141','#435169a0')
  })
  maps.set(p.id,map);return map
 }
 function image(parent,p,w,h,x=0,y=0,z=0){
  const [u,v,s]=crops[p.id]||[.5,.5,1],asset=crops[p.id]?photo:coast(p)
  const aspect=(w/h)/(asset.image.width/asset.image.height)
  const a=s*Math.min(1,aspect),b=s*Math.min(1,1/aspect)
  const m=asset.clone()
  m.repeat.set(a,b)
  m.offset.set(T.MathUtils.clamp(u-a/2,0,1-a),T.MathUtils.clamp(1-v-b/2,0,1-b))
  m.needsUpdate=true
  return face(parent,ink(0xffffff,m),x,y,z,w,h)
 }
 function mount(parent,p,w,h,x,y,z,mat=paper){
  const card=group(parent,x,y,z)
  box(card,mat,0,0,0,w,h,.066,.029)
  image(card,p,w-.14,h-.14,0,0,.035)
  return card
 }
 function chassis(parent,w,h){
  box(parent,shell,0,0,-.179,w,h,.364,.166)
  box(parent,copper,0,0,-.038,w-.023,h-.023,.153,.068)
  box(parent,body,0,0,.021,w-.078,h-.078,.134,.061)
  for(const a of [-1,1])for(const b of [-1,1]){
   const x=a*(w/2-.186),y=b*(h/2-.186)
   drum(parent,rim,x,y,.095,.064,.043)
   box(parent,black,x,y,.121,.078,.017,.007).rotation.z=a*b
  }
 }
 function loupe(rig){
  const book=group(rig,-.31,0)
  ;[april[0],april[1],april[3]].forEach((p,j)=>{
   const card=mount(book,p,3.54,4.39,0,0,(j-2)*.123)
   card.rotation.z=(2-j)*.139
  })
  const lens=group(book),handle=group(lens)
  handle.rotation.z=.341
  drum(handle,rim,0,-1.182,0,.136,.541,true)
  drum(handle,copper,0,-1.365,0,.229,.2,true)
  drum(handle,body,0,-2.262,0,.228,1.63,true)
  for(const y of [-1.486,-1.532,-3.016,-3.062])drum(handle,copper,0,y,0,.235,.034,true)
  drum(handle,rim,0,-3.139,0,.223,.126,true)
  for(const [z,r,m] of [[0,1.036,copper],[.045,.994,rim],[.087,.959,shell],[.128,.924,black]])drum(lens,m,0,0,z,r,.067)
  const zoom=photo.clone()
  zoom.repeat.set(.172,.138);zoom.needsUpdate=true
  mesh(lens,new T.CircleGeometry(.889,96),ink(0xffffff,zoom),0,0,.166)
  const glass=new T.MeshPhysicalMaterial({color:0xbadfff,roughness:.08,transparent:true,opacity:.14})
  const cap=mesh(lens,new T.SphereGeometry(.886,48,20),glass,0,0,.167)
  cap.scale.z=.18
  return (t,v,time)=>{
   const u=.9-.42*Math.sin(smooth(t,.06,.87)*pi)**2
   lens.position.set((u-.5)*3.4,.816,.301)
   zoom.offset.set(u-.086,.625)
   rig.rotation.set(.103+.024*Math.cos(time),-.226+.11*t,-.101)
  }
 }
 // Due gruppi ottenuti dai colori, senza usare le etichette.
 function clusters(album){
  const centers=[Math.min(...album.map(p=>p.warm)),Math.max(...album.map(p=>p.warm))]
  let groups
  for(let n=0;n<album.length;n++){
   groups=[[],[]]
   for(const p of album)groups[Math.abs(p.warm-centers[0])<Math.abs(p.warm-centers[1])?0:1].push(p)
   groups.forEach((g,j)=>centers[j]=g.reduce((a,p)=>a+p.warm,0)/g.length)
  }
  return groups
 }
 function grouping(rig){
  const album=[shot('blu',false,2,2),shot('caldo',true,8,7),shot('ramato',false,4,9),shot('freddo',true,9,3)]
  const groups=clusters(album)
  const cards=album.map((p,j)=>{
   const col=groups.findIndex(g=>g.includes(p)),row=groups[col].indexOf(p)
   const card=mount(rig,p,2.354,1.838,0,0,0,col?orange:cyan)
   return v=>{
    const a=1-v
    card.position.set((j%2-.5)*2.399*a+(col-.5)*2.769*v,(.5-Math.floor(j/2))*1.945*a+(.5-row)*2.066*v+.376*v,.38*Math.sin(v*pi)*j)
    card.rotation.z=.104*a*(j%2?1:-1)
   }
  })
  const legend=group(rig)
  label(legend,-1.37,-2.136,.045,2.47,.397,'Poco arancione',0x8beaff)
  label(legend,1.37,-2.136,.045,2.47,.397,'Molto arancione',0xffaf70)
  return (t,v,time)=>{
   rig.rotation.set(.132,.17-.256*t+.029*Math.sin(time),.037)
   legend.visible=v>.61
   cards.forEach(place=>place(v))
  }
 }
 function contactSheet(rig,i){
  const set=i===1?april:i===6?may:june
  const cols=set.length/2,dx=cols===3?1.69:2.477
  const slots=set.map((p,j)=>{
   const x=(j%cols-(cols-1)/2)*dx,y=(.5-Math.floor(j/cols))*2.305
   const frame=group(rig,x,y,.151)
   box(frame,rim,0,0,0,dx-.055,2.24,.104,.052)
   const photoCard=box(frame,black,0,0,.063,dx-.103,2.192,.076,.037)
   image(frame,p,dx-.219,1.48,0,.286,.106)
   const options=[0,1].map(n=>{
    const key=i===6?keys[n]:winner
    const guess=predict(p,key),bad=guess!==p.sun
    const text=i===1?(n?yes(p.sun):'?'):p[key]+' · '+yes(guess)
    const result=i===6||i===7&&n
    const o=group(frame,0,-.741,.117)
    label(o,result?.15:0,0,.008,dx-(result?.624:.363),.467,text)
    if(result){
     const x=-dx*.5+.296
     for(const a of [-1,1]){
      const arm=bad?.316:a<0?.176:.319
      box(o,bad?red:cyan,x+(bad?0:a*.069),bad?0:a*.028,0,arm,.068,.025).rotation.z=a*.844
     }
    }
    return {o,bad,result}
   })
   return (t,v)=>{
    const choice=i===1?+(v>(j+1)*.19):Math.round(v)
    options.forEach(({o},j)=>o.visible=j===choice)
    const {bad,result}=options[choice]
    photoCard.material=result&&bad?brown:black
    frame.position.z=.174+(result&&bad?.113:0)+.07*Math.sin(v*pi)
    frame.rotation.x=.066*Math.sin(v*pi)
   }
  })
  chassis(rig,cols*dx+.435,5.073)
  return (t,v,time)=>{
   rig.rotation.set(.122+.04*Math.sin(time),.16-.245*t,i===1?.037:-.033)
   slots.forEach(draw=>draw(t,v))
  }
 }
 function folders(rig){
  const slots=['Aprile','Maggio','Giugno'].map((month,j)=>{
   const row=group(rig)
   box(row,shell,0,0,-.271,4.715,1.464,1.49,.117)
   box(row,black,0,0,.463,4.566,1.344,.097,.044)
   const drawer=group(row)
   box(drawer,[brown,blue,body][j],0,0,.517,4.502,1.26,.158,.068)
   box(drawer,rim,-.857,0,.598,2.292,.819,.109,.054)
   box(drawer,paper,-.857,0,.655,2.154,.693,.043)
   label(drawer,-.857,0,.684,1.916,.568,month,0x15171d)
   for(const a of [.72,1.75])drum(drawer,copper,a,0,.672,.125,.238)
   const bar=drum(drawer,rim,1.235,0,.809,.098,1.21,true)
   bar.rotation.z=pi/2
   box(drawer,rubber,0,0,-.193,4.376,1.12,1.322)
   const strip=box(drawer,cyan,-2.131,0,.601,.062,.906,.026)
   return v=>{
    const selected=Math.max(0,1-Math.abs(j-v))
    strip.visible=selected>.48
    row.position.y=1.469*(1-j);drawer.position.z=.781*selected
   }
  })
  return (t,v,time)=>{
   rig.rotation.set(.196+.026*Math.sin(time),-.394+.097*t,-.041)
   rig.scale.setScalar(.823)
   slots.forEach(draw=>draw(v))
  }
 }
 function duplicate(rig){
  const trays=['Aprile','Giugno'].map((name,k)=>{
   const folder=group(rig,(k-.5)*2.656)
   box(folder,k?blue:brown,0,0,-.162,2.491,3.911,.256,.127)
   box(folder,copper,0,1.623,-.041,2.363,.464,.08)
   box(folder,black,0,1.623,.017,2.311,.419,.068)
   label(folder,0,1.621,.056,2,.399,name)
   for(let j=0;j<(k?6:3);j++)box(folder,paper,.012*j,.154-j*.045,.047+.073*j,2.09,2.066,.063)
   const front=mount(folder,april[3],2.103,2.075,0,-.04,.539,k?red:cyan)
   const caption=label(folder,0,-1.575,.018,2.32,.418,k?'Copia':'Originale')
   if(!k)return ()=>{}
   const hidden=label(folder,0,-1.575,.018,2.32,.418,'6 foto')
   label(folder,0,-.146,.458,1.725,.482,'Test',0x1d3946)
   return v=>{
    front.position.set(-1.285*v,.285*v-.04,.57+Math.sin(pi*v))
    front.rotation.z=.38*v
    front.scale.setScalar(1-v)
    front.visible=v<1
    hidden.visible=v>.5;caption.visible=!hidden.visible
   }
  })
  return (t,v,time)=>{
   rig.rotation.set(.222+.037*Math.cos(time),.145-.248*t,.039)
   trays.forEach(draw=>draw(v))
  }
 }
 function threshold(rig){
  chassis(rig,5.58,4.956)
  const positions=n=>-1.135+n*.26
  const rows=april.map((p,j)=>{
   const y=1.193-.981*j
   mount(rig,p,1.181,.849,-1.912,y,.157)
   box(rig,black,.267,y,.116,2.864,.603,.065)
   for(let n=1;n<=10;n++){
    box(rig,n<=p.light?(p.sun?orange:cyan):shell,positions(n),y,.176,.218,.429,.073)
   }
   label(rig,positions(p.light),y,.222,.211,.324,String(p.light),0x11131b)
   const statuses=[false,true].map(on=>label(rig,2.106,y,.143,.638,.438,yes(on),on===p.sun?0x8beaff:0xff8464))
   return level=>statuses.forEach((s,j)=>s.visible=j===+predict(p,'light',level))
  })
  const marker=group(rig)
  box(marker,ivory,-.121,-.279,.262,.036,3.968,.039)
  for(const a of [-1,1])box(marker,ivory,-.121+a*.073,1.681,.262,.068,.211,.045).rotation.z=a*-.758
  label(rig,-1.904,1.997,.193,1.31,.352,'Foto')
  label(rig,.259,1.997,.193,1.74,.371,'Luce')
  label(rig,2.057,1.997,.193,.844,.372,'Dice')
  return (t,v,time)=>{
   rig.rotation.set(.103+.039*Math.sin(time),-.136+.206*t,-.037)
   const level=Math.round(v)
   rows.forEach(draw=>draw(level))
   marker.position.x=positions(Math.max(1,v))
   marker.visible=t>.64
  }
 }
 function mistakes(rig){
  chassis(rig,4.728,4.921)
  const two=misses.map(p=>{
   const panel=group(rig)
   mount(panel,p,4.188,3.123,0,.566,.163)
   label(panel,0,-1.353,.14,3.931,.419,'Luce '+p.light+'  ·  Dice '+yes(predict(p,winner)).toLowerCase(),0xff976c)
   label(panel,0,-1.898,.14,3.887,.46,p.sun?'Il sole c’è':'È il faro',0x8beaff)
   return panel
  })
  return (t,v,time)=>{
   rig.rotation.set(.175+.04*Math.sin(time),.121+.28*Math.sin(v*pi)-.227*t,.04)
   two.forEach((panel,j)=>panel.visible=j===Math.round(v))
  }
 }
 function album(rig){
  const keep=june.filter(p=>p.sun)
  const pages=[-1,1].map((s,j)=>{
   const page=group(rig)
   box(page,brown,s*1.393,0,-.189,2.784,4.487,.258,.107)
   box(page,paper,s*1.381,0,-.071,2.653,4.256,.203,.083)
   box(page,black,s*1.381,0,.046,2.664,4.247,.052,.025)
   if(!j){
    mount(page,keep[0],2.159,2.257,-1.478,.512,.129)
    label(page,-1.478,-1.105,.129,2.299,.389,'Per Giulia',0xffb681)
    label(page,-1.478,-1.583,.129,1.966,.311,'G I U G N O')
   }else{
    for(let n=0;n<2;n++)mount(page,keep[n+1],2.188,1.702,1.463,.974-1.93*n,.149)
   }
   return page
  })
  for(let n=0;n<8;n++){
   const loop=mesh(rig,new T.TorusGeometry(.221,.034,10,36),copper,0,1.764-.504*n,0)
   loop.rotation.x=pi/2
  }
  return (t,v,time)=>{
   pages[0].rotation.y=.331+.701*(1-smooth(t,.032,.59))
   pages[1].rotation.y=-.248
   rig.rotation.set(.241+.047*Math.sin(time),.156-.236*t,-.077)
   rig.scale.setScalar(.908)
  }
 }
 const makers=[loupe,contactSheet,grouping,folders,duplicate,threshold,contactSheet,contactSheet,mistakes,album]
 const units=new Map()
 let last=-1,previous=0,value=0
 function update(i,t,v,time=0){
  if(!units.has(i)){
   const rig=group(root)
   units.set(i,{rig,draw:makers[i](rig,i)})
  }
  for(const [j,m] of units)m.rig.visible=j===i
  v??=scenes[i].action?.initial??0
  const k=last===i&&time>previous?1-Math.exp(-8*(time-previous)):1
  value+=(v-value)*k
  if(Math.abs(v-value)<.00001)value=v
  units.get(i).draw(t,value,time)
  last=i;previous=time
 }
 return {root,update}
}

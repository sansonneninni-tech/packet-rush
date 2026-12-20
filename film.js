import {studio} from './studio.js?v=3'
import {icons} from './lib/icons.js'
import {book,number,following,photo,startScene,folder,url,library,remember} from './corso.js?v=3'
const $=key=>document.getElementById(key),voice=$('voice'),panel=$('panel'),view=$('view')
const moduleURL='./'+book.id+'.js?v=3'
const [clips,episode]=await Promise.all([
 fetch(photo?'voice.json':folder+'voice.json?v=3').then(r=>r.json()),
 photo?null:import(moduleURL)
])
const count=clips.length,last=count-1
document.title='Dentro · '+book.name
document.body.dataset.chapter=book.id
document.body.style.height=(count*130+100)+'vh'
$('rail').style.gridTemplateColumns='repeat('+count+',1fr)'
const lessons=episode?.scenes
const intro=lessons?.[0].intro??'Cosa succede tra il momento in cui premi “Invia” e quello in cui la foto arriva a destinazione?'
const names=lessons?.map(s=>s.name)??['Il viaggio di una foto','Dentro il tramonto','Tre luci, un colore','Come si scrive un numero','Dentro il telefono','Il primo salto','Nel filo di vetro','Una tappa nel viaggio','Il pezzo mancante','La foto di Giulia']
const topic=lessons?.map(s=>s.topic)??['Documentario interattivo','Lo schermo','I colori','I segnali elettrici','La memoria','Il Wi-Fi','La fibra ottica','Il server','La consegna','L’arrivo']
const titles=lessons?.map(s=>s.title)??['Il viaggio di<br><em>una foto</em>','Dentro il <em>tramonto</em>','Tre luci, <em>un colore</em>','Come si scrive <em>il cinque?</em>','Dentro il <em>telefono</em>','Il primo <em>salto</em>','Nel filo <em>di vetro</em>','Una tappa <em>nel viaggio</em>','Il pezzo <em>mancante</em>','La foto <em>di Giulia</em>']
const explanations=lessons?.map(s=>s.detail)??[
'Per seguire una foto usiamo un esempio preciso. Due telefoni sono collegati a Internet e si scambiano un’immagine attraverso un servizio di chat. Il percorso e i tempi reali possono cambiare. Qui rallentiamo il viaggio e ingrandiamo ogni parte.',
'Immagina un mosaico. Ogni tessera ha un solo colore. Se guardi da lontano vedi una scena intera. Sullo schermo le tessere sono minuscoli punti di luce, chiamati pixel. Quelli che vedi qui sono ingranditi per mostrare il principio.',
'Un pixel dello schermo può contenere tre parti luminose. Ogni parte ha 256 intensità possibili nel nostro esempio. Zero la spegne, 255 la porta al massimo. Con il rosso e il verde accesi al massimo e il blu spento, l’occhio percepisce il giallo.',
'Immagina di impostare la luce rossa su 5. Come fa il telefono a ricordare quel 5? Usa otto piccoli segnali, ciascuno spento o acceso. Ogni scelta è un bit. Insieme, otto bit formano un byte. Parti da destra. Il primo tasto vale 1, il secondo 2, il terzo 4. Ogni volta il valore raddoppia. Somma solo i tasti accesi. Se accendi il 4 e l’1, la somma è 5. Nel telefono non ci sono levette. I circuiti distinguono due stati elettrici.',
'Un file è un insieme di dati salvati con un nome. Comprimere la foto significa descriverla usando meno spazio, a volte rinunciando a dettagli che notiamo poco. Il telefono prepara i dati per il viaggio. Ogni pacchetto contiene una parte dei dati e informazioni per recapitarla. Un pacchetto non corrisponde necessariamente a un rettangolo della foto.',
'Per uscire di casa i dati devono raggiungere il router. Il telefono modifica un’onda radio secondo i dati da trasmettere. Il router riconosce le variazioni e ricava i dati. Aumentando la distanza il segnale di solito si indebolisce. Anche muri e ostacoli contano.',
'Nel nostro esempio un apparecchio trasforma i segnali elettrici in segnali luminosi. Un nucleo di vetro e uno strato che lo avvolge guidano la luce lungo il filo. All’altra estremità un ricevitore rileva le variazioni della luce e ne ricava i dati.',
'Le macchine con tante spie sono computer. Insieme possono formare un centro dati. Un server è un computer o un programma che risponde alle richieste. Quello della chat riceve la foto e la rende disponibile a Giulia. La rete può attraversare diversi altri apparati lungo il percorso.',
'Questi quattro blocchi rappresentano le parti di un invio semplificato. Chi riceve può confermare quali dati sono arrivati. Se manca una conferma, il mittente può spedire di nuovo una parte. Si chiama ritrasmissione. Non serve necessariamente ricominciare da capo.',
'L’app di Giulia mette insieme i dati e decodifica il file, cioè ricava i colori da mostrare. Lo schermo li riproduce con la luce. I dati sono stati copiati e la tua foto è ancora sul tuo telefono.'
]
const fmt=n=>String(n).padStart(2,'0'),clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n))
const button=(id,label,style='ghost')=>'<button id="'+id+'" class="'+style+'">'+label+'</button>'
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let scene=-1,position=0,playing=false,muted=false,engine,loaded=-1,playingFrom=0,base=0
let data={rgb:[255,135,58],bits:0},values=clips.map((_,i)=>lessons?.[i].action?.initial??.5)
let custom=false,lastFrame=-1,finish=false,gesture=false,manual=false,drag=null,spin=false,silent=false
let goalScroll=0,scrollTimer,toastTimer,stops=[]
const len=()=>document.documentElement.scrollHeight-innerHeight
function toast(text){$('hint').textContent=text;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('hint').textContent='',3000)}
function mediaUI(){
 $('play').innerHTML=playing?icons.pause:icons.play
 $('play').setAttribute('aria-label',playing?'Pausa':'Riproduci')
 $('sound').innerHTML=(muted?icons['volume-off']:icons['audio-lines'])+'<span>'+(muted?'Voce spenta':'Voce attiva')+'</span>'
 $('sound').setAttribute('aria-label',muted?'Attiva la voce':'Disattiva la voce')
 $('sound').setAttribute('aria-pressed',String(!muted))
 if(scene===0)$('caption').textContent=playing?clips[0].text:intro
 if($('begin'))$('begin').innerHTML=(playing?icons.pause:icons.play)+(playing?'Pausa':position>.005?'Riprendi il viaggio':'Inizia il viaggio')
}
const audioSrc=clips.map((_,i)=>folder+fmt(i)+'.mp3?v=3')
// Carica due tracce alla volta, partendo da quella scelta dal lettore.
const pending=clips.map((_,j)=>(startScene+j)%count)
async function preload(){
 while(pending.length){
  const i=pending.shift()
  try{
   const response=await fetch(audioSrc[i])
   if(response.ok)audioSrc[i]=URL.createObjectURL(await response.blob())
  }catch{ /* prepare può ancora caricare il file direttamente. */ }
 }
}
preload()
preload()
function prepare(i){
 if(loaded===i)return
 voice.pause();voice.src=audioSrc[i];loaded=i;voice.load()
}
function run(){
 if(finish){go(0,false);finish=false}
 if(custom){custom=false;manual=false;if(photo&&scene===8){values[8]=.5;$('send').disabled=false;updateValue()}}
 prepare(scene)
 if(manual){base=position-scene}else base=0
 base=Math.min(.99,base)
 playing=true;silent=false;playingFrom=performance.now();gesture=false
 voice.muted=muted;voice.playbackRate=1;const offset=clips[scene].duration*base
 if(Math.abs(voice.currentTime-offset)>.095||voice.ended)voice.currentTime=offset
 const onScene=scene
 voice.play().catch(e=>{
  if(onScene!==scene||!playing||gesture||e.name==='AbortError')return
  silent=true;playingFrom=performance.now()
  if(!muted)toast('La voce non è partita. Premi Pausa e poi Riproduci.')
 })
 manual=true;mediaUI()
}
function pause(){
 playing=false;voice.pause();gesture=false;clearTimeout(scrollTimer);mediaUI()
}
function toggle(){if(playing)pause();else run()}
function go(i,play=playing){
 if(i<0||i>last)return
 clearTimeout(scrollTimer);voice.pause();playing=false;gesture=false;finish=false;manual=false
 position=i;syncScroll();renderScene(i);mediaUI()
 if(play)run()
}
function syncScroll(){
 goalScroll=Math.round(position*len()/count)
 if(Math.abs(scrollY-goalScroll)>.8)scrollTo(0,goalScroll)
}
function scrub(){
 if(panel.open||Math.abs(scrollY-goalScroll)<1)return
 goalScroll=scrollY
 if(!gesture)voice.pause()
 gesture=true;manual=true;custom=false;finish=false
 position=clamp(scrollY/len()*count,0,count-.0001)
 const i=Math.floor(position)
 if(i!==scene)renderScene(i)
 updateBar()
 clearTimeout(scrollTimer)
 scrollTimer=setTimeout(()=>{gesture=false;if(playing)run();else mediaUI()},180)
}
function updateBar(){
 const f=(position-scene)*100
 stops.forEach((b,j)=>{
  b.firstChild.style.width=(j<scene?100:j===scene?f:0)+'%'
  if(j===scene)b.style.setProperty('--at',f+'%')
 })
}
function updateValue(){
 if(!photo)return
 const output=$('result')
 if(scene===3&&output){
  const sum=Array.from({length:8},(_,n)=>128>>n).filter(x=>x&data.bits)
  for(const key of $('keys').children){let on=!!(Number(key.dataset.value)&data.bits);key.setAttribute('aria-pressed',String(on));key.lastChild.textContent=on?'1':'0'}
  $('tip').querySelector('.instruction').textContent=data.bits===5?'Ora spegni il 4. Quanto resta?':'Prova tu. Lascia accesi solo il 4 e l’1.'
  output.textContent=(sum.length?sum.join(' + '):'Tutti spenti')+' = '+data.bits+(data.bits===5?' · Ecco il cinque!':'')
 }
 if(scene===8&&output)output.textContent=values[8]===1?'Pacchetto 3 inviato di nuovo.':'Sono arrivati 1, 2 e 4.'
}
function experiment(){
 pause();custom=true
 if(scene===1||scene===4||scene===6||scene===8){manual=false}
}
function slider(label,key,value,max=100,color){
 const wrap=document.createElement('label')
 wrap.className='mixrow';wrap.innerHTML='<span>'+label+'</span><input type="range" min="0" max="'+max+'" value="'+value+'"><output>'+value+(max===100?'%':'')+'</output>'
 const input=wrap.children[1];input.style.accentColor=color||'#ffc39e'
 input.oninput=()=>{
  experiment()
  if(scene===2)data.rgb[key]=+input.value
  else values[scene]=+input.value/100
  wrap.children[2].textContent=input.value+(max===100?'%':'')
 }
 $('mixer').append(wrap)
}
function nextChapter(){
 return '<a href="'+url(following)+'" class="ghost onward" title="'+following.name+'">Capitolo '+fmt(number+1)+icons['arrow-right']+'</a>'
}
function showChapters(){
 show('Capitoli','<div class="chapters">'+library()+'</div>')
}
function setValue(a,v){
 values[scene]=v
 if(a.options){
  Array.from($('experiment').children).forEach((el,j)=>el.setAttribute('aria-pressed',String(j===v)))
 }else{
  $('slider').value=v
  $('level').textContent=v+(a.unit||'')
 }
 $('reaction').textContent=a.feedback(v)
 if(book.id==='sito'&&scene===6&&$('tip').querySelector('.instruction'))$('tip').querySelector('.instruction').textContent=v?'Il cuore è acceso su questo dispositivo. È già stato salvato?':a.hint
}
function installActivity(a){
 if(!a){
  $('actions').innerHTML=button('turn',icons['move-3d']+'Ruota il modello')
  $('turn').onclick=()=>{pause();spin=!spin;$('resetView').hidden=false;$('turn').textContent=spin?'Ferma la rotazione':'Ruota il modello'}
  return
 }
 const choose=v=>{
  pause();custom=true;manual=false
  setValue(a,v)
 }
 $('actions').innerHTML='<div class="experiment"><div id="experiment"></div><div id="reaction" role="status"></div></div>'
 if(a.options){
  a.options.forEach((name,j)=>{
   const el=document.createElement('button')
   el.textContent=name;el.onclick=()=>choose(j)
   $('experiment').append(el)
  })
 }else{
  $('experiment').innerHTML='<label class="mixrow"><span>'+a.label+'</span><input id="slider" type="range" min="'+a.min+'" max="'+a.max+'"><output id="level"></output></label>'
  $('slider').oninput=e=>choose(+e.target.value)
 }
 setValue(a,a.initial)
}

function renderScene(i){
 const changed=scene!==i
 view.setAttribute('aria-label',names[i]+'. Trascina il modello per ruotarlo.')
 scene=i;custom=false;spin=false;manual=gesture;if(photo)values[8]=.5
 else values[i]=lessons[i].action?.initial??.5
 remember(i)
 data.bits=0;data.rgb=[255,135,58]
 $('resetView').hidden=true
 $('film').dataset.scene=i
 $('film').style.setProperty('--glow',(i>=4&&i<9)?'70,146,209':'242,128,63')
 $('section').textContent=i===0?'Capitolo '+fmt(number)+'   /   '+topic[0]:'Scena '+fmt(i+1)+'   /   '+topic[i]
 $('title').innerHTML=titles[i]
 $('caption').textContent=i===0?intro:clips[i].text
 $('seq').innerHTML=fmt(i+1)+' <small>/ '+fmt(count)+'</small>'
 $('back').disabled=i===0
 $('next').innerHTML=i===last?icons['rotate-ccw']:icons['arrow-right']
 $('next').setAttribute('aria-label',i===last?'Ricomincia':'Scena successiva')
 stops.forEach((el,j)=>el.setAttribute('aria-current',String(i===j)))
 $('tip').innerHTML='';$('actions').innerHTML='';$('hint').textContent=''
 if(i===0){
  $('actions').innerHTML=button('begin',icons.play+'Inizia il viaggio','primary')+button('scrollTip',icons.mouse+'Scorri per esplorare','plain')
  $('begin').onclick=toggle
  $('scrollTip').onclick=()=>go(1,false)
 }else{
  $('tip').innerHTML=button('learn',icons['book-open']+'Spiegami meglio','read')
  $('learn').onclick=()=>learnMore(i)
  if(!photo&&i!==last)installActivity(lessons[i].action)
  if(photo&&[1,2,5,6].includes(i)){
    $('actions').innerHTML='<div class="control" id="mixer"></div>'
    if(i===2)['Rosso','Verde','Blu'].forEach((label,j)=>slider(label,j,data.rgb[j],255,['#ff7865','#81df9d','#80b9ff'][j]))
    else slider(({1:'Zoom',5:'Distanza',6:'Apertura'})[i],i,Math.round(values[i]*100))
  }
  if(photo&&i===3){
    $('actions').innerHTML='<div class="control"><div id="keys"></div><div id="result"></div></div>'
    for(let n=128;n>=1;n>>=1){
      let bit=n,b=document.createElement('button')
      b.dataset.value=n;b.innerHTML='<small>'+n+'</small><b>0</b>';b.setAttribute('aria-label','Interruttore da '+n)
      b.onclick=()=>{experiment();data.bits^=bit;updateValue()}
      $('keys').append(b)
    }
  }
  if(photo&&(i===4||i===7)){
    $('actions').innerHTML=button('turn',icons['move-3d']+'Ruota il modello')
    $('turn').onclick=()=>{pause();if(i===4){manual=false}spin=!spin;$('resetView').hidden=false;$('turn').textContent=spin?'Ferma la rotazione':'Ruota il modello'}
  }
  if(photo&&i===8){
    $('actions').innerHTML=button('send','Rispedisci il 3 '+icons['refresh-cw'],'primary')+'<span id="result"></span>'
    $('send').onclick=()=>{experiment();values[8]=1;updateValue();$('send').disabled=true}
  }
  if(i===last){
   $('actions').innerHTML=button('test',photo?'Ricostruisci il viaggio':'Prova tu','primary')+
     (following?nextChapter():button('allBooks','Tutti i capitoli'))+button('again','Ricomincia','plain')
   $('again').onclick=()=>go(0,true);$('test').onclick=challenge
   if($('allBooks'))$('allBooks').onclick=showChapters
  }
 }
 if(book.id==='algoritmi'&&i===6)$('learn').innerHTML=icons['book-open']+'Confronta quattro modi di lavorare'
 const instruction=lessons?.[i].action?.hint??(photo?['','Sposta la barra per ingrandire il sole.','Tocca una luce per spegnerla o riaccenderla.','Prova tu. Accendi il 4 e l’1 per ottenere 5.','Trascina per vedere gli strati da vicino.','Allontana il telefono e guarda come si indebolisce il segnale.','Sposta la barra per aprire il rivestimento.','Trascina per guardare dietro le macchine.','',''][i]:'')
 if(instruction)$('tip').insertAdjacentHTML('beforeend','<span class="instruction">'+instruction+'</span>')
 if(changed&&!motion.matches){
  const anim={duration:440,easing:'ease-out'}
  document.querySelector('.story').animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],anim)
  if(i>1||i===0)view.animate([{opacity:.15},{opacity:1}],anim)
 }
 document.querySelector('.story').scrollTop=0
 mediaUI();updateValue();updateBar()
}
function show(title,html){
 pause();$('heading').textContent=title;$('body').innerHTML=html;panel.showModal();panel.scrollTop=0

}
function growth(){
 const block=document.createElement('section')
 block.className='growth'
 block.innerHTML='<h3>Raddoppia le foto</h3><p>Quanti controlli servono? Sposta la barra. Per la ricerca, immaginiamo di cercare l’ultima foto in un album ordinato.</p><label>Foto nell’album <output id="quantity">8</output><input type="range" min="2" max="6" value="3" id="amount"></label>'
 const examples=[
  ['Apri la foto alla posizione che conosci','O(1)','Un solo accesso, anche quando aggiungi altre foto.'],
  ['Cerca dimezzando ogni volta','O(log n)','Se raddoppi le foto, qui fai solo un controllo in più.'],
  ['Cerca dalla prima all’ultima','O(n)','Il doppio delle foto richiede il doppio dei controlli.'],
  ['Confronta ogni foto con tutte le altre','O(n²)','Per trovare i doppioni controlli ogni coppia una volta. Con il doppio delle foto il lavoro diventa circa quattro volte tanto.']
 ]
 examples.forEach(([name,formula,desc],j)=>{
  block.insertAdjacentHTML('beforeend','<section><b>'+name+'</b><output id="sum'+j+'"></output><div class="cells"></div><small>'+desc+'</small><span class="math" hidden>'+formula+'</span></section>')
 })
 block.insertAdjacentHTML('beforeend',button('notation','Mostra le formule','ghost')+'<p id="notationText" hidden>La lettera <b>n</b> conta le foto. La O grande dà un limite a come cresce il lavoro quando le foto diventano tante. Queste formule descrivono il ritmo di crescita. Il numero preciso dei controlli lo vedi sopra. “log” richiama i dimezzamenti, mentre n² si legge “n al quadrato”, cioè n moltiplicato per sé stesso.</p>')
 $('body').append(block)
 $('notation').onclick=()=>{
  const hide=!$('notationText').hidden
  $('notationText').hidden=hide
  block.querySelectorAll('.math').forEach(el=>el.hidden=hide)
  $('notation').textContent=hide?'Mostra le formule':'Nascondi le formule'
  if(!hide)$('notationText').scrollIntoView({block:'nearest'})
 }
 const render=()=>{
  const j=+$('amount').value,n=2**j
  $('quantity').textContent=n
  block.querySelectorAll('.cells').forEach((el,k)=>{
   const v=[1,j+1,n,n*(n-1)/2][k]
   $('sum'+k).textContent=v.toLocaleString('it-IT')
   el.innerHTML='<i></i>'.repeat(v)
  })
 }
 $('amount').oninput=render;render()
}
function learnMore(i){
 let text=explanations[i]
 const compare=book.id==='algoritmi'&&i===6
 if(compare)text='Ogni puntino qui sotto rappresenta un controllo. Cambia la quantità di foto e confronta i quattro lavori.'
 show(names[i],'<p>'+text+'</p>')
 if(compare)growth()
 const sources=[]
 if(book.id==='percorsi'&&i===9)sources.push(['I sette livelli del modello OSI','https://www.cloudflare.com/it-it/learning/ddos/glossary/open-systems-interconnection-model-osi/'])
 if(book.id==='difesa'){
  if(i<3)sources.push(['FTC · Come riconoscere una truffa','https://consumer.ftc.gov/articles/how-avoid-scam'])
  else if(i===3)sources.push(['FTC · Proteggere l’accesso','https://consumer.ftc.gov/articles/use-two-factor-authentication-protect-your-accounts'])
  else sources.push(['Cloudflare · Proteggere un sito dal sovraccarico','https://www.cloudflare.com/learning/ddos/how-to-prevent-ddos-attacks/'])
 }
 for(const [name,href] of sources)$('body').insertAdjacentHTML('beforeend','<p class="aux"><a target="_blank" rel="noopener" href="'+href+'">'+name+' ↗</a></p>')
 $('body').insertAdjacentHTML('beforeend',button('resume','Torna alla scena','ghost'))
 $('resume').onclick=()=>panel.close()
}

function index(){
 show('Le scene del capitolo '+fmt(number),names.map((name,i)=>'<button data-scene="'+i+'" class="routeStep '+(scene===i?'here':'')+'"><small>'+fmt(i+1)+'</small>'+name+icons['arrow-up-right']+'</button>').join('')+'<span class="aux">Scegli una scena e trascina il modello per guardarlo da un altro lato. Premi ▶ per ascoltare il racconto.</span><span class="aux"><a href="audio/CREDITI.txt" target="_blank">Voce italiana sintetica</a> · <a href="classico/" target="_blank">Packet Rush, versione precedente</a></span>')
 $('body').querySelectorAll('button').forEach(b=>b.onclick=()=>{panel.close();go(+b.dataset.scene,false)})
}
function challenge(){
 let order=episode?.challenge.steps??[['Telefono','Dividi la foto in pacchetti.'],['Router','Ricevi i dati via radio e inoltrali.'],['Fibra','Porta i segnali luminosi verso il servizio di chat.'],['Server','Inoltra i dati a Giulia.'],['Giulia','Ricomponi le parti e accendi i pixel.']]
 const title=episode?.challenge.title??'Porta la foto a Giulia'
 const prompt=episode?.challenge.prompt??'Ripercorri la strada del nostro esempio. Tocca in ordine le cinque tappe, partendo dal tuo telefono.'
 show(title,'<p>'+prompt+'</p><div id="trail"></div><div id="testControls"></div><p id="out" class="answer" aria-live="polite"></p>')
 let next=0
 for(let j of [3,0,2,4,1].filter(j=>j<order.length)){
  const el=document.createElement('button');el.className='stepOption';el.textContent=order[j][0]
  el.onclick=()=>{
   if(j!==next){$('out').textContent='Prova prima con «'+order[next][0]+'». '+order[next][1];return}
   el.disabled=true;el.textContent=(j+1)+' · '+order[j][0];$('out').textContent=order[j][1];next++
   const tag=document.createElement('span')
   tag.textContent=el.textContent;$('trail').append(tag)
   if(next===order.length){
    remember(last,true)
    if(photo)$('out').textContent='Consegnata! Hai seguito tutti i passaggi. Sul telefono di Giulia si accendono i colori della tua foto.'
    $('body').insertAdjacentHTML('beforeend','<div class="conclude">'+(following?nextChapter():button('allBooks','Tutti i capitoli'))+button('againTest','Rivedi dall’inizio','plain')+'</div>')
    if($('allBooks'))$('allBooks').onclick=()=>{panel.close();showChapters()}
    $('againTest').onclick=()=>{panel.close();go(0,true)}
   }
  }
  $('testControls').append(el)
 }
}
function tick(now){
 requestAnimationFrame(tick)
 if(document.hidden)return
 if(playing&&!gesture&&(silent||voice.readyState>=1)){
  let f=silent?base+(now-playingFrom)/1000/clips[scene].duration:voice.currentTime/clips[scene].duration
  if(voice.ended||f>=1){
   if(scene===last){pause();finish=true;position=count-.0001;syncScroll()}
   else go(scene+1,true)
  }else if(Number.isFinite(f)){position=scene+clamp(f);syncScroll()}
  updateBar()
 }
 if(!engine||now-lastFrame<1000/(playing||gesture||drag||spin?55:30))return
 lastFrame=now
 let t=position-scene
 if(!manual&&!playing&&scene)t=(!photo||scene===8) ? .98 : scene===1 ? .93 : scene===3 ? .5 : .82
 if(!photo){
  const a=lessons[scene].action
  const val=a?.auto&&!custom&&manual?a.auto(clamp(t)):a?.initial
  if(!custom&&a&&val!==values[scene])setValue(a,val)
 }else if(scene===2&&!custom&&manual){
   const lights=[255,135,58].map((level,i)=>Math.round(level*clamp((t-.05-.12*i)*9)))
   if(lights.some((level,i)=>level!==data.rgb[i])){
    data.rgb=lights
    $('mixer').querySelectorAll('input').forEach((el,j)=>{el.value=lights[j];el.nextElementSibling.textContent=lights[j]})
   }
 }
 if(photo&&scene===3&&!custom){let b=t<.84?0:t<.915?4:5;if(data.bits!==b){data.bits=b;updateValue()}}
 if(photo&&scene===8&&!custom){
  let v=t>=.73&&(playing||manual)?1:.5
  if(values[8]!==v){values[8]=v;updateValue();$('send').disabled=v===1}
 }
 if(spin)engine.rotate(.0055,0)
 engine.draw(scene,clamp(t),values[scene],motion.matches?0:now*.001,data)
}
$('home').onclick=()=>go(0,false);$('index').onclick=index
$('play').onclick=toggle;$('back').onclick=()=>go(scene-1);$('next').onclick=()=>go((scene+1)%count)
$('sound').onclick=()=>{muted=!muted;voice.muted=muted;mediaUI()}
$('close').onclick=()=>panel.close()
$('back').innerHTML=icons['arrow-left'];$('close').innerHTML=icons.x;$('index').innerHTML=icons.layers+'Scene'
$('resetView').innerHTML=icons['rotate-ccw'];$('resetView').onclick=()=>{engine?.reset();spin=false;$('resetView').hidden=true;if($('turn'))$('turn').innerHTML=icons['move-3d']+'Ruota il modello'}
for(let i=0;i<count;i++){
 const b=document.createElement('button');b.title=fmt(i+1)+' · '+names[i];b.className='stop';b.innerHTML='<i></i>';b.setAttribute('aria-label',b.title);b.onclick=()=>go(i);$('rail').append(b);stops.push(b)
}
let moved=false
view.onpointerdown=e=>{moved=false;drag=[e.clientX,e.clientY];view.setPointerCapture(e.pointerId)}
view.onpointermove=e=>{if(!drag||!engine)return
 let dx=e.clientX-drag[0],dy=e.clientY-drag[1]
 if(Math.abs(dx)+Math.abs(dy)<2)return
 if(spin&&$('turn'))$('turn').innerHTML=icons['move-3d']+'Ruota il modello'
 moved=true;spin=false;engine.rotate(dx*.009,dy*.007);drag=[e.clientX,e.clientY];$('resetView').hidden=false
}
view.onpointercancel=()=>drag=null
view.onpointerup=e=>{
 drag=null
 if(moved||!engine)return
 let r=view.getBoundingClientRect()
 const x=(e.clientX-r.left)/r.width*2-1,y=1-(e.clientY-r.top)/r.height*2
 if(scene===0){if(Math.abs(x)<.55&&Math.abs(y)<.83)toggle();return}
 if(!photo){
  const a=lessons[scene].action
  if(!a)return
  const v=engine.pick(x,y)?.choice
  if(!Number.isInteger(v))return
  if(book.id==='sito'&&scene===6&&v===0){
   const repaired=values[scene]===1
   $('experiment').children[repaired?1:0].click()
   $('reaction').textContent=repaired?'Ora il tocco funziona. Il cuore è acceso.':'Il tocco non basta. Tocca la scheda JS per riparare.'
  }else if(a.options)$('experiment').children[v]?.click()
  else if($('slider')){
   $('slider').value=v
   $('slider').dispatchEvent(new Event('input'))
  }
  return
 }
 if(scene!==2&&scene!==3)return
 let target=engine.pick(x,y)
 if(target?.bit&&scene===3)$('keys').querySelector('[data-value="'+target.bit+'"]').click()
 else if(scene===2&&Number.isInteger(target?.channel)){
  const input=$('mixer').querySelectorAll('input')[target.channel]
  input.value=+input.value?0:255;input.dispatchEvent(new Event('input'))
 }
}
document.addEventListener('keydown',e=>{
 if(panel.open||e.target.matches('input,textarea')||e.metaKey||e.ctrlKey||e.altKey)return
 if(e.key==='ArrowRight')go(Math.min(last,scene+1))
 else if(e.key==='ArrowLeft')go(Math.max(0,scene-1))
 else if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();toggle()}
})
history.scrollRestoration='manual'
window.addEventListener('scroll',scrub,{passive:true})
window.addEventListener('resize',syncScroll)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
$('books').innerHTML=icons['book-open']+'Capitoli'
$('books').onclick=showChapters
go(startScene,false);requestAnimationFrame(tick)
try{
 engine=await studio(view)
 if(photo){
  const [{makePhone},{makeNetwork},{makeMicro}]=await Promise.all([import('./phone.js'),import('./network.js'),import('./micro.js')])
  engine.attach(makePhone,[0,1,4,9]);engine.attach(makeNetwork,[5,6,7,8]);engine.attach(makeMicro,[2,3])
 }else engine.attach(episode.makeChapter,clips.map((_,i)=>i))
 $('film').dataset.ready='true'
}catch(e){console.error(e);toast('La scena 3D non si è caricata. Prova a riaprire la pagina.')}

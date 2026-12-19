import {studio} from './studio.js'
import {icons} from './lib/icons.js'
import {makePhone} from './phone.js'
import {makeNetwork} from './network.js'
const $=key=>document.getElementById(key),voice=$('voice'),panel=$('panel'),view=$('view')
const clips=await fetch('voice.json').then(r=>r.json())
const names=['Il viaggio di una foto','Dentro il tramonto','Tre luci, un colore','Come si scrive un numero','Dentro il telefono','Il primo salto','Nel filo di vetro','Una tappa nel viaggio','Il pezzo mancante','La foto di Giulia']
const topic=['Documentario interattivo','Lo schermo','I colori','I segnali elettrici','La memoria','Il Wi-Fi','La fibra ottica','Il server','La consegna','L’arrivo']
const titles=['Il viaggio di<br><em>una foto</em>','Dentro il <em>tramonto</em>','Tre luci, <em>un colore</em>','Come si scrive <em>il cinque?</em>','Dentro il <em>telefono</em>','Il primo <em>salto</em>','Nel filo <em>di vetro</em>','Una tappa <em>nel viaggio</em>','Il pezzo <em>mancante</em>','La foto <em>di Giulia</em>']
const explanations=[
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
let data={rgb:[255,135,58],bits:0},values=[.5,.5,.5,.5,.5,.5,.5,.5,.5,.5]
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
 if($('begin'))$('begin').innerHTML=(playing?icons.pause:icons.play)+(playing?'Pausa':position>.005?'Riprendi il viaggio':'Inizia il viaggio')
}
const audioSrc=clips.map((_,i)=>'audio/'+fmt(i)+'.mp3')
audioSrc.forEach(async(url,i)=>{
 try{
  const response=await fetch(url)
  if(response.ok)audioSrc[i]=URL.createObjectURL(await response.blob())
 }catch{}
})
function prepare(i){
 if(loaded===i)return
 voice.pause();voice.src=audioSrc[i];loaded=i;voice.load()
}
function run(){
 if(finish){go(0,false);finish=false}
 if(custom){custom=false;manual=false;if(scene===8){values[8]=.5;$('send').disabled=false;updateValue()}}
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
 if(i<0||i>9)return
 clearTimeout(scrollTimer);voice.pause();playing=false;gesture=false;finish=false;manual=false
 position=i;syncScroll();renderScene(i);mediaUI()
 if(play)run()
}
function syncScroll(){
 goalScroll=Math.round(position*len()/10)
 if(Math.abs(scrollY-goalScroll)>.8)scrollTo(0,goalScroll)
}
function scrub(){
 if(panel.open||Math.abs(scrollY-goalScroll)<1)return
 goalScroll=scrollY
 if(!gesture)voice.pause()
 gesture=true;manual=true;custom=false;finish=false
 position=clamp(scrollY/len()*10,0,9.9999)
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
function renderScene(i){
 const changed=scene!==i
 view.setAttribute('aria-label',names[i]+'. Trascina il modello per ruotarlo.')
 scene=i;custom=false;spin=false;manual=gesture;values[8]=.5;data.bits=0;data.rgb=[255,135,58]
 $('resetView').hidden=true
 $('film').dataset.scene=i
 $('film').style.setProperty('--glow',(i>=4&&i<9)?'70,146,209':'242,128,63')
 $('section').textContent=i===0?'Capitolo 01   /   '+topic[0]:'Scena '+fmt(i+1)+'   /   '+topic[i]
 $('title').innerHTML=titles[i]
 $('caption').textContent=i===0?'Cosa succede tra il momento in cui premi “Invia” e quello in cui la foto arriva a destinazione?':clips[i].text
 $('seq').innerHTML=fmt(i+1)+' <small>/ 10</small>'
 $('back').disabled=i===0
 $('next').innerHTML=i===9?icons['rotate-ccw']:icons['arrow-right']
 $('next').setAttribute('aria-label',i===9?'Ricomincia':'Scena successiva')
 stops.forEach((el,j)=>el.setAttribute('aria-current',String(i===j)))
 $('tip').innerHTML='';$('actions').innerHTML='';$('hint').textContent=''
 if(i===0){
  $('actions').innerHTML=button('begin',icons.play+'Inizia il viaggio','primary')+button('scrollTip',icons.mouse+'Scorri per esplorare','plain')
  $('begin').onclick=toggle
  $('scrollTip').onclick=()=>go(1,false)
 }else{
  $('tip').innerHTML=button('learn',icons['book-open']+'Spiegami meglio','read')
  $('learn').onclick=()=>show(names[i],'<p>'+explanations[i]+'</p>'+button('resume','Torna alla scena','ghost'))
  if([1,2,5,6].includes(i)){
    $('actions').innerHTML='<div class="control" id="mixer"></div>'
    if(i===2)['Rosso','Verde','Blu'].forEach((label,j)=>slider(label,j,data.rgb[j],255,['#ff7865','#81df9d','#80b9ff'][j]))
    else slider(({1:'Zoom',5:'Distanza',6:'Apertura'})[i],i,Math.round(values[i]*100))
  }
  if(i===3){
    $('actions').innerHTML='<div class="control"><div id="keys"></div><div id="result"></div></div>'
    for(let n=128;n>=1;n>>=1){
      let bit=n,b=document.createElement('button')
      b.dataset.value=n;b.innerHTML='<small>'+n+'</small><b>0</b>';b.setAttribute('aria-label','Interruttore da '+n)
      b.onclick=()=>{experiment();data.bits^=bit;updateValue()}
      $('keys').append(b)
    }
  }
  if(i===4||i===7){
    $('actions').innerHTML=button('turn',icons['move-3d']+'Ruota il modello')
    $('turn').onclick=()=>{pause();if(i===4){manual=false}spin=!spin;$('resetView').hidden=false;$('turn').textContent=spin?'Ferma la rotazione':'Ruota il modello'}
  }
  if(i===8){
    $('actions').innerHTML=button('send','Rispedisci il 3 '+icons['refresh-cw'],'primary')+'<span id="result"></span>'
    $('send').onclick=()=>{experiment();values[8]=1;updateValue();$('send').disabled=true}
  }
  if(i===9){
   $('actions').innerHTML=button('test','Ricostruisci il viaggio','primary')+button('again','Ricomincia')
   $('again').onclick=()=>go(0,true);$('test').onclick=challenge
  }
 }
 const instruction=['','Sposta la barra per ingrandire il sole.','Tocca una luce per spegnerla o riaccenderla.','Prova tu. Accendi il 4 e l’1 per ottenere 5.','Trascina per vedere gli strati da vicino.','Allontana il telefono e guarda come si indebolisce il segnale.','Sposta la barra per aprire il rivestimento.','Trascina per guardare dietro le macchine.','',''][i]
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
 if($('resume'))$('resume').onclick=()=>panel.close()
}
function index(){
 show('Le dieci scene',names.map((name,i)=>'<button data-scene="'+i+'" class="routeStep '+(scene===i?'here':'')+'"><small>'+fmt(i+1)+'</small>'+name+icons['arrow-up-right']+'</button>').join('')+'<span class="aux">Scegli una scena e trascina il modello per guardarlo da un altro lato. Premi ▶ per ascoltare il racconto.</span><span class="aux"><a href="audio/CREDITI.txt" target="_blank">Voce italiana sintetica</a> · <a href="classico/" target="_blank">Packet Rush, versione precedente</a></span>')
 $('body').querySelectorAll('button').forEach(b=>b.onclick=()=>{panel.close();go(+b.dataset.scene,false)})
}
function challenge(){
 let order=[['Telefono','Dividi la foto in pacchetti.'],['Router','Ricevi i dati via radio e inoltrali.'],['Fibra','Porta i segnali luminosi verso il servizio di chat.'],['Server','Inoltra i dati a Giulia.'],['Giulia','Ricomponi le parti e accendi i pixel.']]
 show('Porta la foto a Giulia','<p>Ripercorri la strada del nostro esempio. Tocca in ordine le cinque tappe, partendo dal tuo telefono.</p><div id="testControls"></div><p id="out" class="answer" aria-live="polite"></p>')
 let next=0
 for(let j of [3,0,2,4,1]){
  const el=document.createElement('button');el.className='stepOption';el.textContent=order[j][0]
  el.onclick=()=>{
   if(j!==next){$('out').textContent='Prima manca un passaggio. '+order[next][1];return}
   el.disabled=true;el.textContent=(j+1)+' · '+order[j][0];$('out').textContent=order[j][1];next++
   if(next===5){
    $('out').textContent='Consegnata! Hai seguito tutti i passaggi. Sul telefono di Giulia si accendono i colori della tua foto.'
    $('body').insertAdjacentHTML('beforeend',button('againTest','Rivedi dall’inizio','primary'))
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
   if(scene===9){pause();finish=true;position=9.9999;syncScroll()}
   else go(scene+1,true)
  }else if(Number.isFinite(f)){position=scene+clamp(f);syncScroll()}
  updateBar()
 }
 if(!engine||now-lastFrame<1000/(playing||gesture||drag||spin?55:30))return
 lastFrame=now
 let t=position-scene
 if(!manual&&!playing&&scene)t=scene===8?.98:scene===1?.93:scene===3?.5:.82
 if(scene===2&&!custom&&manual){
   const lights=[255,135,58].map((level,i)=>Math.round(level*clamp((t-.05-.12*i)*9)))
   if(lights.some((level,i)=>level!==data.rgb[i])){
    data.rgb=lights
    $('mixer').querySelectorAll('input').forEach((el,j)=>{el.value=lights[j];el.nextElementSibling.textContent=lights[j]})
   }
 }
 if(scene===3&&!custom){let b=t<.84?0:t<.915?4:5;if(data.bits!==b){data.bits=b;updateValue()}}
 if(scene===8&&!custom){
  let v=t>=.73&&(playing||manual)?1:.5
  if(values[8]!==v){values[8]=v;updateValue();$('send').disabled=v===1}
 }
 if(spin)engine.rotate(.0055,0)
 engine.draw(scene,clamp(t),values[scene],motion.matches?0:now*.001,data)
}
$('home').onclick=()=>go(0,false);$('index').onclick=index
$('play').onclick=toggle;$('back').onclick=()=>go(scene-1);$('next').onclick=()=>go((scene+1)%10)
$('sound').onclick=()=>{muted=!muted;voice.muted=muted;mediaUI()}
$('close').onclick=()=>panel.close()
$('back').innerHTML=icons['arrow-left'];$('close').innerHTML=icons.x;$('index').innerHTML=icons.layers+'Scene'
$('resetView').innerHTML=icons['rotate-ccw'];$('resetView').onclick=()=>{engine?.reset();spin=false;$('resetView').hidden=true;if($('turn'))$('turn').innerHTML=icons['move-3d']+'Ruota il modello'}
for(let i=0;i<10;i++){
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
 if(e.key==='ArrowRight')go(Math.min(9,scene+1))
 else if(e.key==='ArrowLeft')go(Math.max(0,scene-1))
 else if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();toggle()}
})
history.scrollRestoration='manual'
window.addEventListener('scroll',scrub,{passive:true})
window.addEventListener('resize',syncScroll)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
go(0,false);requestAnimationFrame(tick)
try{
 engine=await studio(view)
 engine.attach(makePhone,[0,1,4,9]);engine.attach(makeNetwork,[5,6,7,8])
 const {makeMicro}=await import('./micro.js');engine.attach(makeMicro,[2,3])
}catch(e){console.error(e);toast('La scena 3D non si è caricata. Prova a riaprire la pagina.')}

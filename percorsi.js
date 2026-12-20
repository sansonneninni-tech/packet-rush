const levels=[
 ['Fisico','Come attraversa il cavo?','Il video viaggia come segnali elettrici, oppure come luce nella fibra.'],
 ['Collegamento','Chi lo riceve qui vicino?','Consegna un blocco di dati alla prossima macchina sulla stessa rete.'],
 ['Rete','Dove deve arrivare?','Usa un indirizzo per instradare i dati verso la rete della sala.'],
 ['Trasporto','A quale programma va?','Porta i dati al programma giusto. Può anche recuperare i pezzi persi.'],
 ['Sessione','A che punto siamo?','Gestisce il dialogo tra le due parti, da quando inizia a quando si chiude.'],
 ['Presentazione','Che formato usiamo?','Fa in modo che le due parti interpretino i dati nello stesso modo.'],
 ['Applicazione','Che cosa vuoi fare?','Fornisce le regole per chiedere il filmato e riceverlo.']
]
export const scenes = [
  {
    name:'La strada più veloce', title:'La strada<br> <em>più veloce</em>', topic:'Quattro studi video',
    intro:'Giulia aspetta l’ultima scena del tuo video. Conviene mandarla per la strada diretta o fare una tappa in più?',
    text:'Hai appena finito di montare la scena del tramonto. Giulia ti aspetta in sala proiezioni. Per mandarle il video hai due strade. Scommettiamo che quella diretta arriva seconda?',
    detail:'Immagina quattro studi video che condividono una rete privata. Seguiremo un pezzetto del filmato, come se potessimo rallentare il tempo e vederlo correre nei cavi. Per capire quanto ci mette a passare da uno studio all’altro useremo tempi di fantasia.'
  },
  {
    name:'Da uno schermo all’altro', title:'Da uno schermo <em>all’altro</em>', topic:'La rete',
    text:'Colleghiamo i due computer con un cavo. Adesso possono scambiarsi dati. Ecco una rete. Il puntino luminoso rappresenta un pacchetto, un pezzetto del tuo video in viaggio.',
    detail:'Prima di spedire il filmato, il computer divide i dati in tanti piccoli pezzi. Ciascuno viaggia con le indicazioni per la consegna. Per vederlo sul secondo schermo servono tutti i dati necessari. Qui seguiamo solo l’ultimo pacchetto. I computer sono già configurati e il cavo è l’unico collegamento.',
    action:{options:['Stacca il cavo','Collega'],initial:1,auto:t=>+(t>.21),
      hint:'Stacca il cavo e prova a far ripartire l’invio.',
      feedback:v=>v?'Cavo collegato. Il pacchetto può passare.':'Nessun collegamento. L’invio è fermo.'}
  },
  {
    name:'Quattro studi', title:'Quattro <em>studi</em>', topic:'La forma della rete',
    text:'Aggiungiamo lo studio audio e quello del colore. Possiamo mettere i quattro studi in fila oppure chiudere il giro con un cavo. Il modo in cui sono collegati si chiama topologia.',
    detail:'In ogni studio c’è un apparecchio che può passare un pacchetto allo studio vicino. Con tre cavi facciamo una catena. Le due estremità hanno un solo vicino ciascuna. Se colleghiamo anche le estremità, ogni studio ha due vicini e la rete forma un anello. Conta chi è collegato a chi, anche se sposti le scrivanie.',
    action:{options:['In fila','Ad anello'],initial:1,auto:t=>+(t>.53),
      hint:'Cambia la forma della rete. Conta i cavi.',
      feedback:v=>v?'4 cavi. Ogni studio ha due vicini.':'3 cavi. Alle estremità c’è un solo vicino.'}
  },
  {
    name:'Una mappa e una freccia', title:'Segui la <em>freccia</em>', topic:'Il grafo',
    text:'Facciamo una mappa. Ogni punto è uno studio, ogni linea un collegamento. Questa mappa si chiama grafo. Qui la freccia permette di inviare il video solo verso la sala.',
    detail:'Un punto della mappa si chiama nodo. La linea che unisce due nodi si chiama arco. Ingrandiamo un solo tratto, dal montaggio alla sala. Immagina un servizio configurato per mandare il video in una sola direzione. La freccia descrive questo vincolo. Lo stesso cavo potrebbe anche trasportare altri dati nel senso opposto.',
    action:{options:['Verso la sala','Al contrario'],initial:0,
      hint:'Prova il ritorno lungo la stessa freccia.',
      feedback:v=>v?'Fermo. La freccia punta dall’altra parte.':'Dal montaggio alla sala si passa.'}
  },
  {
    name:'Il tempo di viaggio', title:'Quanto <em>ci mette?</em>', topic:'La latenza',
    text:'Facciamo partire il cronometro. Il pacchetto arriva dopo dodici millesimi di secondo. Sono dodici millisecondi. Il tempo che passa dalla partenza all’arrivo si chiama latenza.',
    detail:'Un secondo contiene mille millisecondi, abbreviati in ms. Qui misuriamo un solo viaggio, senza aspettare una risposta. La latenza comprende anche le attese lungo il percorso. Per sapere quanto servirà a trasferire tutto il filmato devi conoscere anche la dimensione del file e quanti dati puoi spedire ogni secondo.',
    action:{label:'Tempo',min:4,max:20,initial:12,unit:' ms',
      hint:'Aumenta il tempo e osserva la corsa al rallentatore.',
      feedback:v=>v===12?'12 ms per arrivare in sala.':v<12?(12-v)+' ms in meno rispetto alla prima corsa.':(v-12)+' ms in più rispetto alla prima corsa.'}
  },
  {
    name:'La sfida dei due percorsi', title:'Vince la <em>deviazione</em>', topic:'Il percorso minimo',
    text:'La strada diretta richiede dodici millisecondi. Passando dallo studio audio ne bastano tre per arrivare lì e quattro per proseguire. Sette in tutto. Il percorso col tempo più basso è il percorso minimo.',
    detail:'I numeri vicino alle linee sono i tempi dei singoli tratti in millisecondi. Segui una strada fino alla sala e somma i tempi. Ripeti il conto per l’altra strada. Qui vince il totale più piccolo. Su una rete reale gli apparecchi possono scegliere anche in base a regole diverse dal tempo.',
    action:{options:['Diretta','Via audio'],initial:1,auto:t=>+(t>.31),
      hint:'Manda il pacchetto sulle due strade e confronta i tempi.',
      feedback:v=>v?'3 + 4 = 7 ms. Risparmi 5 ms.':'12 ms per un solo tratto.'}
  },
  {
    name:'Il cavo guasto', title:'Si rompe <em>un cavo</em>', topic:'Il guasto',
    text:'Torniamo ai quattro studi in fila. Il cavo tra audio e colore si rompe. La rete si divide in due. Il video può raggiungere lo studio audio, ma lì si ferma.',
    detail:'Partiamo dal montaggio e proviamo a raggiungere la sala passando prima per l’audio e poi per il colore. Quando manca il collegamento centrale, montaggio e audio possono ancora comunicare tra loro. Anche colore e sala restano collegati. Per attraversare la frattura serve un’altra via.',
    action:{options:['Rompi','Ripara'],initial:0,auto:t=>+(t<.42),
      hint:'Ripara il tratto interrotto e segui il pacchetto.',
      feedback:v=>v?'Via libera fino alla sala.':'Invio fermo allo studio audio.'}
  },
  {
    name:'Una strada di riserva', title:'Il giro <em>di riserva</em>', topic:'La ridondanza',
    text:'Lasciamo il guasto e chiudiamo l’anello. Ora puoi raggiungere la sala dall’altra parte. Avere una strada di riserva per continuare a lavorare si chiama ridondanza.',
    detail:'Il quarto cavo collega direttamente montaggio e sala. Puoi arrivare perfino al colore passando dalla sala, anche se il tratto tra audio e colore resta interrotto. Nella nostra rete gli apparecchi sono configurati per cambiare percorso quando rilevano un guasto. In pratica questo passaggio può richiedere tempo.',
    action:{options:['Togli la riserva','Chiudi il giro'],initial:1,auto:t=>+(t>.33),
      hint:'Togli e rimetti il quarto cavo senza riparare il guasto.',
      feedback:v=>v?'Si arriva in sala anche con il guasto.':'Il guasto divide ancora la rete.'}
  },
  {
    name:'La coda dei video', title:'Tutti <em>in coda</em>', topic:'La congestione',
    text:'Anche gli altri studi stanno spedendo video. Arrivano sei pacchetti insieme e una linea ne lascia passare tre al secondo. Gli altri aspettano. Questa coda è un effetto della congestione.',
    detail:'Immagina due uscite uguali, ciascuna capace di spedire tre pacchetti in un secondo. Nel nostro esempio ogni pacchetto ha la stessa dimensione. Se usi una sola uscita servono due secondi per spedirli tutti. Distribuendo i sei pacchetti in parti uguali sulle due linee puoi finire in un secondo.',
    action:{options:['Una linea','Due linee'],initial:0,
      hint:'Apri la seconda linea. Quanti restano dopo un secondo?',
      feedback:v=>v?'3 + 3 spediti. Nessuno in attesa.':'3 spediti. Altri 3 aspettano.'}
  },
  {
    name:'I sette livelli della rete',title:'Un video, <em>sette compiti</em>',topic:'Il modello della rete',
    text:'Prima di arrivare in sala, segui il video da vicino. In basso ci sono i segnali nel cavo. In alto, il programma che chiede il video. Gli altri livelli aiutano a farli comunicare.',
    detail:'Si chiama modello ISO/OSI. È un modo per dividere la comunicazione in sette compiti. Immagina di spedire il filmato. Parti dall’alto, scendi fino ai segnali, poi sul computer di Giulia risali verso il programma che li usa. I ripiani sono un disegno per ragionarci. Su Internet uno stesso programma può svolgere il lavoro di più livelli.',
    action:{label:'Livello',min:1,max:7,initial:1,auto:t=>t<.39?1:t<.74?7:4,
     hint:'Tocca un ripiano o sposta la barra per esplorare i livelli.',feedback:v=>levels[v-1][1]+' '+levels[v-1][2]}
  },
  {
    name:'L’indirizzo della sala', title:'La sala <em>giusta</em>', topic:'L’indirizzo IP',
    text:'Come riconosciamo il computer della sala? Ha un indirizzo fatto di numeri, chiamato indirizzo IP. Ogni pacchetto porta quello di destinazione. E finalmente Giulia può vedere il tuo tramonto.',
    detail:'Il computer della sala ha l’indirizzo 192.0.2.40 nella nostra rete. Questo tipo di indirizzo si chiama IPv4. Un apparecchio chiamato router legge la destinazione e decide dove inoltrare il pacchetto. Il percorso può cambiare anche se la destinazione rimane la stessa. Quando arrivano tutti i pezzi, il computer può ricostruire il video.'
  }
]
export const challenge={
  title:'Proiezione tra un minuto',
  prompt:'La via diretta è guasta. Tocca in ordine le quattro azioni per far arrivare il video in sala passando dallo studio audio.',
  steps:[
    ['Leggi la destinazione','192.0.2.40 è il computer della sala.'],
    ['Escludi il cavo rotto','Resta la strada che passa dallo studio audio.'],
    ['Invia allo studio audio','Primo tratto percorso in 3 millisecondi.'],
    ['Prosegui verso la sala','Altri 4 millisecondi. In totale 7. Buona proiezione!']
  ]
}

export function makeChapter(T,photo,Rounded) {
  const root=new T.Group(), pi=Math.PI, smooth=T.MathUtils.smoothstep
  const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
  function put(parent,obj,x=0,y=0,z=0) {
    parent.add(obj)
    obj.position.set(x,y,z)
    return obj
  }
  const group=(p,...xyz)=>put(p,new T.Group(),...xyz)
  const mesh=(p,g,m,...xyz)=>put(p,new T.Mesh(g,m),...xyz)
  const metal=(color,metalness=.6,roughness=.29)=>new T.MeshStandardMaterial({color,metalness,roughness})
  const lit=(color,options={})=>new T.MeshBasicMaterial({color,...options})
  const ink=metal(0x080c13,.24), carbon=metal(0x202c3b), silver=metal(0xa6b6c8,.83)
  const copper=metal(0xbe612b,.71), blue=metal(0x137a9c,.37)
  const gold=lit(0xffad6b), ice=lit(0x74eeff), white=lit(0xfff8ea), red=lit(0xff6448)
  const box=(p,m,w,h,d,r,...xyz)=>mesh(p,r?new Rounded(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,...xyz)
  const disc=(p,m,r,d,...xyz)=>{
    const o=mesh(p,new T.CylinderGeometry(r,r,d,48),m,...xyz)
    o.rotation.x=pi/2
    return o
  }
  function batch(p,m,w,h,d,n,place) {
    const obj=put(p,new T.InstancedMesh(new T.BoxGeometry(w,h,d),m,n))
    for (let i=0;i<n;i++) {
      const o=new T.Object3D()
      place(o,i)
      o.updateMatrix()
      obj.setMatrixAt(i,o.matrix)
    }
  }
  function texture(w,h,paint) {
    const c=document.createElement('canvas')
    c.width=w;c.height=h
    paint(c.getContext('2d'),w,h)
    const map=new T.CanvasTexture(c)
    map.colorSpace=T.SRGBColorSpace
    return map
  }
  const glowMap=texture(128,128,c=>{
    const f=c.createRadialGradient(64,64,0,64,64,64)
    for (const [t,a] of [[0,1],[.14,.6],[.42,.15],[1,0]])f.addColorStop(t,'rgba(255,255,255,'+a+')')
    c.fillStyle=f;c.fillRect(0,0,128,128)
  })
  function halo(p,m,size,...xyz) {
    const s=put(p,new T.Sprite(new T.SpriteMaterial({color:m.color,map:glowMap,blending:T.AdditiveBlending,depthWrite:false})),...xyz)
    s.scale.setScalar(size)
    return s
  }
  const tags=new Map()
  function label(p,text,h,color,...xyz) {
    const key=text+color
    if(!tags.has(key)) {
      const w=Math.ceil(102+text.length*46)
      const map=texture(w,118,c=>{
        c.beginPath();c.roundRect(2,2,w-4,114,42)
        c.fillStyle='#080d17';c.fill()
        c.strokeStyle=color;c.lineWidth=3;c.stroke()
        c.font='bold 78px Arial';c.fillStyle=color;c.textAlign='center'
        c.fillText(text,w/2,85,w-44)
      })
      tags.set(key,new T.SpriteMaterial({map,depthTest:false,depthWrite:false}))
    }
    const s=put(p,new T.Sprite(tags.get(key)),...xyz)
    s.renderOrder=10
    s.scale.set(h*s.material.map.image.width/118,h,1)
    return s
  }
  const warm='#ffbf89', cold='#98f5ff', ivory='#fff4e6'
  const picture=lit(0xffffff,{map:photo})
  const edit=lit(0xffffff,{map:texture(960,580,c=>{
    c.fillStyle='#121821';c.fillRect(0,0,960,580)
    c.drawImage(photo.image,0,245,1122,657,0,0,736,430)
    for(let i=0;i<3;i++) {
      const x=848,y=73+i*142
      const ring=c.createConicGradient(0,x,y)
      for(let j=0;j<=6;j++)ring.addColorStop(j/6,'hsl('+j*60+',82%,60%)')
      c.strokeStyle=ring;c.lineWidth=12;c.beginPath();c.arc(x,y,54,0,2*pi);c.stroke()
      c.fillStyle='#d5ebff';c.fillRect(x-4,y-4,8,8)
    }
    for(let i=0;i<30;i++) {
      c.fillStyle='#939eaa';c.fillRect(i*32,439,2,i%5?7:13)
      c.fillStyle=['#486793','#5d93cc','#a1b9dd'][i%3]
      c.fillRect(i*32,466,30,37)
      c.fillStyle='#47bdb1';c.fillRect(i*32,510,30,52)
    }
    for(let i=0;i<480;i++){
      const a=20*Math.abs(Math.sin(i*28)*Math.cos(i*.088))
      c.fillStyle='#cfffe9';c.fillRect(i*2,536-a,1,2*a)
    }
    c.fillStyle='#ff9069';c.fillRect(615,433,5,147)
  })})
  const film=lit(0xffffff,{map:texture(960,580,c=>c.drawImage(photo.image,0,245,1122,678,0,0,960,580))})
  function desk(p,x,y,z,angle) {
    const g=group(p,x,y,z)
    g.rotation.set(.27,angle,0)
    box(g,carbon,2.52,.23,1.34,.1)
    box(g,silver,2.48,.06,1.3,.03,0,.112)
    box(g,ink,2.43,.04,1.26,.02,0,.14)
    box(g,ice,1.8,.019,.012,0,0,0,.674)
    box(g,silver,.65,.065,.51,.03,0,.189,-.265)
    box(g,silver,.32,.71,.12,.038,0,.5,-.35)
    box(g,silver,2.32,1.44,.15,.074,0,1.17,-.28)
    box(g,ink,2.31,1.432,.087,.043,0,1.17,-.217)
    const screen=mesh(g,new T.PlaneGeometry(2.19,1.323),edit,0,1.17,-.17)
    batch(g,ink,.024,.218,.014,38,(o,i)=>o.position.set((i-18.5)*.045,1.57,-.357))
    box(g,silver,1.48,.058,.482,.025,-.18,.19,.272)
    batch(g,carbon,.084,.028,.081,60,(o,i)=>o.position.set(-.879+.1*(i%15),.23,.09+.094*Math.floor(i/15)))
    box(g,ink,.59,.029,.064,.008,-.18,.23,.47)
    box(g,silver,.24,.1,.36,.049,.815,.213,.25)
    for(const sign of [-1,1]){
      box(g,carbon,.37,.27,.39,.042,sign*.877,.29,-.265)
      box(g,ink,.31,.17,.044,.02,sign*.877,.29,-.07)
      for(let i=-1;i<2;i++)disc(g,i?ice:gold,.024,.014,sign*.877+i*.077,.286,-.042)
    }
    return {g,screen}
  }
  function cable(p,coords,m,r=.066) {
    const path=new T.CatmullRomCurve3(coords.map(a=>vec(...a)))
    const g=group(p)
    mesh(g,new T.TubeGeometry(path,40,r,10),m===ice?blue:m===gold?copper:carbon)
    const strip=mesh(g,new T.TubeGeometry(path,40,r*.32,8),m,0,0,r*.91)
    return {path,g,strip}
  }
  function courier(p,m=gold) {
    const g=group(p)
    box(g,m,.27,.27,.22,.07)
    box(g,white,.16,.16,.23,.04)
    halo(g,m,1.15,0,0,.16)
    return g
  }
  function travel(o,paths,u) {
    const k=Math.min(paths.length-1,Math.floor(u*paths.length))
    o.position.copy(paths[k].getPointAt(u*paths.length-k))
    o.position.z+=.18
  }
  function studios(p,i) {
    const cover=i===0
    const a=desk(p,-1.34,cover?-1.98:-.85,.29,.43)
    const b=desk(p,1.34,cover?.31:-.85,-.29,-.43)
    const wire=group(p)
    const path=cable(wire,cover?[[-.5,-1.98,.65],[.38,-2,.87],[1.9,-1.5,.4],[2.22,-.52,.26],[1.89,.31,.12]]:
      [[-.87,-.85,.61],[-.81,-1.64,.72],[0,-1.92,.8],[.85,-1.6,.33],[.92,-.85,.11]],gold).path
    const via=cover&&cable(wire,[[-2.15,-1.85,.1],[-2.561,-.48,-.14],[-1.88,.75,.41],[-.98,1.09,.25],[.43,.31,-.23]],ice)
    if(via) {
      const n=group(p,-1.88,.75,.45)
      n.rotation.x=.45
      disc(n,carbon,.45,.32)
      disc(n,silver,.423,.08,0,0,.17)
      disc(n,ink,.39,.04,0,0,.218)
      disc(n,ice,.24,.03,0,0,.259)
      halo(n,ice,1.5,0,0,.30)
    }
    const dots=[courier(p),courier(p,ice)]
    return (t,v,time)=>{
      const on=cover||v
      const phase=t>=.97&&time?time*.33%1:smooth(t,.23,.86)
      const u=cover?(time*.23+t+.22)%1:phase
      b.screen.material=cover||on&&(t>.97||u>.9)?film:ink
      b.g.rotation.y=-.43+.16*t
      a.g.rotation.y=.43-.16*t
      wire.visible=!!on
      dots[0].visible=!!on
      dots[1].visible=cover
      travel(dots[0],[path],u)
      if(via)travel(dots[1],[via.path],(u+.25)%1)
    }
  }
  // Una stessa postazione resta riconoscibile nelle mappe e nella gara.
  function node(p,id,x,y,z,side=1) {
    const n=group(p,x,y,z)
    const m=id===0||id===3?gold:ice
    const g=group(n)
    g.rotation.set(.26,-x*.13,0)
    disc(g,carbon,.63,.36)
    disc(g,silver,.64,.06,0,0,.12)
    disc(g,m,.62,.045,0,0,.18)
    disc(g,carbon,.616,.14,0,0,.257)
    disc(g,ink,.55,.055,0,0,.33)
    disc(g,carbon,.52,.034,0,0,.364)
    batch(g,ink,.024,.062,.27,44,(o,k)=>{
      const a=k*pi/22
      o.position.set(.602*Math.cos(a),.602*Math.sin(a),-.04)
      o.rotation.z=a
    })
    if(id===1) {
      disc(g,ink,.42,.056,0,0,.39)
      mesh(g,new T.TorusGeometry(.343,.067,10,40),carbon,0,0,.433)
      mesh(g,new T.CylinderGeometry(.28,.155,.095,40,1,true),silver,0,0,.423).rotation.x=pi/2
      mesh(g,new T.SphereGeometry(.167,24,16),ink,0,0,.42)
    }else if(id===2) {
      for(let k=0;k<3;k++){
        const a=k*2*pi/3
        disc(g,[red,lit(0x59dca3),lit(0x719bff)][k],.19,.08,.221*Math.sin(a),.221*Math.cos(a),.424)
      }
    }else {
      box(g,silver,.9,.57,.068,.033,0,.025,.413)
      mesh(g,new T.PlaneGeometry(.838,.506),id===0?edit:film,0,.026,.449)
      box(g,silver,.33,.06,.05,.024,0,-.335,.4)
    }
    label(n,['Montaggio','Audio','Colore','Sala'][id],.428,ivory,0,side*.92,.28)
    return n
  }
  function arrow(p,x,y,z,angle,m=ice) {
    const head=group(p,x,y,z)
    head.rotation.z=angle
    mesh(head,new T.ConeGeometry(.225,.45,24),m).rotation.z=-pi/2
    return head
  }
  function topology(p,i) {
    const stations=[[-1.78,1.28,-.35],[1.78,1.28,-.35],[1.78,-1.23,.09],[-1.78,-1.23,.09]]
    const nodes=stations.map(([x,y,z],id)=>node(p,id,x,y,z,Math.sign(y)))
    const link=(a,b,m)=>cable(p,[stations[a],stations[b]],m,.093)
    const ab=link(0,1,ice), bc=link(1,2,ice), cd=link(2,3,ice), ad=link(0,3,gold)
    const broken=group(p,1.78,0,-.095)
    for(const sign of [-1,1]){
      const plug=group(broken,0,.32*sign,-.05*sign)
      plug.rotation.x=-.19
      plug.rotation.z=sign<0?pi:0
      for(const [m,r,y,h] of [[blue,.108,.54,.76],[silver,.18,.224,.24],[red,.183,.16,.048],[ink,.144,.069,.11]]) {
        mesh(plug,new T.CylinderGeometry(r,r,h,28),m,0,y,0)
      }
      box(broken,red,.488,.083,.086,.04,0,0,.21).rotation.z=sign*pi/4
    }
    halo(broken,red,1.1,0,0,.27)
    const dot=courier(p,white)
    return (t,v,time)=>{
      const cut=i===7||i===6&&!v
      const extra=i!==6&&!!v
      bc.g.visible=!cut
      broken.visible=cut
      ad.g.visible=extra
      const u=t>.97&&time?Math.min(1,time*.34%1.3):smooth(t,i===7?.34:i===6?.43:.11,.9)
      const route=extra?[ad.path]:cut?[ab.path]:[ab.path,bc.path,cd.path]
      travel(dot,route,u)
      dot.position.z+=.45
      dot.scale.setScalar(.9+.16*Math.sin(pi*u))
      for(let j=0;j<4;j++)nodes[j].rotation.y=-.09+.17*t
    }
  }
  function twoStops(p,i) {
    const y=i===3?0:-1.1
    node(p,0,-1.97,y,0,-1)
    node(p,3,1.97,y,0,-1)
    const direct=cable(p,[[-1.97,y],[1.97,y]],gold,.101)
    const dot=courier(p,ice)
    if(i===3) {
      for(let k=-1;k<=1;k++)arrow(p,.88*k,0,.14,0,gold)
      const block=group(p,1.12,0,.25)
      box(block,red,.135,.961,.188,.056)
      halo(block,red,1.1)
      return (t,v,time)=>{
        const u=t>.97&&time?(time*.38)%1:smooth(t,.12,.87)
        block.visible=!!v
        travel(dot,[direct.path],v?.86-.012*u:u)
        dot.position.z+=.54
      }
    }
    if(i===4) {
      const dial=group(p,0,.89,-.34)
      dial.rotation.x=.16
      disc(dial,carbon,1.54,.34)
      disc(dial,silver,1.55,.14,0,0,.18)
      disc(dial,ink,1.46,.06,0,0,.26)
      mesh(dial,new T.TorusGeometry(1.405,.021,8,96),copper,0,0,.3)
      batch(dial,silver,.021,.12,.035,60,(o,k)=>{
        const a=k*pi/30
        o.position.set(1.22*Math.sin(a),1.22*Math.cos(a),.31)
        o.rotation.z=-a
        if(k%5===0)o.scale.set(2,1.7,1)
      })
      box(dial,silver,.62,.29,.26,.055,0,1.599)
      const hand=group(dial,0,0,.33)
      box(hand,gold,.059,1.43,.052,.025,0,.45)
      disc(hand,copper,.116,.067,0,0,.035)
      const numbers=Array.from({length:21},(_,n)=>label(dial,n+' ms',.56,warm,0,-.57,.35))
      return (t,v,time)=>{
        const ms=t>.97?(time?Math.min(v,time*5%(v+3)):v):v*smooth(t,.08,.51)
        numbers.forEach((s,k)=>s.visible=k===Math.floor(ms))
        hand.rotation.z=-ms*pi/12
        travel(dot,[direct.path],ms/v)
        dot.position.z+=.42
      }
    }
    node(p,1,0,1.32,-.33,1)
    const a=cable(p,[[-1.97,y],[0,1.32,-.33]],ice,.097)
    const b=cable(p,[[0,1.32,-.33],[1.97,y]],ice,.097)
    label(p,'3 ms',.45,cold,-1.79,.31,.23)
    label(p,'4 ms',.45,cold,1.79,.31,.23)
    label(p,'12 ms',.45,warm,0,-1.76,.23)
    return (t,v,time)=>{
      const u=t>.97&&time?Math.min(1,(time*4%14)/(v?7:12)):v?smooth(t,.32,.78):smooth(t,.02,.31)
      travel(dot,v?[a.path,b.path]:[direct.path],v?u<3/7?u*7/6:.5+(7*u-3)/8:u)
      dot.position.z+=.42
      direct.strip.material=v?copper:gold
      a.strip.material=b.strip.material=v?ice:blue
      if(v)dot.children[0].material=gold
      else dot.children[0].material=ice
    }
  }
  function queue(p) {
    const rack=group(p,0,-.11,0)
    rack.rotation.x=.52
    rack.scale.setScalar(.924)
    const bands=[]
    for(let i=0;i<2;i++){
      const lane=group(rack,0,0,i?1.52:-1.52)
      box(lane,carbon,5.55,.44,1.27,.14)
      box(lane,silver,5.52,.083,1.22,.04,0,.184)
      box(lane,ink,5.47,.062,1.17,.029,0,.234)
      batch(lane,carbon,.125,.043,.9,34,(o,k)=>o.position.x=(k-16.5)*.155)
      lane.children[3].position.y=.27
      const lamps=[]
      for(const sign of [-1,1]){
        box(lane,silver,.216,1.1,.194,.058,0,.733,sign*.59)
        lamps.push(box(lane,ice,.07,.86,.206,.029,0,.744,sign*.59))
        lamps.push(box(lane,ice,5.07,.037,.04,.019,0,.027,sign*.639))
      }
      box(lane,carbon,.306,.23,1.472,.075,0,1.322)
      lamps.push(box(lane,ice,.133,.037,1.14,.017,0,1.439))
      bands.push(lamps)
    }
    const packets=Array.from({length:6},()=>{
      const tile=group(rack)
      box(tile,copper,.398,.551,.727,.052)
      box(tile,gold,.409,.06,.736,.028,0,-.138)
      mesh(tile,new T.PlaneGeometry(.341,.426),picture,0,0,.368)
      mesh(tile,new T.PlaneGeometry(.341,.426),picture,0,.279).rotation.x=-pi/2
      return tile
    })
    const end=label(p,'Dopo 1 s',.44,ivory,0,2.38,.22)
    label(p,'In coda',.391,warm,-1.47,-2.16,.41)
    label(p,'Spediti',.391,cold,1.46,-2.16,.41)
    return (t,v)=>{
      const u=smooth(t,.31,.8)
      end.visible=u===1
      for(const line of bands[1])line.material=v?ice:carbon
      packets.forEach((g,k)=>{
        const waiting=!v&&k>=3
        const n=k%3
        g.position.set(waiting?-1.71-.42*n+1.26*smooth(u,.39,1):-.45-.42*n+2.115*smooth(u,.108*n,.61+.108*n),
          .589,v&&k>=3?1.52:-1.52)
      })
    }
  }
  function projection(p) {
    p.scale.setScalar(.953)
    const screen=group(p,.24,.971,-.3)
    screen.rotation.set(.047,-.176,0)
    box(screen,carbon,4.71,2.882,.189,.085)
    const display=mesh(screen,new T.PlaneGeometry(4.55,2.75),film,0,0,.1)
    for(const s of [-1,1])box(screen,silver,4.94,.118,.218,.049,0,s*1.468)
    label(screen,'192.0.2.40',.446,cold,0,1.863,.144)
    const rack=group(p,-1.357,-1.701,.275)
    rack.rotation.set(.33,.31,0)
    box(rack,silver,2.262,.961,1.471,.121)
    box(rack,carbon,2.231,.84,1.481,.091)
    box(rack,ink,2.098,.736,1.491,.052)
    batch(rack,silver,.032,.53,.056,23,(o,k)=>o.position.set(-.921+k*.045,0,.744))
    for(const [m,r,z] of [[silver,.391,.8],[ink,.35,.867],[carbon,.303,.937],[blue,.236,.997],[ice,.116,1.02]])
      disc(rack,m,r,.143,.574,0,z)
    halo(rack,ice,.92,.598,0,1.124)
    const route=cable(p,[[-.33,-1.786],[1.648,-1.796],[2.114,-1.35],[2.13,-.32]],ice)
    const dot=courier(p)
    label(dot,'192.0.2.40',.44,warm,0,-.543,.236)
    return (t,v,time)=>{
      const u=t>.97?(.33+(time*.18)%1*.37):smooth(t,.21,.842)
      travel(dot,[route.path],u)
      display.visible=t<.21||t>.796
    }
  }
  function layers(p) {
    // Esploso del modello OSI. Il ripiano scelto esce verso chi guarda.
    p.rotation.set(.16,-.25,0)
    const stack=levels.map(([name],j)=>{
      const shelf=group(p,0,(j-3)*.715,0)
      shelf.userData.choice=j+1
      box(shelf,carbon,4.24,.54,1.94,.09)
      box(shelf,ink,4.06,.44,1.975,.05)
      const edge=box(shelf,blue,4.18,.042,1.922,.019,0,.26,0)
      const led=disc(shelf,ice,.077,.038,1.83,0,1.003)
      const map=texture(880,110,c=>{
        c.font='600 88px Arial';c.fillStyle='#fff'
        c.fillText((j+1)+'   '+name,12,86,850)
      })
      const title=mesh(shelf,new T.PlaneGeometry(3.28,.41),lit(0xffffff,{map,transparent:true}),-.178,0,1.004)
      batch(shelf,silver,.045,.147,.045,10,(o,k)=>o.position.set(2.122,0,.1-.091*k))
      return {shelf,title,edge,led}
    })
    return (t,v,time)=>{
      const amount=time?smooth(time,0,.28):1
      p.rotation.y=-.25+.045*Math.sin(time*.6)
      stack.forEach(({shelf,title,edge,led},j)=>{
        const on=j+1===v
        shelf.position.z=on?.68*amount:0
        edge.material=led.material=on?gold:blue
        title.material.color.setHex(on?0xffc28c:0xc2d6e5)
      })
    }
  }
  const builders=[studios,studios,topology,twoStops,twoStops,twoStops,topology,topology,queue,layers,projection]
  const models=[]
  let previous,choice,origin
  return {root,update(i,t,v=scenes[i].action?.initial,time=0){
    if(!models[i]){
      const stage=group(root)
      models[i]={stage,run:builders[i](stage,i)}
    }
    // Riparti dall’origine quando si cambia la strada a mano.
    if(previous!==i||choice!==v){
      origin=time
      previous=i
      choice=v
    }
    models.forEach(({stage,run},j)=>{
      stage.visible=i===j
      if(i===j)run(t,v,time&&i?time-origin+.001:time)
    })
  }}
}

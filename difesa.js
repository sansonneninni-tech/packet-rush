export const scenes = [
  {
    name:'Come difenderti', title:'Come<br> <em>difenderti</em>', topic:'Dopo la proiezione',
    intro:'La sala applaude. Sul telefono compare un avviso. Tra cinque minuti spariranno tutte le foto della serata. Ti fidi?',
    text:'Giulia accende le luci in sala. Mentre tutti applaudono, ti arriva un messaggio. Dice che tra cinque minuti spariranno le foto della serata. Prima di rispondere, fermiamoci un attimo.',
    detail:'Immagina di aver pubblicato le foto della proiezione in una galleria sul tuo sito. Qualcuno ti scrive fingendo di gestire il servizio. Puoi prendere tempo e verificare la storia anche se il messaggio ha il logo giusto e sembra scritto da una persona che conosci.'
  },
  {
    name:'Tre campanelli d’allarme', title:'Perché tanta <em>fretta?</em>', topic:'Il messaggio',
    text:'Cinque minuti per decidere. La paura di perdere il lavoro. E poi la richiesta della tua password. Fingere di essere qualcuno di fidato per rubarti informazioni si chiama phishing.',
    detail:'La password è la parola segreta che usi per entrare nel tuo spazio personale. Qui qualcuno prova a fartela consegnare mentre hai paura di perdere le foto. Anche un messaggio scritto benissimo può essere falso. Non inviare password o codici di accesso per messaggio e non aprire collegamenti o allegati sospetti.',
    action:{options:['Tempo','Minaccia','Richiesta'],initial:2,auto:t=>t<.21?0:t<.41?1:2,
      hint:'Esamina i tre indizi sul foglio.',
      feedback:v=>['La scadenza ti lascia poco tempo per pensare.','La paura di perdere le foto ti mette pressione.','Tieni la password per te.'][v]}
  },
  {
    name:'Una verifica indipendente', title:'Controlla <em>di persona</em>', topic:'La verifica',
    text:'Lascia stare il collegamento nel messaggio. Apri tu l’app che usi sempre per la galleria. Le foto ci sono. L’assistenza contattata dall’app conferma che l’avviso è falso.',
    detail:'Se chi ha scritto il messaggio vuole ingannarti, può indicarti anche un recapito falso. Per controllare, usa un canale che conoscevi già prima di ricevere l’avviso. Per esempio apri l’app dall’icona sul telefono e cerca l’assistenza. Vedere le foto ancora online, da solo, non basta a smentire una minaccia futura.',
    action:{options:['Messaggio','App abituale'],initial:1,auto:t=>+(t>.27),
      hint:'Confronta l’avviso con la risposta dell’assistenza.',
      feedback:v=>v?'L’assistenza conferma che l’avviso è falso.':'Chi ha scritto il messaggio potrebbe mentire.'}
  },
  {
    name:'La seconda chiave', title:'La seconda <em>chiave</em>', topic:'L’accesso',
    text:'Ora per entrare nel tuo spazio personale, dopo la password, serve anche una conferma sul tuo telefono. È il secondo fattore. Se non hai iniziato tu l’accesso, rifiuta la richiesta.',
    detail:'Il tuo spazio personale sul servizio si chiama account. Qui lo proteggi con qualcosa che sai, la password, e qualcosa che possiedi, il telefono registrato. Questa combinazione rende più difficile entrare con la sola password. Se ricevi una richiesta inattesa, rifiutala e controlla la sicurezza dell’account dall’app ufficiale. Usa una password diversa per ogni servizio.',
    action:{options:['Entro io','Accesso inatteso'],initial:1,auto:t=>+(t>.7),
      hint:'Confronta i due casi. Quando si apre il lucchetto?',
      feedback:v=>v?'Richiesta rifiutata. L’accesso resta chiuso.':'Hai verificato il tuo accesso e lo confermi.'}
  },
  {
    name:'La galleria è piena', title:'Tutti vogliono <em>la foto</em>', topic:'Le richieste',
    text:'Giulia pubblica il tramonto nella galleria aperta al pubblico. Sei persone chiedono la foto insieme. Il computer del sito riesce a servirne tre al secondo. Le altre tre aspettano.',
    detail:'Il computer che risponde alle richieste si chiama server. Nel nostro esempio ogni persona chiede una foto e il server ha tre posti disponibili per secondo. Quando sono tutti occupati, il servizio è saturo. Una lunga coda può rallentare la galleria o renderla irraggiungibile. Anche il successo di una serata può creare questa situazione.',
    action:{label:'Persone',min:1,max:6,initial:6,unit:'',auto:t=>t<.38?2:6,
      hint:'Cambia il numero di persone. Conta le foto consegnate nel primo secondo.',
      feedback:v=>v<=3?'Tutti ricevono la foto entro un secondo.':v===4?'3 foto consegnate. Una persona in attesa.':'3 foto consegnate. In attesa restano '+(v-3)+'.'}
  },
  {
    name:'Un posto a testa', title:'Un posto <em>a testa</em>', topic:'Il limite',
    text:'Una sola persona chiede tre volte la stessa foto e occupa tutti i posti. Mettiamo un limite. Una richiesta a testa al secondo. Adesso anche gli altri due ricevono il tramonto.',
    detail:'Questa regola limita quante richieste ciascuno può fare in un intervallo di tempo. Qui due richieste ripetute vengono respinte. Nella realtà distinguere le persone non è sempre facile. Un limite troppo severo può bloccare anche chi sfoglia normalmente la galleria. Se il sito è sotto attacco, il gestore del servizio può aiutarti a scegliere protezioni adatte.',
    action:{options:['Senza limite','Una a testa'],initial:1,auto:t=>+(t>.52),
      hint:'Guarda a chi vanno i tre posti disponibili.',
      feedback:v=>v?'Tre persone servite. Due richieste ripetute respinte.':'Una persona occupa tutti e tre i posti.'}
  },
  {
    name:'Una copia più vicina', title:'La stessa foto, <em>due copie</em>', topic:'La distribuzione',
    text:'Torniamo ai sei spettatori. Un altro computer ha già una copia della foto pubblica. Il primo risponde a tre persone, il secondo alle altre tre. Stavolta nessuno aspetta.',
    detail:'Una rete di distribuzione dei contenuti, spesso chiamata CDN, può conservare copie temporanee vicino ai visitatori. Se la copia è ancora valida, il computer vicino può rispondere senza chiedere di nuovo il file al sito. Qui immaginiamo due computer da tre consegne al secondo. Prima di distribuire foto private occorre verificare chi ha il permesso di vederle.',
    action:{options:['Un computer','Due computer'],initial:1,auto:t=>+(t>.32),
      hint:'Aggiungi la copia e guarda chi riceve la foto nel primo secondo.',
      feedback:v=>v?'3 + 3 = 6 foto consegnate. Nessuna attesa.':'3 foto consegnate. Altre 3 persone aspettano.'}
  },
  {
    name:'Il tramonto è online', title:'Una serata <em>da ricordare</em>', topic:'La galleria',
    text:'Sul telefono di Giulia si accende il tramonto. Il messaggio era falso, il pubblico era vero. Hai protetto il tuo accesso e fatto spazio a tutti nella galleria.',
    detail:'Una richiesta di accesso inattesa riguarda la sicurezza del tuo account. Una folla che chiede la foto riguarda invece la disponibilità del servizio. A volte qualcuno cerca deliberatamente di renderlo irraggiungibile con richieste provenienti da tante fonti. Si parla allora di attacco distribuito di negazione del servizio, o DDoS. Un rallentamento da solo non dimostra che ci sia un attacco.'
  }
]
export const challenge={
  title:'Un altro avviso',
  prompt:'Qualcuno minaccia di cancellare la galleria. Ricostruisci in ordine la verifica, dal primo gesto fino alla segnalazione del falso messaggio.',
  steps:[
    ['Fermati','Lascia chiusi i collegamenti e tieni per te la password.'],
    ['Apri l’app abituale','Parti dall’icona sul tuo telefono.'],
    ['Contatta l’assistenza','L’assistenza nell’app conferma che il messaggio è falso.'],
    ['Segnala il messaggio','Usa la funzione di segnalazione del servizio che ha ricevuto il messaggio.']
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
  const porcelain=metal(0xbab5a8,.08,.63), rust=metal(0xab290e,.15)
  const mint=lit(0x92ffc7)
  function printed(p,m,w,h,...xyz){
    return mesh(p,new T.PlaneGeometry(w,h),m,...xyz)
  }
  function textFace(text,color='#fff4e0',w=840) {
    const map=texture(w,132,c=>{
      c.font='bold 104px Arial'
      c.textBaseline='middle'
      c.textAlign='center'
      c.fillStyle=color
      c.fillText(text,w/2,70,w-15)
    })
    return lit(0xffffff,{map,transparent:true})
  }
  function handset(p) {
    const phone=group(p)
    function layer(m,w,h,d,r,z) {
      const shape=new T.Shape()
      const a=w/2-r,b=h/2-r
      for(let j=0;j<4;j++){
        shape.absarc(j<2?a:-a,j===0||j===3?-b:b,r,(j-1)*pi/2,j*pi/2,false)
      }
      shape.closePath()
      mesh(phone,new T.ExtrudeGeometry(shape,{depth:d,bevelSize:.014,bevelThickness:.011,bevelSegments:2}),m,0,0,z)
    }
    layer(silver,2.38,4.76,.203,.356,-.109)
    layer(carbon,2.305,4.705,.034,.338,-.151)
    layer(ink,2.346,4.726,.05,.334,.092)
    layer(lit(0x10131c),2.215,4.595,.012,.279,.152)
    box(phone,lit(0x020304),.701,.16,.038,.019,0,2.072,.182)
    disc(phone,blue,.048,.041,.242,2.072,.193)
    for(const sign of [-1,1]){
      box(phone,silver,.056,.55,.135,.028,1.197*sign,.647)
      for(const y of [-1.77,1.77])box(phone,ink,.028,.052,.203,.008,1.193*sign,y)
    }
    box(phone,white,.764,.027,.014,.006,0,-2.14,.186)
    const camera=group(phone,.443,1.573,-.18)
    box(camera,carbon,1.26,1.235,.19,.09)
    for(const [x,y] of [[-.245,.255],[.26,0],[-.245,-.256]]){
      for(const [m,r,z] of [[silver,.251,-.11],[ink,.229,-.157],[blue,.112,-.205],[carbon,.094,-.22]])disc(camera,m,r,.067,x,y,z)
      disc(camera,white,.029,.015,x-.044,y+.054,-.252)
    }
    const display=group(phone,0,0,.191)
    printed(display,picture,2.138,2.671,0,.127)
    return {phone,display}
  }
  function warning(p) {
    const seal=group(p)
    disc(seal,rust,.497,.13)
    disc(seal,red,.446,.09,0,0,.066)
    box(seal,white,.106,.363,.067,.033,0,.083,.115)
    disc(seal,white,.058,.068,0,-.214,.116)
    return seal
  }
  function envelope(p) {
    const g=group(p)
    box(g,metal(0xaaa18d,.09),3.349,2.17,.142,.069)
    function flap(points,m,z){
      const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
      shape.closePath()
      mesh(g,new T.ExtrudeGeometry(shape,{depth:.024,bevelSize:.016,bevelThickness:.012,bevelSegments:2}),m,0,0,z)
    }
    flap([[-1.632,-1.041],[0,.348],[1.632,-1.041]],metal(0x93806e,.05),.072)
    flap([[-1.632,1.041],[0,-.43],[1.632,1.041]],metal(0x74513d,.05),.119)
    flap([[-1.632,1.041],[0,-.371],[1.632,1.041]],porcelain,.161)
    const seal=warning(g)
    seal.position.set(0,-.134,.294)
    return g
  }
  function cover(p) {
    const {phone,display}=handset(p)
    phone.position.set(-.86,.24,-.26)
    printed(display,textFace('Galleria'),2.1,.328,0,1.709,.014)
    for(let k=0;k<6;k++)printed(display,picture,.317,.396,(k-2.5)*.352,-1.537,.012)
    const letter=envelope(p)
    letter.scale.setScalar(.878)
    const shine=halo(letter,red,1.92,0,-.1,.239)
    return (t,v,time)=>{
      const u=smooth(t,.142,.468)
      phone.rotation.set(-.11,.368-.208*t,.165)
      letter.rotation.set(.16,-.291,-.23+.085*u)
      letter.position.set(.883,-.916+.354*u+.05*Math.sin(time*1.72),.604+.249*u)
      shine.material.opacity=.45+.21*Math.sin(time*2.7)
    }
  }
  function clues(p) {
    const g=group(p)
    g.rotation.set(.084,-.126,-.046)
    box(g,silver,4.337,4.926,.223,.106)
    box(g,carbon,4.261,4.853,.107,.052,0,0,.134)
    box(g,porcelain,3.99,4.583,.057,.024,0,0,.217)
    const clip=group(g,0,2.225,.266)
    box(clip,silver,1.95,.58,.181,.078)
    box(clip,ink,1.632,.143,.075,.035,0,.023,.081)
    for(const sign of [-1,1])disc(clip,carbon,.082,.064,sign*.865,0,.095)
    const seal=warning(g)
    seal.position.set(0,1.321,.31)
    const rows=['5 minuti','Foto a rischio','La password']
    const words=rows.map((row,k)=>{
      const part=group(g,0,.405-.893*k,.274)
      const mark=box(part,red,3.628,.762,.058,.026,0,0,0)
      printed(part,textFace(row,'#101926'),3.375,.523,0,0,.05)
      return {part,mark}
    })
    return (t,v)=>{
      g.rotation.y=-.146+.24*t
      words.forEach(({part,mark},j)=>{
        part.position.z=.29+(j===v?.194:0)
        mark.visible=j===v
      })
    }
  }
  function verify(p) {
    const {phone,display}=handset(p)
    const slip=group(p)
    box(slip,carbon,3.53,1.61,.192,.096)
    box(slip,ink,3.428,1.511,.058,.028,0,0,.092)
    const alerts=[]
    for(const [name,note,c] of [['Avviso','Foto a rischio','#ff9678'],['Assistenza','Avviso falso','#94ffd8']]){
      const line=group(slip,0,0,.142)
      printed(line,textFace(name,c),3,.463,0,.348)
      printed(line,textFace(note),3.181,.493,0,-.298)
      alerts.push(line)
    }
    const letter=envelope(p)
    letter.scale.setScalar(.466)
    const icons=group(display,0,-1.562,.018)
    for(let k=0;k<4;k++){
      const x=(k-1.5)*.498
      box(icons,k===1?blue:carbon,.408,.417,.047,.021,x,0)
      if(k===1)printed(icons,picture,.253,.316,x,0,.031)
      else disc(icons,silver,.135,.024,x,0,.031)
    }
    return (t,v)=>{
      phone.position.set(.665,.026,-.32)
      phone.rotation.set(-.055,-.282+.105*t,-.057)
      letter.position.set(-1.28,1.339,.446)
      letter.rotation.set(.286,.235,.174)
      letter.visible=!v
      icons.visible=!!v
      slip.position.set(-.655,v?-.625:.019,.54)
      slip.rotation.y=.108
      alerts[0].visible=!v
      alerts[1].visible=!!v
    }
  }
  function lock(p) {
    const {phone,display}=handset(p)
    phone.position.set(-1.244,.226,-.564)
    phone.rotation.set(-.176,.298,.128)
    phone.scale.setScalar(.928)
    display.children[0].visible=false
    printed(display,textFace('Password'),2.03,.319,0,1.482)
    for(let i=0;i<6;i++)disc(display,white,.08,.034,(i-2.5)*.244,1.019,.011)
    const verdicts=[]
    for(const [j,text] of ['Confermo','Rifiuto'].entries()){
      const vote=group(display,0,-.248,.021)
      disc(vote,j?red:mint,.754,.048)
      if(j){
        for(const s of [-1,1])box(vote,ink,.147,1.087,.067,.029,0,0,.056).rotation.z=s*pi/4
      }else{
        box(vote,ink,.147,.469,.067,.029,-.25,-.112,.056).rotation.z=.76
        box(vote,ink,.147,.906,.067,.029,.161,.048,.056).rotation.z=-.702
      }
      printed(vote,textFace(text),2.129,.343,0,-1.218)
      verdicts.push(vote)
    }
    const pad=group(p,1.079,-.866,.337)
    pad.rotation.set(.124,-.348,-.087)
    box(pad,copper,2.237,1.914,1.072,.223)
    box(pad,carbon,2.203,1.765,1.093,.218)
    box(pad,copper,2.154,1.719,1.115,.207)
    disc(pad,ink,.225,.07,0,.098,.563)
    box(pad,ink,.192,.547,.086,.041,0,-.147,.571)
    const lamp=box(pad,red,.652,.069,.061,.03,0,-.634,.566)
    const shine=halo(pad,red,1.534,0,-.628,.631)
    const shackle=group(pad,.687,.93)
    for(const x of [-.687,.687])mesh(pad,new T.CylinderGeometry(.259,.259,.095,40),ink,x,.943)
    mesh(shackle,new T.TorusGeometry(.687,.191,16,56,pi),silver,-.687,.891)
    for(const x of [-1.374,0])mesh(shackle,new T.CylinderGeometry(.191,.191,x?1.029:1.757,40),silver,x,x?.381:.022)
    return (t,v)=>{
      const opened=v?0:smooth(t,.21,.438)
      shackle.position.y=.931+.623*opened
      shackle.rotation.y=opened*.718
      lamp.material=v?red:mint
      shine.material.color.copy(lamp.material.color)
      verdicts.forEach((g,k)=>g.visible=k===v&&t>.201)
    }
  }
  // Tre alloggiamenti per visualizzare la capacità di ciascun computer.
  function server(p) {
    const rack=group(p)
    box(rack,silver,3.719,1.474,1.66,.136)
    box(rack,carbon,3.657,1.381,1.709,.13)
    box(rack,ink,3.522,1.224,1.742,.098)
    batch(rack,ink,.038,.036,1.024,51,(o,k)=>o.position.set((k-25)*.061,.74,.018))
    for(const s of [-1,1]){
      batch(rack,silver,.045,.821,.078,4,(o,k)=>o.position.set(s*(1.397+.073*k),0,.895))
      box(rack,carbon,.053,.968,1.186,.023,1.853*s,.017,0)
      disc(rack,ice,.043,.045,1.625*s,-.502,.897)
    }
    const bays=Array.from({length:3},(_,k)=>{
      const tray=group(rack,(k-1)*.86,0,.904)
      box(tray,silver,.824,1.061,.156,.064)
      box(tray,carbon,.762,.986,.173,.059,0,0,.024)
      const image=printed(tray,picture,.573,.716,0,.097,.116)
      const bar=box(tray,ice,.568,.053,.042,.016,0,-.372,.121)
      return {bar,image}
    })
    return {rack,bays}
  }
  function handsetMini(p,x,y) {
    const unit=group(p,x,y,.438)
    unit.rotation.set(-.112,-.071*x,0)
    box(unit,silver,.824,1.451,.171,.082)
    box(unit,ink,.777,1.405,.08,.04,0,0,.081)
    const image=printed(unit,picture,.69,.862,0,.049,.128)
    box(unit,white,.264,.023,.014,.006,0,-.571,.135)
    box(unit,carbon,.183,.062,.025,.012,0,.589,.132)
    const clock=group(unit,0,0,.153)
    mesh(clock,new T.TorusGeometry(.242,.037,8,36),gold)
    box(clock,gold,.044,.159,.052,.022,0,.061)
    box(clock,gold,.042,.145,.052,.021,.036,-.048).rotation.z=.651
    return {unit,image,clock}
  }
  function wire(p,a,b) {
    const path=new T.CatmullRomCurve3([a,vec(a.x,a.y-.374,a.z),vec(b.x,b.y+.344,b.z),b])
    const guide=mesh(p,new T.TubeGeometry(path,24,.024,8),ice)
    const pulse=group(p)
    box(pulse,white,.113,.113,.113,.043)
    halo(pulse,ice,.626,0,0,.072)
    return (enabled,moving,u)=>{
      guide.visible=enabled
      guide.material=moving?ice:copper
      pulse.visible=enabled&&moving
      pulse.position.copy(path.getPointAt(u))
    }
  }
  function gallery(p,i) {
    const twin=i===6
    const racks=Array.from({length:twin?2:1},(_,j)=>{
      const node=server(p)
      node.rack.position.set(twin?(j-.5)*2.843:0,1.469,-.246)
      node.rack.rotation.set(.277,twin?(1-j*2)*.173:0,0)
      node.rack.scale.setScalar(twin?.673:1)
      return node
    })
    const row=group(p)
    const devices=Array.from({length:6},(_,k)=>{
      const x=(k-2.5)*.906
      const phone=handsetMini(row,x,-1.468)
      const links=[]
      const from=twin?(k<3?-1.42:1.42)+(k%3-1)*.617:k<3?(k-1)*.86:.958+(k-3)*.202
      for(let n=twin?6:k+1;n<=6;n++){
        const start=vec(from,twin?1.138:.923,.113)
        links[n]=wire(p,start,vec(x+.453*(6-n),-.806,.417))
      }
      return {...phone,links}
    })
    label(p,'Primo secondo',.429,ivory,0,2.696,.119)
    const waiting=label(p,'In attesa',.438,warm,1.321,-2.496,.273)
    return (t,v,time)=>{
      const count=twin?6:v, capacity=twin&&v?6:3
      if(twin)racks[1].rack.visible=!!v
      row.position.x=.453*(6-count)
      waiting.position.x=.453*(count-6)+1.321
      waiting.visible=count>capacity
      racks.forEach(({bays},j)=>bays.forEach(({image,bar},k)=>{
        image.visible=k+3*j<count
        bar.material=image.visible?ice:ink
      }))
      devices.forEach(({unit,image,clock,links},k)=>{
        const served=k<capacity
        unit.visible=k<count
        image.visible=served
        clock.visible=!served
        links.forEach((draw,n)=>draw(n===count&&(!twin||served),served,(t*2+time*.562+k*.041)%1))
      })
    }
  }
  function limit(p) {
    const {rack,bays}=server(p)
    rack.position.set(0,1.378,-.12)
    rack.rotation.x=.238
    const faces=[],routes=[]
    for(let k=0;k<3;k++){
      const mat=[gold,ice,mint][k],x=(k-1)*1.957
      const person=group(p,x,-1.536,.142)
      person.rotation.set(.153,-x*.115,0)
      disc(person,carbon,.771,.275)
      disc(person,silver,.756,.097,0,0,.152)
      disc(person,ink,.681,.09,0,0,.222)
      disc(person,mat,.206,.099,0,.181,.304)
      mesh(person,new T.SphereGeometry(.402,24,16,0,2*pi,0,pi/2),mat,0,-.404,.289).scale.set(1,.748,.278)
      const names=['Ada','Leo','Mia']
      label(person,names[k],.412,ivory,0,-.947,.258)
      const mark=box(person,mat,.537,.044,.036,.017,0,-.501,.31)
      const tray=bays[k].image.parent
      tray.remove(bays[k].image)
      const tags=[0,k].map(person=>printed(tray,textFace(names[person],ivory,216),.684,.329,0,-.081,.127))
      const face=disc(tray,mat,.139,.043,0,.224,.138)
      faces.push({mark,face,tags})
      const start=vec(.868*(k-1),.749,.258)
      routes.push([wire(p,start,vec(-1.957+k*.204,-.987,.206)),wire(p,start,vec(x,-.987,.206))])
    }
    label(p,'3 posti',.439,cold,0,2.682,.011)
    return (t,v,time)=>{
      faces.forEach(({mark,face,tags},j)=>{
        const mat=[gold,ice,mint][v?j:0]
        tags.forEach((g,k)=>g.visible=k===v)
        face.material=mat
        bays[j].bar.material=mat
        mark.material=v||!j?mint:red
        routes[j].forEach((line,k)=>line(k===v,true,(t*2+time*.641)%1))
      })
    }
  }
  function ending(p) {
    const {phone,display}=handset(p)
    phone.position.set(0,0,.338)
    phone.rotation.z=-.064
    printed(display,textFace('Galleria'),2.157,.341,0,1.71)
    const check=group(display,0,-1.591,.071)
    disc(check,mint,.246,.05)
    box(check,ink,.064,.163,.029,.012,-.082,-.064,.052).rotation.z=.714
    box(check,ink,.064,.289,.029,.012,.056,.002,.052).rotation.z=-.714
    const orbit=group(p)
    orbit.rotation.set(.354,0,.134)
    const frames=Array.from({length:10},(_,k)=>{
      const frame=group(orbit)
      box(frame,carbon,1.064,1.345,.112,.053)
      printed(frame,picture,.89,1.112,0,0,.062)
      batch(frame,silver,.043,.09,.059,14,(o,j)=>o.position.set(j%2?.484:-.484,(Math.floor(j/2)-3)*.163,.041))
      return frame
    })
    return (t,v,time)=>{
      phone.rotation.y=.368-.568*t
      frames.forEach((frame,k)=>{
        const a=(k+.5)*pi/10-pi/2+.103*Math.sin(t*5+time*.35)
        frame.position.set(2.597*Math.sin(a),0,-2.14*Math.cos(a)-.11)
        frame.rotation.y=-.682*a
      })
    }
  }
  const builders=[cover,clues,verify,lock,gallery,limit,gallery,ending]
  const models=[]
  return {root,update(i,t,v=scenes[i].action?.initial,time=0){
    if(!models[i]){
      const stage=group(root)
      models[i]={stage,run:builders[i](stage,i)}
    }
    models.forEach(({stage,run},j)=>{
      stage.visible=i===j
      if(i===j)run(t,v,time)
    })
  }}
}

// Due modelli didattici. Le luci dei tre canali e il campione seguono i cursori.
export function makeMicro(T,photo,rounded){
  const root=new T.Group()
  function place(parent,obj,x=0,y=0,z=0){
    parent.add(obj)
    obj.position.set(x,y,z)
    return obj
  }
  const group=(p,...args)=>place(p,new T.Group(),...args)
  const mesh=(p,g,m,...args)=>place(p,new T.Mesh(g,m),...args)
  const plate=group(root),panel=group(root)
  const geo=new Map()
  function box(p,m,x,y,z,w,h,d,r=.02){
    const key=[w,h,d,r].join()
    if(!geo.has(key))geo.set(key,new rounded(w,h,d,2,r))
    return mesh(p,geo.get(key),m,x,y,z)
  }
  const solid=(color,metalness=.7,roughness=.29)=>new T.MeshStandardMaterial({color,metalness,roughness})
  const lit=color=>new T.MeshBasicMaterial({color,toneMapped:false})
  const steel=solid(0xa6abb5,.94,.24),silver=solid(0xe4e3e3,.91,.14)
  const gold=solid(0xcf8e52,.86,.27),black=solid(0x0b0c11,.3,.28)
  const dark=lit(0x060609),shell=solid(0x353942,.75,.32)
  function texture(w,h,paint){
    const canvas=document.createElement('canvas')
    canvas.width=w;canvas.height=h
    paint(canvas.getContext('2d'),w,h)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    return map
  }
  const brushed=solid(0x2b2f3a,.5,.5)
  brushed.map=texture(512,512,(c,w,h)=>{
    for(let i=0;i<h;i++){
      const l=188+Math.floor(Math.sin(i*13.19)*9+Math.cos(i*36.46)*10)
      c.fillStyle='rgb('+[l,l,l]+')'
      c.fillRect(0,i,w,1)
    }
  })
  const radial=texture(256,256,c=>{
    const f=c.createRadialGradient(128,128,0,128,128,128)
    for(const [offset,a] of [[0,1],[.3,.57],[.65,.12],[1,0]])f.addColorStop(offset,'rgba(255,255,255,'+a+')')
    c.fillStyle=f;c.fillRect(0,0,256,256)
  })
  const plane=new T.PlaneGeometry()
  function glow(p,x,y,z,w,h,color,opacity=.6){
    const mat=new T.MeshBasicMaterial({map:radial,color,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending})
    const o=mesh(p,plane,mat,x,y,z)
    o.scale.set(w,h,1)
    o.raycast=()=>{} // L'alone può estendersi oltre il bordo del comando.
    return mat
  }
  function lettering(p,x,y,z,w,h,str){
    const map=texture(384,208,(c,width,height)=>{
      c.fillStyle='white'
      c.font='bold 176px Arial'
      c.textBaseline='middle'
      c.textAlign='center'
      c.fillText(str,width/2,height*.55,width*.97)
    })
    const mat=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false})
    mesh(p,plane,mat,x,y,z).scale.set(w,h,1)
    return mat
  }
  const screw=new T.CylinderGeometry(.085,.096,.043,28)
  const recess=new T.CylinderGeometry(.049,.046,.006,6)
  function chassis(p,w,h){
    box(p,shell,0,0,-.17,w,h,.44,.2)
    box(p,dark,0,0,.026,w-.04,h-.04,.155,.077)
    box(p,steel,0,0,.122,w-.045,h-.045,.153,.07)
    box(p,brushed,0,0,.172,w-.154,h-.154,.115,.056)
    for(const a of [-1,1]) for(const b of [-1,1]){
      const x=a*(w*.5-.3),y=b*(h*.5-.3)
      mesh(p,screw,steel,x,y,.225).rotation.x=Math.PI/2
      mesh(p,recess,dark,x,y,.248).rotation.set(Math.PI/2,a*.45+b,0)
    }
  }

  // Ombre di contatto dipinte sulla piastra. Restano solidali con i componenti
  // quando il modello ruota, anche senza una mappa delle ombre in tempo reale.
  function shadows(p,w,h,regions){
    const map=texture(768,768,c=>{
      c.translate(384,384)
      c.scale(768/w,-768/h)
      c.fillStyle='#000'
      c.shadowColor='rgba(0,0,0,.98)'
      c.shadowBlur=15
      c.shadowOffsetX=5
      c.shadowOffsetY=9
      for(const [x,y,a,b] of regions){
        c.beginPath()
        c.roundRect(x-a/2,y-b/2,a,b,.065)
        c.fill()
      }
    })
    mesh(p,plane,new T.MeshBasicMaterial({map,transparent:true,opacity:.91,depthWrite:false}),0,0,.231).scale.set(w,h,1)
  }

  chassis(plate,4.52,4.86)
  const regions=[[0,1.255,1.68,1.68]]
  const tile=group(plate,0,1.255,.227)
  box(tile,dark,0,0,.03,1.69,1.69,.105,.05)
  box(tile,silver,0,0,.101,1.6,1.6,.14,.069)
  box(tile,black,0,0,.158,1.546,1.546,.076,.037)
  const result=lit(0xffffff)
  box(tile,result,0,0,.21,1.41,1.41,.107,.053)
  const haze=glow(tile,0,0,.186,3.85,3.85,0xffffff,.23)
  // Piste e contatti condividono la geometria per ridurre il lavoro sui telefoni.
  const contacts=[]
  for(const s of [-1,1]){
    for(let j=0;j<12;j++)contacts.push([s*(1.02+j*.052),1.85,.238,.024,.26,.013])
    for(let j=0;j<9;j++)contacts.push([s*(1.69-j*.089),-2.125,.236,.054,.21,.012])
    for(let j=0;j<4;j++){
      regions.push([s*1.521,.608+j*.245,.57,.158])
      box(plate,black,s*1.521,.608+j*.245,.26,.57,.158,.085)
      for(const q of [-1,1])contacts.push([s*1.521+q*.272,.608+j*.245,.27,.12,.143,.091])
    }
  }
  const grid=texture(128,256,(c,w,h)=>{
    c.fillStyle='#999';c.fillRect(0,0,w,h)
    c.fillStyle='#fff'
    for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8)c.fillRect(x,y,7,7)
  })
  const lens=new T.MeshPhysicalMaterial({color:0x9ca9be,roughness:.08,transparent:true,opacity:.09,depthWrite:false})
  const channels=[0xff1a10,0x0dff46,0x174dff].map((color,j)=>{
    const x=(j-1)*1.272
    regions.push([x,-1.013,1.146,1.848])
    const base=group(plate,x,-1.013,.228)
    base.userData.channel=j
    box(base,dark,0,0,.05,1.146,1.848,.154,.075)
    box(base,steel,0,0,.126,1.044,1.73,.14,.07)
    box(base,black,0,0,.201,.994,1.676,.15,.07)
    const led=lit(color)
    led.map=grid
    box(base,led,0,0,.279,.839,1.479,.105,.05)
    box(base,lens,0,0,.298,.911,1.558,.17,.082)
    const bloom=glow(base,0,0,.39,2.52,3.27,color)
    for(let a=0;a<8;a++)contacts.push([x+(a-3.5)*.11,-1.947,.247,.057,.185,.029])
    const path=new T.CubicBezierCurve3(
      new T.Vector3(x,-.18,.39),new T.Vector3(x,.41,.38),
      new T.Vector3(.26*x,.11,.375),new T.Vector3(.27*x,.525,.375))
    const wire=lit(color)
    mesh(plate,new T.TubeGeometry(path,24,.027,8),wire)
    const pulse=mesh(plate,new T.SphereGeometry(.052,14,10),lit(0xffffff))
    glow(pulse,0,0,.053,.54,.54,color)
    return {led,bloom,path,pulse,wire,primary:new T.Color(color)}
  })
  shadows(plate,4.35,4.7,regions)
  const pins=new T.InstancedMesh(new T.BoxGeometry(),gold,contacts.length)
  contacts.forEach(([x,y,z,w,h,d],j)=>pins.setMatrixAt(j,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z)))
  plate.add(pins)

  chassis(panel,5.33,4.72)
  box(panel,dark,0,0,.23,4.86,.026,.008)
  const ring=new T.TorusGeometry(.079,.014,8,32)
  const sockets=[]
  const switches=Array.from({length:8},(_,j)=>{
    const x=(j%4-1.5)*1.17,y=(j<4?1.06:-1.06)
    sockets.push([x,y-.249,1.049,1.427])
    const base=group(panel,x,y,.229)
    const n=128>>j
    base.userData.bit=n
    const number=lettering(base,0,.719,.007,.906,.527,String(n))
    box(base,dark,0,-.249,.055,1.049,1.427,.16,.079)
    box(base,steel,0,-.249,.129,.986,1.364,.16,.078)
    box(base,black,0,-.249,.194,.953,1.325,.168,.08)
    box(base,dark,0,-.249,.273,.861,1.248,.053,.025)
    const lever=group(base,0,-.249,.339)
    const body=solid(0x22252c,.19,.39)
    box(lever,body,0,0,0,.779,1.124,.358,.085)
    const mark=lit(0xb1b5b8)
    box(lever,mark,0,.209,.179,.037,.178,.009,.004)
    mesh(lever,ring,mark,0,-.275,.18)
    box(lever,black,0,.399,.18,.52,.094,.015,.007)
    const lamp=lit(0x3c3936)
    box(lever,lamp,0,.399,.191,.476,.061,.019,.009)
    const halo=glow(lever,0,.399,.21,1.17,.73,0xff790e)
    return {n,number,lever,body,mark,lamp,halo,angle:0}
  })
  shadows(panel,5.15,4.54,sockets)
  let last=0
  function update(i,t,value,time=0,other={}){
    plate.visible=i===2;panel.visible=i===3
    const sweep=time?1-T.MathUtils.smoothstep(t,0,.65):0
    const drift=Math.sin(.91*time)
    if(i===2){
      plate.rotation.set(-.19-.19*sweep+.048*drift,.135-.49*sweep,.047-.111*sweep)
      const rgb=other.rgb||[255,134,54]
      result.color.setRGB(rgb[0]/255,rgb[1]/255,rgb[2]/255,T.SRGBColorSpace)
      haze.color.copy(result.color)
      channels.forEach(({led,bloom,path,pulse,wire,primary},j)=>{
        const level=rgb[j]/255
        led.color.copy(primary).multiplyScalar(.006+.994*level**1.5)
        bloom.opacity=.74*level
        wire.color.copy(primary).multiplyScalar(.033+.967*level)
        pulse.visible=!!time&&level>0
        const u=(time*1.15)%1
        path.getPoint(u,pulse.position)
        pulse.scale.setScalar(Math.sin(Math.PI*u)*Math.sqrt(level))
      })
    }else{
      panel.rotation.set(-.18+.04*drift-.16*sweep,-.059+.295*sweep,-.025+.079*sweep)
      const blend=last&&time>last?1-Math.exp(-34*(time-last)):1
      switches.forEach(s=>{
        const on=!!((other.bits??5)&s.n)
        s.angle+=((on?-.29:.29)-s.angle)*blend
        s.lever.rotation.x=s.angle
        s.body.color.setHex(on?0xc44a09:0x161921)
        s.lamp.color.setHex(on?0xfff1b3:0x46494f)
        s.halo.opacity=on?.88:0
        s.number.color.setHex(on?0xffb358:0xedece9)
        s.mark.color.setHex(on?0xfff4d8:0xb6b8bf)
      })
    }
    last=time
  }
  return {root,update}
}

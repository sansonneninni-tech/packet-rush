// Elementi in scala illustrativa. Ogni scena conserva le proprie geometrie.
export function makeNetwork(T, photo, rounded) {
  const root = new T.Group()
  const pi = Math.PI
  const ease = (x, a = 0, b = 1) => T.MathUtils.smoothstep(x, a, b)
  const mix = T.MathUtils.lerp
  const pbr = (color, metalness = .2, roughness = .34, options = {}) =>
    new T.MeshStandardMaterial({ color, metalness, roughness, ...options })
  const lamp = (color, options = {}) => new T.MeshBasicMaterial({ color, toneMapped:false, ...options })
  const black = pbr(0x080c12,.22,.45), graphite = pbr(0x212933,.53,.27)
  const silver = pbr(0xb6c4d2,.85,.29), white = pbr(0x9ca5b0,.11,.41)
  const blue = pbr(0x016c93,.45,.28)
  const ice = lamp(0x74f4ff), hot = lamp(0xff8745), mint = lamp(0x88ffb6)
  const position = (parent, obj, x=0, y=0, z=0) => {
    parent.add(obj)
    obj.position.set(x,y,z)
    return obj
  }
  const group = (parent,...args) => position(parent,new T.Group(),...args)
  const mesh = (parent,g,m,...args) => position(parent,new T.Mesh(g,m),...args)
  const box = (parent,m,w,h,d,r,...args) =>
    mesh(parent,r ? new rounded(w,h,d,3,r) : new T.BoxGeometry(w,h,d),m,...args)
  const rod = (parent,m,r,h,...args) => mesh(parent,new T.CylinderGeometry(r,r,h,40),m,...args)
  const tube = (parent,m,path,r,steps=48) => mesh(parent,new T.TubeGeometry(path,steps,r,10),m)
  const vector = (x,y,z=0) => new T.Vector3(x,y,z)
  function repeat(parent, geometry, material, count, configure) {
    const obj = new T.InstancedMesh(geometry,material,count)
    for (let k=0;k<count;k++) {
      const o = new T.Object3D()
      configure(o,k)
      o.updateMatrix()
      obj.setMatrixAt(k,o.matrix)
    }
    parent.add(obj)
    return obj
  }
  function texture(w,h,paint) {
    const canvas = document.createElement('canvas')
    canvas.width=w
    canvas.height=h
    paint(canvas.getContext('2d'),w,h)
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    return map
  }
  const glowMap = texture(128,128,c=>{
    const radial = c.createRadialGradient(64,64,0,64,64,64)
    for (const [pos,alpha] of [[0,1],[.12,.7],[.3,.24],[.65,.055],[1,0]])
      radial.addColorStop(pos,'rgba(255,255,255,'+alpha+')')
    c.fillStyle=radial
    c.fillRect(0,0,128,128)
  })
  function halo(parent,color,size,...args) {
    const mat = new T.SpriteMaterial({map:glowMap,color,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false})
    const s = position(parent,new T.Sprite(mat),...args)
    s.scale.setScalar(size)
    return s
  }
  function phoneRadio() {
    function shell(surface,z,w,h,d,r) {
      const shape = new T.Shape(), a=w/2-r,b=h/2-r
      for(let k=0;k<4;k++) {
        const angle=(k-1)*pi/2
        shape.absarc(k===0||k===1?a:-a,k===0||k===3?-b:b,r,angle,angle+pi/2,false)
      }
      shape.closePath()
      mesh(phone,new T.ExtrudeGeometry(shape,{depth:d,bevelSegments:3,bevelSize:.01,bevelThickness:.006}),surface,0,0,z)
    }
    const scene=group(root), phone=group(scene), router=group(scene)
    shell(silver,-.078,1.21,2.4,.131,.196)
    shell(black,.053,1.19,2.38,.026,.188)
    shell(lamp(0x141820),.08,1.126,2.318,.014,.165)
    mesh(phone,new T.PlaneGeometry(1.126,1.408),lamp(0xffffff,{map:photo}),0,.08,.105)
    box(phone,lamp(0x000000),.33,.079,.016,.008,0,1.03,.11)
    for (let k=0;k<2;k++) box(phone,silver,.033,.22,.059,.015,-.61,.62-.3*k,0)
    for (let k=0;k<3;k++) {
      const lens=group(phone,-.329+(k%2)*.24,.913-(k===1?.149:k*.149),-.096)
      rod(lens,graphite,.134,.066).rotation.x=pi/2
      rod(lens,black,.109,.072).rotation.x=pi/2
      rod(lens,blue,.039,.076).rotation.x=pi/2
    }
    box(phone,white,.4,.018,.006,0,0,-1.05,.11)
    box(phone,silver,.03,.35,.06,.015,.61,.43,0)
    // Tasto di invio, ricavato da un tratto continuo.
    rod(phone,blue,.14,.012,0,-.82,.11).rotation.x=pi/2
    for(const sign of [-1,1])
      box(phone,ice,.095,.019,.01,0,sign*.028,-.785,.119).rotation.z=-sign*pi/4
    box(phone,ice,.019,.15,.01,0,0,-.826,.119)
    box(router,graphite,2.3,.28,1.46,.13)
    box(router,black,2.42,.25,1.55,.105,0,.108,0)
    box(router,white,2.46,.235,1.59,.114,0,.28,0)
    box(router,white,2.36,.1,1.53,.048,0,.012,0)
    repeat(router,new rounded(.022,.015,.77,1,.007),black,36,(o,k)=>o.position.set((k-17.5)*.05,.394,-.07))
    for (const sign of [-1,1]) {
      const antenna=group(router,sign*.965,.29,-.61)
      antenna.rotation.z=-sign*.15
      rod(antenna,graphite,.099,.32,0,.11,0)
      rod(antenna,silver,.09,.04,0,.27,0)
      rod(antenna,white,.074,.2,0,.38,0)
      box(antenna,white,.151,1.47,.106,.051,0,1.12,0)
      for (const z of [-.5,.5]) rod(router,black,.12,.09,.83*sign,-.148,z)
    }
    // Prese di rete sul retro, visibili girando il modello.
    for(let k=0;k<5;k++) {
      const x=(k-2)*.276
      box(router,k===0?blue:silver,.251,.181,.036,.011,x,.12,-.777)
      box(router,black,.211,.144,.012,0,x,.12,-.796)
      repeat(router,new T.BoxGeometry(.012,.036,.006),white,8,(o,i)=>o.position.set(x+(i-3.5)*.021,.17,-.806))
    }
    const leds=[]
    for(let k=0;k<8;k++) {
      const x=(k-3.5)*.135
      box(router,k===0?mint:ice,.058,.024,.016,.007,x,.119,.779)
      leds.push(halo(router,0x33eaff,.27,x,.119,.791))
    }
    const beam=group(scene), waves=[]
    const path=new T.CatmullRomCurve3(Array.from({length:25},(_,k)=>{
      const a=(k/24-.5)*1.32
      return vector(Math.cos(a)-1,Math.sin(a),0)
    }))
    for(let k=0;k<5;k++) {
      const arc=group(beam)
      tube(arc,lamp(0x8cfaff,{transparent:true,depthWrite:false}),path,.022)
      tube(arc,lamp(0x19cfff,{transparent:true,depthWrite:false,blending:T.AdditiveBlending}),path,.081)
      waves.push(arc)
    }
    return {scene,run(t,v,time) {
      phone.position.set(-1.32-.55*v,-.89-.34*v,.2)
      phone.rotation.set(-.23,.34+.14*t,-.26+.14*t)
      router.position.set(.65+.37*v,.14+.26*v,-.44)
      router.rotation.set(.44+.14*t,-.49+.15*t,-.04)
      const from=phone.position.clone().add(vector(.5,.53,.08))
      const delta=router.position.clone().add(vector(-.53,.1,.62)).sub(from)
      beam.position.copy(from)
      beam.quaternion.setFromUnitVectors(vector(1,0),delta.clone().normalize())
      waves.forEach((arc,k)=>{
        const u=(k/5+t*1.25+time*.25)%1
        arc.position.x=delta.length()*u
        arc.scale.setScalar(.43+u*1.05)
        const alpha=Math.sin(pi*u)**.66*(1-.32*v)
        arc.children[0].material.opacity=alpha
        arc.children[1].material.opacity=.21*alpha
      })
      leds.forEach((l,k)=>l.material.opacity=.6+.4*Math.sin(time*8+k+t*20))
    }}
  }

  function fibre() {
    const scene=group(root), axis=group(scene)
    // Sezioni concentriche: guaina, filamenti di rinforzo, rivestimento, vetro.
    const sleeves=[]
    function sleeve(radius,inner,length,material,bevel) {
      const points=[[inner,-length],[radius-bevel,-length],[radius,-length+bevel],
        [radius,-bevel],[radius-bevel*.7,-bevel*.18],[radius-bevel,0],[inner,0],[inner,-length]]
      const shell=mesh(axis,new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),80),material)
      shell.rotation.z=-pi/2
      sleeves.push(shell)
    }
    const rubber=texture(512,512,(c,w,h)=>{
      let n=19
      const pixels=c.createImageData(w,h)
      for(let i=0;i<pixels.data.length;i+=4) {
        n=n*16807%2147483647
        pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=n%255
        pixels.data[i+3]=255
      }
      c.putImageData(pixels,0,0)
    })
    rubber.wrapS=rubber.wrapT=T.RepeatWrapping
    rubber.repeat.set(3,2)
    sleeve(.92,.762,2.46,pbr(0x044d7d,.21,.38,{bumpMap:rubber,bumpScale:.0018}),.023)
    for(const angle of [1.73,1.79,4.87,4.93]){
      const line=mesh(sleeves[0],new T.CylinderGeometry(.921,.921,2.411,4,1,true,angle,.028),pbr(0x5e88a8,.21,.43))
      line.position.y=-1.23
    }
    sleeve(.758,.682,2.46,pbr(0x192331,.17,.48),.013)
    const yarn=group(axis)
    for(let n=0;n<3;n++) {
      repeat(yarn,new T.CylinderGeometry(.026,.034,1,6),pbr([0xca8124,0xa05d09,0xefaf4b][n],.19,.47),84,(o,k)=>{
        const a=k*2.4+n*2*pi/3, radius=.414+.245*((k*17)%83)/83
        const tip=.04*Math.sin(k*721+n)+.065*Math.cos(k*11+n)
        const len=2.16+tip
        const start=vector(-2.16,radius*Math.cos(a+.15),radius*Math.sin(a+.15))
        const dir=vector(tip,radius*Math.cos(a),radius*Math.sin(a)).sub(start)
        o.position.copy(start).addScaledVector(dir,.5)
        o.quaternion.setFromUnitVectors(vector(0,1),dir.normalize())
        o.scale.y=len
      })
    }
    sleeve(.401,.315,2.3,white,.018)
    sleeve(.312,.21,2.3,pbr(0xdb580e,.14,.32),.014)
    const glass = group(axis)
    const cladding = rod(glass,pbr(0x81dffa,.24,.13,{transparent:true,opacity:.37,depthWrite:false,side:T.DoubleSide}),.207,3.8)
    cladding.rotation.z=-pi/2
    rod(glass,lamp(0x0096b8),.072,3.8).rotation.z=-pi/2
    rod(glass,lamp(0x8ffaff),.022,3.8,0,0,.055).rotation.z=-pi/2
    const cap=mesh(glass,new T.RingGeometry(.072,.207,64),pbr(0x82eaf4,.45,.1),1.9,0,0)
    cap.rotation.y=pi/2
    const pulses=Array.from({length:4},()=>{
      const dot=group(glass)
      mesh(dot,new T.SphereGeometry(.11,24,12),lamp(0xfaffff)).scale.x=1.94
      halo(dot,0x25eaff,1.38,0,0,.11)
      halo(dot,0x7affff,.48,0,0,.135)
      return dot
    })
    const exit=halo(glass,0x00eaff,1.45,1.91,0,.02)
    return {scene,run(t,v,time) {
      axis.rotation.order='ZXY'
      axis.rotation.set(0,-.56-.14*t,.53+.11*t)
      axis.position.z=-.66
      const spread=.18+.49*v+.33*ease(t,.02,.72)
      sleeves[0].position.x=-.25-1.1*spread
      sleeves[1].position.x=-.18-.96*spread
      yarn.position.x=-.08-.46*spread
      sleeves[2].position.x=.07-.08*spread
      sleeves[3].position.x=.18+.4*spread
      glass.position.x=.98
      pulses.forEach((dot,k)=>{
        const u=(k/4+t*1.64+time*.28)%1
        dot.position.x=-1.05+u*2.95
        dot.scale.setScalar(.96*(1-ease(u,.954,1)))
      })
      exit.material.opacity=.54+.42*Math.cos(8*pi*(t*1.64+time*.28))
    }}
  }

  function dataCenter() {
    const scene=group(root),rack=group(scene)
    const grid=texture(128,64,(c,w,h)=>{
      c.fillStyle='#414751'
      c.fillRect(0,0,w,h)
      for(let j=0;j<=8;j++)for(let k=0;k<=16;k++) {
        c.fillStyle='#06080c'
        c.beginPath()
        c.arc(8*k+4*(j%2),8*j,3,0,2*pi)
        c.fill()
      }
    })
    grid.anisotropy=4
    const duct=pbr(0xc8d1df,.08,.72,{map:grid})
    box(rack,black,2.14,4.52,2.15,.058)
    for (const sign of [-1,1]) {
      box(rack,graphite,2.24,.148,2.24,.041,0,sign*2.23,0)
      box(rack,silver,.09,4.3,.15,.014,sign*1.03,0,1.08)
      box(rack,graphite,.055,4.21,2.04,.023,sign*1.08,0,0)
      box(rack,silver,.028,4.24,.025,0,sign*1.09,0,-.96)
      for(const y of [-1.57,1.57])
        mesh(rack,new T.PlaneGeometry(1.67,.61),duct,sign*1.11,y,0).rotation.y=sign*pi/2
      box(rack,ice,.012,4.15,.011,0,sign*.969,0,1.148)
    }
    const rows=12
    const rowY=k=>1.9-k*.344
    function bays(g,m,n,x,y,z,dx=0) {
      return repeat(rack,g,m,rows*n,(o,k)=>o.position.set(x+dx*(k%n),rowY(Math.floor(k/n))+y,z))
    }
    bays(new rounded(1.89,.318,.14,2,.023),graphite,1,0,0,1.099)
    bays(new T.PlaneGeometry(.61,.248),duct,1,.418,0,1.17)
    bays(new T.BoxGeometry(.208,.248,.082),black,4,-.79,0,1.157,.233)
    bays(new T.BoxGeometry(.156,.152,.036),graphite,4,-.79,-.014,1.197,.233)
    bays(new T.BoxGeometry(.109,.015,.022),silver,4,-.79,-.077,1.214,.233)
    bays(new T.BoxGeometry(.039,.017,.021),mint,4,-.836,.087,1.198,.233)
    bays(new T.BoxGeometry(.089,.191,.047),black,1,.826,0,1.172)
    bays(new T.BoxGeometry(.042,.014,.025),ice,1,.826,.051,1.19)
    bays(new T.SphereGeometry(.023,8,6),silver,2,-1.03,0,1.153,2.06)
    const signals=[]
    for(let k=0;k<rows;k++) {
      const col=k%4===0 ? hot : mint
      box(rack,col,.034,.021,.022,0,.826,-.039+rowY(k),1.191)
      signals.push(halo(rack,col.color,.27,.823,rowY(k),1.207))
    }
    // Cavi di collegamento sulla fiancata.
    for(let k=0;k<5;k++) {
      const y=rowY(k+1)
      tube(rack,k%2?blue:graphite,new T.CatmullRomCurve3([
        vector(-.935,y,1.13),vector(-1.06,y,1.31),vector(-1.24,y-.1,1.1),
        vector(-1.2-.038*k,y-.55,.63),vector(-1.23,y-1.49,.74),
        vector(-1.16,y-1.746,1.19),vector(-.94,y-1.72,1.14)]),.031)
    }
    const moving=[]
    for(const sign of [-1,1]) {
      for(let k=0;k<3;k++) {
        const path=new T.CatmullRomCurve3([
          vector(sign*2.82,-sign*1.36+(k-1)*.34,.22),
          vector(sign*2.19,-sign*1.2+(k-1)*.26,.42),
          vector(sign*1.5,-sign*.57+(k-1)*.17,1.13),
          vector(sign*.66,-sign*.17+(k-1)*.065,1.19)])
        const m=sign<0?ice:hot
        tube(scene,lamp(m.color,{transparent:true,opacity:.43,depthWrite:false}),path,.011)
        const pulse=group(scene)
        box(pulse,m,.096,.096,.224,.029)
        halo(pulse,m.color,.76)
        moving.push({pulse,path,sign,k})
      }
    }
    return {scene,run(t,v,time) {
      rack.rotation.set(.16-.11*t,-.55+.45*t,0)
      rack.scale.setScalar(.91)
      signals.forEach((s,k)=>s.material.opacity=.55+.45*Math.sin(k*13+time*(7+k%3)+t*18))
      moving.forEach(({pulse,path,sign,k})=>{
        const f=(t*2+time*(.34+v*.45)+k/3)%1
        const u=sign<0?f:1-f
        pulse.position.copy(path.getPointAt(u))
        pulse.quaternion.setFromUnitVectors(vector(0,0,1),path.getTangentAt(u))
        pulse.scale.setScalar(Math.sin(pi*u)**.45)
      })
    }}
  }

  function retry() {
    const scene=group(root)
    const dock=group(scene,0,-1.54,0)
    box(dock,graphite,4.99,.48,1.56,.14)
    box(dock,silver,4.92,.1,1.43,.045,0,.211,0)
    box(dock,black,4.83,.16,1.35,.067,0,.22,0)
    box(dock,black,4.72,.09,.04,.019,0,-.027,.766)
    const items=[]
    for(let k=0;k<4;k++) {
      const x=(k-1.5)*1.16
      const tile=group(scene,x)
      box(tile,silver,1.03,1.32,.56,.082)
      box(tile,graphite,1.04,1.23,.57,.066)
      const image=photo.clone()
      image.repeat.set(.25,.234)
      image.offset.set(.25*k,.432)
      image.needsUpdate=true
      mesh(tile,new T.PlaneGeometry(.94,1.1),lamp(0xffffff,{map:image}),0,0,.289)
      rod(tile,black,.313,.021,0,0,.302).rotation.x=pi/2
      const num=texture(128,128,c=>{
        c.fillStyle='white'
        c.font='bold 99px Arial'
        c.textAlign='center'
        c.textBaseline='middle'
        c.fillText(k+1,64,70)
      })
      mesh(tile,new T.PlaneGeometry(.59,.59),lamp(0xffffff,{map:num,transparent:true}),0,0,.317)
      box(dock,graphite,1.08,.071,1,.03,x,.335,0)
      box(dock,black,1,.036,.69,.016,x,.365,0)
      const led=box(dock,ice,.93,.042,.024,.009,x,-.028,.791)
      const shine=halo(dock,ice.color,.47,x,-.028,.811)
      items.push({tile,led,shine})
    }
    const hole=group(scene,.58,-.52,0)
    const alert=lamp(0xff8650,{transparent:true})
    for(const side of [-1,1]) {
      for(let k=0;k<7;k++)
        box(hole,alert,.021,.117,.023,0,.51*side,(k-3)*.188,.286)
      for(let k=0;k<6;k++)
        box(hole,alert,.106,.021,.023,0,(k-2.5)*.177,.65*side,.286)
    }
    let sentAt
    return {scene,run(t,v,time) {
      scene.rotation.set(.23,.115-.16*t,0)
      scene.position.y=.79*ease(t,.6,.98)
      const sent = v>=.995
      if(!sent) sentAt=undefined
      else if(sentAt===undefined) sentAt=time
      const travel=sent ? (time===0 ? 1 : ease(time-sentAt,0,.94)) : 0
      items.forEach(({tile,led,shine},k)=>{
        const missing=k===2
        let p=ease(t,.06+.116*k,.62+.116*k)
        let size=1
        if(missing) {
          size=sent?ease(travel,0,.23):1-ease(p,.15,.57)
          if(sent) p=travel
        }
        tile.visible=size>.001
        tile.scale.setScalar(Math.max(.001,size))
        tile.position.y=mix(1.55,-.49,p)
        tile.position.z=.42*Math.sin(p*pi)
        tile.rotation.set(-.31*(1-p),.49*(1-p),.07*(1-p))
        led.material=missing && (!sent || travel<.94)?hot:p>.94?mint:ice
        shine.material.color.copy(led.material.color)
        shine.material.opacity=.55+.42*Math.cos(time*7+k)
      })
      hole.visible=travel<.93
      alert.opacity=(.78+.22*Math.sin(time*5))*(1-ease(travel,.53,.94))
    }}
  }
  const builders=[phoneRadio,fibre,dataCenter,retry]
  const scenes=[]
  return {root,update(i,t,value=.5,time=0) {
    const id=i-5
    root.visible=!!builders[id]
    if(root.visible && !scenes[id]) scenes[id]=builders[id]()
    scenes.forEach(({scene,run},n)=>{
      scene.visible=n===id
      if(scene.visible) run(t,value,time)
    })
  }}
}

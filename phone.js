// Le quattro inquadrature condividono scocca, display e fotografia.
export function makePhone(T, photo, rounded) {
  const root = new T.Group()
  function place(parent, obj, x=0, y=0, z=0) {
    parent.add(obj)
    obj.position.set(x,y,z)
    return obj
  }
  const group = (...a) => place(a[0],new T.Group(),...a.slice(1))
  const rig = group(root), back = group(rig), display = group(rig), board = group(rig)
  const metal = (color,metalness=.88,roughness=.24) => new T.MeshStandardMaterial({color,metalness,roughness})
  const lit = color => new T.MeshBasicMaterial({color,toneMapped:false})
  const titanium=metal(0xbcc4cc,.91,.32), edge=metal(0xe4e6ed,.96,.14)
  const graphite=metal(0x252731,.6,.28), black=metal(0x090b0f,.26,.16)
  const dark=lit(0x070709), gold=metal(0xd99854), white=lit(0xffffff), cyan=lit(0x75fbff)
  const mesh = (p,g,m,...xyz) => place(p,new T.Mesh(g,m),...xyz)
  const block = (p,m,x,y,z,w,h,d,r=.02) => mesh(p,new rounded(w,h,d,2,r),m,x,y,z)
  const disc = new T.CircleGeometry(1,48)
  function circle(p,m,x,y,z,r) {
    const o=mesh(p,disc,m,x,y,z)
    o.scale.setScalar(r)
    return o
  }
  function slab(p,m,z,w,h,d,r,b,x=0,y=0) {
    const a=w/2-b, c=h/2-b, k=r-b, s=new T.Shape()
    s.moveTo(-a+k,-c)
    s.absarc(a-k,-c+k,k,-Math.PI/2,0)
    s.absarc(a-k,c-k,k,0,Math.PI/2)
    s.absarc(-a+k,c-k,k,Math.PI/2,Math.PI)
    s.absarc(-a+k,-c+k,k,Math.PI,1.5*Math.PI)
    s.closePath()
    const g=new T.ExtrudeGeometry(s,{depth:d-b*2,bevelSegments:4,bevelThickness:b,bevelSize:b,curveSegments:12})
    return mesh(p,g,m,x,y,z-d/2+b)
  }

  // Bordo spazzolato, guarnizioni, interruzioni per le antenne e tasti fresati.
  slab(back,titanium,-.031,2.44,4.92,.247,.405,.035)
  slab(back,edge,.077,2.425,4.905,.035,.398,.013)
  slab(back,graphite,-.157,2.39,4.87,.038,.39,.015)
  slab(back,graphite,.099,2.385,4.865,.015,.39,.006)
  for(const side of [-1,1]){
    for(const y of [-1.845,1.845]) block(back,graphite,1.219*side,y,-.031,.006,.035,.189)
    for(const [y,h] of (side<0 ? [[1.465,.238],[.923,.42],[.408,.42]] : [[.685,.811]])){
      block(back,dark,1.22*side,y,-.031,.029,h+.024,.116)
      block(back,edge,1.234*side,y,-.031,.052,h,.096)
    }
    for(let i=0;i<6;i++) circle(back,dark,side*(.356+i*.081),-2.461,-.03,.026).rotation.x=Math.PI/2
  }
  block(back,dark,0,-2.46,-.03,.337,.018,.088)
  block(back,titanium,0,-2.47,-.03,.245,.01,.014)
  slab(display,edge,.124,2.42,4.9,.052,.408,.021)
  slab(display,black,.154,2.392,4.872,.05,.403,.022)
  slab(display,dark,.179,2.35,4.83,.009,.388,.003)

  // Il ritaglio si apre durante la macro. Il campionamento avviene sulla foto già caricata.
  const u={imageMap:{value:photo},size:{value:new T.Vector2()},zoom:{value:0},arrived:{value:1},detail:{value:.5}}
  const panel = mesh(display,new T.PlaneGeometry(1,1),new T.ShaderMaterial({
    uniforms:u,toneMapped:false,
    vertexShader:`
      varying vec2 v;
      void main(){
        v=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 v;
      uniform sampler2D imageMap;
      uniform vec2 size;
      uniform float zoom,arrived,detail;
      void main(){
        vec2 p=v-.5;
        float radius=mix(.335,.1,zoom);
        vec2 d=(abs(p)-.5)*size+radius;
        float sdf=length(max(d,0.))+min(max(d.x,d.y),0.)-radius;
        if(sdf>0.)discard;
        // Il bordo inferiore sinistro del sole è a (0.898, 0.691) in tramonto.webp.
        float factor=exp2(-zoom*(4.05+detail*3.48));
        float shift=1.-factor*mix(1.,.18,smoothstep(.35,.93,zoom));
        vec2 uv=mix(vec2(.661,.5),vec2(.898,.691),shift)+p*size*vec2(1.25,1.)/4.69*factor;
        vec3 col=texture2D(imageMap,uv).rgb;
        if(zoom>.001){
          vec2 dims=vec2(textureSize(imageMap,0));
          vec2 pos=uv*dims;
          vec3 pixel=texture2D(imageMap,(floor(pos)+.5)/dims).rgb;
          vec2 q=abs(fract(pos)-.5);
          float blur=clamp(fwidth(pos.x)*.55,.024,.23);
          float seam=smoothstep(.474-blur,.474+blur,max(q.x,q.y));
          float pixels=1./fwidth(pos.x);
          col=mix(col,pixel,smoothstep(2.,6.,pixels));
          col*=1.-.85*seam*smoothstep(4.,10.,pixels);
        }
        if(arrived<1.){
          vec2 cell=floor(v*vec2(10.,20.));
          float hash=fract(sin(dot(cell,vec2(75.947,41.353)))*4845.274);
          float f=1.15*arrived-.65*v.y-.35*hash;
          vec3 bg=vec3(.006,.013,.024)*(.5+hash);
          col=mix(bg,col,smoothstep(0.,.15,f))+vec3(.085,.48,.54)*exp(-abs(f-.041)*46.);
        }
        float gloss=smoothstep(.46,.93,v.x*.49+v.y*.91);
        col+=vec3(.055,.078,.115)*(gloss+.68*exp(sdf*75.))*(1.-zoom);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`
  }),0,0,.185)

  const controls=group(display,0,0,.19)
  slab(controls,dark,.002,.654,.165,.009,.082,.003,0,2.177)
  circle(controls,graphite,.224,2.177,.008,.047)
  circle(controls,lit(0x15213c),.224,2.177,.009,.033)
  circle(controls,lit(0x7d8fbc),.234,2.19,.01,.009)
  block(controls,white,0,-2.246,.002,.701,.023,.006)
  const send=group(controls,.78,-1.92,.012)
  circle(send,white,0,0,0,.219)
  const arrow=new T.Shape()
  arrow.moveTo(-.139,.019)
  for(const [x,y] of [[.108,.109],[.016,-.14],[-.019,-.036],[.057,.06],[-.039,-.015]]) arrow.lineTo(x,y)
  mesh(send,new T.ShapeGeometry(arrow),new T.MeshBasicMaterial({color:0x101822,side:T.DoubleSide}),.009,-.001,.003)

  // Scheda, batteria, obiettivi e circuito verso l'antenna.
  const pcb=metal(0x194643,.44,.47)
  const camera=group(back,0,0,-.183)
  camera.rotation.y=Math.PI
  slab(camera,graphite,.034,1.083,1.858,.097,.285,.032,.502,1.294)
  const lens=metal(0x0f2244,.64,.06)
  const flare=lit(0x637dc5)
  for(const y of [.91,1.74]){
    mesh(camera,new T.CylinderGeometry(.397,.417,.108,48),titanium,.584,y,.13).rotation.x=Math.PI/2
    ;[edge,dark,graphite,black,lens,dark].forEach((m,n)=>circle(camera,m,.584,y,.188+.003*n,[.391,.376,.27,.25,.185,.115][n]))
    circle(camera,flare,.532,y+.112,.21,.023)
  }
  circle(camera,edge,-.25,1.74,0,.137)
  circle(camera,lit(0xf5ebca),-.25,1.74,.005,.108)
  circle(camera,dark,-.25,1.352,0,.033)
  slab(board,pcb,0,2.226,4.57,.052,.298,.012)
  slab(board,graphite,.072,1.91,2.38,.096,.105,.023,0,-.79)
  slab(board,black,.124,1.86,2.335,.024,.094,.009,0,-.79)
  const coil=metal(0x8e5028,.84,.42)
  for(let n=0;n<11;n++) mesh(board,new T.RingGeometry(.42+.028*n,.443+.028*n,72),coil,0,-.79,.139)
  for(const y of [.91,1.74]){
    block(board,graphite,-.584,y,.112,.735,.758,.165,.073)
    ;[edge,dark,graphite,dark,lens,dark].forEach((m,n)=>circle(board,m,-.584,y,.202+.008*n,[.335,.305,.237,.207,.185,.092][n]))
    circle(board,flare,-.632,y+.111,.252,.023)
  }
  block(board,gold,.321,1.354,.059,.815,.751,.049)
  block(board,black,.321,1.354,.103,.779,.713,.081)
  block(board,graphite,.321,1.354,.156,.679,.613,.037)
  for(let n=0;n<4;n++) block(board,titanium,.34,1.46-.052*n,.177,.34-n*.036,.018,.008)
  for(let n=0;n<8;n++){
    block(board,graphite,-.1+.125*n,.654,.061,.099,.302,.062)
    block(board,gold,-.1+.125*n,.515,.095,.082,.035,.008)
    block(board,gold,.878,.688+n*.151,.065,.17,.071,.043)
  }
  block(board,edge,.38,2.116,.079,1.03,.123,.078)
  // Piedini e piste ripetuti condividono la geometria.
  function contacts(parent,material,boxes){
    const instances=place(parent,new T.InstancedMesh(new T.BoxGeometry(),material,boxes.length))
    boxes.forEach(([x,y,z,w,h,d],n)=>{
      instances.setMatrixAt(n,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z))
    })
  }
  const pins=[], traces=[]
  for(let n=0;n<16;n++){
    for (const sign of [-1,1]){
      pins.push([.32+sign*.423,1.031+n*.042,.09,.08,.019,.02])
      pins.push([.016+n*.042,1.35+sign*.394,.091,.019,.082,.02])
      pins.push([sign*1.019,-1.79+.14*n,.051,.056,.075,.037])
    }
    traces.push([n*.05,1.897,.038,.019,.288,.009])
  }
  contacts(board,gold,pins)
  contacts(board,titanium,traces)
  const plate=group(back)
  slab(plate,black,.111,2.272,4.67,.019,.344,.008)
  slab(plate,graphite,.126,2.15,4.5,.018,.28,.008)
  for(const y of [.91,1.74]){
    circle(plate,titanium,-.584,y,.141,.373)
    circle(plate,dark,-.584,y,.145,.339)
  }
  for(let n=0;n<5;n++) block(plate,black,.327+.109*n,.335,.143,.065,2.96,.014)
  block(plate,gold,.542,-1.127,.155,.572,.164,.02)
  block(plate,black,.542,-1.127,.174,.525,.112,.02)
  for(const sign of [-1,1]) for(const y of [-1.937,.237,1.931]){
    circle(plate,titanium,.951*sign,y,.152,.051)
    circle(plate,dark,.951*sign,y,.156,.024)
  }
  const trail=group(board)
  const points=[[.321,1.354,.2],[.321,1.84,.2],[.53,2.05,.2],[.53,2.19,.2],[.49,2.54,.18],[.222,3.04,.04],[-.13,3.33,-.36]].map(p=>new T.Vector3(...p))
  const route=new T.CatmullRomCurve3(points)
  mesh(trail,new T.TubeGeometry(route,36,.009,6,false),cyan)
  const dots=Array.from({length:6},()=>mesh(trail,new T.SphereGeometry(.052,12,8),white))
  const smooth=T.MathUtils.smoothstep
  function update(i,t,value=.5,time=0) {
    root.visible=[0,1,4,9].includes(i)
    if(!root.visible)return
    const reveal=i===4, end=i===9
    const zoom=i===1?smooth(t,.03,.87):0
    const split=reveal?smooth(t,0,.53):0
    const arrive=end?smooth(t,0,.82):1
    const bob=Math.sin(time*1.03)
    const pitch=-.39+.024*bob
    const yaw=.438+.038*Math.cos(time*.7)
    const roll=-.389
    rig.rotation.set(
      pitch+.36*zoom+.11*split,
      yaw-.486*zoom+.479*split-(end?.94:0),
      roll+.33*zoom+.334*split+(end?.621:0),'ZXY')
    rig.position.set(0,.034*bob-.126+.127*zoom-.19*split,0)
    rig.scale.setScalar(1-.203*split)
    back.position.z=-1.755*split
    display.position.z=1.52*split
    board.visible=split>.095
    plate.visible=board.visible
    trail.visible=split>.37
    if(reveal) dots.forEach((dot,index)=>{
      const f=(t*4+index/6+time*(.21+value*.24))%1
      route.getPointAt(f,dot.position)
      dot.scale.setScalar(Math.sin(Math.PI*f))
    })
    controls.visible=zoom<.125
    send.visible=!end
    send.scale.setScalar(1-.16*Math.sin(Math.PI*smooth(t,.58,.85))*(i===0?1:0))
    u.size.value.set(2.256+2.59*zoom,4.69+.41*smooth(zoom,0,.24))
    panel.scale.set(u.size.value.x,u.size.value.y,1)
    u.zoom.value=zoom
    u.detail.value=value
    u.arrived.value=arrive
  }
  return {root,update}
}

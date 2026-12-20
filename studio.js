import * as T from './lib/three.js'
export async function studio(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.05,110)
 camera.position.z=10
 const gen=new T.PMREMGenerator(renderer),env=new T.RoomEnvironment()
 scene.environment=gen.fromScene(env,.04).texture
 scene.environmentIntensity=1
 env.dispose();gen.dispose()
 const rig=new T.Group(),pivot=new T.Group()
 rig.add(pivot);scene.add(rig)
 function light(x,y,z,c,p){const l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l)}
 light(-3,4,6,0xffeee0,1.8);light(4,3,-4,0xffb477,3.8);light(-4,-2,-2,0xa0caff,2.4)
 const texture=await new T.TextureLoader().loadAsync('tramonto.webp')
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
 let groups=[],active=-1,rotX=0,rotY=0
 function attach(make,idx){const unit=make(T,texture,T.RoundedBoxGeometry);pivot.add(unit.root);unit.root.visible=false;groups.push({unit,idx})}
 function size(){
  const {clientWidth:w,clientHeight:h}=canvas
  if(!w||!h)return
  camera.aspect=w/h;camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(1.75,devicePixelRatio,Math.sqrt(3000000/(w*h))))
  renderer.setSize(w,h,false)
  rig.scale.setScalar(Math.min(1,w/h))
 }
 size()
 const observer=new ResizeObserver(size);observer.observe(canvas)
 function draw(i,t,value,time,other){
  if(i!==active){rotX=rotY=0;active=i}
  for(let {unit,idx} of groups){unit.root.visible=idx.includes(i);if(unit.root.visible)unit.update(i,t,value,time,other)}
  pivot.rotation.set(rotX,rotY,0)
  renderer.render(scene,camera)
 }
 const ray=new T.Raycaster()
 function pick(x,y){
  ray.setFromCamera(new T.Vector2(x,y),camera)
  const meshes=[]
  pivot.traverseVisible(o=>{if(o.isMesh&&!o.isSprite)meshes.push(o)})
  for(const hit of ray.intersectObjects(meshes,false)){
   for(let p=hit.object;p;p=p.parent){
    if(Number.isInteger(p.userData.choice)||p.userData.bit||Number.isInteger(p.userData.channel))return p.userData
   }
   if(!hit.object.material.transparent)break
  }
  return null
 }
 return {attach,draw,pick,rotate(x,y){rotX=Math.min(1,Math.max(-1,rotX+y));rotY+=x},reset(){rotX=rotY=0}}
}

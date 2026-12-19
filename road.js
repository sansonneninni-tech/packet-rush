const cv=document.getElementById('road'),g=cv.getContext('2d')
let drive=null,W,H,ratio,frame,prev=0
const mutedMotion=matchMedia('(prefers-reduced-motion: reduce)')
const tones=['#26efff','#ff42d1']
function size(){
 W=cv.clientWidth;H=cv.clientHeight;ratio=Math.min(devicePixelRatio,1.65)
 cv.width=W*ratio;cv.height=H*ratio;g.setTransform(ratio,0,0,ratio,0,0)
}
window.addEventListener('resize',size)
function stroke(points,col,width,glow=0,fill=false){
 g.beginPath();for(let [x,y] of points)g.lineTo(x,y)
 g.lineWidth=width;g.strokeStyle=col;g.shadowColor=col;g.shadowBlur=glow
 if(fill){g.fillStyle=col;g.fill()}else g.stroke()
 g.shadowBlur=0
}
function track(t){
 if(cv.hidden)return
 frame=requestAnimationFrame(track)
 if(t-prev<1000/(drive?60:30))return
 prev=t;g.clearRect(0,0,W,H)
 let n=drive?Math.min(1,(t-drive.time)/(mutedMotion.matches?180:1250)):0
 if(mutedMotion.matches)t=0
 let unit=Math.min(W/1250,H/760),mid=W/2,dx=Math.min(W*.241,H*.415),wide=Math.min(W*(W<700?.193:.113),H*.182),end=H*.572
 function xy(side,k,a=0){
 let f=Math.max(0,1-k/.54),smooth=f*f*(3-2*f)
 return [mid+side*dx*smooth+a*wide*(.78+1.55*k),end+H*.44*k]
 }
 for(let side of [-1,1]){
 let color=tones[(side+1)/2]
 const path=(a,k=0,b=1)=>Array.from({length:45},(_,j)=>xy(side,k+(b-k)*j/44,a))
 const strip=(a,b,c,k=0,l=1)=>stroke([...path(a,k,l),...path(b,k,l).reverse()],c,1,0,true)
 let x=mid+side*dx
 for(let j=0;j<4;j++)stroke([[x+(j-1.5)*wide*.46,end],[mid+(j-1.5)*wide*.025,.485*H]],color+'bb',1.8,6)
 strip(-1,1,'#090d25')
 strip(-.94,.94,side<0?'#142d4b':'#30194e')
 strip(-.79,.79,'#151834')
 strip(-.54,.54,'#1d2142')
 for(let j=0;j<15;j++){
 let f=((j+t/1900+n*7)%15)/15,k=f*f
 stroke([xy(side,k,-.94),xy(side,k,.94)],'#7477bf58',1)
 }
 for(let a of [-1,1]){
 for(let l of [.96,.78,.7,.42]){
 stroke(path(a*l),l===.96?color:l===.78?color+'99':'#848de950',l===.96?4:1.4,l===.96?14:0)
 }
 for(let j=0;j<10;j++){
 let k=((j+t/1500+n*8)%10)/10
 stroke(path(a*.86,k,k+.035),color,Math.max(1,unit*(2+5*k)),6)
 }
 }
 for(let j=0;j<3;j++){
 let a=.14+j*.053
 stroke([xy(side,a,-.24),xy(side,a-.03,0),xy(side,a,.24)],color,Math.max(2,unit*6),9)
 }
 }
 // The central platform joins the two elevated roads.
 let y=H*.76,ww=wide*1.52
 const deck=(a,k)=>[mid+ww*a*(.68+k*.85),y+k*H*.26]
 const poly=(a)=>[deck(-a*.68,0),deck(a*.68,0),deck(a,.18),deck(a,1),deck(-a,1),deck(-a,.18),deck(-a*.68,0)]
 stroke(poly(1),'#0a0c22',1,0,true);stroke(poly(.96),'#252843',1,0,true);stroke(poly(.8),'#12142e',1,0,true)
 for(let s of [-1,1]){
 let col=s<0?tones[0]:tones[1]
 stroke([deck(0,0),deck(s*.68,0),deck(s,.18),deck(s,1)],col,3,13)
 for(let j=0;j<9;j++)stroke([deck(s*.82,j*.1+.19),deck(s*.96,j*.1+.19)],col,2)
 }
 for(let j=0;j<3;j++){
 g.beginPath();g.ellipse(mid,y+H*.06,wide*(.42+.13*j),H*(.022+j*.007),0,0,Math.PI*2);g.strokeStyle=['#fff2a1','#ffbc24','#ffae3155'][j];g.lineWidth=2;g.shadowColor='#ffad00';g.shadowBlur=14;g.stroke();g.shadowBlur=0
 }
 for(let j=1;j<=48;j++){
 let k=(j*.618+t*.00007)%1
 g.fillStyle=j%2?'#ffffffbb':'#99ecff88';g.fillRect((j*91.423%100)*W/100,H*(.8-k*.6),j%3+1,2)
 }
 let avatar=document.getElementById('avatar')
 if(!avatar)return
 let q=n*n,[x1,y1]=xy(drive?.s||1,.54*(1-q))
 avatar.style.transform='translate(-50%,-90%) translate('+(x1-mid)+'px,'+(y1-H*.81+Math.sin(t/300)*4)+'px) rotate('+((drive?.s||0)*Math.sin(n*Math.PI)*15)+'deg) scale('+(1-.84*q)+')'
 if(n>=1){let fn=drive.done;drive=null;fn()}
}
function roadOn(){cancelAnimationFrame(frame);cv.hidden=false;size();frame=requestAnimationFrame(track)}
function roadOff(){cancelAnimationFrame(frame);cv.hidden=true;drive=null}

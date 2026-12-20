export const books=[
 {id:'foto',name:'Il viaggio di una foto',blurb:'Dal tuo telefono allo schermo di Giulia',count:10},
 {id:'algoritmi',name:'Come ritrovi una foto?',blurb:'Trova il tramonto in tre mosse',count:10},
 {id:'montaggio',name:'Dentro il montaggio',blurb:'Fai tornare fluida l’anteprima del video',count:8},
 {id:'percorsi',name:'La strada più veloce',blurb:'Consegna il video anche se si rompe un cavo',count:11},
 {id:'difesa',name:'Come difenderti',blurb:'Verifica un avviso e proteggi la tua galleria',count:8},
 {id:'sito',name:'Come funziona un sito',blurb:'Ripara il cuore che non risponde al tocco',count:10},
 {id:'imparare',name:'Come impara una macchina?',blurb:'Insegna al computer a riconoscere il sole',count:10}
]
const query=new URLSearchParams(location.search)
export const chapter=books.findIndex((b,i)=>query.get('capitolo')===b.id||+query.get('capitolo')===i+1)
export const number=Math.max(0,chapter)+1
export const book=books[number-1],following=books[number]
export const photo=number===1
export const folder=photo?'audio/':'audio/'+book.id+'/'
export const startScene=Math.max(0,Math.min(book.count-1,Math.floor(+query.get('scena')||1)-1))
export function url(b,i=0){return '?capitolo='+b.id+(i?'&scena='+(i+1):'')}
const key=b=>'dentro.v1.'+b.id
function read(b){
 try{return JSON.parse(localStorage.getItem(key(b)))||{}}catch{return {}}
}
export function remember(i,done=false){
 if(!i&&!done)return
 const prev=read(book)
 try{localStorage.setItem(key(book),JSON.stringify({scene:i,done:done||prev.done||false}))}catch{}
}
export function library(){
 return books.map((b,j)=>{
  let state=read(b)
  const n=String(j+1).padStart(2,'0')
  let saved=Number.isInteger(state.scene)&&state.scene>0&&state.scene<b.count?state.scene:0
  return '<div class="chapterCard'+(b===book?' current':'')+'">'+
   '<a href="'+url(b)+'"><img alt="" src="copertine/'+b.id+'.webp"><span><small>'+n+'　/　'+b.count+' scene'+(state.done?'　✓ Prova riuscita':b===book?'　In corso':'')+'</small><b>'+b.name+'</b><span>'+b.blurb+'</span></span></a>'+
   (saved&&!state.done?'<a class="resumeLink" href="'+url(b,saved)+'">Riprendi dalla scena '+(saved+1)+' →</a>':'')+'</div>'
 }).join('')
}

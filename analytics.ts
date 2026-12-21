// Use the games site's property only on the public game. Local play stays offline.
const enabled=location.hostname==='games.h4rz.dev'
const id='G-M2V8LZ9PF3'
function tag(..._args:unknown[]){
 window.dataLayer.push(arguments)
}
declare global { interface Window { dataLayer:unknown[] } }
if(enabled){
 window.dataLayer??=[]
 tag('js',new Date())
 tag('config',id)
 const script=document.createElement('script')
 script.async=true
 script.src='https://www.googletagmanager.com/gtag/js?id='+id
 document.head.appendChild(script)
}
export function track(event:string,params:Record<string,string>={}){
 if(enabled)tag('event',event,{game:'before-the-conch',...params})
}

// Deliberately never speak with an unspecified voice. A browser default can
// route speech off device, and voice availability may change after page load.
let active:SpeechSynthesisUtterance|null=null
let control:HTMLButtonElement|null=null
let refresh=()=>{}
function voice(){
 try{
  const voices=window.speechSynthesis?.getVoices().filter(v=>v.localService===true&&/^en([-_]|$)/i.test(v.lang))
  return voices?.find(v=>/^en[-_]IN$/i.test(v.lang))||voices?.[0]
 }catch{return undefined}
}
export function stopReading(){
 if(!active)return
 active=null
 try{window.speechSynthesis.cancel()}catch{}
 if(control)control.textContent='Read aloud'
}
export function offerReading(button:HTMLButtonElement,line:string,volume:number){
 control=button
 refresh=()=>{button.hidden=!volume||!voice()||!window.SpeechSynthesisUtterance}
 refresh()
 function unavailable(){
  button.disabled=true
  button.textContent='Voice unavailable'
 }
 button.setAttribute('aria-live','polite')
 button.onclick=()=>{
  if(active){stopReading();return}
  const local=voice()
  if(!local||!volume||document.hidden){button.hidden=true;return}
  try{
   const utterance=new SpeechSynthesisUtterance(line)
   utterance.voice=local;utterance.lang=local.lang;utterance.volume=volume
   // Some embedded browsers list local voices but end silently on speak().
   const requested=performance.now()
   let started=false
   utterance.onstart=()=>{started=true}
   function finish(failed:boolean){
    if(active!==utterance)return
    active=null
    if(failed)unavailable()
    else button.textContent='Read aloud'
   }
   utterance.onend=()=>finish(!started&&performance.now()-requested<250)
   utterance.onerror=()=>finish(true)
   active=utterance;button.textContent='Stop reading'
   window.speechSynthesis.speak(utterance)
  }catch{stopReading();unavailable()}
 }
}
try{window.speechSynthesis?.addEventListener('voiceschanged',()=>refresh())}catch{}
window.addEventListener('blur',stopReading)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopReading()})

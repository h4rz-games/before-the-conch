const canvas=document.querySelector('canvas')!
function retry(message:string){
 document.getElementById('status')!.remove()
 const box=document.getElementById('opening')!
 const note=document.createElement('p'),button=document.createElement('button')
 note.textContent=message
 button.textContent='Retry'
 button.onclick=()=>location.reload()
 box.append(note,button)
}
let gl
try{gl=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true})}
catch{gl=null}
if(!gl){
 retry('WebGL 2 is unavailable. Enable graphics acceleration or open this page in a recent browser on a compatible device.')
}else{
 try{
  await import('./main')
  document.getElementById('opening')!.remove()
 }catch(error){
  console.error(error)
  retry('The world could not load. Check your connection and try again.')
 }
}

import {FileLoader} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

const names=['people','ranks','procession','bullock','conch']
const bar=document.querySelector<HTMLProgressElement>('#load')!
const stage=document.getElementById('stage')!, detail=document.getElementById('detail')!
const transfers=names.map(()=>({loaded:0,total:0}))
let decoded=0
function report(){
 const bytes=transfers.reduce((n,f)=>n+f.loaded,0)
 const total=transfers.every(f=>f.total>0&&f.loaded<=f.total)?transfers.reduce((n,f)=>n+f.total,0):0
 const mib=(n:number)=>(n/1048576).toFixed(1)
 stage.textContent=total&&bytes===total?'Reading the models':'Loading the models'
 detail.textContent=(bytes?mib(bytes)+(total?' / '+mib(total):'')+' MiB  ·  ':'')+decoded+' of '+names.length+' ready'
 bar.value=total?bytes/total:decoded/names.length
}
report()
async function loadModel(url:string,progress:(e:ProgressEvent)=>void){
 const loader=new GLTFLoader()
 const revision=url==='./people.glb'?'?v=2':''
 if(!import.meta.env.PROD||typeof DecompressionStream==='undefined')return loader.loadAsync(url+revision,progress)
 const file=new FileLoader().setResponseType('blob')
 const packed=await file.loadAsync(url+'.bin'+revision,progress) as Blob
 const stream=packed.stream().pipeThrough(new DecompressionStream('gzip'))
 const data=await new Response(stream).arrayBuffer()
 return loader.parseAsync(data,'./')
}
export const [people,ranks,procession,bullock,conch]=await Promise.all(names.map(async(name,i)=>{
 const {scene}=await loadModel('./'+name+'.glb',e=>{
  transfers[i]={loaded:e.loaded,total:e.lengthComputable?e.total:0}
  report()
 })
 decoded++
 report()
 return scene
}))

const stages=['Indraprastha and the Yamuna','Maya Sabha and the bazaar','Kurukshetra','The celestial vision','First light over the city']
export function prepare(i:number){
 stage.textContent=stages[i]
 detail.textContent='Preparing scene  ·  '+(i+1)+' of '+stages.length
 bar.className="scene"
 bar.value=i/stages.length
 // Let the browser paint this stage before starting the next synchronous batch.
 return new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))
}

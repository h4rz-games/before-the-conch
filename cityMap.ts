import {PerspectiveCamera,Vector3} from 'three'
import './cityMap.css'

// Pin order follows the city's landmarks. Each drawing uses the same 24-unit grid.
const activities=[
 ['Great Gate','East stair · Rooftops and watch gong','M3 21V7H21V21H16V14Q12 7 8 14V21ZM2 7L12 3L22 7M5 4V2M19 4V2'],
 ['Bazaar','Join the musicians','M3 10L6 4H18L21 10Q19 15 15 11Q12 15 9 11Q5 15 3 10ZM5 13V20H19V13M9 4L8 10M15 4L16 10'],
 ['Lotus Gardens','Walk with Krishna to the ghats','M12 19Q2 18 2 9Q9 10 12 19Q15 10 22 9Q22 18 12 19ZM8 11Q8 6 12 3Q16 6 16 11M6 21H18'],
 ['Royal Ghats','Row on the Yamuna','M2 13H22L18 18H6ZM12 13V2L20 10H12M2 21Q5 19 9 21T16 21T22 21'],
 ['Archery','Shoot the reflected fish','M4 3Q20 5 21 20L4 3ZM3 21L21 3M15 3H21V9'],
 ['Maya Sabha','Cross the crystal bridge','M2 20H22M4 17V11H20V17M9 17V11M15 17V11M6 9Q6 5 12 3Q18 5 18 9ZM12 3V1'],
 ['Stables','Ride the mare · Mounted archery','M4 21Q4 12 10 9L8 3L13 5L16 2L16 7L22 15L19 18L13 15L12 21M15 10H16M4 13L3 8L6 5'],
 ['Pavilion','Vishwaroop · Chakravyuha practice','M12 2a10 10 0 1 0 10 10M12 6a6 6 0 1 0 6 6M12 10a2 2 0 1 0 2 2M12 12L21 3']
]
// These are short descriptions of the text, not quotations or location claims.
const passages=[
 'Ādi 1.199.29–34 · A deep moat, pale walls and gates like Garuḍa’s wings.',
 'Ādi 1.199.37–38 · Merchants and skilled artisans come from many lands.',
 'Ādi 1.199.39–46 · Flowering groves ring the city. Peacocks and koels call.',
 'Ādi 1.199.45–46 · Lotus ponds draw waterbirds. The boat route is imagined.',
 'The reflected shot here is an imagined training exercise.',
 'Sabhā 2.3.23–32 · Visitors mistake the clear, jewel-lined pool for land.',
 'The stable and Nakula’s lesson are imagined for this journey.',
 'An imagined pavilion with a moving strategy board and a celestial vision.'
]
const icon=i=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${activities[i][2]}"/></svg>`
export function cityMap(places,visited,free,pos,task,rider,tracked,plan){
 const selected=tracked??task?.place??(free?7:rider?.stage==='waiting'?1:6)
 const pins=activities.map(([name],i)=>`<button class="site" data-site="${i}" aria-label="${name}" aria-pressed="${selected===i}">${icon(i)}<span>${name}</span></button>`).join('')
 const choices=activities.map(([name,activity],i)=>{
  const story=task?.place===i
  const event=i===1&&rider?.stage==='waiting'
  const distance=Math.round(Math.hypot(pos.x-places[i][1],pos.z-places[i][2]))
  const travel=free||visited.has(name)||story
  const label=event?'Help the girl or carry the warning':story?task.label.replace(' · West passage',''):activity
  return `<div class="siteInfo" data-info="${i}" ${i===selected?'':'hidden'}>
    <div><small>${name} · <span class="meters">${distance} m</span>${story?' · Journey':''}</small><strong>${label}</strong><span class="sourceNote">${passages[i]}</span></div>
    <div class="siteActions"><button data-a="${tracked===i?'untrack':'track'+i}">${tracked===i?(task?'Resume journey':'Stop guiding'):'Guide me'}</button>
    ${travel?`<button data-a="map${i}">Fast travel</button>`:''}</div></div>`
 }).join('')
 return `<div class="worldMap" role="dialog" aria-label="Indraprastha" data-selected="${selected}">
  <div class="mapTop"><button data-a="Back" aria-label="Close map">×</button><button data-chart aria-label="Illustrated map" title="Illustrated map"><svg viewBox="0 0 24 24"><path d="M2 5L9 2L15 5L22 2V19L15 22L9 19L2 22ZM9 2V19M15 5V22"/></svg></button><div>Indraprastha</div><button data-zoom>Look closer</button></div>
  <svg class="parchment" viewBox="-68 -64 166 128">${plan}</svg>
  <svg class="walkLine"><polyline/><polyline/></svg>
  <div class="sites">${pins}<i class="you" aria-label="You"></i>${rider?`<i class="herald" aria-label="Messenger"></i>`:''}</div>
  <div class="mapFoot">${choices}</div></div>`
}
const camera=new PerspectiveCamera(46,1,.15,650)
const point=new Vector3()
let routeIndex=-1,route:{x:number,z:number}[]=[]
let lastMap:HTMLElement|null=null,zoom=0,focusX=0,focusZ=0
export function survey(map:HTMLElement,places,pos,yaw,rider,dt,path){
 if(lastMap!==map){
  lastMap=map;zoom=0;routeIndex=-1
  map.onclick=e=>{
   const target=e.target as HTMLElement
   const travel=target.closest<HTMLButtonElement>('[data-a^="map"]')
   if(travel&&!map.classList.contains('closer')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    e.stopPropagation()
    map.classList.remove('chart')
    map.classList.add('closer','diving')
    setTimeout(()=>{if(map.isConnected)travel.click()},570)
    return
   }
   if(target.closest('[data-zoom]')){
    map.classList.remove('chart')
    map.classList.toggle('closer')
   }
   if(target.closest('[data-chart]')){
    map.classList.remove('closer')
    map.classList.toggle('chart')
   }
   map.querySelector('[data-chart]').setAttribute('aria-pressed',String(map.classList.contains('chart')))
   const pin=target.closest<HTMLElement>('[data-site]')
   if(pin){
    map.dataset.selected=pin.dataset.site
    map.querySelectorAll<HTMLElement>('[data-site]').forEach(p=>p.setAttribute('aria-pressed',String(p===pin)))
    map.querySelectorAll<HTMLElement>('[data-info]').forEach(p=>p.hidden=p.dataset.info!==pin.dataset.site)
   }
   map.querySelector('[data-zoom]').textContent=map.classList.contains('closer')?'Whole city':'Look closer'
  }
 }
 const w=innerWidth,h=innerHeight,portrait=w<h,short=h<=500
 const index=Number(map.dataset.selected),[,x,z]=places[index]
 if(routeIndex!==index){
  routeIndex=index
  route=[pos,...path(index)]
  if(route.length>1){
   let length=0
   for(let i=1;i<route.length;i++)length+=Math.hypot(route[i].x-route[i-1].x,route[i].z-route[i-1].z)
   map.querySelector('[data-info="'+index+'"] .meters').textContent=Math.round(length)+' m'
  }
 }
 const close=map.classList.contains('closer')
 const step=matchMedia('(prefers-reduced-motion: reduce)').matches?1:1-Math.exp(-dt*6)
 if(zoom<.001){focusX=x;focusZ=z}
 zoom+=(Number(close)-zoom)*step
 focusX+=(x-focusX)*step;focusZ+=(z-focusZ)*step
 const cx=4+(focusX-4)*zoom,cz=9+(focusZ-9)*zoom
 const distance=Math.max(short?155:181,124*h/w)*(1-zoom)+Math.max(37,33*h/w)*zoom
 const angle=.97-.37*zoom
 camera.aspect=w/h
 camera.position.set(cx,distance*Math.sin(angle),cz+distance*Math.cos(angle))
 camera.lookAt(cx,0,cz)
 camera.updateProjectionMatrix()
 camera.projectionMatrix.elements[9]=portrait?-.045:short?-.07:-.025
 camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
 camera.updateMatrixWorld()
 const chart=map.classList.contains('chart')
 const sheet=chart?map.querySelector('.parchment').getBoundingClientRect():null
 function project(x,z,y=0){
  if(sheet)return [sheet.left+(x+68)*sheet.width/166,sheet.top+(z+64)*sheet.height/128]
  point.set(x,y,z).project(camera)
  return [(point.x+1)*w/2,(1-point.y)*h/2]
 }
 const line=route.map(p=>project(p.x,p.z,p.z< -8?1.5:0).join(',')).join(' ')
 for(const l of map.querySelectorAll('polyline'))l.setAttribute('points',line)
 function locate(el:HTMLElement,[x,y]:number[]){
  el.style.left=x+'px';el.style.top=y+'px'
 }
 const sites=map.querySelector('.sites').children
 const player=project(pos.x,pos.z,pos.y)
 const pins:number[][]=[]
 for(let i=0;i<places.length;i++){
  const [,px,pz]=places[i]
  const p=project(px,pz,[6,0,0,0,1,7,1,4][i])
  if(i===4)p[1]-=short||chart?15:14
  if(i===6)p[0]-=short||chart?19:12
  if(i===0)p[0]+=45
  if(i===1&&(short||chart))p[0]-=6
  if(i===3)p[0]+=chart?28:16
  if(i===2&&chart){p[1]-=15;p[0]+=9}
  if(Math.hypot(player[0]-p[0],player[1]-p[1])<32)p[0]=player[0]+(i===4||i===6||i===2?-37:37)
  p[0]=Math.min(w-25,Math.max(25,p[0]))
  // Fan out touch targets when the entire city fits a short screen.
  for(const [x,y] of pins){
   if(Math.abs(p[0]-x)<45&&Math.abs(p[1]-y)<45){
    if(i===6)p[1]=y+45
    else p[0]=x+(p[0]<x?-45:45)
   }
  }
  pins.push(p)
  locate(sites[i] as HTMLElement,p)
 }
 const you=sites[places.length] as HTMLElement
 locate(you,player)
 you.style.transform='translate(-50%,-50%) rotate('+(-yaw)+'rad)'
 if(rider)locate(sites[places.length+1] as HTMLElement,project(rider.x,rider.z,2))
 return camera
}

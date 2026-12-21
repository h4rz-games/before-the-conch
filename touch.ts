import './touch.css'

export const mobile=()=>matchMedia('(any-pointer:coarse)').matches||innerWidth<=900||navigator.maxTouchPoints>0

export function controls(canvas,press,look,draw,release,startAudio){
 const layer=document.createElement('div')
 layer.id='touch'
 document.body.append(layer)
 const add=(id,label,parent=layer)=>{
  const b=document.createElement('button')
  b.dataset.key=id;b.textContent=label;parent.append(b)
  return b
 }
 const row=cls=>{
  const node=document.createElement('div');node.className=cls;layer.append(node);return node
 }
 const top=row('tools'),actions=row('actions'),tour=row('tour')
 const menu=add('escape','Menu',top),map=add('m','Map',top),timeline=add('t','Days',top),view=add('v','View',top)
 const photo=add('p','Done',top),hide=add('h','Hide',top)
 const jump=add(' ','Jump',actions),mount=add('f','Ride',actions),fire=add('draw','Draw',actions)
 const up=add('e','Rise',actions),down=add('q','Lower',actions)
 const use=add('e','Interact'),stick=add('stick','')
 stick.setAttribute('aria-label','Move. Push to the edge to run.')
 stick.innerHTML='<span></span><small>Run</small>'
 const knob=stick.firstElementChild as HTMLElement
 const laneKeys=row('laneKeys'),pace=add('w','Trot',laneKeys)
 add('r','Retry',laneKeys)
 const leaveLane=add('e','Leave',top)
 const pause=add(' ','Pause',tour)
 add('r','Restart',tour);add('escape','Exit',tour)
 const state={x:0,y:0,run:false,lift:0,stick:null as {x:number,y:number}|null}
 const active=new Map()
 let displayed='',showing=false,canLook=false,restore=false,last='',lastMode='',fade=0
 function clear(){
  if([...active.values()].some(p=>p.kind==='draw'))release(false)
  active.clear();state.stick=null;state.x=state.y=state.lift=0;state.run=false
  knob.style.transform='';stick.classList.remove('fast')
 }
 function scrub(){
  clearTimeout(fade);tour.classList.remove('faded')
  fade=window.setTimeout(()=>tour.classList.add('faded'),3200)
 }
 function move(e){
  const p=active.get(e.pointerId)
  if(!p)return
  if(p.kind==='stick'){
   const x=e.clientX-p.x,y=e.clientY-p.y,r=Math.hypot(x,y),d=Math.max(r,p.radius)
   // Follow mode needs continuous angles through both axes. Keep the
   // original per-axis thresholds for other controls such as rowing.
   state.stick.x=r>7?x/d:0;state.stick.y=r>7?-y/d:0
   state.x=Math.abs(x)>7?x/d:0;state.y=Math.abs(y)>7?-y/d:0
   state.run=r>p.radius*1.16
   stick.classList.toggle('fast',state.run)
   knob.style.transform='translate('+x/d*p.radius+'px,'+y/d*p.radius+'px)'
  }else if(p.kind==='look'||p.kind==='draw'){
   look(e.clientX-p.x,e.clientY-p.y);p.x=e.clientX;p.y=e.clientY
  }
 }
 function downPointer(e){
  if(!showing||e.button!==0)return
  if(restore){e.preventDefault();press('h');return}
  if(!tour.hidden){scrub();return}
  const target=e.target.closest('button')
  const kind=target?.dataset.key||'look'
  if(!canLook&&kind==='look'||kind==='look'&&e.pointerType==='mouse')return
  if(target&&target!==stick&&target!==up&&target!==down&&target!==fire)return
  if([...active.values()].some(p=>p.kind===kind))return
  e.preventDefault()
  startAudio()
  const area=target||canvas
  if(area.hasPointerCapture(e.pointerId)===false&&e.isTrusted)area.setPointerCapture(e.pointerId)
  const p={kind,x:e.clientX,y:e.clientY,radius:0}
  if(kind==='stick'){
   state.stick={x:0,y:0}
   const r=stick.getBoundingClientRect()
   p.x=r.x+r.width/2;p.y=r.y+r.height/2;p.radius=r.width*.33
  }else if(kind==='draw')draw()
  else if(target===up||target===down)state.lift=target===up?1:-1
  active.set(e.pointerId,p);move(e)
 }
 function end(e){
  const p=active.get(e.pointerId)
  if(!p)return
  active.delete(e.pointerId)
  if(p.kind==='draw')release(e.type==='pointerup')
  if(p.kind==='stick'){
   state.stick=null;state.x=state.y=0;state.run=false;knob.style.transform='';stick.classList.remove('fast')
  }
  if(p.kind==='e'||p.kind==='q')state.lift=0
 }
 for(const area of [canvas,layer])area.addEventListener('pointerdown',downPointer)
 window.addEventListener('pointermove',move)
 for(const name of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(name,end,true)
 for(const name of ['blur','resize','orientationchange'])window.addEventListener(name,clear)
 document.addEventListener('visibilitychange',clear)
 layer.onclick=e=>{
  const b=(e.target as HTMLElement).closest('button')
  if(!b||[stick,fire,up,down].includes(b))return
  if(b===pause)scrub()
  press(b.dataset.key)
 }
 function update({trial,mode,panel,hidden,paused,day,riding,changing,inFlight,nearHorse,aim,aligning,stargazing,afloat,action,prompt,high}){
  const enabled=mobile(),key=[!!trial,enabled,mode,panel,hidden,day,aim,aligning,afloat,riding,changing,high].join('/')
  if(last!==key){
   clear();last=key;displayed=''
   stick.lastElementChild.textContent=afloat?'Row':'Run'
   stick.setAttribute('aria-label',afloat?'Row forward or back. Move sideways to steer.':'Move. Push to the edge to run.')
   layer.classList.toggle('overhead',high&&mode==='play'&&!panel)
   document.body.classList.toggle('mobile',enabled)
   document.body.classList.toggle('photo',panel==='photo')
   document.body.classList.toggle('playing',mode==='play')
   showing=enabled&&mode!=='intro'&&(!panel||panel==='photo')
   restore=hidden;layer.hidden=!showing||hidden
   canLook=mode==='play'
   if(mode==='tour'&&lastMode!=='tour')scrub()
   lastMode=mode
  }
  if(!showing||hidden)return
  const displayKey=key+'|'+trial?.fast+'|'+trial?.ended+'|'+paused+'|'+inFlight+'|'+nearHorse+'|'+!!action+'|'+prompt
  if(displayed===displayKey)return
  displayed=displayKey
  const flying=panel==='photo',play=mode==='play',shoot=aim||day===19||!!trial
  laneKeys.hidden=leaveLane.hidden=!trial
  pace.hidden=!!trial?.ended
  pace.textContent=trial?.fast?'Walk':'Trot'
  top.hidden=mode==='tour'||mode==='vision'
  menu.hidden=flying;menu.textContent=play?aligning?'Leave':'Menu':'Skip'
  view.hidden=!play||flying||shoot||aligning||high
  timeline.hidden=!play||flying||!day
  map.hidden=!play||flying||!!day||aligning||!!trial
  photo.hidden=hide.hidden=!flying
  tour.hidden=mode!=='tour';pause.textContent=paused?'Resume':'Pause'
  tour.classList.toggle('paused',paused)
  stick.hidden=!!trial||!play||!flying&&(aim||aligning||high)
  actions.hidden=!play
  fire.hidden=!!trial?.ended||flying||!shoot||inFlight
  jump.hidden=changing||flying||afloat||shoot||aligning||high
  mount.hidden=!!trial||changing||flying||!nearHorse&&!riding
  mount.textContent=riding?'Dismount':'Mount'
  up.hidden=down.hidden=!flying
  use.hidden=!play||flying||!action||riding
  if(!use.hidden){
   const label=afloat?'Return to shore':aligning&&prompt.includes('Drag')?(stargazing?'Align the star':'Align the lotus'):prompt.replace(/^E\s*·\s*/,'')
   if(use.textContent!==label)use.textContent=label
  }
 }
 return {state,update}
}

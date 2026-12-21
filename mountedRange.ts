// An imagined riding exercise. Shots face a woven screen, away from the stalls.
export const railX=-20.1,startZ=33.55,finishZ=21.1
export const rounds=[29,25,21],faceX=-16.8,height=1.82,radius=.84
export function mountedRange(yard,group,use,put,walls){
 const straw=0xe8af57,reeds=0xb56328,cord=0xffe5a5,teal=0x00666a,red=0xae2922,wood=0x733119
 const b=(...a)=>put('b',...a),rod=(...a)=>put('c',...a)
 const half=Math.PI/2
 for(const s of [-1,1]){
  b(railX+s*1.04,.016,26.9,.108,.024,13.8,teal)
  b(railX+s*1.15,.016,26.9,.048,.021,13.8,straw)
  for(let i=0;i<=13;i++)b(railX+s*1.04,.03,20.36+i,.18,.018,.18,cord,Math.PI/4)
 }
 for(const z of [startZ,finishZ])for(let i=-1;i<=1;i++)b(railX,.02,z+.12*i,2.14,.023,.083,i?straw:red)
 // A continuous backstop catches a late release between two straw bosses.
 walls.push([-16.45,25.98,.78,6.93])
 for(let i=0;i<4;i++){
  const z=19.38+i*4.45
  put('wood',-16.22,1.59,z,.145,3.18,.145,wood)
  put('urn',-16.22,3.14,z,.129,.31,.129,straw)
 }
 for(let i=0;i<36;i++)b(-16.27,.09+i*.083,26.05,.075,.085,13.37,[0x8d4e23,0x985b2c,0xa36331,0x884721][i%4])
 for(let i=0;i<39;i++)b(-16.324,1.54,19.41+i*.348,.036,2.95,.027,i%3?straw:wood)
 for(const y of [.16,2.95,3.08])b(-16.32,y,26.05,.16,.095,13.42,y===2.95?straw:teal)
 const medals=[]
 for(const z of rounds){
  for(const s of [-1,1]){
   put('wood',faceX+.29,.84,z+s*.36,.129,1.77,.126,wood,0,0,s*.24)
   b(faceX+.26,.24,z+s*.51,.187,.095,.16,straw)
  }
  rod(faceX+.216,height,z,radius,.296,radius,reeds,0,half)
  for(let i=0;i<17;i++){
   const r=radius-.047*i
   put('r',faceX+.068,height,z,r,r,.84,i%2?straw:cord,half)
  }
  for(let i=0;i<40;i++){
   const a=i*Math.PI/20
   b(faceX+.03,height+Math.cos(a)*.778,z+Math.sin(a)*.778,.069,i%5?.087:.172,.04,i%5?reeds:teal,0,0,a)
  }
  for(const [i,r] of [.62,.54,.40,.27,.16,.065].entries())
   rod(faceX+.02-i*.008,height,z,r,.018,r,[teal,cord,red,cord,red,straw][i],0,half)
  const medal=group(yard,faceX-.066,height,z)
  medals.push(medal);medal.visible=false;use(medal)
  for(const r of [.68,.88])put('r',0,0,0,r,r,.72,0xffffaa,half)
  for(let i=0;i<12;i++)put('o',0,.95*Math.cos(i*Math.PI/6),.95*Math.sin(i*Math.PI/6),.044,.044,.044,0xffffaa)
  use(yard)
 }
 const bolt=group(yard)
 use(bolt)
 b(0,0,-.48,.024,.024,.96,wood)
 put('k',0,0,-.07,.043,.17,.043,0xffffaa,0,0,half)
 for(const s of [-1,1])put('o',0,s*.032,-.84,.012,.041,.133,s>0?red:cord)
 bolt.visible=false;use(yard)
 return {medals,bolt}
}

// Fixed side sight. The moving mount carries the reticle across each target.
// A short draw drops below the centre, a held draw flies through the ring.
export function ridingPass(){
 const struck=new Set<number>()
 let fast=false,running=false,z=startZ,flight=null,feedback='',linger=0
 const lead=1.48
 const aim=(pull:number)=>{
  const drop=1.25*Math.max(0,1-pull/.45)**2
  const index=rounds.findIndex(at=>Math.hypot(z-lead-at,drop)<radius)
  return {index,drop}
 }
 return {
  get fast(){return fast},get z(){return z},get lead(){return lead},
  get ended(){return z<=finishZ&&!flight},
  get ready(){return !running},get wide(){return this.ready||this.ended},get flying(){return !!flight},
  pace(){fast=!fast},
  start(){running=true},
  release(pull,origin){
   if(flight||this.ended)return
   const {index,drop}=aim(pull)
   const end=origin.clone().set(index<0?-16.36:faceX-.04,height-drop,z-lead)
   flight={origin,end,index,time:0}
   linger=0
  },
  update(dt,range,score){
   let won=false
   if(running)z=Math.max(finishZ,z-dt*(fast?3.25:1.48))
   linger-=dt
   const {bolt,medals}=range
   if(flight){
    const a=flight
    const t=Math.min(1,a.time+=dt/.235)
    bolt.visible=true
    bolt.position.lerpVectors(a.origin,a.end,t)
    bolt.position.y+=.14*Math.sin(Math.PI*t)
    bolt.lookAt(a.end.clone().sub(a.origin).add(bolt.position))
    if(t===1){
     const hit=a.index>=0,repeat=struck.has(a.index)
     feedback=hit?repeat?'Already marked':'Hit':'Miss'
     linger=.78
     score.play('drum',.32,hit?1.32:.85)
     if(hit){
      struck.add(a.index);medals[a.index].visible=true
      score.play('bronze',.26,1+.14*struck.size)
      won=!repeat&&struck.size===2
     }
     flight=null
    }
   }else if(linger<=0)bolt.visible=false
   return won
  },
  hud(pull,phone){
   const aimed=aim(pull).index
   const aligned=pull>0&&aimed>=0&&!struck.has(aimed)
   const cue=this.ended?(struck.size>=2?'Exercise complete · Journal updated':'Try again') : this.ready?(phone?'Hold Draw to ride':'Hold mouse or Space to ride'):this.flying?'Arrow away':
    aligned?'Release':linger>0?feedback:pull?'Wait for green':phone?'Hold Draw':'Hold mouse or Space'
   const controls=phone?'':(this.ended?'':' · W change pace')+' · R retry · E leave'
   const title=this.ready?'Imagined exercise · Hit two':(fast?'Trot':'Walk')+' · '+struck.size+' / 3'
   return '<header>'+title+'</header><footer><span>'+cue+controls+'</span></footer>'+
    (this.wide?'':'<div class="saddleAim" style="color:'+(aligned?'#77ffcf':'#fff3bf')+'">⊙</div>')
  }
 }
}

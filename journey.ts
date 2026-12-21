// The courier is an invented witness. The epic's events remain outside the player's control.
export type Journey={step:number,river?:number,ferry?:boolean,led?:boolean,tended?:boolean,demo?:boolean,reply?:"notice"|"wait",sunrise?:"direct"|"guide"|"ride",promise?:"guide"|"ride",escorted?:"guide"|"ride",homecoming?:boolean,answer?:string,shot?:boolean,teaching?:string,returning?:boolean}
export function restoreJourney(data):Journey{
 if(!data||!Number.isInteger(data.step)||data.step<0||data.step>6)return {step:6}
 return {step:data.step,river:Number.isFinite(data.river)&&data.river>=26&&data.river<=42?data.river:undefined,
  ferry:data.ferry===true,led:data.led===true,tended:data.tended===true,demo:data.demo===true,
  reply:data.reply==="notice"||data.reply==="wait"?data.reply:undefined,
  sunrise:["direct","guide","ride"].includes(data.sunrise)?data.sunrise:undefined,
  homecoming:data.homecoming===true,
  escorted:data.escorted==='guide'||data.escorted==='ride'?data.escorted:undefined,
  promise:data.promise==="guide"||data.promise==="ride"?data.promise:undefined,answer:data.answer==='hand'?'hand':data.answer==='wait'?'wait':undefined,shot:!!data.shot,teaching:data.teaching,returning:!!data.returning}
}
export function courierEnding(j:Journey){
 const lesson=j.reply==='wait'?'to wait':j.reply==='notice'?'to notice what moves':
  j.answer==='wait'?'to wait for a sign':j.answer==='hand'?'to open gently':'to pay attention'
 const vow=j.promise==='guide'?'I will wait where the next rider can see me.':
  j.promise==='ride'?'I will ride beside the next rider, at their pace.':''
 return 'My answer to Draupadi<br>A steady hand learns '+lesson+'. '+vow
}
// Walk around the range before turning into the stable yard. A player caught
// between the backstop and the stalls must head south before heading west.
export function rangeTurn({x,z}:Point,mounted:boolean):[string,number,number]|null{
 const south=mounted?35:34.6
 if(x<=-18.25||x> -12.35||z<(mounted?17.95:18.9))return null
 if(x< -17.23&&!mounted&&z<33)return null
 if(x> -15.67&&z<south-.41){
  if(z<26.14)return ['North of the targets',-14.1,17.7]
  return ['South of the targets',mounted?-12.56:-15.44,south]
 }
 return ['West to the stables',-19.55,south]
}
export function destination(j:Journey,pos,mounted,solved):[string,number,number]{
 const {x,z}=pos
 if(j.step<=3){
  const turn=rangeTurn(pos,mounted)
  if(turn)return turn
 }
 if(j.step<2){
  if(z<23.25&&x< -22.75)return ['Past the stalls',-21.34,19.41]
  if(z<18.9&&x> -18.25)return ['West to the stables',-20.8,17.52]
  // Stop short of the standard. The passage between the tower and
  // the last counter only clears a westward line at z 34.13–35.08.
  if(x> -13&&z>38.5)return ['Through the gate',0,34.62]
  if(x> -13&&z>35.04)return ['West turn · Horse sign',-4.25,34.62]
  if(x> -13&&z<34.34&&z>5)return ['Around the stalls',-4.25,34.62]
  if(x> -13&&z>=34.34)return ['West to the stables',-19.55,34.6]
  return j.step===0?['Meet Nakula',-21.54,26.74]:['Mount the horse',-22.33,28.6]
 }
 if(j.step===2)return [mounted?'Ride to Arjuna':'Meet Arjuna',-25,16]
 if(j.step===3)return ['Shoot through the high ring',-29,17]
 if(x< -7&&z>5)return ['Draupadi via bazaar',-20,4]
 if(z> -3.5||x< -13.5&&z> -8)return ['Palace steps',0,-4.5]
 if(j.step===4)return ['Speak to Draupadi',3,-18]
 // The only entrance to the treasury is the bridge. The row of pillars
 // at x=5 leaves a clear east-west passage between z=-10 and z=-15.
 const inVault=x>6.3&&x<10.96&&z< -25.5&&z> -30.9
 const onBridge=Math.abs(x-8.65)<=.94&&z<=-13.65&&z>=-25.5
 const crossing=solved&&(inVault||onBridge)
 if(j.step===5&&!crossing){
  if(x<6.3&&(z< -13.35||z> -11.4))return ['Pass the pillars',2.3,-12.4]
  if(!solved||Math.abs(x-8.65)>.8)return ['Stand on the lotus seal',8.65,-12.2]
 }
 if(j.step===5&&solved)return ['Cross to the treasury',8.65,-27.8]
 if(crossing){
  if(inVault&&Math.abs(x-8.65)>.77)return ['Between the chests',8.65,Math.max(-29.1,z)]
  return ['Back across the bridge',8.65,-12.4]
 }
 if(j.step===6&&x>3.45&&z>=-13.65){
  if(z> -11.35&&x>6.3)return ['Pass the pillars',8.65,-12.4]
  return ['Central aisle',1,-12.4]
 }
 return ['Sound the conch',0,-30]
}

// The map marks the lesson itself, even when the compass points to a turn.
export function mapLesson(j:Journey,pos,mounted,solved,hitch){
 const goal=(label:string,x:number,z:number,place:number)=>({label,x,z,place})
 switch(j.step){
  case 0:return goal('Meet Nakula at the Stables · West passage',-21.54,26.74,6)
  case 1:return goal('Mount the white mare',hitch.x,hitch.z,6)
  case 2:return goal(mounted?'Ride to Arjuna':'Meet Arjuna at Archery',-25,16,4)
  case 3:return goal('Shoot through the high ring at Archery',-29,17,4)
  case 4:return goal('Speak to Draupadi in Maya Sabha',3,-18,5)
  case 5:return solved?goal('Cross the bridge to the treasury',8.65,-27.8,5):goal('Stand on the lotus seal in Maya Sabha',8.65,-12.2,5)
  default:{
   const [turn]=destination(j,pos,mounted,solved)
   return turn==='Back across the bridge'||turn==='Between the chests'
    ?goal('Return across the bridge',8.65,-12.4,5):goal('Sound the conch in Maya Sabha',0,-30,5)
  }
 }
}

// Plan only when a route is requested or abandoned. Search the same floor
// the player can walk, then collapse straight runs into visible turns.
export type Point={x:number,z:number}
export function streetPath(start:Point,end:Point,blocked:(x:number,z:number)=>boolean){
 const width=105,count=width*145
 const id=(x:number,z:number)=>(Math.round(z)+55)*width+Math.round(x)+52
 const point=(i:number)=>({x:i%width-52,z:Math.floor(i/width)-55})
 const first=id(start.x,start.z)
 const prev=new Int32Array(count).fill(-1),queue=new Int32Array(count)
 let tail=1,best=first,nearest=Infinity
 queue[0]=prev[first]=first
 for(let head=0;head<tail;head++){
  const i=queue[head],{x,z}=point(i)
  const distance=(x-end.x)**2+(z-end.z)**2
  if(distance<nearest){best=i;nearest=distance}
  if(distance<.8)break
  for(const j of [i-width,i+width,i-1,i+1]){
   if(prev[j]!==-1)continue
   const p=point(j)
   prev[j]=i
   if(!blocked(p.x,p.z))queue[tail++]=j
  }
 }
 const steps:Point[]=[]
 for(let i=best;i!==first;i=prev[i])steps.push(point(i))
 steps.reverse()
 if(nearest<2.25)steps.push(end)
 const path:Point[]=[]
 let from=start
 for(let i=0;i<steps.length;i++){
  let j=i
  while(j+1<steps.length){
   const dx=steps[j+1].x-from.x,dz=steps[j+1].z-from.z
   const n=Math.ceil(Math.hypot(dx,dz)*3)
   let clear=true
   for(let k=1;k<=n;k++){
    if(blocked(from.x+dx*k/n,from.z+dz*k/n)){clear=false;break}
   }
   if(!clear)break
   j++
  }
  path.push(from=steps[j])
  i=j
 }
 return path
}

import * as T from 'three'
import {actor,infantry} from './characters'
import {model,ridingHorse} from './procession'
import {arrow} from './volley'
import {armament} from './regalia'

const {PI,sin,cos,abs,min,max}=Math
const gold=0xeda842,red=0xb2211e,blue=0x05657b,white=0xfff2cd
const ease=T.MathUtils.smoothstep
// Drona Parva XXXII–XXXIV, XL–XLI. The player belongs to the following
// force. The shape, distances and timing here are staging for that viewpoint.
export function breach(war,group,put,use,pole,sound){
 const field=group(war)
 const wings=[],allies=[],vanguard=[]
 const rank=group(field)
 use(rank)
 for(const side of [-1,1]){
  // Leave pockets behind the vanguard for it to yield into.
  const wing=group(field)
  wings.push({wing,side})
  use(wing)
  for(let i=0;i<7;i++){
   const x=side*(.56+1.12*i)
   for(let j=0;j<3;j++)infantry(wing,x,20-j*1.16,0,j===0?red:0x702236)
   if(i===2||i===6)pole(x,0,19.45,4.2+i*.24,red)
  }
  use(rank)
  for(let i=0;i<76;i++){
   const x=side*(11.85+i*1.14)
   for(let row=0;row<4;row++)infantry(rank,x,20-row*1.32,0,row%2?0x712337:red)
   if(i%6===0)pole(x,0,18,5.9+1.21*cos(i),red)
  }
  // Curving troops frame an open way into the host, with the royal
  // parasol visible at its heart. No prescribed number of rings.
  for(let row=0;row<9;row++){
   const r=29+row*1.86
   for(let i=0;i<46;i++){
    const a=.29+i*1.54/r
    const x=side*r*sin(a),z=-34+r*cos(a)
    if(i%11===0&&row%3===0)pole(x,0,z,6.37+sin(i),red)
    infantry(rank,x,z,side*a,row%2?red:0x83253c)
   }
  }
  for(let i=0;i<9;i++){
   const x=side*(9.8+7*i)
   model(rank,'Tusker',x,0,10,PI)
   pole(x,0,10,7.8,red)
  }
  const party=group(field,0,0,35.3)
  vanguard.push({side,party})
  use(party)
  for(let i=0;i<3;i++)infantry(party,side*(.62+i*1.13),0,PI,blue)
  pole(side*2.43,0,.53,3.83,blue)
  for(let i=0;i<4;i++)for(let j=0;j<2;j++)infantry(rank,side*(8.34+i*1.05),14.31-j*1.15,0,red)
  const escort=group(field,0,0,0)
  allies.push(escort)
  use(escort)
  for(let col=0;col<19;col++){
   const x=side*(4.21+col*1.48)
   for(let row=0;row<5;row++)infantry(escort,x,row*1.93,PI,blue)
   if(col%6===2)pole(x,0,1.35,4.95,blue)
  }
 }
 function warrior(parent,x,y,z,role,color,heading){
  const g=actor(parent,x,y,z,role,color,gold,1.07,heading)
  g.userData.grip=true
  g.userData.bow=armament(g,false)
  return g
 }
 use(rank)
 model(rank,'Chariot',-6.2,0,12.7,PI)
 warrior(rank,-6.2,.94,12.7,'elder',white,0)
 model(rank,'Chariot',6.2,0,12.7,PI)
 warrior(rank,6.2,.94,12.7,'prince',red,0)
 model(rank,'Chariot',0,0,-30,PI)
 warrior(rank,0,.94,-30,'king',red,0)
 put('c',.5,3.64,-30,.07,6,.07,gold)
 put('d',0,6.24,-30,2.63,1.15,2.63,white)
 put('o',0,7.46,-30,.18,.42,.18,gold)
 for(let i=0;i<28;i++){
  const a=i*PI/14
  put('o',2.54*sin(a),6.19,-30+2.54*cos(a),.094,.18,.094,gold)
 }
 const lead=group(field,0,0,39)
 use(lead)
 model(lead,'Chariot')
 const driver=actor(lead,-.34,.94,-.15,'guard',blue,white,1.01,PI)
 driver.userData.driver=2
 const archer=warrior(lead,.37,.94,.11,'prince',gold,PI)
 function loose(hero,draw){
  const bow=hero.userData.bow
  bow.position.set(.248-.14*draw,.925+.774*draw,.258+.23*draw)
  bow.rotation.y=(PI/2+.32)*draw
  hero.userData.bowGrip.set(...bow.position.toArray(),draw)
  hero.userData.drawGrip.set(.08,1.72,-.13)
 }
 const horses=[]
 for(const s of [-1,1]){
  const harness=group(lead,s*.65,0,-3.08)
  horses.push(ridingHorse(harness,lead,j=>{if(s===1)sound('hoof',.32,j%2?.84:1)}))
  put('c',s*.54,1.05,-1.69,.04,2.72,.04,0x673517,0,0,1.73)
  put('c',s*.46,1.81,-2.1,.016,3.49,.016,0x481921,0,0,1.45)
 }
 // The karnikara device is a branching gold tree with pendant flowers.
 put('c',-.96,3.03,.34,.054,5.43,.054,gold)
 put('b',-.96,4.79,.34,2.08,1.95,.069,0x044153)
 for(const sign of [-1,1]){
  put('b',-.96,4.79+sign*.94,.38,2.08,.055,.031,gold)
  put('b',-.96+sign*1.01,4.79,.38,.055,1.88,.031,gold)
 }
 put('b',-.96,4.64,.49,.09,1.21,.059,gold)
 for(const s of [-1,1])for(let i=0;i<3;i++){
  const y=4.39+i*.29,x=-.96+s*(.58-i*.09)
  put('b',-.96+s*(.29-i*.045),y+.13,.49,.69-i*.1,.056,.044,gold,0,s*.47)
  for(let j=-1;j<=1;j++)put('o',x+j*.093,y+.24-.09*abs(j),.51,.075,.127,.04,0xffd348)
 }
 const blocker=group(field,0,0,22.13)
 use(blocker)
 model(blocker,'Chariot',0,0,0,-PI/2)
 const rally=warrior(blocker,0,.94,0,'king',0x581c51,0)
 for(const hero of [archer,rally]){
  hero.userData.bowGrip=new T.Vector4()
  hero.userData.drawGrip=new T.Vector3()
 }
 pole(-.87,1,0,4.72,0x6c1544)
 for(const s of [-1,1]){
  model(blocker,'Steed',3.15,0,s*.61,-PI/2)
  put('b',1.88,1.21,s*.56,2.9,.07,.07,gold)
 }
 // A quiet still life beyond the line for the account of the last stand.
 const relics=group(field,0,0,-11)
 use(relics)
 for(const r of [.81,.89])put('r',0,.135,0,r,r,1.4,gold,0,0,PI/2)
 for(let i=0;i<8;i++)put('b',0,.129,0,.062,.068,1.64,0x733219,i*PI/8)
 put('c',0,.17,0,.19,.31,.19,gold)
 put('b',-.87,.08,.52,.13,.084,1.49,0xd4d4c9,-.58)
 put('b',-1.29,.12,1.13,.47,.11,.09,gold,-.58)
 put('c',1.03,.15,.51,.057,1.72,.057,0x77361b,.61,0,PI/2)
 put('o',1.52,.29,1.18,.29,.29,.29,gold)
 for(const side of [-1,1])for(let i=0;i<10;i++){
  const a=i*.12
  put('b',side*(.13+.96*sin(a)),.073,-1.35+.88*(1-cos(a)),.135,.052,.053,gold,-a*side)
 }
 const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide})
 const shafts=new T.InstancedMesh(arrow(gold),material,36)
 shafts.frustumCulled=false
 field.add(shafts)
 const streaks=new T.InstancedMesh(new T.SphereGeometry(1,8,5),new T.MeshBasicMaterial({color:0xffe289,transparent:true,opacity:.76,depthWrite:false}),36)
 streaks.frustumCulled=false
 field.add(streaks)
 const arrowPose=new T.Object3D(),axis=new T.Vector3(1,0,0),direction=new T.Vector3()
 function volley(t,reply=false){
  for(let i=0;i<18;i++){
   const side=i%2?1:-1
   const u=(t-i*.055)/.72
   if(u<0||u>1&&!reply)continue
   const f=min(1,u)
   const x=reply?-1.3:.32,z=reply?22.4:29.34
   const dx=side*(.71+(i%9)*.49)-x,dz=(reply?25.82+.43*cos(i):20.63)-z
   const dy=reply?-2.09:-1.8
   arrowPose.position.set(x+dx*f,2.61+dy*f+4.7*f*(1-f),z+dz*f)
   direction.set(dx,dy+4.7*(1-2*f),dz).normalize()
   arrowPose.quaternion.setFromUnitVectors(axis,direction)
   arrowPose.scale.setScalar(1.24)
   arrowPose.updateMatrix()
   shafts.setMatrixAt(shafts.count++,arrowPose.matrix)
   if(f<1){
    arrowPose.position.addScaledVector(direction,-.56)
    arrowPose.scale.set(1.28,.037,.037)
    arrowPose.updateMatrix()
    streaks.setMatrixAt(streaks.count++,arrowPose.matrix)
   }
  }
 }
 const state={time:0}
 function reset(t=0){
  state.time=Number.isFinite(t)?T.MathUtils.clamp(t,0,9.8):0
  for(const gait of horses)gait(0,false,0,0,false)
  stage(0)
 }
 // Advance to the firing line, wait for the player's signal, then let
 // the player determine when the pursuit reaches Jayadratha's position.
 function stage(dt){
  const t=state.time
  const approach=min(1,t),signal=ease(t,3.3,4.32),pursuit=ease(t,4.32,6.3)
  const charge=ease(t,6.3,9.8)
  const z=39-9*approach-4*signal-12*pursuit-20*charge
  const meters=abs(z-lead.position.z)
  lead.position.z=z
  lead.position.x=-3.71*charge
  for(const gait of horses)gait(dt?meters:0,meters>.01,t,dt,true)
  shafts.count=streaks.count=0
  volley(t-1.26)
  volley(t-7.49,true)
  shafts.instanceMatrix.needsUpdate=streaks.instanceMatrix.needsUpdate=true
  loose(archer,ease(t,.84,1.22)*(1-ease(t,2.27,2.69)))
  loose(rally,ease(t,7.11,7.49)*(1-ease(t,8.55,8.96)))
  for(const {wing,side} of wings){
   const stagger=side===1?.25:0
   const yieldToArrows=ease(t,1.89+stagger,3.08+stagger)*(1-ease(t,7.22+stagger,8.41))
   wing.position.x=side*3.75*yieldToArrows
   wing.position.z=-.95*yieldToArrows
   wing.rotation.y=side*.13*yieldToArrows
  }
  for(const g of allies)g.position.z=44-5*approach-6*signal-4.03*pursuit
  for(const {side,party} of vanguard){
   party.position.x=side*3.82*signal
   party.position.z=43.3-8*approach-4*signal-4.27*pursuit
  }
  blocker.position.x=-14.2+12.92*ease(t,6.3,7.49)
  blocker.visible=t>6.3
 }
 function signal(){
  if(state.time!==3.3)return
  state.time=3.301
  sound('horn',.43,1.12)
  sound('horn',.31,.88,-.68,false,.52)
  sound('drum',.47,.87,.65,false,.84)
 }
 function step(pos,dt){
  const prev=state.time
  if(prev<1)state.time=max(prev,min(1,(47.6-pos.z)/9.6))
  else if(prev<3.3)state.time=min(3.3,prev+dt)
  else if(prev===3.3)return
  else if(prev<4.32)state.time=min(4.32,prev+dt)
  else if(prev<6.3)state.time=max(prev,min(6.3,4.32+(36-pos.z)*.33))
  else state.time=min(9.8,prev+dt)
  const t=state.time
  if(prev<1&&t>=1)sound('draw',.3)
  for(const at of [1.26,1.57,1.91,2.18,7.49,7.79,8.1,8.41]){
   if(prev<at&&t>=at)sound('string',.38,at<3?1.08:.79)
  }
  if(prev<6.3&&t>=6.3)sound('horn',.42,.68,-.62)
  if(prev<7.35&&t>=7.35)sound('drum',.72,.62)
  stage(dt)
 }
 function blocked(x,z){
  const t=state.time
  if(z<20.78)return true
  // Respect both the waiting shields and the space occupied by the
  // advancing files. The return volley plants a line of arrows at our feet.
  if(t<4.32&&z<36.17&&abs(x)<4.56)return true
  if(t>=4.32&&z<26.96&&abs(x)<5.05)return true
  if(abs(x)<1.48&&z<lead.position.z+1.29&&z>lead.position.z-4.9)return true
  return abs(x)>3.51&&abs(x)<31.61&&z>allies[0].position.z-2.68&&z<allies[0].position.z+8.48
 }
 return {field,state,reset,step,blocked,signal}
}

import {actor} from './characters'

// Local +Z is the front of each performer. Keep the moving palms and their
// wrist targets together so the fingertips stay on the pipe and drum skins.
export function ensemble(city,group,setRoot,put){
 const gold=0xfabc4d,red=0xa22429,teal=0x086566,skin=0x965738
 const pipe=actor(city,-7.78,.012,24.78,'elder',0xf1a82c,teal,1,1.84)
 const drum=actor(city,-7.78,.012,23.22,'vendor',teal,red,1,1.27)
 const h=Math.PI/2
 setRoot(city)
 put('b',-7.88,.007,24,2.27,.014,3.62,red)
 for(const s of [-1,1]){
  put('b',-7.88+s*1.03,.017,24,.059,.009,3.57,gold)
  put('b',-7.88,.017,24+s*1.69,2.12,.009,.059,gold)
  for(let j=-8;j<=8;j++)put('b',-7.88+s*.914,.017,24+j*.182,.085,.009,.085,0xffdea1,.785)
 }
 const bamboo=group(pipe),hands=[],fingers=[]
 setRoot(bamboo)
 put('c',.271,0,0,.018,.718,.018,0xe49d39,0,h)
 for(const x of [-.073,-.047,.042,.234,.259,.49,.573,.613])put('c',x,0,0,.0195,.012,.0195,x===.234?gold:0x612129,0,h)
 put('c',.632,0,0,.012,.003,.012,0x542113,0,h)
 for(const x of [.114,.148,.182,.332,.366,.4,.444])put('o',x,.011,.011,.006,.006,.007,0x392018)
 for(const s of [-1,1]){
  const point=s<0?.148:.366
  put('o',point-.021*s,-.044,-.011,.055,.043,.037,skin)
  put('o',point-.036*s,-.022,-.029,.016,.037,.013,skin,0,-.38*s)
  const tips=group(bamboo)
  fingers.push(tips);setRoot(tips)
  for(let j=-1;j<=2;j++){
   const x=point+j*.022
   put('o',x,-.012,.029,.010,.036,.012,skin,0,.07*j)
   put('o',x,.019,.015,.01,.01,.025,skin,0,0,.41)
  }
  setRoot(bamboo)
 }
 setRoot(drum)
 put('o',0,1.023,.334,.277,.191,.191,0x8a331a)
 put('c',0,1.023,.334,.159,.56,.159,0x924520,0,h)
 for(let j=0;j<16;j++){
  const a=j*Math.PI/8
  for(const s of [-1,1]){
   const r=.194,y=1.023+r*Math.sin(a),z=.334+r*Math.cos(a)
   put('c',.132*s,y,z,.008,.278,.008,0xffc278,0,h+.13*s,-h-a)
  }
 }
 for(const s of [-1,1]){
  put('b',.17*s,1.313,.151,.048,.48,.025,red,0,s*.24,-.59)
  for(const [x,r,col] of [[.137,.201,teal],[.18,.19,gold],[.247,.179,red],[.268,.186,gold],[.281,.16,0xffe2a6],[.29,.071,0x372325]]){
   put('c',s*x,1.023,.334,r,.017,r,col,0,h)
  }
  const palm=group(drum)
  hands.push(palm)
  setRoot(palm)
  put('o',0,-.023,.029,.024,.057,.053,0xb87651)
  put('o',-.013*s,-.011,.079,.012,.018,.037,0xb87651)
  for(let j=-1;j<=2;j++)put('o',-.008*s,-.087+.006*Math.abs(j),.031+j*.021,.01,.045,.011,0xb87651,0,-s*.12)
  setRoot(drum)
 }
 const wrists=[group(pipe),group(pipe)]
 pipe.userData.duo={hands:wrists,flute:true}
 drum.userData.duo={hands,flute:false}
 setRoot(city)
 function update({breath,left,right,time}){
  pipe.rotation.z=.014*Math.sin(time*3.24)
  drum.rotation.z=.024*Math.sin(time*3.92)+.014*(left-right)
  bamboo.position.set(0,1.603-.158*(1-breath),.172+.08*(1-breath))
  bamboo.rotation.set(0,-.48,-.215-.23*(1-breath)+.013*Math.sin(time*6),'YXZ')
  for(let j=0;j<2;j++){
   const s=j*2-1,lift=j?right:left
   fingers[j].position.y=.009*breath*(1+Math.sin(13*time+3*j))
   wrists[j].position.set(j?.4:.089,-.064,-.022).applyQuaternion(bamboo.quaternion).add(bamboo.position)
   hands[j].position.set(s*(.32+.122*lift),1.091+.12*lift,.304-.04*lift)
   hands[j].rotation.z=s*.49*lift
  }
 }
 return {pipe,drum,update}
}

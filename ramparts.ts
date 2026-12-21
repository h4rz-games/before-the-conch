// Adi Parva 1.199.29–39. The scale and the watch relay are game inventions.
export function ramparts(city,group,setRoot,put,person,pole){
 const {sin,cos,PI}=Math
 const lime=0xfff5de,shadow=0xd0b495,iron=0x37404a,copper=0xa44924,cedar=0x653424,gold=0xeda842
 const b=(...a)=>put('b',...a)
 const posts=[]
 function wheel(x,y,z,a){
  for(const r of [.85,1])put('r',x,y,z,r,r,1.9,iron,a)
  for(let i=0;i<6;i++)b(x,y,z,1.84,.075,.09,iron,a,PI*i/6)
  put('o',x,y,z,.22,.22,.15,gold,a)
 }
 // The side facing the water is battered. Continuous stone courses link the towers.
 function wall(x,z,length,a,h){
  const X=(u,v)=>x+u*cos(a)+v*sin(a),Z=(u,v)=>z-u*sin(a)+v*cos(a)
  function block(u,y,v,w,t,d,color){b(X(u,v),y,Z(u,v),w,t,d,color,a)}
  block(0,h/2-1,0,length,h+2,3.3,lime)
  for(const [y,t,d,color] of [[.3,2.3,4.2,shadow],[1.55,.24,4,lime],[1.87,.28,3.65,shadow],[h-1.06,.26,3.57,shadow],[h-.74,.12,3.73,copper],[h-.33,.49,3.99,lime],[h-.035,.07,4.16,shadow]]){
   block(0,y,0,length,t,d,color)
  }
  const count=Math.round(length/1.45),step=length/count
  for(let i=0;i<count;i++){
   const u=step*(i+.5)-length/2
   block(u,h+.55,.99,step*.68,1.1,1.07,lime)
   block(u,h+1.14,.99,step*.58,.13,.97,shadow)
   if(!(i%4)){
    block(u,h*.49,0,.77,h-.23,3.89,shadow)
    block(u,h*.5,0,.44,h-.42,3.98,lime)
    block(u,h+.18,-1.52,.28,.7,.28,cedar)
   }
  }
  block(0,h+.46,-1.52,length,.14,.15,cedar)
  block(0,h+.1,-1.52,length,.08,.13,copper)
 }
 wall(-52,0,110,-PI/2,8.5)
 wall(0,-56,106,PI,9)
 for(const s of [-1,1]){
  wall(50,s<0?-37:36,s<0?37:27,PI/2,7)
  wall(25*s,54,32,0,5.1)
 }
 function post(x,z,a,h){
  const width=6.8
  b(x,h/2-1,z,width,h+2,width,lime)
  for(const [y,d,t,col] of [[.2,7.38,2.04,shadow],[h-1.6,7,.24,shadow],[h-1.1,7.24,.2,copper],[h-.6,7.46,.75,lime],[h-.12,7.79,.24,cedar]]){
   b(x,y,z,d,t,d,col)
  }
  for(let side=0;side<4;side++){
   const t=side*PI/2
   for(const off of [-2.95,0,2.95]){
    const px=x+2.95*sin(t)+off*cos(t),pz=z+2.95*cos(t)-off*sin(t)
    if(off!==2.95)put('wood',px,h+1.55,pz,.25,3.1,.25,cedar)
    if(off!==0)b(px,h-3.5,pz,1.14,2.9,1.14,shadow)
    else b(x+3.42*sin(t),h-3.55,z+3.42*cos(t),.3,1.15,.05,iron,t)
   }
   b(x+3*sin(t),h+.58,z+3*cos(t),6,.18,.21,copper,t)
  }
  for(const dir of [a,a+PI])wheel(x+3.58*sin(dir),h-5.37,z+3.58*cos(dir),dir)
  // Stacked timber eaves give the watch roofs a different profile from the court.
  for(let i=0;i<9;i++){
   const d=8.75-i*.81
   b(x,h+3.08+i*.27,z,d,.31,d,i===0?cedar:i===1?gold:i%2?0x963a23:0xad4723)
  }
  pole(x,h+5.3,z,3.4,0xb32e22)
  const guard=person(x+2.3*sin(a+.8),h,z+2.3*cos(a+.8),0x12616c,true)
  guard.rotation.y=a+PI
  const lx=x-2.4*sin(a),lz=z-2.4*cos(a)
  const lamp=group(city,lx,h+5.11,lz)
  put('c',lx,h+4.16,lz,.2,1.48,.2,iron)
  put('k',lx,h+4.88,lz,.79,.56,.79,iron,0,PI)
  put('c',lx,h+5.12,lz,.82,.09,.82,gold)
  setRoot(lamp)
  put('o',0,.57,0,.5,.75,.5,0xffffaa)
  for(let i=0;i<6;i++)put('k',.38*sin(i),.58,.38*cos(i),.21,1.1+.36*sin(i),.21,i%2?0xff8727:0xffffaa,i,.24)
  setRoot(city)
  lamp.visible=false
  posts.push({lamp,guard})
 }
 for(const z of [25,48])post(50,z,PI/2,8)
 for(const z of [-24,-54])post(50,z,PI/2,9)
 for(const x of [24,0,-24])post(x,-56,PI,10)
 for(const z of [-54,-27,0,27,52])post(-52,z,-PI/2,9.5)
 for(const x of [-34,-12,12,30])post(x,54,0,6.3)
 // The near city sits in water. Leave a broad, uninterrupted channel
 // between the ramparts and the groves on the outer bank.
 let seed=817
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 for(let side=0;side<=2;side++){
  const a=side*PI/2
  const xy=(u,v)=>[u*cos(a)-v*sin(a),-u*sin(a)-v*cos(a)]
  const [xx,zz]=xy(0,136)
  b(xx,-1.6,zz,270,3,108,0x708143,a)
  for(let i=0;i<52;i++){
   const u=i*4.3-110,v=84+2.5*sin(i*.78)+rand()*3,[x,z]=xy(u,v)
   put('l',x,-1.1,z,7,1.9+rand()*2,10,0x687839,a)
   const [tx,tz]=xy(u,v+rand()*10)
   const h=3+rand()*6
   put('k',tx,h*.4,tz,.28,h,.28,cedar)
   for(let j=0;j<5;j++)put('l',tx+2*cos(j*2.4),h-j*.48,tz+2*sin(j*2.4),2+rand(),2.8,2+rand(),[0x2f5b37,0x648038,0x49682d,0x818636,0x375b39][j],j)
   // Broken bands of rushes, flowering trees and glints on the moat.
   for(let k=0;k<6;k++){
    const [rx,rz]=xy(u+rand()*4,v-9-rand()*6)
    put('l',rx,-.54,rz,.28+rand()*.6,.025,.14,k%3?0x83994d:0xf2b783,a)
    const [wx,wz]=xy(u+rand()*8,61+rand()*13)
    b(wx,-.547,wz,.37+rand()*1.4,.013,.045,k%3?0x75b4a9:0xffecaf,a+rand()*.23)
   }
   if(i%4){
    const [px,pz]=xy(u+rand()*4,96+rand()*11)
    put('k',px,2,pz,.41,5,.41,cedar)
    for(let k=0;k<6;k++)put('l',px+2*sin(k),4+rand()*2,pz+2*cos(k),2.4,2.4,2.4,i%7?0x50773c:0xdf7453,k)
   }
  }
  for(const centre of [-68,-5,60]){
   for(let n=0;n<8;n++){
    const u=centre+(n%4-1.5)*9+rand()*2,v=99+Math.floor(n/4)*12+rand()*5
    const [hx,hz]=xy(u,v),h=2.6+rand()*1.9,roof=n%3?copper:0xc88742
    b(hx,h*.5-.2,hz,6,h,5,n%2?lime:0xffd89a,a)
    for(let j=0;j<6;j++)b(hx,h-.22+j*.34,hz,7-j*.32,.38,6.5-j*1.1,roof,a)
    for(const offset of [-1.9,0,1.9]){
     const [dx,dz]=xy(u+offset,v-2.55)
     b(dx,offset?1.6:1,dz,1.01,offset?1:2,.14,cedar,a)
    }
    const [px,pz]=xy(u,v-3.35)
    b(px,2.21,pz,5,.18,1.88,roof,a)
   }
  }
 }
 // A matching bronze disc marks the playable signal point on the east terrace.
 const gong=group(city,19.84,7,31.16)
 gong.rotation.y=-.64
 setRoot(gong)
 for(const x of [-.86,.86]){
  put('wood',x,1.2,0,.13,2.4,.14,cedar)
  put('c',x,.13,0,.22,.26,.22,gold)
  put('o',x,2.54,0,.11,.17,.11,gold)
  put('c',x*.46,2.12,0,.023,.52,.023,iron)
 }
 b(0,2.4,0,2.15,.14,.16,cedar)
 put('c',0,1.34,0,.69,.1,.69,0xc4853c,0,0,PI/2)
 put('o',0,1.34,0,.22,.22,.17,gold)
 for(const r of [.38,.57,.68])put('r',0,1.34,.052,r,r,.61,gold)
 setRoot(city)
 let start=-100
 return {
  signal(t){start=t},
  update(t,lit){
   if(!lit)start=-100
   gong.rotation.x=.062*sin(19*(t-start))*Math.exp(-3*Math.max(0,t-start))
   for(let i=0;i<posts.length;i++){
    const {lamp,guard}=posts[i],age=t-start-i*.24
    lamp.visible=lit&&age>=0
    lamp.scale.y=(.89+.16*sin(t*10+i)+.08*sin(t*17))*Math.min(1,Math.max(0,age*4))
    guard.userData.gesture=age>=0&&age<2?1.15*sin(age*PI/2):.12
    guard.userData.regard.x=.38*sin(t*.65+i*2)
   }
  }
 }
}

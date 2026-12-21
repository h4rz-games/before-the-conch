import * as T from 'three'
import {bullock} from './models'
import {actor} from './characters'
const ox=bullock.getObjectByName('Bullock') as T.Mesh
const {sin,cos,PI}=Math
const gold=0xf9b335,red=0xaa2521,blue=0x096062,wood=0x864328,light=0xc77c43
const shades=[0xff8c09,0xffc31e,0xec4862,0xffefc5]
export function flowerCart(city,group,setRoot,put,walls){
 const cart=group(city,8.45,.005,11.98)
 cart.rotation.y=-.27
 const seller=actor(city,6.93,.002,11.22,'sari',0xac2052,0xf0a518,1,-1.08)
 seller.userData.ceramic=true
 seller.userData.named=true
 setRoot(cart)
 const cattle=[]
 for(const s of [-1,1]){
  const g=ox.geometry.clone(),p=g.attributes.position
  const body=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,color:s<0?0xfffdf5:0xe4bb92,roughness:.82}))
  body.position.set(s*.614,0,3.14)
  body.castShadow=body.receiveShadow=true;cart.add(body)
  const moving=[]
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
   if(z>.83||z<-.895||y>.89) moving.push({i,x,y,z})
  }
  cattle.push({s,p,moving})
  for(const side of [-1,1]){
   put('wood',.614*s+.262*side,1.289,3.86,.052,.65,.064,wood)
   put('c',.614*s+.262*side,1.589,3.86,.053,.103,.053,gold)
   put('c',.614*s+.262*side,1.517,3.86,.061,.09,.061,red)
  }
  put('wood',s*.19,1.099,2.18,.115,.117,3.54,light,0,0,-.26)
  // Wheel rim, spokes and iron tyre, all around the same axle.
  const X=.915*s
  for(const [r,col] of [[.652,0x3d2620],[.615,wood],[.578,light]]){
   put('r',X,.684,0,r,r,1.61,col,PI/2)
  }
  for(let j=0;j<16;j++){
   const a=j*PI/8
   put('wood',X,.684+.334*cos(a),.334*sin(a),.093,.5,.064,j%2?light:wood,0,0,a)
   put('o',X+.072*s,.684+.616*cos(a),.616*sin(a),.016,.022,.022,gold)
  }
  for(const [d,r,col] of [[0,.175,wood],[.096,.141,blue],[.14,.109,gold],[.17,.072,red]]){
   put('c',X+d*s,.684,0,r,.117,r,col,0,PI/2)
  }
  put('wood',s*.67,.69,0,.16,.18,2.5,wood)
  for(const j of [-1,0,1])put('wood',s*.744,1.08,j*1.09,.071,.742,.082,light)
  for(let j=0;j<3;j++)put('wood',s*.738,.955+j*.161,0,.077,.11,2.33,j===2?red:light)
  for(let j=0;j<=44;j++){
   const z=(j-22)*.049
   put('o',s*.817,1.36-.31*Math.abs(sin(z*PI/1.09)),z,.055,.066,.063,j%7===0?0xfff8cf:j%2?0xe94c08:gold)
  }
 }
 put('wood',0,1.535,3.86,2.21,.124,.121,light)
 for(const s of [-1,1]){
  for(const x of [.13,.17,.21,.93,.974,1.018]){
   put('wood',s*x,1.535,3.86,.033,.149,.154,x<.3?0xe29f56:blue)
  }
  put('o',1.109*s,1.536,3.86,.042,.054,.052,gold)
  put('c',s*.614,1.004,3.86,.018,.533,.018,0x925326,0,PI/2)
  for(let i=0;i<4;i++)for(const j of [-1,1]){
   put('c',s*.614+j*.262,1.068+i*.038,3.86,.053,.031,.053,i%2?red:0xe4ac60)
  }
  for(let j=0;j<7;j++){
   put('o',s*.763,1.104,j*.345-1.037,.038,.032,.034,gold)
  }
 }
 put('wood',0,.677,0,2.07,.137,.137,wood)
 for(let i=-4;i<=4;i++)put('wood',i*.171,.822,0,.164,.095,2.4,i%2?wood:light)
 for(let j=0;j<3;j++)for(const s of [-1,1])put('wood',0,.955+j*.156,s*1.135,1.5,.107,.076,wood)
 function basket(x,y,z,r,k){
  put('k',x,y+r*.48,z,r,r*.96,r,0x874426,0,PI)
  for(let j=0;j<9;j++)put('r',x,y+r*(.1+j*.104),z,r*(.58+j*.052),r*(.58+j*.052),.53,j%2?0x9e5121:0xe9aa5a,0,0,PI/2)
  for(let j=0;j<65;j++){
   const t=j*2.4,u=Math.sqrt(j/65)
   put('l',x+.91*r*u*sin(t),y+r*(1.38-.39*u*u),z+.91*r*u*cos(t),r*.176,r*.182,r*.196,shades[j%11?k:(k+1)%4],t)
  }
 }
 for(let i=0;i<3;i++)for(const s of [-1,1])basket(s*.355,.885,(i-1)*.727,.367,(i+(s<0?0:2))%4)
 setRoot(city)
 // A reed hamper brings loose flowers up to the seller's hands.
 const bx=6.49,bz=11.75
 put('c',bx,.343,bz,.277,.678,.277,0x944726)
 for(let i=0;i<16;i++)put('r',bx,.028+i*.041,bz,.277,.277,.477,i%4?0xdc8946:blue,0,0,PI/2)
 basket(bx,.677,bz,.33,1)
 for(let j=0;j<23;j++){
  const a=j*2.41,r=.34+.41*(j%7)/7
  put('l',bx+r*sin(a),.017,bz+r*cos(a),.036,.018,.042,shades[j%4],a)
 }
 for(let j=0;j<19;j++){
  const a=j*.29
  put('o',bx-.326-.062*sin(a),1.049-.039*j,bz+.083*cos(a),.047,.047,.048,j%4===0?0xffeee3:j%2?0xe85111:gold)
 }
 walls.push([bx,bz,.533,.539])
 // Shared soft ground marks remain visible with shadow maps disabled.
 const canvas=document.createElement('canvas');canvas.width=canvas.height=64
 const ctx=canvas.getContext('2d')!,grad=ctx.createRadialGradient(32,32,0,32,32,32)
 grad.addColorStop(0,'#381215a6');grad.addColorStop(1,'#33131500');ctx.fillStyle=grad;ctx.fillRect(0,0,64,64)
 const shade=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false}),13)
 const stamp=new T.Object3D()
 let marks=0
 function shadow(x,z,w,d){
  stamp.rotation.x=-PI/2;stamp.position.set(x,.004,z);stamp.scale.set(w,d,1);stamp.updateMatrix()
  shade.setMatrixAt(marks++,stamp.matrix)
 }
 shadow(0,0,2.53,3.48)
 for(let s of [-1,1]){
  shadow(s*.915,0,.34,.87)
  shadow(s*.614,3.14,1.47,3.03)
  for(let j of [-1,1]){
   shadow(s*.614+j*.18,3.676-j*.048,.31,.41)
   shadow(s*.614+j*.196,2.415+j*.062,.31,.4)
  }
 }
 cart.add(shade)
 // Short sections follow the angled footprint while leaving the avenue open.
 for(const [z,w,d] of [[-.66,1.28,.92],[.62,1.36,.83],[1.74,.52,.62],[2.84,1.32,.97],[3.98,1.32,.84]]){
  walls.push([8.45-z*sin(.27),11.98+z*cos(.27),w,d])
 }
 const garland=group(city,52.23,-.49,7.26)
 setRoot(garland)
 for(let i=0;i<28;i++){
  const a=i*PI/14
  put('o',.32*sin(a),0,.32*cos(a),.068,.081,.069,shades[i%7===1?2:i%2])
 }
 setRoot(city)
 const gift=group(seller,.261,1.43,.444)
 setRoot(gift)
 for(let j=0;j<30;j++){
  const a=2*PI*j/30
  put('o',.112*sin(a),.155*(cos(a)-1),-.024*cos(a),.031,.035,.033,j%5===1?0xffebcb:j%2?0xff7019:gold)
 }
 setRoot(city)
 let launch=-100,given=-100,heading=0
 return {seller,give(t,pos){
  given=t
  heading=Math.atan2(pos.x-seller.position.x,pos.z-seller.position.z)
  if(heading>0)heading-=2*PI
 },release(t){launch=t},update(t,camera,offered,carrying){
  garland.visible=offered
  const drift=1-Math.exp(-Math.max(0,t-launch)*.65)
  garland.position.set(52.18+2.39*drift+.17*sin(.52*t),-.49+.023*cos(t*1.7),7.28+2.19*drift+.18*sin(.6*t))
  cart.visible=camera.position.distanceToSquared(cart.position)<95*95
  if(!cart.visible)return
  const age=t-given
  const s=T.MathUtils.smoothstep
  const turn=carrying?s(age,0,.59)*(1-s(age,2.95,3.8)):0
  const lift=carrying?s(age,.27,.84)*(1-s(age,2.63,3.28)):0
  seller.rotation.y=-1.08+(heading+1.08)*turn
  seller.userData.gift=lift
  gift.visible=lift>.87
  gift.scale.setScalar(s(lift,.87,1))
  const reach=(.5+.5*Math.sin(t*1.16))*(1-turn)
  seller.userData.bend=.045+.144*reach
  seller.userData.reach=reach
  seller.userData.gesture=.51
  if(camera.position.distanceToSquared(cart.position)>29*29)return
  for(const {s,p,moving} of cattle){
   const phase=t*.97+s*2.3,swish=.24*sin(phase*3)*(.5+.5*sin(phase)),nod=.056*sin(.91*phase)+.062*sin(phase*1.73)
   for(const {i,x,y,z} of moving){
    if(z>.83){
     const q=Math.min(1,(z-.83)*4.7)
     const flick=Math.abs(x)>.195&&y<1.54?.036*Math.pow(Math.max(0,sin(phase*3+x)),12):0
     p.setXYZ(i,x+.054*q*sin(.79*phase),y+q*(nod*(z-.83)+flick),z-q*nod*(y-1.39))
    }else if(z<-.895)p.setX(i,x+swish*Math.max(0,1.14-y))
    else p.setX(i,x*(1+.014*sin(phase*2.1)*Math.min(1,(y-.89)*4)))
   }
   p.needsUpdate=true
  }
 }}
}

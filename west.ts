import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'

const {PI,sin,cos,abs}=Math
const gold=0xeda842,cream=0xffe4ba,ink=0x14203b,teal=0x006978,glow=0xffffaa
const plane=-11,z=-17.5

export function westMirror(scene,city,hero,group,use,put){
 const hall=group(scene),frame=group(city),seal=group(city)
 const pane=new Reflector(new T.PlaneGeometry(3.14,4.48),{
  color:0x889aa3,textureWidth:512,textureHeight:512,clipBias:.002,multisample:0
 })
 pane.rotation.y=PI/2;pane.position.set(plane,3.78,z);city.add(pane)
 const box=(...a)=>put('b',...a),gem=(...a)=>put('o',...a)
 function arch(x,base,width){
  for(const s of [-1,1]){
   for(let i=0;i<12;i++){
    const a=(i+.5)*PI/24
    const u=width*cos(a),y=base+width*sin(a)
    box(x,y,z+s*u,.18,.15,width*.148,i%3?gold:cream,0,0,s*a-PI/2)
    gem(x+.096,y,z+s*u,.056,.053,.053,i%3?teal:glow)
   }
  }
 }
 use(frame)
 for(const s of [-1,1]){
  put('shaft',plane,1.5,z+s*1.57,.23,3.4,.23,teal)
  for(const y of [1.61,1.93,2.33,4.11,4.52,4.79])put('fillet',plane,y,z+s*1.57,.208,.082,.208,gold)
  box(plane,3.77,z+1.63*s,.105,4.55,.15,gold)
 }
 box(plane,6.03,z,.17,.14,3.4,gold)
 arch(plane,4.44,1.57)
 use(seal)
 for(const [r,h,col] of [[.98,.012,gold],[.92,.017,ink],[.49,.019,teal],[.21,.024,gold]])put('c',-8,1.52+h,z,r,.016,r,col)
 for(let j=0;j<24;j++){
  const t=PI*j/12
  gem(-8+.63*sin(t),1.564,z+.63*cos(t),.054,.016,j%2?.165:.249,j%2?gold:cream,t)
 }
 for(let j=1;j<6;j++)box(-8-j*.47,1.568,z,.105,.013,.105,glow,PI/4)

 // The long aisle is normally visible only inside the glass. Its first
 // arch occupies the same plane in the reflection and on the walking side.
 use(hall)
 box(-17,1.38,z,28,.24,6.2,ink)
 box(-17,7,z,28,.26,6.2,ink)
 for(const s of [-1,1]){
  box(-17,4.25,z+s*3,28,5.5,.24,teal)
  box(-17,1.51,z+s*1.11,28,.023,.055,gold)
  box(-17,1.51,z+s*1.22,28,.023,.021,cream)
 }
 for(let j=-3;j<=8;j++){
  const x=plane-2.28*j
  arch(x,4.44,1.57)
  box(x,6.45,z,.32,.78,6,teal)
  box(x,6.08,z,.4,.087,6,gold)
  box(x,1.503,z,2.21,.012,2.12,0x275060)
  box(x,1.515,z,.52,.012,.52,gold,PI/4)
  box(x,1.524,z,.43,.012,.43,ink,PI/4)
  for(const s of [-1,1]){
   const edge=z+s*1.64
   put('shaft',x,1.5,edge,.467,4.52,.467,cream)
   for(const h of [.36,.87,1.15,3.09,3.62,4.08]){
    const r=h===3.09?.268:.388
    put('fillet',x,1.5+h,edge,r,.097,r,gold)
   }
   put('c',x,5.35,z+s*2.29,.016,3.12,.016,gold)
   put('d',x,3.58,z+s*2.29,.303,.265,.303,gold)
   gem(x,3.97,z+s*2.29,.081,.22,.081,glow)
   for(let k=0;k<8;k++){
    const a=k*PI/4
    gem(x+.299*sin(a),2.49,edge+.299*cos(a),.096,.31,.079,teal,a,0,.22)
   }
   box(x,3.69,z+s*2.91,1.42,3.51,.096,ink)
   for(let k=0;k<12;k++){
    const a=k*PI/6
    gem(x+.47*cos(a),3.75+.47*sin(a),z+s*2.84,.237,.068,.053,gold,0,a)
   }
  }
 }
 for(const x of [-30.11,-3.37]){
  box(x,4.21,z,.17,5.45,6,ink)
  for(const r of [.49,1.04,1.46])put('r',x+(x<-20?.12:-.12),3.31,z,r,r,r,gold,PI/2)
 }
 const wheel=group(hall,-29.86,3.31,z)
 use(wheel)
 for(let k=0;k<24;k++){
  const a=k*PI/12
  gem(0,.8*cos(a),.8*sin(a),.055,.573,.092,k%3?gold:glow,0,0,a)
 }
 gem(0,0,0,.081,.36,.36,glow)
 use(city)
 // One additive batch for the soft pools of light cast by the lamp bowls.
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128
 const ctx=canvas.getContext('2d')!,grad=ctx.createRadialGradient(64,64,0,64,64,64)
 grad.addColorStop(0,'#ffdc87bb');grad.addColorStop(.26,'#ffa83e63');grad.addColorStop(1,'#fe591200')
 ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
 const light=new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending})
 const pools=new T.InstancedMesh(new T.PlaneGeometry(),light,49)
 const stamp=new T.Object3D()
 let index=0
 function halo(x,y,z,size,floor=false){
  stamp.position.set(x,y,z);stamp.scale.setScalar(size)
  stamp.rotation.set(floor?-PI/2:0,floor?0:PI/2,0);stamp.updateMatrix()
  pools.setMatrixAt(index++,stamp.matrix)
 }
 for(let j=-3;j<=8;j++)for(const s of [-1,1]){
  const x=plane-j*2.28
  halo(x+.055,3.99,z+s*2.29,1.68)
  halo(x,1.54,z+s*1.76,2.83,true)
 }
 halo(-29.73,3.31,z,4.51);hall.add(pools)
 const reflect=pane.onBeforeRender
 let aligned=false
 pane.onBeforeRender=function(...args){
  if(!aligned)return reflect.apply(this,args)
  const show=hero.visible
  hero.visible=city.visible=false
  hall.scale.x=-1;hall.position.x=2*plane;hall.visible=true
  try{reflect.apply(this,args)}finally{
   hall.visible=false;hall.position.x=0;hall.scale.x=1
   city.visible=true;hero.visible=show
  }
 }
 return {
  inside:false,
  centered(pos,yaw,pitch){
   return Math.hypot(pos.x+8,pos.z-z)<1.12&&sin(yaw)>.958&&abs(pitch)<.36
  },
  update(play,pos,yaw,pitch,camera,time){
   hall.visible=this.inside
   wheel.rotation.x=.31*time
   if(this.inside)city.visible=false
   aligned=this.centered(pos,yaw,pitch)
   pane.visible=play&&!this.inside&&pos.x>plane+.34&&camera.position.x>plane+.22&&
    Math.hypot(pos.x+8,pos.z-z)<5.1&&sin(yaw)>.24
   return pane.visible
  }
 }
}

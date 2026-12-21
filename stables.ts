import * as T from 'three'
import {model} from './procession'

const {PI,sin,cos}=Math
export function stables(parent,put){
 const timber=0x723819,dark=0x44251b,gold=0xe69e39,teal=0x08625e,brick=0xa83720
 const wood=(...args)=>put('wood',...args)
 const box=(...args)=>put('b',...args)
 const center=29,front=-25.14,back=-29.04,mid=(front+back)/2
 const ridingHorse=new T.Group()
 ridingHorse.position.set(-22.33,0,28.6);parent.add(ridingHorse)
 const horse=model(ridingHorse,'Steed')
 const saddle=model(ridingHorse,'Saddle')
 // Tie the unheld reins to the raised front of the saddle.
 const leather=(saddle.geometry=saddle.geometry.clone()).attributes.position
 for(let i=0;i<leather.count;i++){
  const x=leather.getX(i),y=leather.getY(i),z=leather.getZ(i)
  if(y<1.68||z>-.51)continue
  const slack=T.MathUtils.clamp((z+1.475)/.941,0,1)
  leather.setXYZ(i,x-Math.sign(x)*.079*slack**4,y-.433*slack,z+.277*slack)
 }
 model(parent,'Chariot',-24.75,0,37.1,PI/2)
 // Recessed timber bays, a clay tile roof and a woven valance along the eaves.
 box(mid,.04,center,4.12,.08,11.26,0x825334)
 box(back,1.64,center,.19,3.36,11.24,dark)
 for(let i=0;i<56;i++)wood(back+.14,1.69,23.5+.2*i,.082,3.34,.186,i%3?0x663116:timber)
 for(const side of [-1,1]){
  for(let j=0;j<10;j++){
   const x=mid+side*(j+.45)*.262,y=4.52-.102*j
   box(x,y,center,.35,.124,12.14,j%2?0xb44623:0x90331b,0,-side*.35)
  }
  for(let i=-29;i<=29;i++)put('c',mid+side*1.3,4.11,center+i*.206,.071,2.86,.071,i%4?0xc05027:0xac3a1a,0,side*1.19)
  for(const z of [23.08,34.92])wood(mid+side*1.24,3.94,z,.146,2.84,.18,dark,0,side*1.19)
 }
 box(mid,4.61,center,.39,.16,12.35,gold)
 for(const z of [23,29,35]){
  put('urn',mid,4.68,z,.18,.37,.18,gold)
  put('k',mid,5.11,z,.068,.18,.068,gold)
 }
 wood(front,3.28,center,.36,.39,11.64,dark)
 wood(front+.53,3.49,center,.17,.2,12.2,brick)
 box(front+.64,3.44,center,.06,.056,12.26,gold)
 for(let i=0;i<=3;i++){
  const z=23.45+3.7*i
  for(const x of [front,back]){
   wood(x,1.79,z,.267,3.48,.267,timber)
   for(const [y,r,h,col] of [[.16,.49,.32,0xb17044],[.36,.4,.11,gold],[.51,.33,.18,dark],[2.58,.34,.09,gold],[2.83,.4,.36,brick],[3.09,.51,.16,gold]])box(x,y,z,r,h,r,col)
  }
  for(const s of [-1,1])wood(front,2.96,z+s*.41,.17,1.14,.18,timber,0,0,-s*.87)
  for(const y of [.39,.74,1.07])wood(mid,y,z,3.94,.14,.12,timber)

  // A pair of reins, brass bit and a folded saddlecloth on each post.
  put('loom',front+.15,1.74,z,.47,.95,.057,i%2?teal:brick,PI/2)
  for(const s of [-1,1]){
   put('r',front+.23,1.79,z+.071*s,.159,.52,.29,0x431e10,PI/2)
   put('r',front+.25,1.37,z+.079*s,.077,.083,.28,gold,PI/2)
  }
  put('c',front+.21,2.29,z,.052,.39,.052,gold,0,PI/2)
 }
 for(let i=0;i<3;i++){
  const z=25.3+3.7*i,col=i===1?teal:brick
  put('loom',front+.42,3.26,z,3.69,.36,.044,col,PI/2)
  for(let j=-10;j<=10;j++){
   const Z=z+j*.171
   put('o',front+.45,3.057,Z,.052,.111,.066,j%2?gold:0xe8781b)
   wood(front,.574,Z,.11,.99,.159,j%3?timber:0x8c4924)
  }
  for(const y of [.23,.94,1.12])wood(front+.063,y,z,.117,.105,3.59,dark)
  for(const s of [-1,1])wood(front+.098,.58,z+s*.88,.076,.093,1.92,0xa8662e,0,0,s*.41)
  for(let j=-1;j<=1;j++)box(front+.14,1.14,z+j*.92,.084,.132,.132,gold,0,0,PI/4)
  if(i!==1){
   const animal=model(parent,'Steed',front-1.28,.08,z,-PI/2+(i===2?.19:-.14))
   animal.material=animal.material.clone()
   animal.material.color.setHex(i===2?0x945139:0xd4a672)
  }else{
   for(let j=-2;j<=2;j++)for(let k=0;k<2;k++){
    put('c',front-1.5,1.09+k*.56,z+j*.62,.297,1.87,.297,0xc48831,0,PI/2)
    for(const a of [1,1.71])put('c',front-a,1.09+k*.56,z+j*.62,.309,.068,.309,dark,0,PI/2)
   }
  }
  // Open troughs with a polished rim and visible grain or water.
  if(i!==1){
   for(const s of [-1,1]){
    wood(front+.49,.41,z+s*.86,.68,.62,.084,timber)
    wood(front+.49+s*.29,.41,z,.095,.62,1.75,timber)
    box(front+.49+s*.29,.74,z,.108,.055,1.75,gold)
   }
   box(front+.49,.626,z,.56,.067,1.68,i?0x228c9b:0xe8b157)
   for(let j=0;j<44;j++)put('o',front+.49+.214*sin(j*4.83),.67,z+.77*cos(j*2.4),.046,.032,.053,i?0x66c6c2:j%2?gold:0xffdb7c)
  }
 }
 // Ground the hooves and the cart even at low shadow quality.
 const canvas=document.createElement('canvas');canvas.width=canvas.height=64
 const ctx=canvas.getContext('2d')!,shade=ctx.createRadialGradient(32,32,0,32,32,32)
 shade.addColorStop(0,'#31170dbd');shade.addColorStop(1,'#31170d00')
 ctx.fillStyle=shade;ctx.fillRect(0,0,64,64)
 const mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false})
 const stamp=new T.Object3D()
 function shadows(group,marks){
  const mesh=new T.InstancedMesh(new T.PlaneGeometry(),mat,marks.length)
  marks.forEach(([x,z,w,d],i)=>{
   stamp.rotation.x=-PI/2;stamp.position.set(x,.005,z);stamp.scale.set(w,d,1);stamp.updateMatrix()
   mesh.setMatrixAt(i,stamp.matrix)
  })
  group.add(mesh)
 }
 const marks=[[0,0,2.24,3.18]]
 for(const s of [-1,1])marks.push([s*.197,.72,.41,.57],[s*.183,-.56,.41,.57])
 shadows(ridingHorse,marks)
 shadows(parent,[[-24.75,37.1,3.34,3.73],[-24.75,35.96,.92,.29],[-24.75,38.24,.92,.29],[front,29,3.69,14.32]])
 // Keep the legs planted while the horse inclines its muzzle and flicks its tail.
 const material=saddle.material=horse.material=horse.material.clone(),time={value:0}
 material.onBeforeCompile=s=>{
  s.uniforms.stableTime=time
  s.vertexShader='uniform float stableTime;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   vec3 transformed=position;
   float t=stableTime;
   float neck=smoothstep(1.28,1.68,position.y)*(1.-smoothstep(-1.15,-.74,position.z));
   float bow=-neck*(.17+.126*sin(t*1.5));
   mat2 turn=mat2(cos(bow),sin(bow),-sin(bow),cos(bow));
   transformed.yz=turn*(position.yz-vec2(1.48,-.66))+vec2(1.48,-.66);
   transformed.x+=neck*(.09+.063*sin(t*.84))+.23*sin(2.65*t)*smoothstep(1.,1.22,position.z);
  `)
 }
 const horseBounds=[ridingHorse.position.x,ridingHorse.position.z-.15,.75,1.86]
 const waterTrough=[front+.54,32.7,.64,1.2],yardCart=[-24.75,37.1,1.58,1.76]
 const yardWalls=[horseBounds,[mid,center,2.42,5.97],[front+.54,25.3,.64,1.2],waterTrough,yardCart]
 return {ridingHorse,time,horseBounds,yardWalls,waterTrough,yardCart}
}

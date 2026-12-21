import * as T from 'three'
import {falls} from './river'

const {sin,cos,abs,PI}=Math
// The river has its own seed so planting a tree never moves a city stall.
export function shoreline(parent,put){
 let seed=3911
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const pick=a=>a[Math.floor(rand()*a.length)]
 const pos=[],rgb=[],uv=[],leaves=[],reed=[],green=[]
 const rock=[0x916247,0xa87654,0x705044,0x865e4a,0x92684d]
 const foliage=[0x35644b,0x50803c,0x718532,0x234f39,0x466b32]
 // A cutout of overlapping sprays. Three differently inclined branches make a crown.
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256
 const g=canvas.getContext('2d')!
 for(let i=0;i<70;i++){
  let a=i*2.4,r=rand()**.55*92,x=128+sin(a)*r,y=128+cos(a)*r
  for(let j=0;j<37;j++){
   const b=j*2.4,d=rand()*32,X=x+d*cos(b),Y=y+d*sin(b)
   const v=Math.floor(128+rand()*74+49*(1-Y/128))
   g.fillStyle='rgb('+v+','+v+','+v+')'
   g.beginPath();g.ellipse(X,Y,2+rand()*7,1+rand()*3,b+.52,0,PI*2);g.fill()
  }
 }
 const brush=new T.CanvasTexture(canvas)
 const temp=new T.Object3D()
 function spray(x,y,z,w,h,col,a=0){
  temp.position.set(x,y,z);temp.rotation.set(rand()*.7-.35,-PI/2+a,rand()*.65-.325,'YXZ')
  temp.scale.set(w,h,1);temp.updateMatrix()
  leaves.push([temp.matrix.clone(),new T.Color(col)])
 }
 function bush(x,y,z,w,col){
  spray(x,y,z,w,w*.84,col,rand()-.5)
  spray(x,y,z,w*.97,w*.71,col,1.24+rand()*.56)
 }
 function tree(x,y,z,h){
  const pink=rand()<.086,wide=.61+rand()*.96
  const lean=rand()*.42-.21
  put('k',x,y+.31*h,z+lean*h*.28,.047*h,.8*h,.05*h,0x563926,0,0,lean)
  const base=pick(foliage)
  for(let j=-2;j<=2;j++){
   const a=j*.49+(rand()-.5)*.4,b=rand()*.9-.45
   const length=h*(.31+.22*rand()),dz=length*sin(a),dy=length*cos(a)*cos(b),dx=length*cos(a)*sin(b)
   const Z=z+lean*h*.46
   put('k',x+dx*.5,y+.41*h+dy*.5,Z+dz*.5,.026*h,length*1.2,.03*h,0x624130,PI/2,-a,b)
   const w=h*(.57+.21*rand())*wide,Y=y+.41*h+dy
   bush(x+dx,Y,Z+dz,w,base)
   spray(x+dx-.17*h,Y+.11*h,Z+dz,w*.91,w*.52,pink?pick([0xf29577,0xd24459,0xe36854]):pick([base,0x96a241,0x588637]),a)
  }
 }
 function stratum(x,y,z,depth,h,w,east=true){
  const tint=new T.Color(pick(rock))
  const edge=Array.from({length:9},(_,i)=>{
   const a=(i+.28*rand())*PI*2/9
   return [Math.sign(cos(a))*abs(cos(a))**.52*(.83+.17*rand()),Math.sign(sin(a))*abs(sin(a))**.52*(.85+.15*rand()),rand()*.16]
  })
  const layers=[[.78,0,.38],[1,.19,.66],[.99,.8,1],[.86,1,1.15],[0,1.02,1.08]]
  function at(i,k){
   const [u,v,q]=edge[i%9],[r,t,light]=layers[k]
   const X=x+(east?u*depth:v*w)*r,Y=y+h*(t+r*(q+.1*v)),Z=z+(east?v*w:u*depth)*r
   pos.push(X,Y,Z);uv.push((X+Z)*.23,Y*.44+.06*sin(Z*2))
   const f=light*(1-q)
   rgb.push(tint.r*f,tint.g*f,tint.b*f)
  }
  for(let j=0;j<4;j++)for(let i=0;i<9;i++){
   at(i,j);at(i,j+1);at(i+1,j)
   if(j<3){at(i+1,j);at(i,j+1);at(i+1,j+1)}
  }
 }
 function rush(x,y,z,h){
  for(let i=0;i<21;i++){
   const a=i*2.4,r=rand()*.54,dx=cos(a),dz=sin(a),b=h*(.2+.6*r),s=h*(.45+rand()*.69)
   const X=x+dx*r,Z=z+dz*r
   const c=new T.Color(pick([0x95ad48,0x697d31,0x4a7028,0xe1b664]))
   reed.push(X-.058*dz,y,Z+.058*dx,X+.058*dz,y,Z-.058*dx,X+b*dx,y+s,Z+b*dz)
   green.push(c.r*.18,c.g*.18,c.b*.18,c.r*.43,c.g*.43,c.b*.43,c.r,c.g,c.b)
  }
 }
 for(let i=-34;i<=34;i++){
  const z=i*3.8,x=97+1.7*sin(i*.7)+1.24*cos(i*1.24)
  const h=2.75+1.45*sin(i*.62)+rand()*1.46
  const pool=falls.some(([X,Z,H,W])=>X>80&&abs(z-Z)<W*.5+2.5)
  stratum(x+9,-2,z,8,h+3,4.8)
  tree(x+6,h*.63,z,3.3+rand()*5)
  if(pool)continue
  stratum(x+3,-1.8,z,5,h+1.74,3.75)
  for(let j=0;j<3;j++){
   const Z=z+j*1.4-1.3,H=.53+rand()*1.11
   stratum(x-.87,-1.16,Z,2.41,H,1.62)
   rush(x-2.94,-.83,Z,1.16+rand()*.86)
   bush(x-1.57,H-.64,Z,1.43+rand(),pick(foliage))
   bush(x-1.28,h*.88,Z,2.57+rand(),pick(foliage))
   if(j!==1){
    stratum(x-.27,-1.28,Z,2.1,h*.7+1.12,1.94)
    bush(x-2.08,h*.49,Z,1.72+rand(),pick(foliage))
   }
  }
  if(i%3)tree(x+1,h*.63,z,2.3+rand()*4.3)
 }
 for(const [x,z,h,w] of falls){
  const east=x>80
  const point=(d,u)=>east?[x+d,z+u]:[x+u,z-d]
  for(let j=-4;j<=4;j++){
   const u=j*w*.17,[X,Z]=point(east?3.6:4.8,u)
   stratum(X,-1.6,Z,3.6,h+(east?1.66:1.13),w*.37,east)
   if(j%2===0)tree(X,h-.55,Z,2.2+rand()*4.4)
  }
  for(const side of [-1,1]){
   const n=Math.ceil(h/1.48)
   for(let j=0;j<=n;j++){
    const u=side*(w*.53+.78+rand()*.88),y=j*h/n-.98
    const [X,Z]=point(-2.48+2.65*j/n+rand()*.94,u)
    stratum(X,y,Z,2.43+rand(),2.34,1.65+rand(),east)
    const [A,B]=point(-4.47+2.65*j/n,u)
    if(rand()<.84){
     bush(A-.47,y+1.94,B,1.88+rand(),pick(foliage))
     for(let k=0;k<4;k++)bush(A-.35,y+1.6-k*.44,B+.2*sin(k),1.05-.16*k,0x537633)
    }
    if(j<2)rush(A,-.61,B,1.59)
   }
  }
 }
 // The shoulders step down to the lower forest on either side of the spillway.
 for(const [x,z,h,w] of falls){
  if(x<80)continue
  for(const side of [-1,1])for(let j=0;j<4;j++){
   const Z=z+side*(w*.69+2.42+j*1.92)
   if(falls.some(([X,B,H,W])=>X!==x&&abs(Z-B)<W*.54+2.2))continue
   const H=h*(.81-.15*j)+rand()*1.35
   for(let k=0;k<4;k++){
    const X=x+.57*k-.32*j
    stratum(X,k*H/4-1,Z,3.42+rand(),H/4+1.21,2.48+rand())
    bush(X-3.41,(k+1)*H/4,Z,1.65+rand(),pick(foliage))
   }
   tree(x+1,H-.53,Z,2.73+rand()*2.46)
  }
 }
 // Arching date fronds share the reed batch. Narrow cut leaflets catch the low sun.
 function palm(x,y,z,h,lean){
  for(let i=0;i<5;i++){
   const t=(i+.5)/5
   put('k',x-t*h*.12,y+h*t,z+lean*t*h,.193-.014*i,h*.235,.193-.014*i,0x785032,0,.12,lean)
  }
  for(let i=0;i<16;i++){
   const a=i*2.4,dx=cos(a),dz=sin(a),L=1.91+rand()*1.19,rise=.71+1.52*rand(),bend=1.76+rand()*.88
   const col=new T.Color(pick([0x829336,0x516f20,0x39572b,0x738538]))
   const tip=(t,b=0)=>[x-h*.12+dx*L*t-dz*b,y+h+rise*t-bend*t*t-abs(b)*.71,z+lean*h+dz*L*t+dx*b]
   for(let k=0;k<17;k++){
    const t=k/17,d=.41*sin(PI*t)**.64+.05
    for(const side of [-1,1]){
     reed.push(...tip(t),...tip(t+.076),...tip(t+.132,side*d))
     for(const f of [.59,.74,1.12])green.push(col.r*f,col.g*f,col.b*f)
    }
   }
  }
 }
 for(const [z,h,l] of [[-39,7.2,.08],[-8,8.5,-.2],[-6,6.44,.13],[12,7.5,.21],[16,9.52,.13],[23,6,-.19],[42,8.6,.21]]){
  palm(96.1+1.7*sin(z*.7/3.8)+1.24*cos(z*1.24/3.8),-.61,z,h,l)
 }
 // South embankment. The formal lamp parapet sits above an uneven shelf
 // of warm stone, with reeds rooted between outcrops at the waterline.
 for(const side of [-1,1]){
  for(let j=0;j<5;j++){
   stratum(side*(8.39+.08*sin(j)),-1.22,54.35+j*.83,1.07,1.72-.16*j,1.27,false)
  }
  for(let i=0;i<28;i++){
   const x=side*(9.65+i*1.49)
   const z=54.48+.49*sin(i*.71)+.27*cos(i*2.6)
   stratum(x,-1.51,54.33,1.54,1.94+rand()*.48,1.78,false)
   if(side>0&&abs(x-41)<5.2)continue
   // Trailing foliage follows the outline of the stone rather than a tiled verge.
   const vein=.84+rand()*1.48
   for(let n=0;n<2+i%4;n++){
    const X=x+.34*sin(n*3.2+i),Y=.93-.31*n+.22*sin(i*4.2),Z=54.67+.25*n
    spray(X,Y,Z,vein-.18*n,1.14-n*.12,pick(foliage),PI/2+rand()*.43)
    if(!n&&i%4===1)spray(X,Y+.16,Z+.26,.86,.42,0xee8849,PI/2)
   }
   const depth=1.36+rand()*.7,H=1.12+rand()*.66
   stratum(x,-1.24,z+.86,depth,H,1.18+rand()*.86,false)
   for(let j=0;j<3;j++){
    const X=x+.61*(j-1),Z=z+2.2+rand()*.79
    const h=.34+rand()*.72
    stratum(X,-.98,Z,.52+rand()*.47,h,.47+rand()*.76,false)
    if(rand()<.58)rush(X,-.61,Z+.49,.49+rand()*.85)
    if(rand()<.78)bush(X,.85+rand()*.23,z-.15,1.15+rand()*1.23,pick(foliage))
    if(rand()<.48)bush(X,H-1.17,z+1.67,.85+rand(),pick(foliage))
   }
  }
 }
 // Break the tall shoulders of the near fall into offset, planted ledges.
 for(const side of [-1,1])for(let j=0;j<6;j++){
  const x=41+side*(5.06+j*1.38)
  const height=7.21-j*1.13+.63*rand()
  for(let k=0;k<4;k++){
   const y=-.94+k*height/4,z=55.71-k*.83+rand()*.58
   stratum(x,y,z,1.59+rand(),height/4+1.22,1.19+rand(),false)
   bush(x,y+height/4+.87,z+1.4,1.6+rand(),pick(foliage))
   const lip=z+2.08
   for(let l=0;l<3;l++){
    spray(x+.72*sin(j+k+l*.3),y+height/4+.94-l*.44,lip+.17*l,2.45-l*.54,1.6-l*.26,pick(foliage),PI/2+rand()*.5)
   }
   if(k===3&&j%2===0)tree(x,height-.33,z,2.28+rand()*1.6)
  }
 }
 const stone=new T.BufferGeometry()
 stone.setAttribute('position',new T.Float32BufferAttribute(pos,3));stone.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 stone.setAttribute('uv',new T.Float32BufferAttribute(uv,2));stone.computeVertexNormals()
 const grain=new Uint8Array(128*128*4)
 for(let i=0;i<128;i++)for(let j=0;j<128;j++){
  const t=i+2*sin(j*PI/32)+sin(j*PI/16+i*.22)
  const f=194+rand()*28+15*sin(t*PI/4)+16*cos(t*PI/16)
  grain.set([f,f,f,255],(i*128+j)*4)
 }
 const strata=new T.DataTexture(grain,128,128)
 strata.wrapS=strata.wrapT=T.RepeatWrapping;strata.generateMipmaps=true;strata.minFilter=T.LinearMipMapLinearFilter;strata.needsUpdate=true
 parent.add(new T.Mesh(stone,new T.MeshStandardMaterial({map:strata,vertexColors:true,side:T.DoubleSide})))
 const canopy=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshStandardMaterial({map:brush,alphaTest:.45,side:T.DoubleSide,emissive:0x162006,emissiveMap:brush}),leaves.length)
 leaves.forEach(([m,c],i)=>{canopy.setMatrixAt(i,m);canopy.setColorAt(i,c)})
 const blades=new T.BufferGeometry()
 blades.setAttribute('position',new T.Float32BufferAttribute(reed,3));blades.setAttribute('color',new T.Float32BufferAttribute(green,3))
 parent.add(canopy,new T.Mesh(blades,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})))
}

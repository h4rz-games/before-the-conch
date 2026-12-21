import {direction,radius,turns} from './formation'
import * as T from 'three'
import {procession as assets} from './models'
const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.62,side:T.DoubleSide})
const geometry=name=>assets.getObjectByName(name).geometry
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const {sin,cos,PI}=Math,tau=2*PI
const clamp=(a:number)=>Math.min(1,Math.max(0,a))
export function model(parent,name,x=0,y=0,z=0,heading=0){
 const m=new T.Mesh(geometry(name),paint)
 m.castShadow=m.receiveShadow=true;m.position.set(x,y,z);m.rotation.y=heading;parent.add(m)
 return m
}

// Split the indexed chariot at the two hubs once, retaining shared vertex
// buffers. The axle crosses the centre line and stays on the carriage.
function separateWheels(){
 const source=geometry('Chariot'),p=source.attributes.position,idx=source.index.array
 const links=Int32Array.from({length:p.count},(_,i)=>i)
 function root(i){while(links[i]!==i)i=links[i];return i}
 for(let k=0;k<idx.length;k+=3){
  const a=root(idx[k])
  links[root(idx[k+1])]=a;links[root(idx[k+2])]=a
 }
 const parts=new Map()
 for(let j=0;j<p.count;j++){
  const key=root(j),x=p.getX(j)
  if(!parts.has(key))parts.set(key,[x,x])
  const range=parts.get(key)
  range[0]=Math.min(range[0],x);range[1]=Math.max(range[1],x)
 }
 // Pick out a pair of spokes in dark lacquer so the spin reads at speed.
 const color=source.attributes.color.clone()
 for(let i=0;i<p.count;i++){
  if(Math.abs(p.getX(i))<1.086)continue
  const y=p.getY(i)-.833,z=p.getZ(i),d=Math.hypot(y,z)
  if(d>.211&&d<.695&&Math.abs(z)<.05)color.setXYZ(i,.30,.032,.009)
 }
 const groups=[[],[],[]]
 for(let k=0;k<idx.length;k+=3){
  const [a,b]=parts.get(root(idx[k]))
  const side=(a+b)*.5
  groups[side>1.07?1:side< -1.07?2:0].push(idx[k],idx[k+1],idx[k+2])
 }
 return groups.map(indices=>{
  const g=new T.BufferGeometry()
  for(const [name,attr] of Object.entries(source.attributes))g.setAttribute(name,attr)
  g.setAttribute("color",color)
  g.setIndex(indices)
  return g
 })
}
const wheels=[]
let carriage
export function warCar(team,file,put){
 carriage??=separateWheels()
 const cart=model(team,'Chariot',0,0,1.55)
 cart.geometry=carriage[0]
 for(const side of [-1,1]){
  const hub=new T.Group()
  hub.position.set(side*1.139,.833,1.55)
  team.add(hub)
  const wheel=new T.Mesh(carriage[side>0?1:2],paint)
  wheel.position.set(-hub.position.x,-.833,0)
  wheel.castShadow=wheel.receiveShadow=true
  hub.add(wheel)
  // The outside wheel travels farther around the bend.
  wheels.push({hub,file,ratio:-(direction(file)*radius(file)+hub.position.x)/.833})
 }
 const horse=model(team,'Steed',0,0,-1.38)
 gait(horse,file,false)
 // Keep the bit, the two guides on the breast strap and both fists fixed.
 function cord(a,b,r,col){
  const [x,y,z]=b.map((v,i)=>v-a[i]),len=Math.hypot(x,y,z)
  put('c',a[0]+x/2,a[1]+y/2,a[2]+z/2,r,len+.01,r,col,Math.atan2(x,z),0,Math.acos(y/len))
 }
 for(const s of [-1,1]){
  const buckle=[s*.453,1.266,-1.81],guide=[s*.397,1.709,-1.62]
  cord([s*.52,.83,1.14],buckle,.044,0x71381d)
  cord(buckle,[s*.31,1.347,-2.05],.034,0x9d3725)
  cord(buckle,guide,.018,0x51231e)
  cord([s*.123,1.742,-2.855],[s*.321,1.687,-2.21],.013,0x321521)
  cord([s*.321,1.687,-2.21],guide,.013,0x321521)
  cord(guide,[s*.238,2.153-s*.05,1.132],.013,0x321521)
  put('o',...buckle,.064,.064,.064,0xeda842)
 }
}

// Like the riding horse, stance cancels the ground's motion under each hoof.
// Local forward is -Z. Turn the planted foot back around the ring centre
// during contact, then flex knee and hock on the recovery stroke.
const animalStep=`
uniform float turns[7];
uniform int file;
uniform bool tusker;
void paceAnimal(inout vec3 p){
 float dir=file%2==0?-1.:1.;
 float r=9.+6.*float(file);
 float distance=dir*turns[file]*r;
 float stride=tusker?2.58:2.21;
 float phase=distance/stride;
 #ifdef USE_INSTANCING
  phase+=fract(dot(instanceMatrix[3].xz,vec2(.41,.27)));
 #endif
 float y=p.y,z=p.z;
 bool back=p.z>0.;
 float beat=phase+(p.x>0.?.5:0.)+(back?.74:0.);
 float stance=tusker?.61:.51;
 float t=fract(beat),u=max(0.,(t-stance)/(1.-stance));
 float lift=4.*u*(1.-u);
 lift*=lift;
 float slide=stride*(t-.5*stance-u*u*(3.-2.*u));
 float bob=sin(phase*12.56637)*(tusker?.029:.02);
 bool leg=tusker?(abs(p.x)>.123&&abs(p.z)<1.48&&abs(p.z)>.32):
                 (abs(p.x)>.04&&p.z<1.005&&abs(p.z)>.265);
 float w=leg?1.-smoothstep(tusker?.27:.13,tusker?1.49:1.02,y):0.;
 float joint=1.-smoothstep(0.,tusker?.62:.45,abs(y-(tusker?.84:.57)));
 float axleZ=z;
 #ifndef USE_INSTANCING
  axleZ-=1.38;
  bob*=1.-smoothstep(.49,1.36,-z);
 #endif
 float a=w*dir*slide/r;
 vec2 arm=vec2(dir*r+p.x,axleZ);
 p.xz+=mat2(cos(a),sin(a),-sin(a),cos(a))*arm-arm;
 if(leg)p.z+=joint*lift*(back?.137:-.195);
 p.y+=w*lift*(tusker?.144:.21)+(1.-w)*bob;
 if(tusker&&z< -1.68)p.x+=.14*sin(phase*6.28318-y*.74)*(1.-smoothstep(.4,1.91,y))*smoothstep(1.68,2.,-z);
 if(!tusker&&z>1.005)p.x+=.108*sin(phase*6.28318-y)*smoothstep(1.005,1.15,z)*(1.-smoothstep(.44,1.54,y));
}
`
function gait(mesh,file,tusker){
 contacts(mesh,file,tusker)
 const mat=mesh.material=paint.clone()
 const depth=mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
 mat.onBeforeCompile=depth.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{turns:{value:turns},file:{value:file},tusker:{value:tusker}})
  s.vertexShader=animalStep+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npaceAnimal(transformed);')
 }
}

// Project a soft contact directly below each moving sole, including when
// shadow maps are off. Reuse the close animal's matrix buffer and phase.
function contacts(mesh,file,tusker){
 const pos=[],uv=[],indices=[]
 function mark(x,z){
  const n=pos.length/3
  for(const i of [-1,1])for(const j of [-1,1]){
   pos.push(x,0,z);uv.push(i,j)
  }
  indices.push(n,n+1,n+2,n+2,n+1,n+3)
 }
 for(const s of [-1,1]){
  mark(s*(tusker?.504:.183),tusker?-.804:-.574)
  mark(s*(tusker?.504:.197),tusker?.995:.71)
  if(!mesh.isInstancedMesh)mark(s*1.139,2.93)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices)
 const mat=new T.MeshBasicMaterial({color:0x240b0a,transparent:true,depthWrite:false})
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{turns:{value:turns},file:{value:file},tusker:{value:tusker}})
  const varying='varying vec3 sole;\n'
  s.vertexShader=varying+animalStep+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   bool wheel=position.z>2.;
   if(!wheel)paceAnimal(transformed);
   sole=vec3(uv,max(.12,.84-4.6*transformed.y));
   transformed.xz+=uv*(wheel?vec2(.24,.51):tusker?vec2(.526,.56):vec2(.219,.308));
   transformed.y=.002;
  `)
  s.fragmentShader=varying+s.fragmentShader.replace('#include <color_fragment>',`
   float f=max(0.,1.-dot(sole.xy,sole.xy));
   diffuseColor.a=sole.z*f*f;
  `)
 }
 const shadow=mesh.isInstancedMesh?new T.InstancedMesh(g,mat,mesh.count):new T.Mesh(g,mat)
 if(mesh.isInstancedMesh){
  shadow.instanceMatrix=mesh.instanceMatrix
  mesh.userData.contact=shadow
 }
 shadow.frustumCulled=false
 mesh.add(shadow)
}

const regiments=new Map()
export function unit(parent,name,x,z,heading){
 if(!regiments.has(parent))regiments.set(parent,new Map())
 const units=regiments.get(parent)
 if(!units.has(name))units.set(name,{points:[],levels:null})
 const matrix=new T.Matrix4().makeRotationY(heading).setPosition(x,0,z)
 units.get(name).points.push({x,z,matrix})
}
const eye=V()
export function renderUnits(camera,formation,active){
 if(!active)return
 if(formation)for(const {hub,file,ratio} of wheels)hub.rotation.x=turns[file]*ratio
 for(const [parent,types] of regiments){
  if((parent.parent.name==='formation')!==formation)continue
  parent.worldToLocal(eye.copy(camera.position))
  for(const [name,data] of types){
   if(!data.levels)data.levels=[name,name+'Low'].map(id=>{
    const m=new T.InstancedMesh(geometry(id),paint,data.points.length)
    if(formation&&id===name)gait(m,parent.userData.file,name==='Tusker')
    m.frustumCulled=false;m.receiveShadow=true;m.castShadow=id===name;parent.add(m);return m
   })
   data.levels.forEach(m=>m.count=0)
   for(let {x,z,matrix} of data.points){
    const d=(eye.x-x)**2+(eye.z-z)**2+eye.y**2
    const m=data.levels[d<300?0:1]
    m.setMatrixAt(m.count++,matrix)
   }
   for(let m of data.levels){
    m.instanceMatrix.needsUpdate=true
    if(m.userData.contact)m.userData.contact.count=m.count
   }
  }
 }
}

// Stance keeps the hoof fixed in world space. During recovery the knee
// folds forward and the hock folds back before the leg reaches ahead.
export function ridingHorse(parent,city,stepSound){
 const horse=model(parent,'Steed'),saddle=model(parent,'Saddle')
 const g=horse.geometry=horse.geometry.clone(),p=g.attributes.position
 const reins=(saddle.geometry=saddle.geometry.clone()).attributes.position
 const leather=reins.array.slice()
 const rest=p.array.slice(),legs=[[],[],[],[]],tail=[],head=[],torso=[]
 for(let i=0;i<p.count;i++){
  const k=i*3,x=rest[k],y=rest[k+1],z=rest[k+2]
  if(z>1.005&&y<1.58)tail.push([k,clamp((1.58-y)*.85)])
  else if(z<-.82&&y>1.45)head.push([k,clamp((-z-.82)*1.8)])
  else if(y<1.22&&Math.abs(x)>.043&&((z<-.29&&z>-.81)||(z>.37&&z<1.02))){
   legs[(x>0?1:0)+(z>0?2:0)].push([k,clamp((1.21-y)/1.02),Math.max(0,1-Math.abs(.57-y)*2.35)])
  }else torso.push(k)
 }
 const plume=new T.BufferGeometry(),dust=new Float32Array(64*3)
 dust.fill(-200);plume.setAttribute('position',new T.BufferAttribute(dust,3))
 const powder=new T.Points(plume,new T.PointsMaterial({color:0xffdda1,size:.076,opacity:.37,transparent:true,depthWrite:false}))
 powder.frustumCulled=false;city.add(powder)
 let cursor=0,distance=0,amount=0,run=0
 const age=Array(64).fill(2),last=[0,0,0,0]
 return (meters,fast,clock,dt,active,tourMeters=null,air=0,vy=0,land=0)=>{
  if(!active&&powder.visible){
   age.fill(2);dust.fill(-200);last.fill(0);amount=run=distance=cursor=0
  }
  powder.visible=active
  if(!active)return 0
  amount=T.MathUtils.damp(amount,meters>.0001?1:0,14,dt)
  run=T.MathUtils.damp(run,fast?1:0,7,dt)
  const stride=2.48+run*3.13
  distance+=meters/stride
  if(tourMeters!==null){distance=tourMeters/5.61;amount=run=1}
  const phase=distance*tau
  const bounce=(1-air)*(amount*((1-run)*.034*sin(phase*2)+run*(.079*sin(phase)+.034*sin(phase*2)))+.007*sin(clock*2.2))-.089*land
  saddle.position.y=bounce
  for(let k of torso)p.array[k+1]=rest[k+1]+bounce
  const nod=.028*sin(clock*1.81)+amount*.073*sin(phase+.5)+air*(.024*vy-.085)-.056*land,reach=.023*cos(phase)-.11*air
  for(let k=0;k<leather.length;k+=3){
   const w=clamp((-leather[k+2]-.82)*1.8)
   reins.array[k+1]=leather[k+1]+w*nod
   reins.array[k+2]=leather[k+2]+w*reach
  }
  reins.needsUpdate=true
  for(let [k,w] of head){
   p.array[k+1]=rest[k+1]+bounce+w*nod
   p.array[k+2]=rest[k+2]+w*reach
  }
  for(let [k,w] of tail){
   p.array[k]=rest[k]+w*(.143*sin(clock*2.83-w*1.4)+.056*sin(phase))
   p.array[k+1]=rest[k+1]+bounce+w*w*(amount*.234+air*.24)
   p.array[k+2]=rest[k+2]+w*(amount*.31+.32*air)
  }
  for(let j=0;j<4;j++){
   const shift=[0,.5,.72,.22][j]*(1-run)+[0,.125,.53,.654][j]*run
   const t=(distance+shift)%1,stance=.48-.25*run,u=clamp((t-stance)/(1-stance))
   const lift=sin(u*PI)**2,slide=stance*stride*(t<stance?t/stance-.5:.5-u*u*(3-2*u))
   // Forelegs fold first and reach for the landing. The hocks trail on
   // takeoff, gathering under the barrel as the hindquarters clear the arc.
   const front=j<2,side=j%2?1:-1
   const fold=air*clamp((front?1+vy*.23:1-vy*.24)+side*.07)
   const bend=(front?1.23:-.87)*fold
   const reach=air*((front?-.31:.23)+.06*side+.056*vy)
   const c=cos(bend),s=sin(bend)
   for(let [k,w,joint] of legs[j]){
    const y=rest[k+1],z=rest[k+2]
    const dy=y-.57,dz=z-(front?-.54:.84)
    const lower=clamp((.65-y)/.16)
    const knee=clamp((1.02-y)/.45)
    p.array[k+1]=y+bounce*(1-w)+(1-air)*amount*lift*(.23+.18*run)*w
     +knee*fold*(front?.16:.13)+lower*((c-1)*dy+s*dz)
    p.array[k+2]=z+(1-air)*amount*(slide*w+(front?-.26:.125)*joint*lift)
     +reach*knee+lower*((c-1)*dz-s*dy)+land*joint*(front?-.11:.085)
   }
   if(vy===0&&air===0&&t<last[j]&&amount>.3&&meters>0&&parent.position.y<.2){
    stepSound(j)
    const hoof=V(j%2?.19:-.19,.042,(j<2?-.53:.74)+slide).applyQuaternion(parent.quaternion).add(parent.position)
    for(let n=0;n<(fast?7:3);n++){
     const i=cursor++%64;age[i]=0
     dust.set([hoof.x+.19*(Math.random()-.5),hoof.y,hoof.z+.19*(Math.random()-.5)],i*3)
    }
   }
   last[j]=t
  }
  for(let i=0;i<64;i++){
   age[i]+=dt
   if(age[i]>.56)dust[3*i+1]=-200
   else{dust[3*i+1]+=dt*(.28+.33*sin(4*i));dust[3*i]+=.17*dt*cos(i)}
  }

  plume.attributes.position.needsUpdate=true;p.needsUpdate=true
  return bounce
 }
}

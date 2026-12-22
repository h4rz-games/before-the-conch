import {track} from './analytics'
import {breach} from './breach'
import {escortPath,friendlyStandard} from './escort'
import {mountedRange,ridingPass,railX,faceX,height as targetHeight} from './mountedRange'
import {galleriesAboveMarket,deck,net,nearLip,farLip,axis,aboard,gap as roofGap} from './roofWalk'
import {offerReading,stopReading} from './speech'
import {rangeTurn,streetPath,mapLesson,courierEnding,destination,restoreJourney,type Journey} from './journey'
import {battlefieldHorizon} from './horizon'
import {armament} from './regalia'
import {districts,cityShadows,lowVariant,cityDetail} from './cityBatches'
import {textiles} from './silk'
import {archerHand} from './archers'
import {silence} from './silence'
import {wheelScene,rimClay} from './karna'
import {stables} from './stables'
import {shoreline} from './bank'
import {photoLens} from './photo'
import {fishWake} from './fish'
import {westMirror} from './west'
import {palaceFinishes,footings} from './palace'
import {opening,reserves,lastFile,extraFiles,nextOpening,direction,turns as rankTurns,tracks,rotateRanks,ringsCleared,threadGap,birdView,marker,radius as rankRadius,start as rankStart,span as rankSpan,spacing as rankStep} from './formation'
import {flowerCart} from './flowers'
import {ensemble} from './ensemble'
import {finish,streetShadows} from './bazaar'
import {discoveries} from './discoveries'
import {evening,gild,windowAt} from './evening'
import {ramparts} from './ramparts'
import {survey} from './cityMap'
import {atlas,journal} from './manuscript'
import {galleries,gateCarving,westSigns} from './ornament'
import {soundtrack} from './music'
import {mobile,controls} from './touch'
import {hull,cascades,highlands,morningMist} from './river'
import {bowFlight,chariotShot,seekTeachers} from './bow'
import {vision,crossing} from './vision'
import {range} from './astras'
import {volley} from './volley'
import {team as chariotTeam,standard} from './team'
import {model, unit, warCar, ridingHorse, renderUnits} from './procession'
import {plant,grow,paving,groundMarket,animateWater,gardenTime} from './gardens'
import { drape } from './drape'
import { actor, dressKrishna, shopper, fitReins, infantry, animatePeople, separateRanks } from './characters'
import {conch as pearl,prepare,people} from './models'
import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
await prepare(0)
const marketVoices=[],passingTeams=[]
const score=soundtrack(marketVoices,passingTeams)
const ui=document.querySelector('#ui') as HTMLElement, veil=document.querySelector('#veil') as HTMLElement
const R=new T.WebGLRenderer({canvas:document.querySelector("canvas")!,antialias:true,preserveDrawingBuffer:true}),C=new T.PerspectiveCamera(58,1,.06,650),S=new T.Scene()
const cameraTools=photoLens(R)
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),pi=Math.PI,tau=2*pi,{sin,cos,abs,min,max}=Math
let seed=103,rnd=()=> (seed=seed*16807%2147483647)/2147483647
const gold=0xeda842,ivory=0xffe4ba,sand=0xc27648,red=0xb32e22,blue=0x086374,ink=0x322031,leaf=0x39734a
function group(parent=S,x=0,y=0,z=0){let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
const city=group(),war=group(),space=group(),hero=group(),mount=group(),target=group(city,-29,6,9),shell=group(city,0,3,-30),vault=group(city),rings=[],walls=[],flags=[]
const crossingTiles=group(vault)
const outerHills=group(war)
let root=city
const lathe=(a:number[][],sides=16)=>new T.LatheGeometry(a.map(([x,y])=>new T.Vector2(x,y)),sides)
const geo={
 shaft:lathe([[0,0],[.98,0],[1,.004],[1,.01],[.977,.017],[.977,.059],[.968,.066],[.937,.072],[.785,.086],[.755,.092],[.75,.099],[.75,.156],[.74,.161],[.60,.178],[.595,.182],[.64,.205],[.633,.212],[.49,.244],[.48,.25],[.43,.72],[.62,.75],[.54,.8],[.84,.85],[.8,.91],[1,.93],[1,1],[0,1]],24),
 fillet:lathe([[0,-.5],[.971,-.5],[.994,-.39],[1,-.24],[1,.24],[.994,.39],[.971,.5],[0,.5]],24),
 petal:new T.SphereGeometry(1,12,8),
 urn:lathe([[0,0],[.59,0],[.61,.08],[.53,.13],[.86,.34],[1,.61],[.95,.72],[.56,.87],[.49,.94],[.62,.95],[.62,1],[.44,1],[.44,.88]]),
 b:new T.BoxGeometry(),o:new T.SphereGeometry(1,10,7),c:new T.CylinderGeometry(1,1,1,12),k:new T.CylinderGeometry(.53,1,1,12),r:new T.TorusGeometry(1,.045,5,40),l:new T.IcosahedronGeometry(1,0),
 d:lathe([[0,0],[1,0],[1,.07],[.89,.1],[.96,.26],[.92,.42],[.77,.57],[.43,.75],[.25,.83],[.2,.92],[0,1]]),
 p:lathe([[0,0],[1,0],[1,.07],[.75,.09],[.75,.16],[.59,.18],[.64,.21],[.48,.25],[.43,.72],[.62,.75],[.54,.8],[.84,.85],[.8,.91],[1,.93],[1,1],[0,1]]),
 f:new T.PlaneGeometry(1,1,8,5)
}
const smallRound=new T.SphereGeometry(1,8,5)
const towerColumn=new T.LatheGeometry(geo.p.parameters.points,10)
const mat=new T.MeshStandardMaterial({roughness:.74}),metal=new T.MeshStandardMaterial({roughness:.29,metalness:.38}),light=new T.MeshBasicMaterial(),cloth=new T.MeshStandardMaterial({side:T.DoubleSide})
// Fine, mottled pigment on masonry and painted surfaces.
const grain=new Uint8Array(256*256*4)
for(let i=0;i<grain.length;i+=4){
 let x=(i/4)%256,y=Math.floor(i/1024)
 let n=233+14*Math.random()+5*sin(x*.1+sin(y*.07)*2)+3*cos(y*.23)
 grain.set([n,n,n,255],i)
}
const tex=new T.DataTexture(grain,256,256)
tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true;tex.minFilter=T.LinearMipMapLinearFilter;tex.needsUpdate=true
mat.map=tex;mat.onBeforeCompile=gild;metal.onBeforeCompile=gild
const emblem=document.createElement('canvas');emblem.width=256;emblem.height=160
const ctx=emblem.getContext('2d')
ctx.fillStyle='white';ctx.fillRect(0,0,256,160);ctx.strokeStyle='#735030';ctx.lineWidth=5;ctx.strokeRect(6,6,244,148)
ctx.translate(128,80)
for(let i=0;i<12;i++){ctx.rotate(pi/6);ctx.beginPath();ctx.ellipse(0,26,9,29,0,0,tau);ctx.stroke()}
cloth.map=new T.CanvasTexture(emblem)
const hallSurfaces=palaceFinishes(),plinths=[]
let inPalace=false
const finishes={wood:finish('wood'),loom:finish('loom'),pot:finish('pot')}
Object.assign(geo,{wood:geo.b,loom:geo.b,pot:geo.urn})
const batch=new Map(),tmp=new T.Object3D()
function put(type,x,y,z,w,h,d,color,ry=0,rz=0,rx=0){
 let m=finishes[type]||(type==='f'?cloth:color===gold?metal:color===0xffffaa?light:mat)
 if(inPalace){
  if(m===metal)m=hallSurfaces.gold
  if(m===mat)m=hallSurfaces.stone
 }
 let key=root.id+type+m.id
 if(!batch.has(key))batch.set(key,{g:root,t:type,m,a:[]})
 tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(rx,ry,rz,'YXZ');tmp.updateMatrix()
 batch.get(key).a.push([tmp.matrix.clone(),new T.Color(color)])
}
function flush(){for(let {g,t,m,a:entries} of batch.values())for(const a of g===city?districts(entries,geo[t]):[entries]){
 let obj=new T.InstancedMesh(geo[t],m,a.length)
 a.forEach(([matrix,color],i)=>{obj.setMatrixAt(i,matrix);obj.setColorAt(i,color)})
 if(g===city&&t==='o')lowVariant(obj,smallRound)
 if(g===city&&t==='p'&&m!==metal&&m!==hallSurfaces.gold)lowVariant(obj,towerColumn)
 // The bridge grows during the tour, so its first visible bounds cover only one tile.
 if(g===crossingTiles)obj.frustumCulled=false
 obj.castShadow=g!==war&&g!==space&&g!==outerHills&&t!=='l'&&t!=='petal'&&t!=='fillet';obj.receiveShadow=true;g.add(obj)
}batch.clear()}
const b=(...a)=>put('b',...a),o=(...a)=>put('o',...a),c=(...a)=>put('c',...a),ring=(...a)=>put('r',...a)
function progress(n){flush();return prepare(n)}
function pole(x,y,z,h,col){
 if(root===city&&h===5&&z>0&&z<36)marketPosts.push([x,z,.29])
 c(x,y+h/2,z,.052,h,.052,gold);o(x,y+h,z,.12,.23,.12,gold);put('f',x+h*.18,y+h*.86,z,h*.36,h*.24,1,col)}
function pillar(x,y,z,h,r){
 put('shaft',x,y,z,r,h,r,ivory)
 for(let a of [.08,.17,.23,.74,.82,.92])put('fillet',x,y+h*a,z,r*.81,.09,r*.81,gold)
 if(Math.abs(x)<12){
  for(let i=0;i<14;i++){
   const a=i*pi/7,dx=sin(a),dz=cos(a)
   o(x+.702*dx,y+1.46,z+.702*dz,.151,.52,.114,i%2?0xb76735:gold,a,0,.22)
   o(x+.528*dx,y+2.92,z+.528*dz,.103,.39,.08,sand,a,0,.22)
   b(x+.503*dx,y+5.37,z+.503*dz,.061,4.6,.042,gold,a)
   for(let k of [3.43,7.42])b(x+.524*dx,y+k,z+.524*dz,.145,.145,.052,gold,a,pi/4)
  }
  for(let k of [3.16,3.69,7.21,7.77])c(x,y+k,z,.565,.053,.565,0xb4672d)
  for(let j=0;j<4;j++){
   const a=j*pi/2
   for(let k=0;k<9;k++){
    let t=2*pi*k/9
    put('petal',x+.786*sin(a)+.256*sin(t)*cos(a),y+1.53+.256*cos(t),z+.786*cos(a)-.256*sin(t)*sin(a),.083,.184,.079,ivory,a,-t)
   }
   o(x+.83*sin(a),y+1.53,z+.83*cos(a),.123,.123,.123,blue)
  }
 }
 if(root===city)walls.push([x,z,r+.19,r+.19])
}
function dome(x,y,z,r,h,col=gold){
 put('d',x,y,z,r,h,r,col)
 for(let [a,s] of [[0,1.08],[.09,.94],[.76,.45],[.9,.27],[1,.14],[1.18,.08]])c(x,y+h*a,z,r*s,h*.045,r*s,gold)
 put('k',x,y+h*1.13,z,r*.055,h*.43,r*.055,gold)
 for(let i=0;i<16;i++)o(x+cos(i*pi/8)*r*.86,y+.31*h,z+sin(i*pi/8)*r*.86,r*.095,h*.24,r*.095,col)
}
function roof(x,y,z,w,d){
 for(let [a,s,col] of [[0,0,sand],[.27,.4,gold],[.45,.7,ivory],[.65,.28,red],[.79,.35,gold]])b(x,y+a,z,w+s,.22,d+s,col)
 for(let i=-w/2;i<=w/2;i+=.6)put('k',x+i,y+1.1,z+d/2,.22,.52,.22,ivory)
}
Object.assign(finishes,gateCarving())
const face=new T.PlaneGeometry()
Object.assign(geo,{screen:face,glow:face,frieze:face,coffer:face})
function gateBays(x,z,a){
 const bay=(type,u,y,depth,w,h,d,col)=>put(type,x+cos(a)*u+sin(a)*depth,y,z-sin(a)*u+cos(a)*depth,w,h,d,col,a)
 for(let i=-1;i<=1;i++){
  const u=i*2.064
  bay('glow',u,7.32,3.52,1.55,6.8,1,0xffffff)
  bay('screen',u,7.32,3.82,1.42,6.56,1,0xffffff)
  for(const s of [-1,1]){
   bay('wood',u+s*.76,7.32,3.69,.13,6.84,.42,0x7a3621)
   bay('b',u+s*.703,7.32,3.91,.036,6.62,.04,0xeab063)
  }
  for(const y of [4,7.32,10.64]){
   bay('wood',u,y,3.7,1.52,.14,.45,0x642514)
   bay('b',u,y,3.94,1.49,.031,.045,gold)
  }
 }
 for(let j=-1.5;j<=1.5;j++){
  const u=j*2.064
  bay('b',u,7.34,3.65,.45,7.58,.34,sand)
  bay('p',u,3.53,3.88,.384,7.6,.384,ivory)
  for(const y of [4.19,4.91,5.34,9.14,9.65,10.33]){
   const r=y===5.34||y===9.14?.215:.312
   bay('c',u,y,3.88,r,.092,r,gold)
  }
  bay('b',u,7.24,4.054,.045,3.71,.054,0xc58749)
 }
 for(const y of [3.76,10.96]){
  bay('b',0,y,3.76,7.56,.31,.57,ivory)
  bay('b',0,y,4.05,7.59,.095,.08,gold)
 }
}
function tower(x,y,z,r,h,gate=false){
 b(x,y+h/2,z,1.63*r,h,1.63*r,sand)
 if(root===city)walls.push([x,z,.83*r+.35,.83*r+.35])
 for(let j=0;j<4;j++){
 let a=j*pi/2
 if(gate){gateBays(x,z,a);continue}
 for(let i=-1;i<=1;i++){
 let X=x+sin(a)*r*.82+cos(a)*r*i*.48,Z=z+cos(a)*r*.82-sin(a)*r*i*.48
 if(root===city&&Math.abs(X)<54&&Math.abs(Z)<57)windowAt(X,y,Z,r,h,a)
 b(X,y+h*.58,Z,r*.31,h*.49,.05,ink,a);o(X,y+h*.83,Z,r*.16,r*.27,.08,ink,a)
 put('p',X+cos(a)*r*.23,y+h*.25,Z-sin(a)*r*.23,r*.114,h*.73,r*.114,ivory)
 }}
 for(let a of [.1,.24,.29,.94])b(x,y+h*a,z,r*1.78,.24,r*1.78,gold)
 roof(x,y+h,z,r*1.94,r*1.94)
 for(let a=0;a<tau-.1;a+=pi/4)put('p',x+r*.68*sin(a),y+h+.84,z+r*.68*cos(a),r*.14,r*.83,r*.14,ivory)
 dome(x,y+h+.81+r*.83,z,r*.92,r*1.26,r>3?gold:ivory)
}
const tree=plant
let peopleCount=0
function person(x,y,z,col,guard=false,s=1,role=''){
 let i=peopleCount++
 let style=role||(guard?'guard':['vendor','sari','elder','vendor','sari'][i%5])
 let heading=root===city&&abs(x)>4?-Math.sign(x)*(1.23+.46*sin(i*2.4)):0
 let model=actor(root,x,y,z,style,col,[0xaf2331,0x105668,0xda671b,0x74233c][i%4],s,heading)
 if(guard){
  let before=root
  root=model
  c(.29,1.26,.177,.015,2.52,.015,ink);put('k',.29,2.62,.177,.052,.22,.05,gold)
  root=before
 }
 return model
}
function cart(x,z){return model(root,'Chariot',x,0,z)}
b(0,-.54,0,99,1,108,0xe2ad78)
const sandstone=paving(city,0,.001,0,98,107)
const vendors=[],street=[],marketPosts=[],stallBounds=[]
function stall(a,x,z,i,col){
 const front=x-a*1.58
 const stain=[0xaf5c33,0x803f26,0xb56633,0x803324][(i+(a>0?0:1))%4]
 put('wood',front,.96,z,.96,.1,3.69,stain)
 const edge=x-a*2.046
 for(let h of [.11,.85])b(edge,h,z,.056,.058,3.65,stain)
 for(let j=-1;j<=1;j++){
  const Z=z+j*1.18
  if(i%2===0){
   b(edge-a*.016,.47,Z,.045,.342,.342,trimColor,0,0,pi/4)
   b(edge-a*.043,.47,Z,.03,.282,.282,col,0,0,pi/4)
   o(edge-a*.061,.47,Z,.02,.068,.068,gold)
  }else put('loom',edge-a*.03,.68,Z,.84,.61,.031,j?col:trimColor,pi/2)
 }
 for(let j=-1;j<=1;j++){
  const Z=z+1.31*j
  put('loom',x-a*2.46,2.481+.09*sin(i*3),Z,1.31,.32,.04,j?col:trimColor,pi/2)
  b(x-a*2.465,2.309+.09*sin(i*3),Z,.053,.027,1.31,gold)
  for(let k=-2;k<=2;k++){
   const h=2.24+.09*sin(i*3)+.027*cos(k*2)
   o(x-a*2.46,h,Z+k*.252,.034,.089,.034,k%2?gold:col)
  }
 }
 for(let k of [-1,1])b(front+k*.435,1.045,z,.042,.11,3.7,gold)
 for(let j=-1;j<=1;j++){
  const Z=z+j*1.09
  if(i%4===0){
   for(let k=0;k<3;k++){
    const sample=j===0&&k===0
    const X=sample?x-a*1.852:front+a*(k-1)*.26,H=sample?.218:.24+.12*((j+4+k)%3)
    const pz=sample?z+.047*a:Z+(k%2)*.36,r=sample?.105:.158+.018*cos(j*1.6+k)
    const glaze=sample?0x148787:[0x0c727b,0xbc502b,0xe39554,0x38365d,0x498578][(k+1+j+i)%5]
    put('pot',X,1.012,pz,r,H,r,glaze)
    for(const [h,radius] of [[.13,.545],[.58,1.012],[.68,.988]])c(X,1.012+H*h,pz,radius*r,.012,radius*r,trimColor)
    ring(X,1.012+H,pz,.55*r,.55*r,.55*r,trimColor,0,0,pi/2)
    c(X,1.012+H*.969,pz,.446*r,.009,.446*r,0x2e1721)
    for(let l=-3;l<=3;l++){
     const t=l*.48
     o(X-a*.963*r*cos(t),1.012+H*.461,pz+.963*r*sin(t),.012,.036,.018,k%2?ink:trimColor,-a*t,0,l%2?.54:-.54)
    }
   }
  }else if(i%4===1){
   if(j===0)textiles(city,front,z,a,i)
  }else{
   put('k',front,1.138,Z,.325,.25,.325,0xab622d,0,pi)
   for(let k=0;k<4;k++)c(front,1.062+.06*k,Z,.222+.04*k,.017,.222+.04*k,0xf2b462)
   if(i%4===2){
    for(let k=0;k<20;k++){
     const r=.27*Math.sqrt(k/20)
     o(front+r*cos(k*2.4),1.404-.52*r,Z+r*sin(k*2.4),.078,.075,.078,[0xe2381b,0xff9909,0x829725][j+1])
    }
   }else{
    put('k',front,1.351,Z,.305,.235,.305,[0xb42710,0xeab322,0x954630][j+1])
   }
  }
 }
 // Join the front and rear uprights with rafters just beneath the sloping cloth.
 const roofY=3+.09*sin(i*3),rear=x+a*1.94
 for(const s of [-1,1]){
  const end=z+s*1.78
  put('wood',x,roofY-.138,end,4.91,.119,.107,stain,0,-a*.17)
  for(const side of [-1,1]){
   const X=x+side*a*1.94,top=roofY-.135-side*1.94*Math.tan(.17)
   put('wood',X,top/2,end,.135,top,.135,0x753819)
   put('wood',X-side*a*.235,top-.26,end,.69,.093,.088,stain,0,-side*a*.77)
   for(const y of [1.11,top-.13])b(X,y,end,.151,.053,.151,0xd59445)
   marketPosts.push([X,end,.46])
  }
  put('wood',x,.5,z+s*1.85,3.93,.99,.036,stain)
  for(const h of [.11,.88])put('wood',x,h,z+s*1.89,4,.096,.056,0x62331e)
  for(let j=-2;j<=2;j++)put('wood',x+j*.87,.5,z+s*1.89,.088,.71,.051,0x753817)
 }
 put('wood',rear,roofY-.47,z,.115,.147,3.91,stain)
 put('wood',x-a*1.94,roofY+.184,z,.116,.147,3.91,stain)
 b(x-a*2.43,roofY-.035,z,.056,.83,3.89,col)
 for(const h of [.238,.297])b(x-a*2.465,roofY+h,z,.024,.021,3.89,trimColor)
 put('loom',rear+a*.096,roofY-.635,z,3.81,.26,.045,col,pi/2)
 for(const h of [.097,.899])put('wood',x+a*2.018,h,z,.105,.173,3.77,0x582914)
 for(let j=-1;j<=1;j++){
  const Z=z+1.18*j
  put('wood',x+a*2.012,.49,Z,.049,.698,1.156,stain)
  put('loom',x+a*2.05,.5,Z,1.04,.49,.035,j===0?col:0x783c2a,pi/2)
 }
 // The hanging strings attach to a shared crossbar.
 put('wood',x,2.581,z,.094,.09,3.65,stain)
 for(const s of [-1,1])put('wood',x,2.716+.5*(roofY-3),z+s*1.78,.067,roofY-2.63,.067,stain)
 for(let j=0;j<4;j++){
  const Z=z-1.45+j*.93
  put('wood',x,1.78,Z,.066,1.57,.066,stain)
  for(let k=0;k<6;k++)o(x,2.55-k*.079,Z,.087,.07,.094,k%2?gold:0xeb641c)
 }
 for(let j=0;j<9;j++)put('wood',x-2.01*a,.5,z-1.6+.4*j,.04,.86,.388,j%2?stain:0xa4532b)
}
const gateWalls=[],gardenTrunks=[]
const trimColor=0xffce79
for(let i=-7;i<=7;i++)for(let j=-9;j<=9;j++)b(i*6,-.06,j*5,5.96,.11,4.96,[0xeabe8c,0xffdbab,0xf3c896][Math.floor(rnd()*3)])
for(let a of [-1,1]){
 b(a*4,0,12,.25,.04,79,red)
 for(let j=0;j<70;j++){
  const z=48-j*.75
  b(a*3.74,.013,z,.17,.014,.17,blue,pi/4)
  b(a*4.28,.014,z,.18,.016,.18,gold,pi/4)
 }
 for(let j=0;j<7;j++){
  let z=43-j*7
  for(let k=0;k<12;k++){
   let t=k*pi/6
   b(a*2.81+.34*sin(t),.012,z+.34*cos(t),.112,.016,.29,k%2?sand:gold,t)
  }
 }
 for(let i=0;i<12;i++)b(a*3.48,.01,46-i*5,.55,.03,.55,gold,.785)
 for(let z of [41,34,27,20,13,6,-1]){
  // Extend the corner uprights so these standards stay inside the counter footprint.
  const corner=a===1&&z===20||a<0&&z===27
  const X=corner?a*8.06:a===1&&z===13?10.53:a*5
  const Z=corner?(a>0?18.22:26.22):a===1&&z===34?35:z
  pole(X,0,Z,5,a>0?red:blue)
  if(z%2&&z!==41)street.push(person(a===1&&z===13?10.4:a*5.6,-.006,z,red,true))
 }
 for(let i=0;i<12;i++){const X=a*(37+rnd()*6),z=44-i*7
 if(a<0||abs(z-4)>15)tree(X,z,i%4===0)
 // Preserve the planting sequence when replacing the old perimeter towers.
 rnd();rnd();rnd()}
 tower(a*9,0,39,4.3,12,true);tower(a*17,0,39,3,7)
 // Each course is bonded back to the tower, with a moulded projecting lip.
 for(let j=0;j<10;j++){
  const edge=4.25-j*.26,y=7+j*.44,w=5.55-edge,x=a*(edge+w/2)
  b(x,y,39,w,.46,4,ivory)
  b(x,y-.154,39,w+.078,.099,4.11,0xb96733)
  b(x,y-.097,39,w+.095,.042,4.14,gold)
  put('frieze',a*(edge-.006),y+.052,39,3.99,.291,1,0xffffff,-a*pi/2)
  for(const s of [-1,1]){
   b(x,y+.05,39+s*2.014,w,.24,.042,0xd99856)
   b(a*(edge+.23),y+.05,39+s*2.05,.144,.144,.062,gold,0,pi/4)
  }
 }
 model(city,'Tusker',a*7.4,0,44,pi-a*.2)
 // Follow the inward turn of each guardian from its flank to its tusk tips.
 gateWalls.push([a*9,42.81,3.98,.39],[a*7.53,43.6,1.43,1.34],[a*7.19,45.11,1.75,.57],
                [a*6.98,45.97,1.11,.74],[a*6.85,46.92,1.24,.61])
 for(let i=0;i<7;i++){
 let x=a>0&&(i===4||i===5)?14.34:a>0&&i===0?26:a<0&&i===2?-13.5:a*10,z=32-i*4,col=[red,blue,0xe47c17,0xb92664,leaf,0x86386a,0x0b7f85][a>0?i:6-i]
 // The staffed counter has a walk-in bay between its plinth and back panel.
 if(a===-1&&i===5)b(x+1.55,.5,z,.9,1,3.7,sand)
 else b(x,.5,z,4,1,3.7,sand)
 b(x,3+.09*sin(i*3),z,5,.16,3.96,col,0,-a*.17)
 for(let j=0;j<10;j++)o(x-a*2.44,2.67+.09*sin(i*3),z-1.8+.4*j,.12,.121,.213,j%2?col:gold)
 stall(a,x,z,i,col)
 const seller=person(x-a*(2.64+.056*sin(i*4+a)),-.006,z+a*(.29+.09*cos(i+a)),col,false,.97+.049*cos(i*2+a))
 seller.rotation.y=a*(pi/2+.1*cos(i+a))
 if(i%4===0){
  seller.userData.ceramic=true
  seller.position.set(x-a*2.61,-.006,z+a*.338)
  seller.rotation.y=a*(pi/2+.054)
  seller.scale.setScalar(.996)
 }
 // Fruit and spice sellers lower woven blinds behind the scalloped valance.
 let blind
 if(i===2||i===3){
  root=blind=group(city,x-a*2.12,2.53+.09*sin(i*3),z)
  put('loom',0,-.5,0,3.72,1,.034,col,pi/2)
  for(const h of [.11,.16,.83,.88,.97])put('loom',-a*.022,-h,0,3.72,.019,.015,trimColor,pi/2)
  for(let j=-3;j<=3;j++){
   b(-a*.024,-.5,j*.5,.023,.19,.19,trimColor,0,0,pi/4)
   b(-a*.04,-.5,j*.5,.021,.12,.12,col,0,0,pi/4)
  }
  blind.visible=false
  root=city
 }
 vendors.push({seller,a,i,heading:seller.rotation.y,blind});street.push(seller)
 marketVoices.push(seller.position)
 // The player needs 28 cm beyond the 1.85 m half-counter, including at shared seams.
 const bounds=[x,z,2.3,2.13]
 stallBounds.push(bounds);walls.push(bounds)
 }
 for(let i=0;i<11;i++){
  // Keep the seeded draw and planting order, even for the relocated shade tree.
  const tx=a*((a>0&&i<4?22:16)+rnd()*3)
  const [x,z]=a>0&&i===4?[16.35,21.55]:a<0&&i===0?[-27,39]:a<0&&i===2?[-13.63,20.32]:[a<0&&i===1?-14.5:tx,35-i*6]
  tree(x,z,i%3===0,1,a>0&&i===4?.72:1)
  if(a>0&&(i===4||i===5))gardenTrunks.push([x,z,.61])
  if(i%2===0&&i!==4)tower(a*32,0,35-i*6,2.9,5+rnd()*4)
 }
}
// East gate stair. The full masonry volume is closed except at its foot.
const gateRise=x=>min(7,max(0,(x-6)*.7)+min(.105,max(0,(x-6)*.5)))
const onStair=(x,z)=>x>=6&&x<=20.55&&abs(z-32.6)<=1.75
function gateTerrace(){
 inPalace=true
 for(let i=0;i<30;i++){
  const x=6+(i+.5)/3,h=(i+1)*7/30
  b(x,h/2-.06,32.6,.334,h,4.48,sand)
  b(x-.017,h-.044,32.6,.369,.088,4.51,ivory)
  b(x-.186,h-.092,32.6,.024,.031,4.48,gold)
  for(const s of [-1,1])b(x-.017,h+.005,32.6+s*1.29,.368,.012,.105,red)
 }
 b(18.5,3.48,32.6,5,6.96,4.48,sand)
 for(const [y,w,h,col] of [[.17,.27,.34,ivory],[.48,.14,.14,gold],[5.97,.15,.19,gold],[6.34,.24,.45,red],[6.62,.38,.12,gold],[6.84,.44,.32,ivory]]){
  b(18.5+w/4,y,32.6,5+w/2,h,4.48+w,col)
 }
 for(const s of [-1,1]){
  const z=32.6+2.11*s
  for(const y of [.18,.88,1.01]){
   const col=y===1.01?gold:ivory
   b(11,3.5+y,z,12.24,y===1.01?.059:.19,.23,col,0,Math.atan(.7))
   if(s===1)b(18.5,7+y,z,5,y===1.01?.059:.19,.23,col)
   else for(const [x,width] of [[16.36,.72],[19.68,2.64]])b(x,7+y,z,width,y===1.01?.059:.19,.23,col)
   if(s===1)b(20.88,7+y,32.6,.23,y===1.01?.059:.19,4.22,col)
  }
  for(let i=0;i<=36;i++){
   const x=6+i*5/12,y=gateRise(x)
   if(s===-1&&abs(x-axis)<.82)continue
   const pier=i%6===0
   b(x,y+.5,z,pier?.29:.095,1.05,pier?.29:.095,pier?sand:ivory)
   b(x,y+.59,z,.185,.185,.17,pier?blue:gold,0,pi/4)
   if(pier){
    c(x,y+1.044,z,.21,.12,.21,gold)
    o(x,y+1.21,z,.14,.19,.14,ivory)
    put('k',x,y+1.423,z,.066,.18,.066,gold)
   }
  }
  for(let i=0;i<3;i++){
   const x=16.96+i*1.53
   b(x,3,32.6+s*2.25,.92,3.65,.09,red)
   o(x,4.76,32.6+s*2.25,.46,.62,.06,red)
   b(x,3,32.6+s*2.31,.75,3.55,.073,blue)
   o(x,4.75,32.6+s*2.31,.375,.47,.044,blue)
  }
 }
 for(let i=-4;i<=4;i++){
  b(20.88,7.52,32.6+i*.422,.14,1,.11,ivory)
  b(20.88,7.54,32.6+i*.422,.17,.194,.194,gold,0,0,pi/4)
 }
 for(let i=0;i<16;i++){
  const a=i*pi/8
  b(18.38+sin(a)*.92,7.007,32.6+cos(a)*.92,.21,.018,.66,i%2?gold:red,a)
 }
 c(18.38,7.011,32.6,.52,.024,.52,blue)
 inPalace=false
}
gateTerrace()
const dial=galleriesAboveMarket(put,walls,city,group,g=>root=g)
for(const [y,h,d,col] of [[10.783,.12,4.32,gold],[11.08,.49,4.2,0x78381d],[11.36,.13,4.4,ivory]])b(0,y,39,10.66,h,d,col)
for(const a of [-1,1]){
 for(const x of [-3.52,0,3.52])put('frieze',x,11.08,39+a*2.11,3.52,.46,1,0xffffff,a===1?0:pi)
 b(a*1.775,10.69,39,.102,.096,4.28,0xb36429)
}
put('coffer',0,10.714,39,3.42,3.46,1,0xffffff,0,0,pi/2)
for(const s of [-1,1])put('frieze',0,10.714,39+s*1.94,3.42,.41,1,0xffffff,0,0,pi/2)
roof(0,11.5,39,14,5);dome(0,12.4,39,2.8,3.1);pole(0,16,39,6,red)
for(let i=0;i<45;i++)o(i*.22-4.8,9.9+cos(i*.43)*.58,41.25,.15,.19,.15,i%2?gold:0xf26013)
galleries(city)
const peafowl=[],swimmers=[]
function medallion(x,y,z,r){
 o(x,y,z,r,r,.067,0x9b421f)
 ring(x,y,z+.054,r,r,.68,gold)
 for(let i=0;i<12;i++){
  const a=i*pi/6
  o(x+.55*r*sin(a),y+.55*r*cos(a),z+.085,.118*r,.36*r,.044,i%2?ivory:gold,0,-a)
 }
 o(x,y,z+.122,.26*r,.26*r,.086,blue)
}
for(const s of [-1,1]){
 const X=4.5*s
 b(X,3,41.67,2.91,6,.37,0x073838)
 gateWalls.push([X,41.91,1.78,.79])
 for(const a of [-1,1]){
  b(X+1.426*a,.5+2.5,41.923,.14,6,.23,gold)
  b(X+1.249*a,3,41.881,.028,5.88,.034,ivory)
  for(let i=0;i<11;i++)o(X+1.34*a,.39+i*.512,41.997,.06,.069,.043,red)
 }
 for(const h of [.15,1.07,5.47,5.91])b(X,h,41.891,2.85,.08,.11,gold)
 for(let j=-1;j<=1;j++)medallion(X+j*.847,.604,41.94,.367)
 medallion(s*3.88,1.63,42.16,.37)
 for(let i=0;i<22;i++){
  let a=i*.37
  o(X+1.33*s+.14*sin(a),5.85-i*.149,42.09,.102,.18,.049,i%2?leaf:0x75a22f,0,.5*cos(a))
  if(i%3===0)o(X+1.28*s,5.8-i*.149,42.14,.13,.12,.106,0xff7419)
 }
 for(let i=0;i<=22;i++){
  const u=i/22
  o(s*(3.13+2.67*u),5.76-.79*sin(pi*u),42.07,.091,.104,.087,i%4?0xff7906:0xffec78)
 }
 for(let j=0;j<6;j++){
  const z=-10-5*j
  for(let i=0;i<13;i++){
   const a=i*pi/24,x=4.92*s*cos(a),y=7.4+3.92*sin(a)
   b(x,y,z,.86,1.48,.47,0x762e25,0,-s*cos(a)*1.38)
   o(x,y-.31,z+.306,.42,.41,.22,gold)
   o(x,y-.34,z+.428,.29,.3,.165,0xb64b21)
   if(i%2===0)medallion(x,y-.32,z+.611,.216)
  }
  for(let i=0;i<21;i++){
   const a=i*pi/20
   o(3.89*s*cos(a*.5),7.24+3.49*sin(a*.5),z+.32,.147,.187,.137,gold)
  }
  for(let i=0;i<16;i++)o(s*(3.94+.023*sin(i)),6.93-i*.117,z+.08,.044,.072,.05,gold)
  put('urn',s*3.94,4.82,z+.08,.226,.29,.22,gold)
  o(s*3.94,5.21,z+.08,.058,.163,.058,0xffffaa)
 }
 for(let i=0;i<10;i++){
  const z=-3.51-.52*i
  b(s*4.12,.15*i+.12,z,.21,.093,.604,gold)
  put('l',s*4.12,.15*i+.24,z,.15,.179,.15,0x15aca8)
 }
}
b(0,6.51,-38.1,17,10,.52,0x5c2425)
walls.push(...gateWalls)
walls.push([0,-38.1,8.5,.53])
for(let x=-8.5;x<=8.5;x+=3.4){
 put('p',x,1.5,-37.68,.36,10.48,.36,gold)
 for(let h of [2.7,5.6,9.8,11.26])c(x,h,-37.68,.32,.09,.32,ivory)
}
for(let i=-2;i<=2;i++){
 const x=3.45*i
 b(x,1.8,-35,2.61,.55,2.37,0x9e512e)
 for(const a of [-1,1]){
  put('p',x+a*.87,2.45,-34.53,.142,.73,.142,gold)
  b(x+a*.87,3.14,-34.93,.23,.17,1.28,gold)
  o(x+a*.87,3.21,-34.37,.134,.152,.131,blue)
 }
 for(let j=0;j<=20;j++){
  const a=j*pi/20
  o(x+1.074*cos(a),3.45+1.94*sin(a),-35.76,.102,.15,.095,gold)
 }
 medallion(x,4.89,-35.33,.29)
 for(let a=0;a<24;a++){
  const t=a*pi/12
  o(x+.56*sin(t),3.74+.806*cos(t),-35.39,.022,.039,.021,gold)
  o(x+.32*sin(t),3.74+.32*cos(t),-35.382,.024,.093,.024,i%2?gold:ivory,0,-t)
 }
 o(x,3.74,-35.364,.103,.13,.046,gold)
 for(let j=0;j<7;j++)o(x-.86+j*.29,1.91,-33.786,.082,.082,.044,j%2?gold:blue)
}
const gardenBird=[18.4,5.2,.92]
for(const [x,z,scale] of [[-2.62,43.73,1],gardenBird,[27,23,1.12]]){
 const bird=group(city,x,0,z),fan=group(bird,0,.35,-.16),head=group(bird,0,.49,.25)
 bird.scale.setScalar(scale);peafowl.push({bird,fan,head})
 root=fan
 for(let i=-24;i<=24;i++){
  const a=i*.056,r=1.44-.18*abs(a)+.061*sin(i*2)
  o(r*.52*sin(a),r*.52*cos(a),-.064,.052,r*.54,.026,i%3?0x0d684d:0x288564,0,-a)
  for(let [j,col] of [0x33936c,gold,0x0b91a1,0x0f124b].entries())
   o(.91*r*sin(a),.91*r*cos(a),j*.016,.043-j*.008,.084-j*.014,.019,col,0,-a)
 }
 root=bird
 for(const side of [-1,1]){
  c(.076*side,.195,.047,.017,.37,.019,0x684228)
  o(.075*side,.029,.103,.03,.021,.096,sand)
 }
 o(0,.411,.12,.206,.192,.323,blue)
 root=head
 o(0,.136,.036,.089,.261,.086,0x075694,0,0,.19)
 o(0,.383,.094,.097,.085,.124,0x096ca8)
 for(const side of [-1,1]){
  o(side*.079,.392,.129,.021,.026,.053,ivory)
  o(side*.091,.399,.141,.012,.014,.023,ink)
 }
 put('k',0,.375,.232,.032,.103,.04,ivory,0,0,pi/2)
 for(let j=-2;j<=2;j++){
  b(j*.016,.49,.034,.009,.151,.014,ink,0,-j*.19)
  o(j*.027,.571,.034,.021,.028,.015,blue)
 }
}
for(const s of [-1,1]){
 const swan=group(city,s*3.28,1.56,-16.89+s*3.24)
 swan.rotation.y=-s*1.04;root=swan
 o(0,.093,0,.175,.158,.402,ivory)
 for(let a of [-1,1])for(let j=0;j<6;j++)o(a*.122,.15+j*.013,-.028-j*.046,.061,.07,.226,0xfff4da,a*.12,0,.15*j)
 for(let i=0;i<18;i++)o(0,.123+i*.028,.247+.061*sin(i*.39),.047,.056,.051,ivory)
 o(0,.618,.31,.087,.076,.125,ivory)
 put('k',0,.606,.457,.04,.161,.04,0xe87518,0,0,pi/2)
 for(let a of [-1,1])o(.077*a,.637,.338,.012,.017,.016,ink)
}
for(let i=0;i<14;i++){
 const animal=group(city);root=animal
 const turtle=i%5===0
 o(0,0,0,turtle?.227:.093,.073,.294,gold)
 if(turtle){
  o(0,.048,0,.199,.082,.235,0x986118)
  o(0,0,.314,.071,.06,.104,gold)
  for(const a of [-1,1])for(const s of [-1,1])o(.196*a,-.008,.143*s,.091,.028,.057,gold)
  for(let j=0;j<7;j++)o(.109*sin(j*1.05),.119,.111*cos(j*1.05),.042,.016,.05,gold)
 }else{
  for(const s of [-1,1]){
   o(.054*s,.008,-.312,.052,.022,.116,0xf29321,-s*.62)
   o(.08*s,.011,0,.088,.014,.05,gold,s*.46)
   o(.053*s,.04,.19,.015,.015,.015,ink)
  }
 }
 swimmers.push(animal)
}
root=city
function courtTime(t){
 peafowl.forEach(({bird,fan,head},i)=>{
  fan.rotation.x=-.26+.12*sin(t*1.35+i);fan.scale.x=.84+.15*sin(t*.73+i)
  head.rotation.y=.61*sin(t*2+i);head.rotation.x=.26+.33*sin(t*2.65+i)
  bird.rotation.y=.16+.31*sin(.81*t+i)
 })
 swimmers.forEach((g,i)=>{
  const a=i*1.43+t*(.48+i%3*.09)
  g.position.set((i%2?1:-1)*2.36+.55*sin(a),1.543+.017*sin(a*4),-11-1.51*Math.floor(i/2)*1.56+.83*cos(a))
  g.rotation.y=a+pi/2+.11*sin(8*a)
 })
}
groundMarket(sandstone,stallBounds,marketPosts)
await progress(1)
inPalace=true
for(let i=0;i<10;i++)b(0,i*.15,-4-i*.52,27,.29,1,ivory)
b(0,.68,-25,43,1.64,33,ivory)
for(let a of [-1,1]){
 for(let j=0;j<3;j++)tower(a*(19+8*j),0,-15-j*10,4.5,13-j*2)
 tower(a*12,1.5,-36,5,21)
 for(let x of [5,11,16])for(let z=-10;z>=-36;z-=5){
 plinths.push([a*x,z])
 pillar(a*x,1.5,z,11,1.03)
 b(a*x,12,z,2.3,1,5,gold)
 if(x===5){put('d',a*5,1.5,z,.86,1,.86,blue);pole(a*5.9,1.5,z,7,red)}
 }
 for(let i=0;i<6;i++)tower(a*(i*8+4),0,-49,3.6,9+rnd()*8)
 for(let i=0;i<5;i++)tree(a*23,-5-i*6,true)
}
// Sabhā 2.3. Keep the centre clear so the floor can still fool the eye.
for(const side of [-1,1]){
 const rim=side*4.03
 b(rim,1.527,-21,.28,.061,24,ivory)
 for(let i=0;i<96;i++)o(rim,1.564,-9.125-i*.25,.043,.041,.043,i%4?0xfff6e7:gold)
 for(let i=0;i<6;i++){
  const x=side*(3.45+.16*sin(i*8)),z=-10.8-i*3.68
  for(let j=0;j<10;j++){
   const a=j*pi/5
   put('petal',x+.21*sin(a),1.595,z+.21*cos(a),.078,.058,.185,i%2?0x20bbaa:0xc63560,a,0,-.24)
  }
  o(x,1.63,z,.13,.09,.13,gold)
 }
 // Short stepped crystal landings at the edges of the main aisle.
 for(let j=0;j<3;j++){
  const x=side*(3.88-.33*j),y=1.69-.064*j
  b(x,y-.12,-15.3,.33,.24,2.48,0x91d9de)
  b(x-side*.14,y,-15.3,.026,.012,2.48,ivory)
 }
}
footings(city,plinths)
inPalace=false
grow(city)
roof(0,12.5,-24,36,31)
paving(city,0,1.503,-25,42.98,32.96,true)
for(let i=0;i<5;i++){roof(0,14+i*1.46,-24,26-i*3,24-i*3)}
dome(0,21.1,-24,8.6,12);pole(0,36,-24,8,red)
for(let a of [-1,1])for(let j of [-1,1])dome(a*13,13.5,-24+10*j,3.33,5.4)
for(let i=0;i<12;i++){
 let z=-10-2*i
 for(let j of [-1,1]){
 b(j*4.14,1.53,z,.18,.05,2,gold)
 b(j*4.48,1.53,z,.38,.055,.38,blue,pi/4)
 for(let k=0;k<8;k++)o(j*4.48+.23*sin(k*pi/4),1.57,z+.23*cos(k*pi/4),.043,.04,.12,gold,k*pi/4)
 }
}
for(let i=0;i<6;i++){ring(0,12.28,-24,2+i*1.4,2+i*1.4,2,gold,0,0,pi/2)
 for(let a=0;a<tau;a+=pi/9)o(8*sin(a),12.23,-24+8*cos(a),.64,.19,2.1,gold,a)}
for(let i=-2;i<=2;i++){let x=i*3.45;b(x,2,-35,2,1,2,gold);b(x,2.56,-35,1.8,.18,1.9,red);o(x,3.5,-35.87,1.05,1.84,.32,gold);o(x,3.5,-35.62,.9,1.5,.2,red)}
put('p',0,1.5,-30,.85,1.24,.85,gold)
// Keep the side aisles open and leave standing room between the halo and seats.
const dais=[0,-30,1.57,1.78],seats=[0,-35.66,8.62,2.34]
walls.push(dais,seats)
// At eye height the camera may pass above the plinth's foot and seat cushions.
const haloBounds=[0,-30.22,1.22,1.02],chairBacks=[0,-36.4,8.28,1.52]
root=shell
pearl.rotation.set(.22,1.18,.4);pearl.scale.setScalar(.83);shell.add(pearl)
const pearlLight={value:0}
pearl.traverse(m=>{if(m.isMesh)m.material.onBeforeCompile=s=>{
 s.uniforms.pearlLight=pearlLight
 s.fragmentShader='uniform float pearlLight;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   float edge=1.-abs(dot(normal,normalize(vViewPosition)));
   outgoingLight+=pearlLight*vec3(.62,.74,1.)*(.18+.76*edge*edge);
   #include <opaque_fragment>`)
}})
const halo=new T.PointLight(0xffcf65,13,6);shell.add(halo);halo.position.set(0,1,1.2)
ring(0,0,-.73,1.04,1.04,.19,gold)
root=vault
put('p',8.65,1.5,-29.9,.47,1.32,.47,gold)
put('l',8.65,3.1,-29.9,.255,.38,.255,0xffffaa)
for(let j=0;j<12;j++){
 const a=j*pi/6
 o(8.65+.34*sin(a),3,-29.9+.34*cos(a),.077,.28,.095,gold,a,0,.74)
}

root=crossingTiles
for(let i=0;i<14;i++){
 let z=-14.1-i*.86
 b(8.65,1.57,z,2,.12,.819,ivory)
 b(8.65,1.637,z,.39,.021,.39,blue,pi/4)
 for(let a of [-1,1])b(8.65+a*.966,1.654,z,.079,.069,.835,gold)
}
root=vault
for(let i=0;i<29;i++){
 let h=.18+rnd()*.55
 c(7.1+rnd()*3,1.5+h/2,-30.56+rnd()*1.1,.134,h,.134,gold)
}
for(let j of [-1,1]){
 b(8.65+j*1.41,1.91,-28,.78,.82,1.55,0x753428)
 for(let k of [-1,1])b(8.65+j*1.41,1.91,-28+k*.56,.81,.86,.09,gold)
 for(let i=0;i<15;i++)put('l',8.65+j*1.41+rnd()*.57-.29,2.36,-28.54+rnd()*1.1,.134,.102,.121,[gold,0x037b80,0x97072d][i%3])
}
root=city
function mirror(x,y,z,w,h,col){
 let m=new Reflector(new T.PlaneGeometry(w,h),{color:col,textureWidth:640,textureHeight:384,clipBias:.002})
 m.rotation.x=-pi/2;m.position.set(x,y,z);city.add(m);return m
}
const water=mirror(0,-.56,0,380,380,0x3c9ba7),floor=mirror(0,1.53,-21,8,24,0x84cbdd)
for(let [x,z,w,d] of [[25,8,12,28],[-29,9,12,12]]){
 b(x,.035,z,w,.09,d,blue)
 for(let a of [-1,1]){b(x+w*a/2,.18,z,.3,.39,d,ivory);b(x,.18,z+d*a/2,w,.39,.3,ivory)}
}
const pool=mirror(-29,.12,9,12,12,0x80bbc9),pond=mirror(25,.12,8,12,28,0x52adb5)
const wakeAtFish=fishWake(pool)
// The main aisle and eastern channel share a single reflection pass.
const hall=new T.BufferGeometry()
hall.setAttribute('position',new T.Float32BufferAttribute([
 -4,-12,0,4,-12,0,4,12,0,-4,12,0,
 6.27,-7.3,0,10.73,-7.3,0,10.73,4.5,0,6.27,4.5,0
],3))
hall.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);hall.computeVertexNormals()
floor.geometry.dispose();floor.geometry=hall
floor.material.vertexShader='varying float east;\n'+floor.material.vertexShader.replace('void main() {','void main() { east=step(5.,position.x);')
// Keep the eastern channel indigo without losing the bright reflected puzzle target.
floor.material.fragmentShader='varying float east;\n'+floor.material.fragmentShader.replace('blendOverlay( base.rgb, color )',`
 mix(blendOverlay(base.rgb,color),
     base.rgb*vec3(.128,.166,.278)+vec3(.004,.006,.017),
     east*(1.-smoothstep(.75,.95,min(base.r,base.g))))`)

animateWater(pond);animateWater(water)
water.material.uniforms.moon={value:0}
water.material.fragmentShader='uniform float moon;\n'+water.material.fragmentShader.replace('base.rgb=mix(base.rgb',`
   vec2 ray=vec2(p.x,-p.y)-cameraPosition.xz;
   float ribbon=exp(-abs(ray.y-.098*ray.x)*.38)*smoothstep(4.,20.,ray.x);
   float drift=waterNoise(p*.53+vec2(.19,-.11)*flow);
   vec2 streak=p*vec2(6.2,1.67)+vec2(3.8*drift-flow*.68,flow*.18);
   float fleck=waterNoise(streak)*.74+waterNoise(streak*2.7+flow*.4)*.26;
   base.rgb+=mix(vec3(1.19,.61,.24),vec3(.19,.29,.55),moon)*ribbon*(.09+smoothstep(.57,.89,fleck)*(.26+.74*drift));
   base.rgb=mix(base.rgb`)
const alignPoint=V(8.65,3.15,-12.2),reflection=V(7.24,.38,-20.4)
const lens=group(C,0,0,-1.1)
const guide=group(city)
root=guide
root=lens;ring(0,0,0,.11,.11,.11,gold);root=guide
for(let j=0;j<12;j++){
 const t=j*pi/6
 o(7.24+.483*sin(t),2.68+.483*cos(t),-20.4,.1,.245,.063,j%2?0xffffaa:gold,0,-t)
}
o(7.24,2.68,-20.4,.152,.152,.082,0xffffaa)
ring(8.65,1.53,-12.2,.66,.66,.66,gold,0,0,pi/2)
for(let i=0;i<12;i++)b(8.65+.451*sin(i*pi/6),1.519,-12.2+.451*cos(i*pi/6),.132,.024,.322,blue,i*pi/6)
root=city
for(let a of [-1,1])b(8.5+a*2.25,1.57,-19.6,.084,.12,11.84,gold)
for(let i=0;i<85;i++){
 let x=20+rnd()*10,z=-5+rnd()*26;c(x,.145,z,.43,.04,.43,leaf)
 for(let a=0;a<tau;a+=pi/3)o(x+.12*sin(a),.27,z+.12*cos(a),.074,.17,.07,0xff82aa,a,0,.67)
}
for(let i=-8;i<=8;i++)b(25+i,.78-i*i*.012,8,1,.23,3,ivory)
// The promenade rises above the garden and descends to the water in shallow treads.
const bankHeight=x=>x<36?0:x<41?.19*(1+Math.floor((x-36)/.5)):x<43?1.9:Math.max(-.32,1.9-.185*(1+Math.floor((x-43)/.62)))
for(let i=0;i<23;i++){
 const x=i<10?36.25+.5*i:i===10?42:43.31+.62*(i-11),w=i<10?.5:i===10?2:.62,y=bankHeight(x)
 for(let j=-6;j<=6;j++)b(x,y-1,4+j*2,w-.008,2,1.99,(i+j)%3===0?0xe9b788:0xffd29e)
 b(x+w*.5-.03,y+.002,4,.045,.012,26,i%4?0xbb7745:gold)
}
b(51,-.98,4,1.22,1.32,26,ivory)
for(const side of [-1,1]){
 const z=4+side*13.6
 b(43.68,.49,z,15.4,2.96,1.21,sand)
 b(43.68,2,z,15.4,.16,1.32,gold)
 walls.push([43.68,z,8,.84])
 for(let i=0;i<5;i++){
  const x=37.6+i*3.04
  put('p',x,2.08,z,.38,1.51,.38,ivory)
  put('urn',x,3.58,z,.39,.43,.39,gold)
  o(x,4.13,z,.093,.24,.093,0xffffaa)
 }
 for(let i=0;i<5;i++){
  const X=43.31+i*1.24,Z=4+side*(5.72+i*.09),y=bankHeight(X)
  c(X,y+.042,Z,.21,.08,.21,0x713028)
  o(X,y+.16,Z,.049,.105,.049,0xffffaa)
  for(let j=0;j<13;j++)o(X+.18*sin(j*2.4),y+.092,Z+.18*cos(j*2.4),.06,.055,.06,j%2?0xff8212:0xf32e62)
 }
}
const boats=[],oars=[],stroke=new T.Vector4(),wrist=V()
for(let i=0;i<3;i++){
 const boat=group(city,55.1,-.56,[4,-5.3,13.3][i])
 boats.push(boat);root=boat;hull(boat)
 for(let j=-2;j<=2;j++)b(0,.345,j*.93,1.51-j*j*.105,.09,.29,0xaf6a34)
 for(let side of [-1,1]){
  for(let j=0;j<4;j++)b(0,.96+j*.086,side*(3.25+j*.066),.097,.17,.106,j%2?gold:0x692f1c,0,0,side*.42)
  o(0,1.31,side*3.47,.094,.13,.094,gold)
  for(let j=-9;j<=9;j++){
   const u=j/10
   o(side*(.89*(1-abs(u)**2.12)+.03),.31+.58*u**4,u*3.27,.026,.037,.038,gold)
  }
  if(i===0){
   const oar=group(boat,side*.83,.531,-.35)
   oars.push(oar);root=oar
   b(side*.54,0,0,2.36,.063,.068,0x9d4a1f)
   o(side*1.5,0,0,.43,.062,.165,0x592514)
   b(side*.18,0,0,.22,.073,.081,gold)
   c(-side*.52,0,0,.043,.235,.043,0x612e18,0,pi/2)
   for(const x of [.419,.625])c(-side*x,0,0,.046,.017,.046,gold,0,pi/2)
   const grip=group(oar,-side*.52,0,0)
   root=grip
   const skin=0xab603c
   o(0,.041,.026,.067,.037,.06,skin)
   o(0,.03,.071,.048,.039,.046,skin)
   for(let k=0;k<4;k++){
    const x=(k-1.5)*.026
    o(x,.039,-.019,.016,.023,.042,skin,0,0,.39)
    o(x,.001,-.046,.015,.036,.015,skin)
    o(x,-.033,-.029,.015,.016,.029,skin,0,0,-.48)
   }
   o(-side*.052,-.005,.044,.021,.044,.023,skin,0,-side*.23)
   const splash=group(city);splash.visible=false
   root=splash
   for(let j=0;j<16;j++){
    const a=j*2.4
    o(.28*cos(a),.093+.112*sin(j*3.21),.31*sin(a),.019,.041,.022,0xc1ece1)
   }
   oar.userData={grip,splash,wet:false,entry:-10}
   root=boat
  }else{
   for(let a of [-1,1])c(a*.67,.934,side*.97,.035,1.36,.035,gold)
  }
 }
 if(i){
  for(let j=-7;j<=7;j++)b(j*.112,1.91-.007*j*j,0,.124,.091,2.42,j%3?i===1?red:blue:gold,0,-j*.115)
  boat.rotation.y=pi/2
 }else boat.rotation.y=-pi/2
 root=city
 for(const j of [-1,1]){
  c(51.45,-.33,boat.position.z+j*1.17,.087,1.64,.087,0x642c18)
  c(51.45,.36,boat.position.z+j*1.17,.098,.078,.098,gold)
 }
}
// A sandstone shrine stands on its own platform beside the landing.
root=city
b(51,-.49,-11.9,9,2.64,6.3,sand);b(51,.89,-11.9,9.3,.24,6.55,ivory)
for(const a of [-1,1])for(const j of [-1,1]){
 const X=51+a*3.2,Z=-11.9+j*2.46
 put('p',X,1,Z,.52,4.1,.52,ivory)
 for(const h of [1.33,1.89,4.46,5.1])c(X,h,Z,.41,.13,.41,gold)
}
roof(51,5.16,-11.9,8.34,6.27);dome(51,6.13,-11.9,3.19,4.42)
pole(51,11.28,-11.9,3.2,red)
put('p',51,1,-11.9,.84,1.27,.84,gold)
o(51,2.9,-11.9,.33,.86,.33,0xffffaa)
for(const [x,z,col,role] of [[42,-1,red,'sari'],[44.6,8.2,blue,'elder'],[46.42,-3.1,0xe27521,'vendor'],[48.85,10,red,'sari'],[49.54,-.9,leaf,'sari'],[42,14,blue,'vendor']]){
 const devotee=actor(city,x,bankHeight(x),z,role,col,gold,.97,-1.31+.21*sin(x))
 devotee.userData.gesture=.78
}
const offerings=[]
const lights=group(city)
root=lights
for(let i=0;i<84;i++){
 const x=52.2+4.3*(1+sin(i*19.21)),z=4+(i%2?1:-1)*(2.8+12*abs(cos(i*3.79)))
 if(abs(x-55)<4&&abs(abs(z-4)-9.3)<1.37)continue
 c(x,.007,z,.19,.055,.19,0x8e370d)
 for(let a=0;a<6;a++)o(x+.12*sin(a*pi/3),.041,z+.12*cos(a*pi/3),.068,.071,.064,a%2?0xfd5526:0xfc9a18)
 offerings.push([x,-.388,z,1.12,true])
}
root=city
// An optional boat excursion. Pass within oar's reach in any order.
const lampStory='Lanterns on the Yamuna'
const riverLamps=[[68,4],[80,-7],[71,-22]].map(([x,z])=>{
 const float=group(city,x,-.54,z),flame=group(float,0,.81,0)
 root=float
 c(0,.06,0,.82,.15,.82,blue)
 c(0,.16,0,.74,.068,.74,gold)
 for(let i=0;i<12;i++){
  const a=i*pi/6
  o(.51*sin(a),.3,.51*cos(a),.19,.12,.47,i%2?0xfe8394:0xffe6ca,a,0,-.43)
 }
 c(0,.44,0,.18,.54,.18,gold)
 c(0,.72,0,.42,.16,.42,0x993819)
 c(0,.81,0,.43,.045,.43,gold)
 root=flame
 o(0,.25,0,.18,.38,.18,0xffffaa)
 o(.04,.53,0,.08,.22,.08,0xffffaa,0,.21)
 root=city
 return {float,flame,x,z,burning:false}
})
const spray=cascades(city),clouds=morningMist(C)
const farBank=group(city)
root=farBank
// Keep the near-bank trees at their original heights after separating the far shore.
let bankSeed=1495885086
const bankRand=()=> (bankSeed=bankSeed*16807%2147483647)/2147483647
function grove(x,y,z,h){
 put('k',x,y+h*.31,z,h*.044,h*.74,h*.043,0x674326)
 for(let i=0;i<7;i++){
  const a=i*2.4
  o(x+cos(a)*h*.173,y+h*(.71+.13*sin(i*4)),z+sin(a)*h*.173,h*.214,h*.235,h*.193,[0x3a643c,0x355432,0x628047,0x808d48][i%4],a,.38)
 }
}
shoreline(farBank,put)
for(let i=-20;i<=20;i+=5){
 const x=102+1.8*cos(i*3),h=4.7+2.1*sin(i*17.35)
 tower(x+5,h*.26,i*5.5,3.9,5+5*abs(sin(i*5)))
}
for(let i=-21;i<=21;i++){
 const x=i*2.3
 if(abs(x)>7&&abs(x-41)>6){
  b(x,.24,53,2.3,1.8,1.43,sand)
  b(x,1.2,53,2.32,.15,1.54,ivory)
  put('p',x,1.26,53,.31,1.36,.31,ivory)
  dome(x,2.59,53,.41,.54)
  if(i%2===0){
   const h=3.7+bankRand()*2.6
   if(x< -36)grove(x,0,50.3,h)
  }
 }
}
const southSteps={width:14.1,start:54,run:.63,drop:.09,top:-.02,depth:.67}
const southEdge=southSteps.start+5*southSteps.run+.06 // The sixth tread is the last above water.
function southHeight(z){
 if(z<=53.5)return 0
 const tread=max(0,Math.ceil((z-southSteps.start-southSteps.depth/2)/southSteps.run))
 return southSteps.top-tread*southSteps.drop
}
for(let j=0;j<8;j++)b(0,southSteps.top-.22-j*southSteps.drop-(j>=6?.04:0),southSteps.start+j*southSteps.run,southSteps.width,.44,southSteps.depth,j%2?sand:ivory)
for(let i=-12;i<=12;i++){
 const z=i*4
 if(abs(z-4)<19)continue
 for(let j=0;j<5;j++){
  put('l',50+j*.85,-.71,z,2.88,1.66-.27*j,3.68,j%2?0x8b5c41:0x80624b,i)
  if(j<2)o(50+j*.9,.57-j*.36,z,2.6,.47,2.4,0x6a792f)
 }
 if(i%2)grove(50,.2,z,3.4+bankRand()*2)
}
root=city
const wake=group(city)
root=wake
for(let side of [-1,1])for(let j=0;j<44;j++){
 o(side*(.64+j*.043+.09*sin(j*2.4)),0,.45+j*.14,.034+.023*cos(j),.02,.082,0xcce7ca)
}
root=city
let afloat=false,heading=-pi/2,boatSpeed=0
function dock(){
 afloat=false;boatSpeed=0;heading=-pi/2
 hero.rotation.z=0;stroke.set(0,0,0,0)
 for(const oar of oars){
  const state=oar.userData
  state.grip.visible=state.splash.visible=state.wet=false;state.entry=-10
 }
 boats[0].position.set(55.1,-.56,4);boats[0].rotation.y=heading
}
function rowLanterns(){
 let nearest=Infinity,arrow=''
 for(const [i,lamp] of riverLamps.entries()){
  if(lamp.burning)continue
  const {x,z}=lamp,d=dist(x,z)
  if(d<3.8){
   lamp.burning=true
   score.play('chime',.33,[1,1.25,1.5][i])
  }else if(d<nearest){
   nearest=d;arrow=bearingTo(x,z).arrow
  }
 }
 if(nearest<Infinity)return arrow+' Light a lotus · '+Math.round(nearest)+' m'
 if(!found.has(lampStory)){
  found.add(lampStory);save()
  say('Three lights lead the last boat home.',3)
  track('river_lanterns_lit')
 }
 return bearingTo(55,4).arrow+' Royal Ghats · '+Math.round(dist(55,4))+' m'
}
function riverTime(t,dt){
 for(const [i,lamp] of riverLamps.entries()){
  lamp.float.visible=mode==='play'&&(afloat||found.has(lampStory))
  if(!afloat)lamp.burning=found.has(lampStory)
  // Let each tethered float drift around the bow and settle back in its wake.
  const p=lamp.float.position
  if(afloat&&mode==='play'){
   const sx=cos(heading),sz=-sin(heading)
   const across=(p.x-pos.x)*sx+(p.z-pos.z)*sz
   const along=(lamp.x-pos.x)*sz-(lamp.z-pos.z)*sx
   const offset=(across<0?-1:1)*2.85*(1-smoothstep01((abs(along)-3)/4))*
    (1-smoothstep01((abs((lamp.x-pos.x)*sx+(lamp.z-pos.z)*sz)-.1)/3))
   p.x=T.MathUtils.damp(p.x,lamp.x+offset*sx,12,dt)
   p.z=T.MathUtils.damp(p.z,lamp.z+offset*sz,12,dt)
  }else{p.x=lamp.x;p.z=lamp.z}
  lamp.flame.visible=lamp.burning
  lamp.flame.scale.y=1+.1*sin(11*t+i)
  lamp.float.position.y=-.54+.065*sin(2*t+i)
  lamp.float.rotation.z=.055*sin(1.4*t+i)
 }
 spray(t)
 lights.position.set(.068*cos(t),-.54+.022*sin(t*1.7),.14*sin(t))
 boats.forEach((g,i)=>{
  g.position.y=-.544+.038*sin(t*1.75+i)
  g.rotation.z=.031*sin(t*2.32+i)
 })
 wake.visible=afloat&&abs(boatSpeed)>1
 if(afloat){
  wake.position.copy(boats[0].position);wake.position.y=-.535
  wake.rotation.y=heading;wake.scale.z=boatSpeed*.15
 }
 const boat=boats[0],drive=afloat?min(1,abs(boatSpeed)/4):0
 const sweep=.44*cos(t*3.6)*drive*Math.sign(boatSpeed)
 const dip=.136+drive*(.17+.193*sin(t*3.6))
 if(afloat){
  // Seat and shoulders inherit the hull's roll and heave, including in photo mode.
  hero.rotation.set(0,heading+pi,-boat.rotation.z,'YXZ')
  hero.position.set(0,-.55,0).applyQuaternion(boat.quaternion).add(boat.position)
 }
 for(const [i,g] of oars.entries()){
  const side=i?1:-1,state=g.userData
  state.grip.visible=afloat&&hero.visible
  g.rotation.set(0,side*sweep,-side*dip,'YXZ')
  if(!afloat)continue
  if(i){
   // Convert the handle's wrist socket to unscaled actor coordinates.
   wrist.set(0,.03,.071).add(state.grip.position).applyQuaternion(g.quaternion).add(g.position)
   stroke.set(wrist.x,wrist.y+.55,-wrist.z,0).divideScalar(traveller.scale.y)
   stroke.w=.46*(stroke.z-.265)
  }
  const blade=wrist.set(side*1.78,0,0).applyQuaternion(g.quaternion).add(g.position).applyQuaternion(boat.quaternion).add(boat.position)
  const wet=drive>.48&&blade.y<-.56
  if(wet&&!state.wet){
   state.entry=t;state.splash.position.set(blade.x,-.54,blade.z)
   score.play('splash',.17*drive,1+.044*side,side*.48)
  }
  state.wet=wet
  const age=(t-state.entry)/.42
  state.splash.visible=age>=0&&age<1
  if(state.splash.visible){
   state.splash.scale.set(.34+age,1.31*sin(pi*age),.34+age)
   state.splash.position.y=-.54+.088*sin(pi*age)
  }
 }
}
const waySigns=westSigns(city,group,g=>root=g,put)
const yard=group(city)
root=yard
const {ridingHorse:stableHorse,time:stableTime,yardWalls,horseBounds,waterTrough,yardCart}=stables(yard,put)
const hitch=stableHorse.position,homeHitch=hitch.clone(),yardEntry=V(-20.94,0,31.15)
const stableTree=[-14.5,29,.5,.5]
yardWalls.push(stableTree)
const rangeLane=mountedRange(yard,group,g=>root=g,put,yardWalls)
for(const [x,z,pink] of [[-34,49,0],[-29,48,1],[-25,50,0],[-21,47,0],[-18,49,1],[-13,48,0]]){
 tree(x,z,!!pink)
 yardWalls.push([x,z,.56,.56])
}
grow(yard)
// Irregular groups leave the axis of the gate, lamp rail and river steps clear.
for(const [x,z,pink,scale] of [[13.36,49.25,0,.65],[15.8,47.22,1,1.04],[18.5,49.26,0,.81],[21.2,49.2,0,.95],[25.6,47.7,0,1.17],[28.3,49.28,1,.79],[32.8,48.7,0,.92]]){
 tree(x,z,!!pink,scale)
 walls.push([x,z,.44*scale,.44*scale])
}
grow(farBank,14)
// The planted shoulders of the near fall meet the east end of the promenade.
walls.push([40.8,52.6,6.7,5.15],[31.47,53.6,3.05,1.83])
walls.push(...yardWalls)
// Match the gold and teal of the fish sign at the actual shooting position.
root=waySigns
c(-29,.012,17,.93,.017,.93,gold)
c(-29,.023,17,.865,.013,.865,blue)
for(let i=0;i<12;i++){
 const a=i*pi/6
 o(-29+.45*sin(a),.032,17+.45*cos(a),.095,.008,.326,i%2?ivory:gold,a)
}
c(-29,.04,17,.167,.014,.167,red)
root=city
const swivel=group(target,2,0,0)
swivel.rotation.y=-pi/2
root=group(swivel,-2,0,0)
o(2,0,0,.94,.42,.26,gold)
for(const side of [-1,1]){
 if(side===1)for(let i=0;i<5;i++){
  const a=(i-2)*.28
  o(3.105,.47*sin(a),0,.32,.088,.058,i%2?0xfcb637:0xce6a1a,0,a)
 }
 for(let i=0;i<5;i++)o(2.1+i*.11,side*(.39-.025*i),0,.073,.22-.019*i,.048,0xe69129,0,-side*.64)
 for(let i=0;i<6;i++)for(let j=-1;j<=1;j++){
  const x=1.87+.147*i,y=j*.156
  const z=.26*Math.sqrt(max(.01,1-((x-2)/.94)**2-(y/.42)**2))
  o(x,y,side*z,.092,.076,.022,(i+j)%2?0xffce55:0xcc731e)
 }
 o(1.48,.081,side*.218,.112,.111,.042,ink)
 o(1.48,.081,side*.259,.07,.07,.026,0x28abb3)
 o(1.466,.092,side*.279,.036,.036,.016,0xffffaa)
 o(1.71,-.078,side*.237,.052,.157,.024,0x9d4318,0,.28)
}
root=city
highlands(city)
// Preserve the seeded layout of the bazaar crowd and the armies.
for(let i=0;i<210;i++)rnd()
const walkers=[]
for(let i=0;i<9;i++){root=group(city,(i%2?1:-1)*(2+rnd()*2),0,0);shopper(root,i);peopleCount++;walkers.push(root)}
const lanes=walkers.map((w,i)=>Math.sign(w.position.x)*(1.52+.901*Math.floor((i-1)/2)))

root=city
const lore=[
['Yudhishthira','A king must hear the voice that cannot reach his court.',-3,-32],['Bhima','Strength is carrying someone else home.',6.19,21],['Arjuna','Look down. Let the water teach your eyes to aim.',-25,16],['Nakula','Offer a still hand. A horse notices fear before you do.',-21.54,26.74],['Sahadeva','Even the stars change places if you watch long enough.',12.87,-19.98],['Draupadi','A hall can deceive the eye. A court must never deceive the heart.',3,-18],['Krishna','What will you carry from this garden into battle? · Imagined garden dialogue.',26,8],['Peacock feather','An eye of blue among the lotus leaves.',19.46,1.84],['Chakra','A sun with a thousand edges.',-13.5,-17.5],['Gandiva','Arjuna’s bow, quiet between breaths.',-33,16],['Manuscripts','A page of stars and the paths of planets.',14.54,-23.62],['Treasury','All this gold could not buy back a day.',9,-28],['Chakravyuha','Seven turning walls. A single heart.',-22,0]]
const court=new Map()
lore.forEach(([n,_,x,z],i)=>{let y=z<-8?1.5:i===6?.9:0;if(i<7){
 const role=person(x,y,z,[ivory,red,blue,leaf,ink,red,blue][i],false,i===1?1.15:1.04,['king','bhima','arjuna','nakula','sahadeva','queen','youth'][i])
 role.userData.gesture=[.54,.15,.42,.85,.63,.5,.32][i]
 if(i===1){role.scale.x*=1.19;street.push(role);role.position.y=-.006}
 if(i===4){role.scale.x*=.9;role.rotation.y=.74}
 const home=[-.22,-1.17,.51,-1.52,.74,.24,-.48][i]
 role.userData.named=true
 court.set(n,{role,home,original:i===3?home:role.rotation.y,greeted:-Infinity})
 role.rotation.y=home
 if(i===1||i===2){
  role.userData.grip=true
  role.userData.gesture=.27
  role.userData.bow=armament(role,i===1)
 }
}})
const nakula=court.get('Nakula').role
const fodder=group(nakula,.261,1.43,.444)
root=fodder
for(let i=0;i<17;i++){
 const a=i*2.4
 put('k',.047*sin(a),.018+.024*cos(a),.092,.018,.309+.072*sin(3*a),.018,[0xcda038,0x829537,0x577035][i%3],0,.62*sin(a),1.24+.47*cos(a))
}
root=city
const players=ensemble(city,group,g=>root=g,put)
street.push(players.pipe,players.drum)
const recital=V(-7.78,0,24)
const cartStart=walls.length
const flowers=flowerCart(city,group,g=>root=g,put,walls)
const marketWalls=walls.slice(cartStart)
street.push(flowers.seller)
const speakers=[...court.values(),{role:flowers.seller},{role:{position:recital}}]
const residents=[...new Set([...street,...Array.from(court.values(),s=>s.role)])]

inPalace=true
const west=westMirror(S,city,hero,group,g=>root=g,put)
inPalace=false
const relics=discoveries(city,group,g=>root=g,put,lore)
const displays=[[-22,0,1.02,1.03],[-33,16,1.07,.38],[-13.5,-17.5,.75,.75],[14.54,-23.62,.72,.39],[13.5,-28.65,1.61,.52]]
walls.push(...displays)
// Open-sided study pavilion, set around the existing strategy table.
root=city
for(const i of [-1,1])for(const j of [-1,1]){
 const x=-22+3.4*i,z=j*3.25
 pillar(x,0,z,5.4,.37)
 walls.push([x,z,.42,.42])
}
for(const [y,w,col] of [[5.35,7.6,ink],[5.53,8,gold],[5.68,8.4,red],[5.86,7.7,sand]]){
 b(-22,y,0,w,.18,w,col)
}
put('d',-22,5.93,0,3.6,2.38,3.6,ivory)
put('p',-22,8.24,0,.32,1.08,.32,gold)
for(let i=0;i<32;i++){
 const a=i*pi/16
 b(-22+2.42*sin(a),.024,2.42*cos(a),.29,.023,.29,i%2?gold:blue,a+pi/4)
}
for(const j of [-1,1])for(let i=-14;i<=14;i++){
 const h=4.94-.48*cos(i*pi/14)
 o(-22+i*.223,h,j*3.3,.13,.17,.113,i%3?gold:red)
}
const sight=V(13.5,3.15,-25.4),beacon=V(13.98,3.82,-28.496).sub(sight).normalize()
const signalView=new T.PerspectiveCamera(),signalEye=V(),signalAim=V()
let signalAt=-10,lessonViewAt=-10,bowOfferAt=-10
const watchRelay=ramparts(city,group,g=>root=g,put,person,pole)
walls.push([-52,0,2.85,57],[0,-56,54,2.85],[50,-37,2.3,19],[50,36,2.3,14])
for(const [x,z] of [[50,25],[50,48],[50,-24],[-34,54],[-12,54],[12,54],[30,54]]){
 walls.push([x,z,3.84,3.84])
}
await progress(2)
const armies=group(war),day1=group(war),day10=group(war),day17=group(war),day18=group(war),mandala=group(war)
root=war
const terrain=new T.Mesh(new T.PlaneGeometry(430,430),new T.MeshStandardMaterial({color:0xb56838,roughness:1}))
terrain.rotation.x=-pi/2;terrain.receiveShadow=true;terrain.position.y=-.01
const inFormation={value:false}
terrain.material.onBeforeCompile=shader=>{
 shader.uniforms.inFormation=inFormation
 shader.uniforms.extraFiles=extraFiles
 shader.uniforms.field=sky.material.uniforms.field
 shader.uniforms.silt={value:horizon.texture}
 shader.uniforms.turns={value:rankTurns}
 shader.vertexShader='varying vec2 vSoil;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSoil=position.xy;')
 shader.fragmentShader='uniform sampler2D silt;uniform float field;uniform bool inFormation;uniform bool extraFiles;uniform float turns[7];varying vec2 vSoil;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec2 q=vSoil;float grit=fract(sin(dot(floor(q*40.),vec2(127.1,311.7)))*43758.5453);
 ${tracks}
 if(field==1.){
  float wash=texture2D(silt,q*vec2(.008,.015)).r;
  float wind=texture2D(silt,q*vec2(.016,.081)).r;
  diffuseColor.rgb*=.71+.43*wash+.19*wind;
  diffuseColor.rgb+=vec3(.081,.041,.019)*smoothstep(.54,.86,wash+.17*wind);
 }
 diffuseColor.rgb*=.87+.15*grit+.046*sin(q.x*1.7+sin(q.y*4.))+.09*cos(q.y*.7+cos(q.x*.3)*2.);
 `)
}
war.add(terrain)
for(let i=0;i<2000;i++){let x=rnd()*155-77,z=rnd()*155-77;put('l',x,.01,z,.05+rnd()*.14,.024+rnd()*.04,.06,rnd()>.5?0x62371d:0xcf8c47)}

const horizon=battlefieldHorizon(day1)
root=outerHills
for(let i=0;i<160;i++){let a=rnd()*tau,r=100+rnd()*90;o(r*sin(a),-3,r*cos(a),25,rnd()*17,21,0x713128)}
root=armies
mandala.name='formation'
for(let j of [-1,1])for(let row=0;row<22;row++)for(let i=-34;i<=34;i++){
 let x=j*(11+row*2.7+rnd()),z=i*2.6+rnd()
 if(i%8===0&&row%4===0){
  const elephant=row%8===0
  pole(x+j*1.13,0,z+.96,6+rnd()*4,j>0?red:blue)
  unit(root,elephant?'Tusker':'Steed',x,z,j*pi/2)
  if(!elephant){
   model(root,'Saddle',x,0,z,j*pi/2)
   const rider=person(x,.74,z,j>0?red:blue,true)
   rider.userData.rider=true;rider.rotation.y=j*pi/2+pi
  }
 }else if(i%8===0&&row%8===7)continue
 else{
  // Alternate small files of bowmen and swords on both fronts without
  // changing the seeded lanes, horse spacing or positions of the shields.
  const file=(i+row*3+80)%8
  const weapon=row%3===2?-1:file===2||file===4?0:file===3?1:file===6||file===7?2:-1
  infantry(root,x,z,-j*pi/2,j>0?red:blue,weapon)
 }
}
const suspendedArrows=volley(armies,day1,rnd)
root=day1;cart(0,0);chariotTeam(day1,put)
const krishna=person(-.337,.94,-.094,blue,false,1.04,'youth')
const arjuna=person(.395,.94,.16,blue,false,1.05,'arjuna')
krishna.rotation.y=pi;krishna.userData.driver=2;krishna.userData.regard.set(-.47,.045,0)
arjuna.rotation.y=pi+.32;arjuna.rotation.order="YXZ";arjuna.rotation.x=.083;arjuna.userData.gesture=.27;arjuna.userData.regard.set(.32,-.19,0)
arjuna.userData.grip=true
const gandiva=armament(arjuna,false,true)
let lineStart=0,chariotStart=0,answering=false
function stageChariot(){
 const film=mode==='vision'
 const speaking=film||mode==='play'&&day===1&&panel==='talk'
 for(const arrow of suspendedArrows)arrow.visible=!speaking
 const t=speaking?clock-chariotStart:0
 const lower=film?smoothstep01((elapsed-33)/8)-smoothstep01((elapsed-109)/6):speaking&&chariotLine==='resolve'?1-smoothstep01((clock-lineStart)/1.36):smoothstep01(t/1.26)
 const nod=film?sin(pi*smoothstep01((elapsed-45)/6))+sin(pi*smoothstep01((elapsed-100)/5)):speaking&&answering?sin(pi*min(1,(clock-lineStart)/1.48)):0
 gandiva.rotation.z=speaking?-.88*(1-lower)+(film&&elapsed>27&&elapsed<41?.021*sin(elapsed*18)*sin(pi*(elapsed-27)/14):0):0
 arjuna.rotation.y=pi+.32+.26*lower
 arjuna.rotation.x=.083+.065*lower+(film?.012*sin(elapsed*1.8):0)
 arjuna.userData.regard.set(.32+.11*lower,-.19+.25*lower,0)
 krishna.userData.regard.set(-.47-.34*lower,.045+.26*nod,.44*nod)
}
c(.897,2.645,.572,.052,3.65,.052,gold)
o(.897,4.47,.572,.12,.23,.12,gold)
const waveStandard=standard(day1)
const teachers=group(day1)
for(const side of [-1,1]){
 const elder=actor(teachers,9,0,5*side,'elder',side<0?0xfff4d4:0xc86423,gold,side<0?1.13:1.05,-pi/2)
 elder.userData.gesture=0
 elder.userData.grip=true
 if(side<0){
  root=elder
  for(let i=-5;i<=5;i++){
   const len=.14-.015*abs(i)
   o(i*.015,1.58-len*.64,.098,len*.25,len,.044,abs(i)%2?0xe4d9c7:0xf9efdc,0,i*.05)
  }
  for(const sign of [-1,1]){
   o(sign*.216,1.36,0,.123,.093,.156,0x89532b)
   o(sign*.216,1.38,0,.124,.078,.16,gold)
  }
  root=day1
 }
 armament(elder,false,true)
}

root=day10
// The underside of the baked pose sets each shaft's height. The three
// fletched in blue are Arjuna's separate support for the head.
const bhishma=new T.Mesh(people.getObjectByName('Bhishma').geometry,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.61}))
bhishma.position.set(0,1.14,.94);bhishma.rotation.x=-pi/2
bhishma.castShadow=bhishma.receiveShadow=true;day10.add(bhishma)
bhishma.updateMatrixWorld()
const supportRay=new T.Raycaster(V(),V(0,1,0))
function support(x,z,a,tilt,royal=false){
 supportRay.ray.origin.set(x,0,z)
 const hit=supportRay.intersectObject(bhishma,false)[0]
 if(!hit)return
 const h=hit.distance+.008
 root=group(day10,x,h,z)
 root.rotation.set(tilt,0,a)
 const radius=royal?.018:.012
 c(0,-.7,0,radius,1.4,radius,royal?0x86341d:z>0?0x69331e:0x49251c)
 for(const y of [-.023,-.26,-.71])c(0,y,0,radius+.004,.024,radius+.004,royal?gold:0xcf8d44)
 if(royal){
  for(const y of [-.048,-.286,-.686,-.746])c(0,y,0,.021,.012,.021,gold)
  c(0,-.474,0,.0185,.338,.0185,0xe6aa4e)
  o(0,-.016,0,.028,.017,.028,gold)
 }
 for(const j of [-1,1]){
  const r=royal?.043:.026
  o(j*r,-.144,0,r,.109,.008,royal?0x126579:ivory,0,j*.13)
  if(royal)o(j*.042,-.176,0,.039,.068,.009,0x41a59a,0,j*.14)
 }
}
for(let i=0;i<13;i++){
 const z=-.51+i*.111
 for(const side of [-1,0,1]){
  if(!side&&(z>.29||i%3===1))continue
  const x=side*(z>.29?.113:.166)+.012*sin(i*4)
  support(x,z,side*(.113+.093*abs(sin(i*23))),.077*cos(3.1*i+side))
 }
}
for(let j=-1;j<=1;j++)support(j*.042,-.751+j*.068,j*.075,.134-.149*j,true)
root=day10
const mourners=[]
for(const [x,z,tint,role] of [[-1.54,-.84,0xd98849,'prince'],[-1.9,.64,ivory,'elder'],[-.77,2.02,blue,'guard'],[.39,2.38,red,'prince'],[-2.39,-2.35,0x83491b,'guard']]){
 const body=actor(day10,x,0,z,role,tint,gold,1,Math.atan2(-x,-z))
 const i=mourners.length
 body.userData.regard.set(.071*sin(5*i),.083+.035*i,0)
 mourners.push(body)
}
for(let i=0;i<86;i++){
 const a=i*2.4,r=.45+.31*(1+cos(i*3.4))
 o(r*sin(a),.03,r*1.52*cos(a),.038,.022,.077,i%4?0xffb428:ivory,a)
}
function ragged(x,z,h,heading,tint){
 c(x,h*.5,z,.039,h,.039,0x542b1b)
 put('k',x,h,z,.076,.4,.076,gold)
 for(let i=0;i<6;i++){
  const w=(1.81+.35*sin(i*5.7+x)+.32*cos(i*7.9))*h/5
  put('f',x+w*.5*cos(heading),h*(.91-i*.039),z-w*.5*sin(heading),w,h*.054,1,i===0?gold:tint,heading,-.022*i)
 }
}
root=day17
const trapped=cart(-1.13,0)
trapped.rotation.z=-.27;trapped.position.y=-.247
const karna=actor(day17,1.14,0,.46,'prince',0xffbb33,0xbc3112,1.08,-1.97)
karna.userData.bend=.93
const effortPose=wheelScene(day17,karna,trapped,put)
root=trapped;rimClay(put);root=day17
ragged(-1.89,.66,4.72,.31,red)
ragged(-3.4,-2.1,3.36,.71,0x842520)
ragged(-4.2,4.2,5.83,.28,red)
for(let i=0;i<10;i++)ragged(-7-i%3,i*4.98-22,4+sin(i),i*.72,i%3?red:ink)
root=day18
const wrecks=[]
for(let i=0;i<45;i++){
 const a=i*2.4,r=5.6+Math.pow(i/44,.91)*43,x=r*sin(a),z=r*cos(a)
 if(i%6===0||i===1||i===5||i===11||i===23){
  const wreck=cart(x,z)
  wreck.position.y=-.38+.24*cos(i);wreck.rotation.set(.32+.53*sin(i),a,.33+.72*sin(i*1.37),'YXZ')
  wrecks.push([x,z])
 }else if(i%4===0)ragged(x,z,2.42+1.55*cos(i),a,0x803331)
 else if(i%3===0){
  const debris=group(day18,x,.16,z);debris.rotation.y=a
  root=debris
  b(0,0,0,4,.068,.068,0x532612)
  put('k',2.04,0,0,.085,.39,.085,gold,0,-pi/2)
  put('f',-1.31,0,.52,.94,1.12,1,i%2?red:blue,0,0,pi/2)
  root=day18
 }else{
  o(x,.032,z,.49,.12,.49,ink)
  ring(x,.092,z,.44,.44,.55,gold,0,0,pi/2)
  o(x,.14,z,.103,.074,.103,gold)
  for(let j=0;j<4;j++)o(x+.24*cos(j*pi/2),.13,z+.24*sin(j*pi/2),.042,.019,.042,gold)
 }
}
const bloom=silence(day18,put)
for(let i=0;i<140;i++){
 const a=i*2.4,r=.82+3.77*abs(sin(i)),x=r*sin(a),z=r*cos(a)
 for(let j=-1;j<=1;j++)o(x+.036*j,.041,z,.009,.038+.058*abs(cos(i)),.007,i%2?0x967038:0xb68443,a,-j*.56+.37*sin(i))
}
const breachScene=breach(war,group,put,g=>root=g,pole,(...args)=>score.play(...args))
let witnessing=false
// A wheel drawn in ochre marks the safe centre from ground level.
// A warning circle stays on the ground where the archers first aimed.
const arrowZone=group(mandala),rain=group(arrowZone)
arrowZone.visible=false
const warning=new T.Mesh(new T.RingGeometry(2.18,2.36,64),new T.MeshBasicMaterial({color:0xff3814,side:T.DoubleSide}))
warning.rotation.x=-pi/2;warning.position.y=.06;arrowZone.add(warning)
root=rain
for(let i=0;i<19;i++){
 const a=i*2.4,r=.5*Math.sqrt(i),x=r*sin(a),z=r*cos(a)
 c(x,.72,z,.031,1.46,.031,0x351819)
 b(x,1.34,z,.16,.27,.046,red,a)
 o(x,.02,z,.065,.15,.065,gold)
}
const vanguard=group(mandala)
vanguard.visible=false
const captains=Array.from({length:6},()=>{
 const g=group(vanguard)
 actor(g,0,0,0,'guard',0xa62020,gold,1.14)
 root=g
 o(0,1.12,.34,.55,.55,.1,ink)
 ring(0,1.12,.43,.51,.51,.3,gold)
 o(0,1.12,.45,.16,.16,.09,gold)
 pole(.45,0,0,2.95,red)
 return g
})
const outrider=group(vanguard)
const gallop=ridingHorse(outrider,vanguard,j=>score.play('hoof',.31,j%2?.84:1))
const lancer=actor(outrider,0,.726,0,'prince',red,gold,1.05,pi)
fitReins(lancer);lancer.userData.reinGrip.visible=true
const companions=[-1,1].map(side=>actor(vanguard,0,0,0,'guard',blue,gold,1,pi))
const sweep=group(vanguard)
root=sweep
for(let i=0;i<12;i++){
 const a=(i-5.5)*.14
 b(1.23*sin(a),1,1.23*cos(a),.21,.07,.11,i<5?gold:ivory,a)
}
root=mandala
for(const r of [1.15,4.61,5.08])ring(0,.023,0,r,r,.15,0xe8a350,0,0,pi/2)
for(let i=0;i<24;i++){
 const a=i*pi/12
 b(2.97*sin(a),.025,2.97*cos(a),.076,.018,3.25,0xf4b158,a)
 b(4.84*sin(a),.026,4.84*cos(a),.27,.018,.27,0xffce6c,a+pi/4)
}
for(let i=0;i<7;i++){
 root=group(mandala);root.userData.file=i;rings.push(root);let r=rankRadius(i)
 if(reserves[i]){
  const reserve=root.userData.reserve=group(mandala)
  reserve.userData.file=i
  reserve.visible=false
  for(let j=0;j<6;j++)for(let k=1;k<=reserves[i];k++){
   const t=j*pi/3+rankStart+(lastFile(i)+k)*rankStep/r
   for(const h of [-.84,0,.84])infantry(reserve,(r+h)*sin(t),(r+h)*cos(t),t,i%2?red:blue)
  }
 }
 // Reserve the middle of alternating sectors for a horse-drawn war car.
 const carRank=i===4||i===5
 for(let j=0;carRank&&j<6;j+=2){
  const t=j*pi/3+.59,team=group(root,r*sin(t),0,r*cos(t))
  team.rotation.y=t-direction(i)*pi/2
  const rank=root;root=team
  warCar(team,i,put)
  passingTeams.push({ring:rank,angle:t,radius:r,dir:direction(i)})
  const driver=actor(team,0,.937,1.52,'guard',i%2?red:blue,gold,1,pi)
  driver.userData.driver=2
  pole(.81,.9,1.87,3.25,i%2?red:blue)
  root=rank
 }
 for(let j=0;j<6;j++)for(let a=rankStart;a<rankStart+rankSpan;a+=rankStep/r){
 let t=j*pi/3+a,x=r*sin(t),z=r*cos(t);const animal=i>2&&a===.17
 if(animal){
  // Follow the arc rather than projecting trunks into the walking lane.
  const lead=t+(i===6?2.87:1.67)/r
  unit(root,i===6?'Tusker':'Steed',r*sin(lead),r*cos(lead),lead-direction(i)*pi/2)
  pole((r+.92)*sin(t),0,(r+.92)*cos(t),5,gold)
 }
 const clear=i===6?5.23:3.48
 if((i<=2||(a-rankStart)*r>clear)&&!(carRank&&j%2===0&&abs(a-.59)*r<3.63)){
  infantry(root,x,z,t,i%2?red:blue)
  for(let h of [-.84,.84])infantry(root,(r+h)*sin(t),(r+h)*cos(t),t,i%2?0x850a13:0x042b4d)
 }
 if(a+1.12/r>=.96)pole(x,0,z,5,ivory)
 if(a===.17&&!animal)pole(x,0,z,4,gold)
 }}
await progress(3)
const plumeFlight=bowFlight(C),searchRanks=seekTeachers(C,side=>{
 // The two fragments return as one phrase when Arjuna raises Gandiva.
 const left=side<0
 score.play(left?'vina':'flute',.27,left?.75:1.125,side*.32,true)
 score.play('vina',.21,left?1:1.5,side*.16,true,.84)
})
const divine=vision(space,C,krishna),transition=crossing(C,city)
dressKrishna(krishna,court.get('Krishna').role)
const traveller=actor(hero,0,0,0,'prince',0x06645f,0xb52327,1.055)
const merchant=actor(city,-9.505,-.006,12.46,'elder',0xb92b26,0xf4a934,1.052,pi/2+.17)
// The gate rider is independent of Draupadi's lessons. Only his own route
// advances, so a detour or an old save never changes the main journey.
const dispatch=group(city), messenger=group(dispatch), girl=group(dispatch),mother=group(dispatch)
const herald=actor(messenger,0,.726,0,'prince',0xc42523,gold,1.055,pi)
fitReins(herald);herald.userData.reinGrip.visible=true
const child=actor(girl,0,0,0,'sari',0xe79419,0xaf1836,.71)
const parentNpc=actor(mother,0,0,0,'sari',0xaf1836,0xf5b62a)
const watch=group(dispatch)
const sentries=[]
root=messenger
pole(-.32,1.34,.43,2.18,0xea2922)
root=watch
for(const side of [-1,1]){
 const guard=actor(dispatch,3.22*side,0,-2.28,'guard',0xa32128,gold,1.04,-side*.31)
 sentries.push(guard)
 pole(side*3.71,0,-2.54,4.35,0xc42024)
}
// Guards leave their posts in pairs. The decorated edge of the avenue
// is their stop line, with the full middle lane left open to riders.
const levy=[]
for(const side of [-1,1])for(const z of [3.65,16.4,30.35]){
 const guard=actor(dispatch,side*5.73,0,z-1.61,'guard',0x942338,gold,1.035,-side*pi/2)
 root=guard
 c(.293,1.48,.163,.021,2.96,.021,0x582511)
 put('k',.293,3.05,.163,.058,.29,.058,gold)
 for(const h of [.078,1.37,1.54,2.82])c(.293,h,.163,.031,.068,.031,gold)
 // Embossed hide buckler, brass boss and eight rivets.
 o(-.294,1.07,.25,.344,.344,.092,gold)
 o(-.294,1.07,.261,.32,.32,.097,0x193847)
 o(-.294,1.07,.351,.106,.106,.069,gold)
 for(let i=0;i<8;i++)o(-.294+.242*sin(i*pi/4),1.07+.242*cos(i*pi/4),.327,.022,.022,.017,gold)
 const pennant=group(guard,.293,2.79,.163)
 root=pennant
 put('f',.57,-.36,0,1.14,.72,1,0xbb1828)
 levy.push({guard,pennant,z,side})
}
const watchLine=levy.map(post=>post.guard)
function alarmDrums(){
 if(quietCity()||dist(0,17)>41)return
 for(const [delay,rate,pan] of [[.14,.74,-.38],[.48,.88,.35],[1.04,.65,0]])score.play('drum',.46,rate,pan,false,delay)
}
function quietCity(){
 return !!journey.sunrise||!!dispatchState.peace
}
// The sound travels along the street. The messenger's saved progress and
// stage age also reconstruct the wave when a journey is resumed.
function alarmAt(z:number){
 if(!dispatch.visible||quietCity())return 0
 const state=dispatchState
 if(state.stage==='riding')return smoothstep01((z+9-state.z)/7)
 if(z>=20)return 1
 const heard=smoothstep01((z-13)/7)
 if(state.stage==='waiting'||state.stage==='warn')return heard
 if(state.stage==='help'||state.stage==='ridingOn')return max(heard,smoothstep01((z+6-state.z)/8))
 return state.stage==='warned'?max(heard,smoothstep01((state.age-z*.042)/.73)):1
}
function muster(age:number,post:boolean){
 for(const {guard,pennant,z,side} of levy){
  const alert=alarmAt(z)
  const t=post?max(0,min(1,(age-z*.059)/1.61)):0
  const march=smoothstep01(t)
  guard.position.set(side*(5.73-2.04*march),0,z-1.61*(1-march))
  guard.rotation.y=-side*(pi/2-.65*alert-.68*march)
  guard.userData.pace=.97*sin(pi*t)
  guard.userData.regard.set(-side*.43*(alert-march),.23*sin(pi*t),0)
  pennant.visible=alert>0
  pennant.scale.set(alert,.08+.92*march,1)
 }
}
root=city
const riderCrowd=[girl,mother,messenger,...sentries,...watchLine]
const streetBodies=[...residents,...riderCrowd]
const trot=ridingHorse(messenger,dispatch,j=>{
 const {x,z}=messenger.position,d=dist(x,z)
 if(d<22)score.play('hoof',.5*(1-d/22),j%2?.82:1,(x-pos.x)/max(3,d))
})
// The saved choice determines who recognises the courier. Only the
// current visit needs a timer, so a return never replays the dialogue.
let familyVisit:{elapsed:number,turn:number}|null=null
function restoreDispatch(data=null){
 familyVisit=null
 const stage=['ridingOn','waiting','help','warn','helped','warned','delivered'].includes(data?.stage)?data.stage:'riding'
 const bounded=(v,lo,hi)=>Number.isFinite(v)?max(lo,min(hi,v)):hi
 const z=stage==='riding'?bounded(data?.z,22,52):stage==='help'||stage==='ridingOn'?bounded(data.z,-2,22):stage==='helped'||stage==='delivered'?-2:22
 return {stage,z,age:bounded(data?.age??0,0,90),thanked:(stage==='warned'||stage==='helped'||stage==='help')&&data.thanked===true,peace:data?.peace===true}
}
let dispatchState=restoreDispatch()
function riderMarker(){
 const {z,stage}=dispatchState
 return {x:1.7+.5*smoothstep01((z-30)/10),z,stage}
}
function changeDispatch(stage:string){
 if(stage==='help'||stage==='warn')found.add('The palace warning')
 dispatchState.stage=stage;dispatchState.age=0
 if(stage==='warned'||stage==='helped'||stage==='delivered')alarmDrums()
 save()
}
function atFamily(){
 return dispatchState.stage==='waiting'&&dist(0,22)<5.6&&!riding&&!transfer&&!day&&!aim&&!panel&&mode==='play'
}
function helpChild(){
 if(!atFamily())return
 changeDispatch('help')
 say('“Mother!” · The rider takes the warning ahead.',3)
 nearby()
}
function carryWord(){
 if(!atFamily())return
 changeDispatch('warn')
 say('“I’ll stay with her. Warn the palace guards!”',3)
 nearby()
}
let lookingBack=false
function lookBack(){
 lookingBack=!lookingBack
 until=0
 nearby()
}
function warnWatch(){
 if(dispatchState.stage!=='warn'||dist(0,-2)>5)return
 changeDispatch('warned')
 if(quietCity())say('“We have your message. The watch can rest.”',3,'watchHorn')
 else{
  score.play('horn',.44,.87)
  say('“Raise the standards! You reached us in time.”',4,'watchHorn')
 }
 nearby()
}
function streetEvent(dt:number){
 dispatch.visible=mode==='play'&&!day
 for(const npc of riderCrowd)npc.userData.noContact=!dispatch.visible
 if(!dispatch.visible)return
 const state=dispatchState
 if(panel&&panel!=='photo'||west.inside||aim||aligning||transfer)dt=0
 // Start in sight of the gate, including for visitors returning on old saves.
 if(state.stage==='riding'&&state.z===52&&dist(0,47)>12)dt=0
 const old=state.z
 state.age+=dt
 if(state.stage==='riding'){
  state.z=max(22,old-(pos.z<old-4&&abs(pos.x)<5?9.8:5.9)*dt)
  if(!quietCity()&&old>44&&state.z<=44&&dist(0,44)<16&&clock>=until){
   score.play('horn',.25,1.23)
   say('“War is coming! Make way to the palace!”',3.3,'gateWarning')
  }
  if(state.z===22)changeDispatch('waiting')
 }else if(state.stage==='waiting'){
  if(dt&&state.age>48&&dist(0,22)>9)changeDispatch('ridingOn')
 }else if(state.stage==='help'||state.stage==='ridingOn'){
  state.z=max(-2,old-5.4*dt)
  if(state.z===-2){
   changeDispatch(state.stage==='help'?'helped':'delivered')
   if(!quietCity()&&dist(0,-2)<32)score.play('horn',.38,.91)
  }
 }
 const {stage,age,z}=state
 const warned=stage==='warned'
 const post=!quietCity()&&(warned||stage==='delivered'||stage==='helped')
 muster(age,post)
 const waiting=stage==='waiting'||stage==='warn'||warned
 const {x}=riderMarker()
 // Give the traveller space to stop on the rider's line.
 const pass=stage==='riding'||stage==='help'||stage==='ridingOn'
 if(abs(z-pos.z)>5||!messenger.userData.passSide)messenger.userData.passSide=pos.x>x?-1:1
 const detour=pass?smoothstep01((5-abs(z-pos.z))/2.7)*smoothstep01((1.55-abs(x-pos.x))/1.02)*smoothstep01((z+2)/3)*smoothstep01(abs(z-22)/3):0
 messenger.position.set(x+messenger.userData.passSide*1.24*detour,0,z)
 // After the horn the rider turns toward the mother, then nods the girl over.
 const signal=warned?smoothstep01((age-.32)/1.12):0
 const turn=waiting?stage==='waiting'?smoothstep01(age):1:stage==='help'||stage==='ridingOn'?1-smoothstep01(age):0
 messenger.rotation.y=.65*turn+.52*signal
 const pivot=warned?signal-smoothstep01((age-dt-.32)/1.12):0
 if(dt&&(old!==z||pivot||age<1||dist(x,z)<24))herald.position.y=.726+trot(old-z+pivot*.52,pass,clock,dt,true)
 const nod=warned?sin(pi*smoothstep01((age-1.15)/.85)):0
 herald.userData.regard.set(waiting?.64-.56*signal:0,.19*(waiting?1:.2)+.09*sin(clock*4)+.31*nod,0)
 // Helping directly brings them together at once. Otherwise the girl waits
 // for the rider's signal and the mother crosses the lane to meet her.
 const u=warned?smoothstep01((age-1.66)/3.1):
  stage==='help'||stage==='ridingOn'?smoothstep01(age/2.2):stage==='helped'||stage==='delivered'?1:0
 const moving=u>0&&u<1
 // The two approaches run on different clocks. Anchor the reach to
 // their meeting so a restored save picks up the same pose.
 const meeting=warned?age-4.76:stage==='help'||stage==='ridingOn'?age-2.2:3
 const reach=smoothstep01((meeting+.62)/.81)*(1-smoothstep01((meeting-.86)/.89))
 girl.position.set(-1.48-.18*u,0,22-1.48*u)
 mother.position.set(-3.8+1.24*u,0,17.62+2.75*u)
 const towardRider=stage==='warn'?smoothstep01(age):warned?1:0
 const faceEachOther=smoothstep01((u-.52)/.48)
 girl.rotation.y=T.MathUtils.lerp(.47+towardRider,3.46,smoothstep01(u*3))+1.09*faceEachOther
 mother.rotation.y=.42+.99*faceEachOther
 girl.userData.pace=moving?.66:0;mother.userData.pace=moving?1:0
 const helped=stage==='help'||stage==='helped'
 const settle=warned?smoothstep01((age-4.26)/1.25):stage==='helped'||stage==='delivered'?1:smoothstep01((age-2.2)/1.4) * u
 child.userData.gesture=1.25+.39*sin(clock*5)*(1-u)-.93*settle
 child.userData.regard.y=-.38*settle
 child.userData.regard.z=1.47*reach
 child.userData.gesture=T.MathUtils.lerp(child.userData.gesture,1.49,reach)
 parentNpc.userData.gesture=u+.54+.29*sin(clock*3)*(1-u)-.87*settle
 parentNpc.userData.bend=.79*reach
 parentNpc.userData.regard.z=.93*reach
 parentNpc.userData.gesture=T.MathUtils.lerp(parentNpc.userData.gesture,.68,reach)
 parentNpc.userData.regard.y=.53*u-.94*reach
 if((warned||helped)&&!state.thanked&&u===1&&dt&&!panel&&!hidden&&!action&&clock>=until&&dist(-1,21)<5.7){
  state.thanked=true
  familyVisit={elapsed:4,turn:0}
  say(helped?'“You stopped for her. Thank you.”':'“Thank you. The rider found my daughter.”',3.6,'family')
  save()
 }
 const thanks=speakingPrompt==='family'?sin(pi*smoothstep01((until-clock)/3.6))*(1-reach):0
 if(thanks>0){
  const angle=Math.atan2(pos.x-mother.position.x,pos.z-mother.position.z)-mother.rotation.y
  mother.rotation.y+=thanks*Math.atan2(sin(angle),cos(angle))
  child.userData.gesture+=1.06*thanks
  child.userData.regard.x=.68*thanks
 }else child.userData.regard.x=0
 parentNpc.userData.regard.x=thanks*.62
 parentNpc.userData.regard.y-=thanks*.48
 parentNpc.userData.gesture+=thanks*.72
 const familyDistance=dist(-2.1,20.4)
 if(familyDistance>10&&thanks===0)familyVisit=null
 if(state.thanked&&(stage==='helped'||warned)&&settle===1&&reach===0){
  const greeter=helped?girl:mother
  if(!familyVisit&&familyDistance<7.5&&dt&&!panel&&!onRoof&&!climb)familyVisit={elapsed:0,turn:0}
  if(familyVisit&&familyVisit.elapsed<3.5){
   familyVisit.elapsed+=dt
   const t=familyVisit.elapsed
   const turn=smoothstep01(t/.58)*(1-smoothstep01((t-2.45)/1.05))
   const angle=Math.atan2(pos.x-greeter.position.x,pos.z-greeter.position.z)-greeter.rotation.y
   const delta=(t<2.45?angle:0)-familyVisit.turn
   familyVisit.turn+=Math.atan2(sin(delta),cos(delta))*(1-Math.exp(-7*dt))
   greeter.rotation.y+=familyVisit.turn
   if(helped){
    child.userData.regard.z=turn*(2.52+.42*sin(t*8))
    child.userData.regard.y+=turn*.19
   }else{
    parentNpc.userData.gesture+=turn*.88
    parentNpc.userData.regard.y+=turn*(.57*sin(pi*smoothstep01((t-.54)/1.35))-.51)
   }
  }
 }
 watch.visible=post
 watch.scale.y=post?.03+.97*smoothstep01(age/1.1):1
 for(const guard of sentries){
  const step=post?smoothstep01(age/1.25):0
  guard.position.z=-2.28+1.44*step
  guard.rotation.y=-Math.sign(guard.position.x)*(.31+.62*alarmAt(1)-.78*step)
  guard.userData.pace=sin(pi*step)
  guard.userData.gesture=post?1.08+.49*sin(pi*min(1,age/1.6)):.1
  guard.userData.regard.y=post?.32*sin(pi*min(1,age/1.6)):0
 }
}
const contactShadows=streetShadows(city,[...residents,...walkers,hero,merchant,...riderCrowd])
let welcomed=-Infinity
fitReins(traveller)
const stirrup=traveller.userData.stirrup=new T.Vector2()
const saddleHand=traveller.userData.bowGrip=new T.Vector4()
const reinHand=traveller.userData.drawGrip=V()
const flight=traveller.userData.flight=new T.Vector4()
let landing=1,pace=0
function resetMotion(){climb=null;onRoof=false;grip.set(0,0);leaveCare();followTravel=null;landing=1;pace=stride=0;flight.set(0,0,0,0)}
traveller.userData.drape=drape(traveller)
let stride=0,phase=0
const arena=group(war),targets=[]
root=arena
for(let i=0;i<110;i++){
 const a=tau*i/110,r=38+10*sin(a*13)+rnd()*6,x=sin(a)*r,z=cos(a)*r-6,h=4+12*rnd()
 for(let j=0;j<5;j++)put('l',x,h*(j*.17-.17),z,5-j*.44,h*.36,5-j*.41,j%2?0x8f4932:0x984e39,a,.12*sin(i))
}
for(let i=0;i<28;i++){
 const a=i*pi/14,x=sin(a)*24,z=cos(a)*24-6
 for(let j=0;j<5;j++)b(x,.24+j*.47,z,5.55,.48,4.8-j*.66,j%2?0xae5535:0xd89253,a)
 if(i%2)pole(x,2.4,z,5+i%4,i%4===1?blue:red)
 else{
  put('p',x,2.3,z,.97,5.5,.97,sand)
  for(let k of [2.5,3.6,6.9,7.9])c(x,k,z,.87,.18,.87,gold)
  dome(x,8,z,1.38,2.1)
 }
}
for(let a of [-1,1]){
 for(let j=0;j<4;j++){
  const x=12.3*a,z=5-7*j
  b(x,.18,z,2,.36,2,ink)
  put('p',x,.36,z,.82,4.1,.82,0xbb6032)
  for(let y of [.52,1.22,3.64,4.44])c(x,y,z,.74,.13,.74,gold)
  put('urn',x,4.45,z,.66,.8,.66,ink)
  pole(x+.43*a,5.2,z,3.75,j%2?blue:red)
 }
 for(let i=0;i<130;i++){
  const x=(11+rnd()*10)*a,z=rnd()*28-20
  put('l',x,.01,z,rnd()*.69,.04+rnd()*.39,rnd()*.74,i%2?0x713b2a:0xc5824c,i)
  for(let j=-2;j<3;j++)put('k',x,.22,z,.021,.54+rnd()*.35,.025,j%2?0xdb962c:0xeac873,i,j*.28)
 }
}
for(let r of [3,3.15,6,10,10.24,16])ring(0,.012,-6,r,r,.34,0xeab676,0,0,pi/2)
for(let i=0;i<48;i++){
 const a=i*pi/24
 b(8*sin(a),.01,8*cos(a)-6,.22,.017,i%3?.71:2.1,gold,a)
 b(10.7*sin(a),.017,10.7*cos(a)-6,.42,.018,.42,ink,a+pi/4)
}
for(let [x,z] of [[0,-6],[-6,-9],[6,-9],[-3.5,-16],[3.5,-16]]){
 root=arena
 c(x,.15,z,1.18,.3,1.18,ink)
 c(x,.31,z,.96,.09,.96,gold)
 for(let a of [-1,1])b(x+.44*a,.96,z,.12,1.44,.12,0x562918,0,.29*a)
 const g=group(arena,x,1.65,z);targets.push(g)
 g.rotation.y=Math.atan2(-x,7-z)
 root=g
 for(let [i,col] of [ink,gold,red,ivory,blue,gold,red].entries()){
  const r=1.16-i*.16
  o(0,0,.043*i,r,r,.095,col)
 }
 for(let j=0;j<24;j++){
  const a=j*pi/12
  o(1.083*sin(a),1.083*cos(a),.078,.047,.047,.04,gold)
  o(.68*sin(a),.68*cos(a),.2,.029,.08,.026,red,0,-a)
 }
}
const practice=range(arena,C,targets,score.effect)
const bow=group(C,.178,-.097,-.84),limbs=[],strings=[],shaft=group(C)
bow.rotation.z=-.36
bow.add(archerHand())
const drawingHand=archerHand(true)
C.add(drawingHand)
const restOffset=V(-.032,.045,0).applyQuaternion(bow.quaternion)
root=bow
c(0,0,0,.024,.21,.022,0x311824)
for(let i=-7;i<=7;i++)c(0,i*.013,0,.025,.004,.024,i%4?0x97512a:gold)
for(let side of [-1,1]){
 const limb=group(bow);limbs.push(limb);root=limb
 for(let i=0;i<40;i++){
  const u=i/39,y=.094+.349*u,x=.035*sin(u*5.4),z=.145*u-.075*sin(u*5.4),r=.015+.008*sin(2*u+1.8)
  o(x,y*side,z,r,.017,r*1.22,i%9===0||i<4||i>35?gold:0x5c2115)
  o(x+.008,y*side,z+r,.006,.016,.006,i%4?gold:ivory)
 }
 for(let i=0;i<7;i++){
  const a=i*pi/3
  o(.018+.026*sin(a),side*(.151+.027*cos(a)),.006,.009,.016,.009,gold,0,-side*a)
 }
 o(.018,side*.151,.017,.019,.021,.014,blue)
 strings.push(new T.Mesh(new T.CylinderGeometry(.0018,.0018,1,6),new T.MeshBasicMaterial({color:0xffe7a0})))
 C.add(strings.at(-1))
}
root=shaft
b(0,0,-.433,.011,.011,.866,0x57241b)
for(let i=0;i<7;i++)b(0,0,-.035-i*.009,.014,.014,.004,gold)
for(let a of [-1,1])o(0,a*.013,-.114,.004,.017,.08,a<0?red:ivory)
put('k',0,0,-.898,.024,.094,.024,gold,0,0,-pi/2)
const nock=V(),tip=V(),up=V(0,1,0)
const bead=new T.Mesh(new T.SphereGeometry(1,14,9),new T.MeshBasicMaterial())
shaft.add(bead);bead.position.z=-.915
const motes=new T.InstancedMesh(new T.SphereGeometry(1,6,4),bead.material,25)
motes.frustumCulled=false;shaft.add(motes)
let recoil=0
const releasePoint=V()
function drawBow(draw,active,element){
 bow.visible=shaft.visible=bead.visible=drawingHand.visible=active
 for(const string of strings)string.visible=active
 if(!active)return
 const depth=-.84+.013*draw+.053*recoil,fit=min(1,C.aspect*1.35)
 nock.set((.268+.024*draw)*fit,-.113-.043*draw,-.564+.216*draw)
 shaft.position.copy(nock)
 shaft.rotation.set(.071+.078*draw,(.33-.05*draw)*fit,0,'YXZ')
 // Place the rest beside the shaft, above the thumb, through the entire draw.
 tip.set(0,0,-1).applyQuaternion(shaft.quaternion)
 bow.position.copy(nock).addScaledVector(tip,(depth-nock.z)/tip.z).sub(restOffset)
 drawingHand.position.copy(nock)
 if(recoil>.025&&!draw){
  // The drawing hand follows through toward the cheek as the string springs away.
  const u=1-smoothstep01((recoil-.025)/.26)
  drawingHand.position.copy(releasePoint)
  drawingHand.position.x+=.19*(1-recoil)
  drawingHand.position.z+=.19*(1-recoil)
  drawingHand.position.lerp(nock,u)
 }
 drawingHand.visible=drawingHand.position.x-.04< -drawingHand.position.z*C.aspect*Math.tan(C.fov*pi/360)
 for(let i=0;i<2;i++){
  const arm=limbs[i],s=strings[i]
  arm.rotation.x=(i?1:-1)*(aim&&!strung?(draw-1)*.38:draw*.22)
  tip.set(-.027,(i?1:-1)*.443,.204).applyQuaternion(arm.quaternion).applyQuaternion(bow.quaternion).add(bow.position)
  s.position.lerpVectors(nock,tip,.5);s.scale.y=nock.distanceTo(tip)
  s.quaternion.setFromUnitVectors(up,tip.sub(nock).normalize())
 }
 shaft.visible=recoil<.14&&(!aim||strung)
 bead.material.color.set([0xff6512,0x47eeff,0xfff6ce,0xd498ff,0xffed8b][element])
 bead.scale.setScalar(.009+draw*.023)
 motes.visible=draw>.02
 if(motes.visible){
  for(let i=0;i<25;i++){
   const u=(clock*1.6+i/25)%1,a=u*6+2.4*i,r=u*draw*.1
   tmp.position.set(r*sin(a),r*cos(a),-.915+u*.4)
   tmp.scale.setScalar(.0037*draw);tmp.updateMatrix();motes.setMatrixAt(i,tmp.matrix)
  }
  motes.instanceMatrix.needsUpdate=true
 }
}
const ride=ridingHorse(mount,city,j=>score.play('hoof',.44,j<2?1:.82,j%2?.38:-.38))
let horseYaw=0
let trial:ReturnType<typeof ridingPass>|null=null
function inYard(){
 return riding&&!transfer&&!day&&vy===0&&pos.x>=-23.5&&pos.x<=-18.55&&pos.z>23.1&&pos.z<34.4
}
// As with the tour, animate the live mount without overwriting the courier's
// saved footing, heading or route. Leaving always returns to the entry saddle.
function laneMode(start){
 charge=recoil=0;keys.clear();releaseLook();until=0
 rangeLane.bolt.visible=false
 for(const marker of rangeLane.medals)marker.visible=false
 trial=start?ridingPass():null
 if(!start){nearby();save()}
}
function ridingFrame(dt){
 const previous=trial.z
 if(trial.update(dt,rangeLane,score)){
  found.add('The straw targets');score.play('chime',.34,1.26);save()
 }
 const meters=previous-trial.z
 const bob=ride(meters,false,clock,dt,true)
 mount.position.set(railX,0,trial.z);mount.rotation.y=0
 hero.position.set(railX,.726+bob,trial.z);hero.rotation.y=pi;stride=0
 if(trial.wide){
  if(trial.ready){
   C.position.set(railX-1.23,3.02,trial.z+3.39)
   C.lookAt(railX+1.37,1.39,trial.z-2.35)
  }else{
   C.position.set(railX-3.65,2.75,trial.z+.91)
   C.lookAt(railX+1.63,1.46,trial.z+1.46)
  }
  return
 }
 C.position.set(railX,2.48+bob,trial.z)
 C.lookAt(faceX,targetHeight,trial.z-trial.lead)
}

await progress(4)
const trimShadows=cityShadows(city,walkers)
const sun=new T.DirectionalLight(0xffdfac,2.15),ambient=new T.HemisphereLight(0xfff4e6,0xffc0a5,1.52)
S.add(sun,ambient,C);sun.position.set(-45,54,31);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-61,right:61,top:61,bottom:-61,far:190});sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.042
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap
const sky=new T.Mesh(new T.SphereGeometry(430,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{field:{value:0},war:{value:0},phase:{value:1},time:{value:0}},vertexShader:'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
varying vec3 v;uniform float war,phase,time,field;
float hash(vec2 p){return fract(sin(dot(p,vec2(31.1,57.3)))*43758.5);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){vec3 n=normalize(v);float h=max(0.,n.y);vec2 p=n.xz/(h+.08)*1.6+time*.015;
float cloud=noise(p)*.55+noise(p*3.)*.3+noise(p*9.)*.15;
vec3 col=mix(vec3(1.,.66,.38),mix(vec3(.053,.36,.64),vec3(.24,.055,.06),war),smoothstep(0.,.52,h));
col=mix(col,mix(vec3(1.,.89,.72),vec3(.37,.13,.062),war),smoothstep(.45,.76,cloud)*smoothstep(0.,.13,h));
float d=distance(n,normalize(vec3(.43,.22,-1.)));
if(field==17.){
 vec2 drift=n.xz/(h+.075)+vec2(-time*.104,time*.014);
 float billow=noise(drift*.73)+.41*noise(drift*2.-time*.048)+.18*noise(drift*5.)+.083*noise(drift*12.);
 float ceiling=h+.115*(billow-.86)+.026*noise(drift*3.);
 float edge=smoothstep(.049,.115,ceiling);
 vec3 under=mix(vec3(.005,.006,.022),vec3(.121,.111,.154),smoothstep(.55,1.08,billow));
 col=mix(vec3(1.,.43,.085),vec3(.53,.19,.054),smoothstep(.01,.11,h));
 col=mix(col,under,edge);
 col=mix(col,vec3(.008,.009,.022),smoothstep(.103,.224,h+.21*(noise(drift*.55+time*.09)-.5)+.059*(billow-.71))*.69);
 col+=vec3(1.,.48,.115)*(.019*exp(-d*3.)/(d+.013)+1.7*(1.-smoothstep(.035,.041,d))+.32*edge*(1.-edge));
}else if(field==10.||field==18.){
 col=mix(field==10.?vec3(1.,.71,.4):vec3(.93,.51,.29),vec3(.215,.236,.34),smoothstep(.04,.62,h));
 col+=vec3(.24,.16,.115)*smoothstep(.41,.72,cloud);
 col+=vec3(1.,.61,.34)*.04/(d+.019);
}else if(phase>2.5){
 vec2 star=n.xz/(n.y+1.16)*310.+vec2(.19,.04)*time;
 float rand=hash(floor(star));
 float st=smoothstep(.983,1.,rand)*(1.-smoothstep(.015,.26,length(fract(star)-.5)));
 col=mix(vec3(.093,.092,.242),vec3(.003,.004,.043),smoothstep(.0,.52,h));
 col+=vec3(.71,.85,1.)*st*(.68+.32*sin(time*1.92+rand*1493.))*smoothstep(.02,.29,h);
 col+=vec3(.37,.63,1.)*(.008/(d+.009)+.076*exp(-6.*d));
 col+=vec3(.95,.96,.84)*(1.-smoothstep(.046,.048,d))*(.9+.15*noise(n.xy*137.));
 col=mix(col,vec3(.068,.096,.22),.56*smoothstep(.47,.76,cloud)*smoothstep(.02,.17,h));
}else{
 if(phase!=1.){
  vec3 top=phase<.5?vec3(.147,.36,.6):vec3(.099,.065,.256);
  vec3 bottom=phase<.5?vec3(1.,.46,.32):vec3(.98,.23,.061);
  col=mix(bottom,top,smoothstep(.04,.59,h));
  col=mix(col,mix(vec3(1.,.54,.29),top,smoothstep(.03,.61,h)),smoothstep(.43,.76,cloud));
 }
 col+=vec3(1.,.65,.21)*(.058/(d+.012)+2.*(1.-smoothstep(.044,.048,d)));
}
gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`}))
S.add(sky)
sky.material.uniforms.sunView={value:new T.Vector3()}
sky.material.fragmentShader='uniform vec3 sunView;\n'+sky.material.fragmentShader.replace('vec3(.43,.22,-1.)','sunView')
function particles(parent,n,size,range,col){
 let g=new T.BufferGeometry(),data=new Float32Array(n*3)
 for(let i=0;i<data.length;i++)data[i]=(rnd()-.5)*range
 g.setAttribute('position',new T.BufferAttribute(data,3));let obj=new T.Points(g,new T.PointsMaterial({color:col,size,transparent:true,opacity:.84}));parent.add(obj);return obj
}
particles(space,17000,.17,310,0xffeecc)
const galaxy=particles(space,14000,.095,1,0xffdc98)
for(let i=0;i<14000;i++){let r=rnd()*59,a=i%4*pi/2+r*.115+rnd()*.38
 galaxy.geometry.attributes.position.setXYZ(i,r*cos(a),r*sin(a),rnd()*2-7)}
galaxy.rotation.x=.52;galaxy.position.set(-25,5,-38);galaxy.material.opacity=.56

const dust=particles(S,2600,.055,68,0xffdf9a)
const rising=particles(C,2100,.018,9,0xffdf9a)
rising.material.depthWrite=false
let cleared=0,flower=0,lift=0,quality=1,cityHour=1,clock=0,day=0,mode='intro',panel='',hidden=false,first=false,riding=false,high=false,free=false,freeze=false,bars=false,speed=11,yaw=0,pitch=.13,vy=0,elapsed=0,paused=false,lit=false,solved=false,aim=false,charge=0,weapon=0,until=0,msg='',found=new Set<string>(),visited=new Set<string>(),music=.44,sound=.55
const pos=V(0,0,47),keys=new Set(),landmarks=[['Great Gate',0,47],['Bazaar',0,22],['Lotus Gardens',21.18,8],['Royal Ghats',42,4],['Archery',-29,17],['Maya Sabha',0,-13],['Stables',yardEntry.x,yardEntry.z],['Pavilion',-22,0]],days={1:'Arjuna’s Dilemma',10:'Bhishma',13:'Chakravyuha',17:'Karna',18:'The Silence',19:'Celestial weapons'},weapons=['Agneyastra','Varunastra','Vayavyastra','Brahmastra']
let renderScale=1,avg=16,samples=0
function resize(){
 const aspect=innerWidth/innerHeight
 const limit=mobile()?Math.sqrt(1160000/(innerWidth*innerHeight)):2
 R.setPixelRatio(min(devicePixelRatio,[.65,1,1.4,2][quality],limit)*renderScale)
 R.setSize(innerWidth,innerHeight);C.aspect=aspect
 if(panel!=='photo')C.fov=aspect<.8?72:58
 C.updateProjectionMatrix();R.shadowMap.enabled=quality>0&&renderScale>.69
}
onresize=resize;resize()
const {start:startAudio,silence:hush,call:conch}=score
let speakingPrompt=''
function say(s,d=4,source=''){speakingPrompt=source;msg=s;until=clock+d;score.play('chime',.17,1.12)}
const sessionNotice='Progress lasts only until you reload or close this tab.'
let sessionOnly=false,sessionSave
// Undefined means empty. Null reserves an unreadable slot until replacement is confirmed.
function readJourney(){
 if(sessionOnly)return sessionSave
 let raw
 try{raw=localStorage.getItem('conch01')}
 catch{sessionOnly=true;return sessionSave}
 if(raw===null)return undefined
 try{
  const s=JSON.parse(raw)
  if(![0,1,10,13,17,18,19].includes(s.day)||!Number.isFinite(s.x)||!Number.isFinite(s.z)||
     ![s.found,s.visited].every(list=>Array.isArray(list)&&list.every(name=>typeof name==='string'))||
     s.passage!=null&&!(Array.isArray(s.passage)&&s.passage.length===2&&s.passage.every(Number.isFinite)))return null
  return s
 }catch{return null}
}
function save(){
 if(mode!=='play')return
 const footing=climb?.from??pos
 const brief=witnessing&&panel==='talk'&&replies[0]===leaveTalk
 sessionSave={chariot:panel==='talk'&&day===1?chariotLine:undefined,briefReturn:brief?briefReturn:undefined,breachMemory:witnessing&&panel==='talk'&&replies[0]===standByRider,breachTime:day===13&&witnessing?breachScene.state.time:undefined,escort:day===13&&crossingStage==='done'?escort?.state:undefined,roof:onRoof,day,tracked,poolVisit,leavingPool,dispatch:{...dispatchState},journey:{...journey},mounted:riding,mare:day?undefined:riding?[pos.x,pos.z,horseYaw]:[hitch.x,hitch.z,stableHorse.rotation.y],finished:day===13&&!!crossingStage&&!escort?.state.fromBreach,crossingStage:day===13?crossingStage:undefined,cleared:day===13?cleared:undefined,x:west.inside?-8:afloat?50.7:footing.x,z:west.inside?-17.5:afloat?4:footing.z,passage:west.inside?[pos.x,pos.z]:null,found:[...found],visited:[...visited],flower,lit,solved,free}
 if(sessionOnly)return
 try{localStorage.setItem('conch01',JSON.stringify(sessionSave))}
 catch{sessionOnly=true;speakingPrompt='';msg=sessionNotice;until=clock+5}
}
const moments={
 10:{angle:1.98,range:2.42,pitch:.222,from:[2.69,2.37,-1.18],to:[2.09,2.07,.18],focus:[0,.92,-.12],
  line:'Both armies come to honor Bhishma. On his bed of arrows, three shafts from Arjuna cradle his head.'},
 17:{angle:2.47,range:2.92,pitch:.225,from:[4.12,1.92,-3.26],to:[3.56,1.62,-2.86],focus:[.44,.51,0],
  line:'Karna’s wheel has sunk into the earth. He sets down his bow and asks Arjuna for time to free it.'},
 18:{angle:-.26,range:1.58,pitch:.42,from:[-.61,.84,1.64],to:[.49,.64,1.22],focus:[.09,.29,0],
  line:'The Pandavas have won. Beside a fallen crown, a flower opens just as it did in the gardens of Indraprastha.'}
}
let reflectionStart=0,bloomStart=-1
function reflect(){
 reflectionStart=clock
 if(day===18)bloomStart=clock
 panel='memory';hidden=false;drawPanel()
}
function intimate(n,u){
 const {from,to,focus}=moments[n]
 const target=V(...focus),eye=V(...from).lerp(V(...to),smoothstep01(u))
 if(C.aspect<1){
  const distance=1+.65*(1-C.aspect)
  eye.sub(target).multiplyScalar(n===18?max(distance,.76/C.aspect):n===10?max(distance,.744/C.aspect):distance).add(target)
 }
 if(panel==='memory'&&innerHeight<441)target.y-=.08
 view(eye,target)
}
function fieldTime(t){
 const focus=panel==='memory',age=clock-reflectionStart
 const during=mode==='tour'
 const tribute=focus?age:during?t-108:0
 if(focus)intimate(day,age/5)
 if(day===10)mourners.forEach((figure,i)=>{
  const bow=smoothstep01((tribute-[.21,.78,.49,0,.96][i])/(1.92+.16*i))
  figure.userData.bend=[.16,.11,.24,.175,.105][i]+[.19,.14,.061,.15,.084][i]*bow+.009*sin(clock*1.31+i*2)
 })
 if(day===17){
  const effort=focus?age:during?t-113:-1
  karna.userData.bend=.93-(effort>=0?.14*Math.sin(Math.min(1,effort/3)*pi):0)
  trapped.rotation.z=-.27+(effort>=0?.024*sin(Math.min(1,effort/3)*tau):0)
  effortPose(clock)
 }
 if(day===18){
  const growth=during?(t-122)/2.31:bloomStart<0?0:(clock-bloomStart)/3.2
  bloom(growth,clock)
 }
}
let journey:Journey={step:6}
let replies:(()=>void)[]=[]
function talk(name,line,...options:[string,()=>void][]){
 releaseLook();stopReading()
 keys.clear();charge=0;panel='talk';until=0;hidden=false;ui.style.visibility=''
 const speaker=!day&&court.get(name)
 if(speaker){
  speaker.greeted=clock
  found.add(name)
  const p=speaker.role.position
  yaw=Math.atan2(pos.x-p.x,pos.z-p.z);pitch=.12
  framing=null;walk(0)
 }
 if(day===1){
  if(!ui.querySelector('.exchange'))chariotStart=clock
  lineStart=clock;answering=name==='Krishna'
  const focus=answering?-.26:.29
  view(V(answering?.87:-.83,2.69,-1.94),V(focus,innerHeight<450?2.13:2.21,0))
 }
 const spoken=line
 const verse=day!==1?'':chariotLine==='resolve'?'18.73':name==='Krishna'&&chariotLine!=='promise'?chariotLine:''
 if(verse)line+='<small class="verse">Bhagavad Gita '+verse+' · paraphrase</small>'
 replies=options.map(o=>o[1])
 ui.innerHTML='<div role="dialog" aria-labelledby="speaker"><div class="dialogTools">'+button('Leave','Leave')+'<button data-a="Read" hidden>Read aloud</button>'+button('Save &amp; quit','Main menu')+'</div><aside class="exchange"><h3 id="speaker">'+name+'</h3><p>'+line+'</p><div>'+options.map(([text],i)=>button(text,'reply'+i)).join('')+'</div></aside></div>'
 offerReading(ui.querySelector('[data-a=Read]'),spoken,sound)
 ui.querySelector('.exchange button').focus({preventScroll:true})
 save()
}
function leaveTalk(){
 if(replies[0]===departCenter){departCenter(false,false);return}
 close();nearby();save()
}
let tracked:number|null=null
let turns:{x:number,z:number}[]=[],routeStart=V(),routeMounted=false
const roadStar=group(city)
root=roadStar
ring(0,0,0,.265,.265,.265,0xffffaa)
for(let i=0;i<8;i++)b(.19*sin(i*pi/4),.19*cos(i*pi/4),0,.065,.16,.045,gold,0,-i*pi/4)
b(0,0,0,.135,.135,.08,0xffffaa,0,pi/4)
root=city
roadStar.visible=false
function storyGoal(){
 return free||day||journey.sunrise||found.has('Panchajanya')?null:mapLesson(journey,pos,riding,solved,hitch)
}
function tripEnd(i:number){
 const [name]=landmarks[i]
 // Stand within reach of each activity, clear of the props and characters.
 const story=storyGoal()?.place===i
 const [x,z]=[
  [4.3,32.6],dispatchState.stage==='waiting'?[0,23]:[-5.95,24],
  [21.18,8],[50,4],story&&journey.step===2?[-26.8,18.15]:[-27.6,19],
  story&&journey.step===4?[2,-16.5]:story&&journey.step===6?[0,-26.8]:[8.65,-12.2],
  [-20.95,28.8],[-22,2.4]
 ][i]
 return {name,x,z}
}
function streetBlocked(x:number,z:number){
 // Leave room to round the shade tree when steering changes before the waypoint.
 if(abs(x-stableTree[0])<(riding?2.9:1.8)&&abs(z-stableTree[1])<(riding?2.9:1.8))return true
 // Leave three grid lanes on the bridge so the route can pass Krishna.
 if(inLotusPool(x,z,.55))return true
 if(blocked(x,z)||abs(z+8)<.51&&abs(x)>13.3&&abs(x)<22)return true
 return streetBodies.some(n=>(n.position.x-x)**2+(n.position.z-z)**2<(n===messenger?1.7:.64))
}
function planTrip(){
 routeStart.copy(pos)
 routeMounted=riding
 turns=streetPath(pos,tripEnd(tracked),streetBlocked)
 if(!turns.length)turns.push(tripEnd(tracked))
}
function tripTurn():[string,number,number]{
 const end=tripEnd(tracked)
 // The narrow strip behind the targets can be smaller than a map grid cell.
 if((tracked===6||tracked===4)&&pos.x> -15.7&&pos.x< -12.35&&pos.z>19&&pos.z<33.12){
  const turn=rangeTurn(pos,riding)
  if(turn){turns=[];return turn}
 }
 if(!turns.length||routeMounted!==riding)planTrip()
 while(turns.length>1&&dist(turns[0].x,turns[0].z)<1.05){
  const turn=turns.shift()
  routeStart.set(turn.x,0,turn.z)
 }
 if(turns.length){
  const p=turns[0],dx=p.x-routeStart.x,dz=p.z-routeStart.z
  const u=max(0,min(1,((pos.x-routeStart.x)*dx+(pos.z-routeStart.z)*dz)/(dx*dx+dz*dz||1)))
  if(dist(routeStart.x+u*dx,routeStart.z+u*dz)>2.6)planTrip()
 }
 const next=turns[0]||end
 return [end.name,next.x,next.z]
}
let poolVisit=false,poolTurn=null
function setTrack(index:number|null){
 poolVisit=false;poolTurn=null
 tracked=index;turns=[]
}
function arrive(i:number){
 setTrack(null)
 if(i===4){
  poolVisit=true
  if(!first&&clock>=lookUntil){
   const angle=Math.atan2(pos.x+28.05,pos.z-10)-yaw
   poolTurn={from:yaw,arc:Math.atan2(sin(angle),cos(angle)),tilt:pitch,time:0}
  }
 }
 const cue=[
  'Climb the east stair for a view',
  dispatchState.stage==='waiting'?'Meet the rider':'Join the musicians',
  lit?'Walk east with Krishna':'Light the diyas · Krishna waits ahead',
  'Board the boat at the steps',
  journey.step===2&&!free?'Speak with Arjuna':'Read the water. Shoot through the high ring',
  storyGoal()?.place===5?route()[0]:solved?'Cross the bridge':'Stand on the lotus seal',
  nearHorse()?'Greet the mare or mount':'Approach the saddle',
  'Use the seven-ring table'
 ][i]
 say(landmarks[i][0]+' · '+(riding?'Dismount to explore':cue),3.3,'arrival')
 save()
}
function trackFrame(){
 roadStar.visible=false
 if(poolVisit&&(day||dist(-27.6,19)>4.6||mode!=='play')){poolVisit=false;poolTurn=null}
 if(tracked===null||!canSteer()||day||west.inside||transfer||climb||onRoof)return
 const end=tripEnd(tracked)
 if(tracked===1&&turns.length&&turns[turns.length-1].x!==end.x)turns=[]
 if(dist(end.x,end.z)<(tracked===4?.98:tracked===3?1.28:tracked===6?1.45:2.1)){arrive(tracked);return}
 const [,x,z]=tripTurn()
 roadStar.visible=!hidden
 roadStar.position.set(x,ground(x,z)+2.42+.085*sin(clock*3),z)
 roadStar.rotation.set(0,yaw,clock*.33,'YXZ')
}
function route(){
 if(journey.river!==undefined&&!day&&tracked===null)return pos.x<32.8?['Across the bridge',33.7,8]:['Ferry lamp',42.1,6.6]
 if(tracked!==null&&!day)return tripTurn()
 return destination(journey,pos,riding,solved)
}
function faceRoute(){
 lookingBack=false
 followTravel=null;close();marketTurn=framing=null
 const [,x,z]=route()
 yaw=Math.atan2(pos.x-x,pos.z-z);pitch=.13;nearby()
}
function onward(step){
 setTrack(null)
 journey.step=step
 faceRoute();save()
}
// A converted city save and an intentional shortcut can both be at step six.
// Only offer a detour. Never infer consent from missing story data.
function canJoinCourier(){
 return !free&&!day&&journey.step===6&&!journey.answer&&!journey.shot&&!journey.reply&&
  !journey.promise&&!journey.teaching&&!journey.sunrise&&!found.has('Panchajanya')
}
function offerCourier(){
 talk('The royal courier','Keep your route or start at the Great Gate to ride Nakula’s mare and try Arjuna’s golden fish challenge. Your journal and discoveries stay with you.',
  ['Keep my route',close],['Start the courier story',()=>{
   journey.step=0
   go()
   showControls=true
   courier()
  }])
}
function guideMenu(){
 if(journey.sunrise){
  talk('Journey complete','You answered Draupadi’s question. Explore the city freely, or sound the conch again to revisit Kurukshetra.',
   ['Keep exploring',close],['Return to the conch for replay',()=>go(0,0,-26.8)])
  return
 }
 const step=journey.step
 const [name]=route()
 const visit=()=>{go(0,...([[ -20.5,28.8],[-20.5,28.8],[-23,17.5],[-29,17],[2,-15.8],[8.65,-12.2],[0,-26.8]][step] as [number,number]));faceRoute()}
 const options:[string,()=>void][]=[['Face the path',faceRoute],['Travel near the lesson',visit]]
 if(step<6)options.push([step<4?'Skip to the palace':'Skip to the conch',()=>onward(step<4?4:6)])
 else if(canJoinCourier())options.push(['Riding and archery story',offerCourier])
 talk('The royal courier',name+'. '+['Nakula waits beside the saddled horse west of the gate.','Stand beside the saddle. Use Mount or press F.','Ride north and dismount beside the archer.','Hold Draw to raise the bow. Lead the fish through the ring.','Bring Arjuna’s answer to the queen.',solved?'Walk between the chests and collect the treasury entry.':'Join the two lights to reveal a crossing.','The white shell awaits you in the throne hall.'][step],
  ...options)
}
function courier(){
 walk(0)
 talk('The royal courier','Draupadi asks, “What must a steady hand learn first?” Ask Nakula at the stables.',
 ['Find Nakula',()=>{faceRoute();showControls=true;elapsed=0}],['Go straight to court',()=>onward(4)])
}
// Nakula comes out to the lane, then walks ahead to the mare's shoulder.
// The rider is free to pass him, feed the mare, or mount immediately.
let lead=0,care=null
const feedSpot=V(-21.5,0,26.75)
const nodMare=(()=>{
 // Only move vertices in front of the withers. The unmounted mare needs
 // her own geometry so that cavalry and the messenger keep their poses.
 const parts=stableHorse.children.slice(0,2).map((mesh:T.Mesh)=>{
  const p=(mesh.geometry=mesh.geometry.clone()).attributes.position
  const rest=p.array.slice(),head=[]
  for(let i=0;i<p.count;i++){
   const weight=T.MathUtils.smoothstep(-p.getZ(i),.79,1.43)*T.MathUtils.smoothstep(p.getY(i),1.13,1.61)
   if(weight)head.push([i,weight])
  }
  return {p,rest,head}
 })
 let last=0
 return (amount:number)=>{
  if(last===amount)return
  last=amount
  for(const {p,rest,head} of parts){
   for(const [i,weight] of head){
    const k=i*3,t=amount*weight
    p.setXYZ(i,rest[k]+.21*t,rest[k+1]-.18*t,rest[k+2]+.055*t)
   }
   p.needsUpdate=true
  }
 }
})()
function leaveCare(){
 care=null;traveller.userData.gift=0;nodMare(0)
 if(fodder.parent!==nakula){nakula.add(fodder);fodder.scale.setScalar(1)}
}
function feedMare(hand=true){
 close()
 if(riding||transfer||day||hitch.distanceTo(homeHitch)>.1)return
 until=0;keys.clear();followTravel=null
 const duration=max(.62,pos.distanceTo(feedSpot)/2.65)
 care={hand,age:0,duration,from:pos.clone(),guide:nakula.position.clone(),yaw,angle:hero.rotation.y}
 found.add('Nakula')
 journey.led=true
 score.play('silk',.16,.84)
}
function stableLesson(){
 talk('Nakula','Come slowly. Let her come to your hand.',
 ['Offer fodder',()=>feedMare()],['Wait quietly',()=>feedMare(false)],['Walk to Arjuna',()=>onward(2)])
}
function tendMare(dt:number){
 if(!care)return
 const a=care
 const old=a.age-a.duration
 a.age+=dt
 const t=a.age-a.duration,u=smoothstep01(a.age/a.duration)
 pos.lerpVectors(a.from,feedSpot,u)
 hero.position.copy(pos)
 const angle=(x:number)=>Math.atan2(sin(x),cos(x))
 hero.rotation.y=a.angle+angle(-pi/2-a.angle)*u
 if(!free&&!first&&!a.manual){
  yaw=a.yaw+angle(3.19-a.yaw)*u
  pitch=T.MathUtils.lerp(pitch,.14,u)
 }
 const reach=smoothstep01((t+.25)/.68)*(1-smoothstep01((t-1.63)/.55))
 traveller.userData.gift=reach
 if(a.hand){
  if(fodder.parent!==traveller)traveller.add(fodder)
  fodder.visible=reach>.73&&t<1.65
  fodder.scale.setScalar(1-.84*smoothstep01((t-.87)/.68))
 }
 nodMare(smoothstep01((t-.15)/.68)*(1-smoothstep01((t-1.47)/.52))*(.94+.06*sin(t*16)))
 if(old<.84&&t>=.84){
  score.play('silk',.25,.74)
  if(!free&&journey.step===0){
   journey.answer=a.hand?'hand':'wait'
   journey.step=1
  }
  journey.tended=true;save()
 }
 if(t>2.18){
  leaveCare()
  say(mobile()?'She’s ready · Mount':'She’s ready · F to mount',2.5,'mareReady')
 }
}
// The river walk is an imagined encounter. Only the companion moves on a
// path. The traveller can stop, turn back, or take another route at any time.
const friend=court.get('Krishna').role
const riverZ=(x:number)=>7.08-1.33*smoothstep01((x-33)/7)
let riverLine=false,beaconTime=-100
function riverWords(line:string,duration=3.2){
 say('Krishna · '+line,duration,'river')
}
function joinRiver(){
 setTrack(null)
 journey.river=friend.position.x
 found.add('Krishna')
 riverLine=false
 faceRoute()
 riverWords('Walk with me to the river.',1.75)
 save()
}
function leaveRiver(){
 journey.river=undefined
 if(speakingPrompt==='river')until=0
 nearby();save()
}
function lightFerry(){
 journey.ferry=true
 beaconTime=clock
 leaveRiver()
 riverWords('Now the last boat can find the steps.')
}
function riverWalk(dt:number){
 const p=friend.position,body=friend.userData
 const cityWalk=mode==='play'&&!day
 const age=clock-beaconTime
 ferryLamp.visible=cityWalk
 ferryFire.visible=cityWalk&&!!journey.ferry
 if(ferryFire.visible){
  ferryFire.scale.y=(1+.11*sin(clock*9))*smoothstep01((age-.56)*3)
  ferryFire.rotation.y=clock*2
 }
 boatFire.visible=ferryFire.visible&&age>1.6
 taper.visible=cityWalk&&age>=.29&&age<.82&&dist(42.55,7.44)<2.6
 if(age>=0&&age<1.6&&!care){
  const reach=smoothstep01(age/.32)*(1-smoothstep01((age-.67)/.72))
  traveller.userData.gift=cityWalk?reach:0
  if(cityWalk&&dist(42.55,7.44)<2.6&&age<1.4){
   hero.rotation.y=Math.atan2(42.55-pos.x,7.44-pos.z)-.49
   taper.position.set(.261,1.45,.444).multiplyScalar(traveller.scale.y).applyQuaternion(hero.quaternion).add(pos)
   taper.position.lerp(ferryLamp.position.clone().add(V(0,1.34,0)),smoothstep01((age-.32)/.36))
  }
 }
 if(!cityWalk){
  p.set(26,.9,8);body.pace=0;return
 }
 if(panel)return
 if(journey.river!==undefined&&(riding||transfer||afloat||tracked!==null||pos.x<20||pos.x>45||abs(pos.z-riverZ(pos.x))>4.8||pos.x<p.x-6)){
  leaveRiver()
 }
 const together=journey.river!==undefined
 if(!together&&p.x===26&&p.z===8){body.pace=0;body.gesture=.32;return}
 const linger=!together&&speakingPrompt==='river'&&clock<until
 const target=together?min(41.98,max(p.x,pos.x+1.14)):linger?p.x:26
 const dx=target-p.x
 const step=Math.sign(dx)*min(abs(dx),dt*(together?min(5.6,1.98+max(0,dx-1)*1.85):2.1))
 const x=p.x+step,z=riverZ(x)+(together?0:.92*(1-smoothstep01((x-26)/2)))
 const dz=max(-dt*1.7,min(dt*1.7,z-p.z))
 const walking=abs(step)+abs(dz)>.001
 const face=walking?Math.atan2(step,dz):Math.atan2(pos.x-x,pos.z-p.z)
 const turn=face-friend.rotation.y
 friend.rotation.y+=max(-dt*4,min(dt*4,Math.atan2(sin(turn),cos(turn))))
 body.pace=T.MathUtils.damp(body.pace||0,walking?min(1,Math.hypot(step,dz)/dt*.34):0,9,dt)
 body.gesture=walking?.23:1.1+.13*sin(clock*3)
 body.regard.set(walking?.46:0,walking?0:.08,.31)
 p.set(x,ground(x,p.z+dz),p.z+dz)
 if(!together)return
 journey.river=x
 if(!riverLine&&pos.x>29&&clock>=until){
  riverLine=true
  const stage=dispatchState.stage
  riverWords(stage==='help'||stage==='helped'?'You heard the girl above the hooves.':
   stage==='warned'?'The guards heard your warning.':
   stage==='warn'?'The rider stayed with her. The guards still wait.':
   journey.tended?'The mare trusted your hand.':lit?'Look how far one flame travels.':'Whose boat is still out on the water?')
 }
 if(pos.x>39.5&&x>40.8&&journey.ferry){
  leaveRiver();riverWords('Your light still marks the landing.')
 }
}
function leadMare(dt:number){
 const home=hitch.distanceTo(homeHitch)<.1&&(!riding||transfer?.yard&&journey.tended)
 const present=mode==='play'&&!day&&home
 if(!present){lead=0;nakula.position.set(-21.54,0,26.74);nakula.userData.pace=0;return}
 if(journey.led)lead=1
 else if(!panel&&dist(-20.9,29)<9){
  lead=min(1,lead+dt/3.4)
  if(lead===1){journey.led=true;save()}
 }
 const u=smoothstep01(lead)
 // Beckon from the open end of the west lane before leading the visitor in.
 const welcome=free&&pos.z>30&&pos.x< -4&&pos.x> -22&&!journey.led
 nakula.position.set(-19.15-2.39*u+.86*sin(pi*u),0,30.62-3.88*u+(free?3.22*(1-u):0))
 if(welcome){
  const beckon=1-smoothstep01(lead*3)
  nakula.rotation.y=Math.atan2(pos.x-nakula.position.x,pos.z-nakula.position.z)
  nakula.userData.regard.z=beckon*(1.84+.34*sin(clock*6))
 }
 const walk=lead>0&&lead<1
 nakula.userData.pace=walk?.93*sin(pi*lead):0
 if(walk){
  const heading=Math.atan2(-2.39+2.7*cos(pi*u),free?-7.1:-3.88)
  const turn=heading-nakula.rotation.y
  nakula.rotation.y=welcome?nakula.rotation.y+Math.atan2(sin(turn),cos(turn))*smoothstep01(lead*3):heading
  nakula.userData.regard.x=-.68*(1-u)
  nakula.userData.gesture=1.19*(1-u)+.3
 }
 if(care||journey.tended){
  nakula.position.set(-22.42,0,25.63)
  if(care){
   const aside=smoothstep01(care.age/care.duration)
   nakula.position.lerp(care.guide,1-aside)
   nakula.userData.pace=sin(pi*aside)*.82
  }
  nakula.rotation.y=.48
  nakula.userData.regard.y=.23
  nakula.userData.gesture=.64
 }
}
function archeryLesson(){
 if(found.has('Golden fish')){
  talk('Arjuna','You hit the fish. What did you learn from the water?',
   ['Tell Draupadi',()=>{journey.shot=true;onward(4)}],['Try again',startFish])
  return
 }
 talk('Arjuna',(journey.answer==='wait'?'You waited for the mare. Wait once more. ':journey.answer==='hand'?'Keep that hand steady. ':'The queen wants an answer? Try my bow. ')+'String the bow. Send five arrows through the high ring.',
 ['Show me',showShot],['How do I aim?',()=>talk('Arjuna',mobile()?'Hold Draw, then release to string the bow. Draw again. Release as the fish turns left on the far side.':'Hold Space or left mouse, then release to string the bow. Draw again. Release as the fish turns left on the far side.',
 ['Show me',showShot],['Take the bow',startFish])],['Take the bow',startFish],['Carry the question onward',()=>onward(4)])
}
function showShot(){
 close();setTrack(null);lessonViewAt=clock
}
function watchArjuna(){
 found.add('Arjuna')
 until=0;poolTurn=null
 bowOfferAt=lessonViewAt=clock
 save()
}
function toggleBow(){
 bowOfferAt=lessonViewAt=-10
 aim=!aim;charge=0;shot=9;hit=false;until=0;yaw=0;pitch=.13
 if(aim){pos.set(-29,0,17);resetFish()}
}
function startFish(){
 onward(3);pos.set(-29,0,17);nearby();action?.();save()
}
function fishLesson(){
 talk('Arjuna','You saw where it would be. Take that answer to Draupadi.',
  ['Find the queen',()=>{leavingPool=true;onward(4)}],['Shoot again',()=>{close();aim=true;shot=9;resetFish();pos.set(-29,0,17);nearby()}])
}
function queenLesson(){
 talk('Draupadi',journey.shot?'What did the water teach you?':'What must a steady hand learn first?',
 ['To notice what moves',()=>{
  const complete=solved&&found.has('Treasury')
  const line=complete?'You found the bridge and saw what lay beyond it. Now seek the white conch in the throne hall.':
   solved?'You saw the bridge beneath the moving water. Cross it now and look between the treasury chests.':
   'Stand on the seal. Fit the lotus in its ring to reveal a bridge.'
  talk('Draupadi',line,[complete?'Seek the conch':solved?'Cross to the treasury':'Find the seal',()=>{
   journey.reply='notice';onward(complete?6:5)
  }])
 }],
 ['To know when to wait',()=>talk('Draupadi','Will the men gathered for war wait long enough to listen?', ['Seek the conch',()=>{journey.reply='wait';onward(6)}])])
}
let followGap=false
let repelled=false,retryYaw=0,flankUntil=0
type CrossingStage=''|'question'|'promise'|'done'
let crossingStage:CrossingStage=''
function savedCrossing(s):CrossingStage{
 if(s.day!==13)return ''
 // The courier can meet the rider without ever crossing the practice rings.
 if(s.crossingStage==='done'&&s.escort)return 'done'
 if(!s.finished)return ''
 if(s.crossingStage==='question'||s.crossingStage==='done')return s.crossingStage
 // Legacy saves cannot distinguish an acknowledged promise from an open one.
 if(!journey.promise)return 'question'
 return s.crossingStage==='promise'?'promise':'done'
}
const waiting=group(mandala)
const escortGait=ridingHorse(waiting,mandala,j=>score.play('hoof',.22,j<2?.91:.73))
const blueStandard=friendlyStandard(mandala,group,put,g=>root=g)
root=city
let escort:ReturnType<typeof escortPath>|null=null
const companion=actor(waiting,0,.726,0,'prince',0x9b3945,gold,1.055,pi)
fitReins(companion);companion.userData.reinGrip.visible=true
let greeting=-10,returnLight=-10
function escortMounted(){
 return day===13&&mode==='play'&&journey.promise==='ride'&&escort?.state.started
}
function meetRider(saved?){
 if(!journey.promise)journey.promise='guide'
 const path=escort=escortPath(pos,journey.promise==='ride',saved)
 if(path.state.fromBreach)path.state.started=true
 waiting.position.copy(path.horse)
 waiting.rotation.y=path.heading
 blueStandard.position.copy(path.pole)
 blueStandard.rotation.y=path.facing
 greeting=clock
 yaw=path.state.started?path.facing:path.state.angle-path.side*1.34
 horseYaw=path.facing;pitch=.09
}
function guideRider(){
 if(!escort||high||crossingStage!=='done')return
 const path=escort
 path.state.started=true
 followTravel=null
 const goal=!path.blocked&&pos.distanceTo(path.end)<4?path.horse:path.end
 yaw=Math.atan2(pos.x-goal.x,pos.z-goal.z)
 horseYaw=yaw;pitch=.11
 save()
}
function escortStep(dt,moved){
 const path=escort
 if(!path)return
 const p=waiting.position
 if(path.advance(pos,dt,moved)){
  journey.escorted=journey.promise
  greeting=clock
  found.add('The blue standard')
  say('“You waited for me. We are both here.”',path.state.fromBreach?2.3:4,'escort')
  save()
 }
 const travel=p.distanceTo(path.horse)
 p.copy(path.horse)
 const looking=path.state.arrived||!path.state.started||path.waiting&&travel<.001
 const heading=looking?Math.atan2(p.x-pos.x,p.z-pos.z):path.facing
 const arc=heading-waiting.rotation.y
 waiting.rotation.y+=Math.atan2(sin(arc),cos(arc))*(1-Math.exp(-dt*4.1))
 companion.position.y=.726+escortGait(travel,travel>dt*5,clock,dt,true)
 const nod=sin(pi*min(1,(clock-greeting)/1.28))
 companion.userData.regard.set(looking?0:-path.side*.52,.06+.38*nod,0)
}
function escortControls(){
 const path=escort
 if(!path)return ''
 const {started,arrived}=path.state
 const d=Math.round(pos.distanceTo(path.end))
 if(path.state.fromBreach){
  const wait=d<4||path.waiting&&d<19
  const cue=arrived?'Rider safe':wait?'Wait for the rider':bearingTo(path.end.x,path.end.z).arrow+' '+(journey.promise==='ride'?'Ride':'Walk')+' to blue flag · '+d+' m'
  return '<div class="rankGoal reunion escort">'+cue+button((mobile()?'':'G · ')+'Aerial','Aerial')+button((mobile()?'':'L · ')+'Leave','Leave escort')+'</div>'
 }
 const cue=!started?(journey.promise==='ride'?'Ride together':'Guide rider'):arrived?'Rider safe':
  path.blocked?'Give them room':d<4||path.waiting&&d<=21?'Wait for rider':bearingTo(path.end.x,path.end.z).arrow+' Blue flag · '+d+' m'
 return '<div class="rankGoal reunion escort">'+(arrived?cue:button((mobile()?'':'R · ')+cue,'Escort'))+button((mobile()?'':'G · ')+'Aerial view','Aerial')+'</div>'
}
function returnToKrishna(line=''){
 go(1);walk(0);returnLight=clock
 score.play('chime',.32,.82)
 if(!resumeChariot(line))chariotLesson()
}
// A choice in the journal is permanent. Only an open exchange has a bookmark.
let chariotLine='',briefReturn=''
function resumeChariot(line){
 if(line==='question')dilemma()
 else if(line==='promise'&&journey.promise)chariotLesson()
 else if(line==='18.63')reflectOnChoice()
 else if(line==='resolve')resolveArjuna()
 else if(line==='2.47'&&journey.teaching==='duty'||line==='2.48'&&journey.teaching==='balance')showTeaching()
 else return false
 return true
}
function chariotLesson(){
 chariotLine='promise'
 if(!journey.promise)return dilemma()
 const line=journey.escorted===journey.promise?(journey.promise==='ride'?'You slowed your horse. Two riders reached the blue standard together.':'You waited when the rider faltered. They could see the way home.') :journey.promise==='ride'?'You promised to ride beside them. Let their pace set yours.':'You promised to wait. Stay where they can see you.'
 talk('Krishna',line,['Witness the universal form',()=>sequence('vision')],['Revisit Arjuna’s question',dilemma])
}
function dilemma(){
 chariotLine='question'
 talk('Arjuna','Krishna, there stands Bhishma. I sat on his lap as a child. How can I raise my bow against him?',
 ['Listen to Krishna',()=>teaching('duty')],['What if we lose?',()=>teaching('balance')])
}
function teaching(choice){
 journey.teaching=choice
 found.add('The chariot dialogue')
 showTeaching()
}
function showTeaching(){
 const duty=journey.teaching==='duty'
 chariotLine=duty?'2.47':'2.48'
 talk('Krishna',duty?'Arjuna, you can choose your action. You cannot choose its fruit. Do not let that stop you from acting.':'Arjuna, steady yourself before you act. Whether you win or lose, keep that same balance.',
 ['See what Arjuna sees',()=>sequence('vision')],['Stay with Arjuna',reflectOnChoice],
 [duty?'And if we lose?':'What can I choose?',()=>teaching(duty?'balance':'duty')])
}
function reflectOnChoice(){
 chariotLine='18.63'
 talk('Krishna','Arjuna, think deeply about all you have heard. Now decide for yourself.',
 ['Listen to Arjuna',resolveArjuna])
}
function resolveArjuna(){
 chariotLine='resolve'
 talk('Arjuna','My doubt has lifted, Krishna. I know what I must do.',
 ['Recall the teaching',dilemma],['Follow Abhimanyu',()=>startWitness(chariotLine)],['Return at dawn',sunrise])
}
const bowCues:[number,Parameters<typeof score.play>[0],number,number,number,boolean][]=[
 [0.1,'wind',.33,.78,-.3,false],[1,'shell',.28,.8,.5,false],[6,'horn',.21,.76,-.5,false],
 [35,'draw',.13,.67,-.25,false],[40,'silk',.24,.82,-.3,false],
 [60,'wind',.25,.8,.17,false],[63,'gust',.28,.75,0,false],[64,'chime',.27,.82,.2,true],
 [99,'wind',.22,.82,.3,false],[106,'vina',.32,.75,-.25,true],[108,'vina',.3,1,-.15,true],
 [110,'flute',.29,1.125,.3,true],[111,'silk',.26,.74,-.25,false],[113,'vina',.33,1.5,0,true],
 [115,'drum',.25,.74,0,true],[116,'shell',.3,1.24,.32,false]
]
let replayVision=false,flightDirection=0,visionTime=0
function afterVision(){
 if(studyVision){leaveStudy();return}
 score.silence();paused=false
 if(replayVision){
  replayVision=false;sequence('intro');day=0;panel='menu';drawPanel();return
 }
 go(1);walk(0);resolveArjuna()
}
function startWitness(line=''){
 go(13)
 walk(0)
 witnessBrief(line)
}
function witnessBrief(line=''){
 briefReturn=line
 talk('Day 13 · The breach','The Pandavas promise to follow Abhimanyu. Stay behind his karnikara tree standard. Your signal is an imagined part of this telling.',
 ['Follow the chariot',leaveTalk],['Invented drill',startPractice],['Return to Krishna',()=>returnToKrishna(line)])
}
function witnessEnd(){
 view(V(2.7,3.34,-7.75),V(0,0,-10.41))
 talk('Beyond the breach','The warriors surrounding Abhimanyu took away his bow and chariot. He fought on with sword, wheel and mace. He died there.',
 ['Remember Krishna',rememberBreach],['Witness again',startWitness],['Invented drill',startPractice])
}
function rememberBreach(){
 view(V(-2.72,2.42,-7.95),V(0,0,-10.43))
 talk('The courier’s memory','I remember Krishna’s counsel before the battle. I could not keep the breach open. I can still turn back for a rider who falls behind.',
 ['Help the rider · Practice',standByRider],['Return to city',returnToCity],['Revisit Day 1',revisitDayOne])
}
function standByRider(){
 journey.returning=false
 // Give the chase camera room outside the outer file from the first step.
 go(13,0,57,null,0,'done',false,false,{fromBreach:true})
 walk(0)
}
function revisitDayOne(){
 go(1);walk(0);dilemma()
}
function riderChoices(){
 if(!escort?.state.fromBreach||high)return
 if(escort.state.arrived){
  const line=journey.promise==='ride'?'I could not keep up. Then you slowed your horse, and we reached the flag together.':'I lost sight of the flag. You waited where I could see you. I followed you home.'
  talk('The rider · Practice',line,['Return to city',returnToCity],['Revisit Day 1',revisitDayOne],['Stay here',close])
 }else{
  talk('Leave practice?','The rider is still following you.',['Keep helping',close],['Return to city',returnToCity],['Revisit Day 1',revisitDayOne])
 }
}
function returnToCity(){
 dispatchState.peace=true
 if(escort?.state.arrived){
  journey.homecoming=true
  go(0,2,-16.1)
  court.get('Draupadi').greeted=clock
 }else go(0,0,-23)
}
function reportHome(){
 journey.homecoming=false
 const thanks=journey.escorted==='ride'?'You slowed your mare so the rider could keep up.':'You waited where the rider could see you.'
 talk('Draupadi',thanks+' You both reached the blue standard. Take the boat at the Royal Ghats, courier.',
  ['Show the way to the boat',()=>{setTrack(3);faceRoute();save()}],['Stay in the hall',leaveTalk])
}
let studyVision=false,skyTime=0
let skyYaw=0,skyPitch=0
function centreSky(){skyYaw=skyPitch=0}
function openTable(){
 releaseLook();setTrack(null);until=0;panel='pavilion';drawPanel()
}
function enterStudy(stars:boolean){
 startAudio();close();save();releaseLook();keys.clear()
 studyVision=stars;paused=false;prev=performance.now()
 if(stars){
  centreSky();skyTime=0;mode='vision';day=-1;elapsed=68;flightDirection=1;visionTime=0
 }else{
  mode='drill';day=13;restartDrill()
 }
}
function leaveStudy(){
 vanguard.visible=false;arrowZone.visible=false;drillTouches.clear();stride=0;studyVision=false;paused=false;mode='play';day=0;elapsed=8;prev=performance.now()
 keys.clear();score.haltScore(false,false);score.silence();nearby();save()
}
// The drill moves the hero separately so the city save stays at the pavilion.
const drillTouches=new Map<number,string>()
const bestKey='conch.drill.command.best'
let nextVolley=0,fall=0
let best=0
try{best=Number(sessionStorage.getItem(bestKey))||0}catch{}
let outward=false,rankCount=0,shield=3,points=0,seconds=60,stun=0,turnTime=0,result='',running=false
let angle=0,drillRadius=50
function restartDrill(){
 keys.clear();drillTouches.clear()
 angle=rankCount=points=stun=turnTime=0;drillRadius=50;seconds=60;shield=3
 vanguard.visible=true;strikeTime=0;strikeHeld=false;commandRank=-1
 for(let i=0;i<6;i++)drillPhase[i]=Math.random()*pi/3
 nextVolley=3;fall=0;arrowZone.visible=false
 outward=running=false;result=''
}
function finishDrill(title:string){
 arrowZone.visible=false;result=title;stride=0;drillTouches.clear()
 if(points>best){
  best=points
  try{sessionStorage.setItem(bestKey,String(best))}catch{}
 }
 if(!rankCount&&outward){
  found.add('Chakravyuha');score.play('horn',.52)
 }else score.play('drum',.65,.55)
}
ui.addEventListener('pointerdown',e=>{
 const pad=(e.target as HTMLElement).closest<HTMLElement>('[data-run]')
 if(!pad)return
 pad.setPointerCapture(e.pointerId)
 drillTouches.set(e.pointerId,pad.dataset.run!)
})
for(const event of ['pointerup','pointercancel','lostpointercapture'])ui.addEventListener(event,e=>drillTouches.delete(e.pointerId))
window.addEventListener('blur',()=>drillTouches.clear())
let drillCue='',strikeTime=0,commandRank=-1,commit=0,offsetGuard=0
const drillPhase=new Float64Array(7)
let strikeHeld=false,guardNear=false,intercept=0,stagger=0
function challenge(dt:number,side:number,drive:number){
 const i=outward?7-rankCount:6-rankCount
 const sign=outward?-1:1
 strikeTime=max(0,strikeTime-dt)
 const held=!!key(' ')||Array.from(drillTouches.values()).includes('strike')
 const swing=held&&!strikeHeld&&!strikeTime&&!stun&&!turnTime
 strikeHeld=held
 if(swing){strikeTime=1.45;score.play('silk',.6,1.4)}
 sweep.visible=strikeTime>1.12
 sweep.position.copy(hero.position);sweep.rotation.y=angle+(outward?0:pi)+(strikeTime-1.28)*7
 companions.forEach((ally,j)=>{
  ally.visible=!outward&&rankCount<3-j
  ally.position.set((j?1:-1)*1.26,0,1.32).applyAxisAngle(V(0,1,0),angle).add(hero.position)
  ally.rotation.y=angle+pi;ally.userData.pace=(drive||side) ? .9 : 0
 })
 guardNear=false
 for(const g of captains)g.visible=i>=0&&i<=6&&!turnTime
 outrider.visible=(i===4||i===5)&&!turnTime
 if(!outrider.visible)gallop(0,false,clock,0,false)
 if(i<0||i>6||turnTime)return false
 const mid=rankRadius(i),lane=opening(i,angle,rings)
 const distance=sign*(drillRadius-mid)
 const across=(angle-lane.nearest)*mid
 if(commandRank!==i){commandRank=i;commit=stagger=0;offsetGuard=intercept=0}
 commit=max(0,commit-dt);stagger=max(0,stagger-dt)
 // Commit to the runner's shoulder. Reversing after the lunge exposes the other side.
 if(!commit&&distance<4.25&&abs(across)<mid*lane.half+1.35&&side){
  intercept=sign*side*(mid*lane.half+.65)
  commit=outward?.94:1.18
 }
 if(!commit)intercept=0
 if(swing&&distance<4.55&&abs(across-offsetGuard)<2.35){
  intercept=(across>offsetGuard?-1:1)*(mid*lane.half+.68)
  commit=1.24;stagger=.52;score.play('bronze',.45,.95)
 }
 const shift=T.MathUtils.clamp(intercept-offsetGuard,-dt*15,dt*15)
 offsetGuard+=shift
 for(let j=0;j<6;j++){
  const g=captains[j],a=lane.nearest+j*pi/3+(j?0:offsetGuard/mid)
  g.position.set(mid*sin(a),0,mid*cos(a))
  g.rotation.y=a+(outward?pi:0)
  g.rotation.z=j?0:commit*.19
 }
 if(outrider.visible){
  const lead=captains[0]
  lead.visible=false
  outrider.position.copy(lead.position)
  outrider.rotation.y=lead.rotation.y+pi+(commit?Math.sign(intercept)*sign*1.32:0)
  lancer.position.y=.726+gallop(abs(shift)+dt*1.8,!!commit,clock,dt,true)
 }
 guardNear=!stagger&&distance<4.55&&abs(across-offsetGuard)<1.18
 return distance<1.57&&distance>0&&guardNear
}

function loseShield(){
 stun=.78;shield--;points=max(0,points-75)
 score.play('drum',.62,.61);score.play('bronze',.43,.75)
}
function barrage(dt:number,runner:T.Vector3){
 if(turnTime){arrowZone.visible=false;fall=0;nextVolley=1.8;return}
 nextVolley-=dt
 if(nextVolley<=0){
  nextVolley=outward?3.6:5.3
  fall=outward?.92:1.18
  arrowZone.position.copy(runner);arrowZone.visible=true
  warning.visible=true;score.play('horn',.36,1.55)
 }
 if(!arrowZone.visible)return
 const old=fall
 fall-=dt
 rain.position.y=max(0,fall*18)
 warning.material.color.setHex(fall<.42?0xffdc66:0xff3214)
 if(old>0&&fall<=0){
  warning.visible=false;score.play('grit',.64,.7)
  if(!stun&&runner.distanceTo(arrowZone.position)<2.3)loseShield()
 }
 if(fall<-.63)arrowZone.visible=false
}
function drillFrame(dt:number){
 const pads=Array.from(drillTouches.values())
 const held=(a,b)=>Number(key(a)||key(b)||pads.includes(a))
 const side=held('d','arrowright')-held('a','arrowleft')
 const advance=held('w','arrowup')
 if(side||advance)running=true
 const runner=hero.position
 if(!running){runner.set(0,0,drillRadius);challenge(0,0,0)}
 if(!result&&running){
  seconds=max(0,seconds-dt)
  stun=max(0,stun-dt);turnTime=max(0,turnTime-dt)
  const sign=outward?-1:1
  const drive=stun||turnTime?0:advance
  const lateral=turnTime?0:side
  angle+=sign*lateral*dt*7.6/drillRadius
  drillRadius-=sign*drive*dt*10
  runner.set(drillRadius*sin(angle),0,drillRadius*cos(angle))
  stride=(drive||lateral) ? .91 : 0;phase+=dt*stride*16
  const blockedByGuard=challenge(dt,lateral,drive)
  if(blockedByGuard||threadGap(runner,rings,rankCount)){
   if(blockedByGuard){
    const r=rankRadius(commandRank)+sign*2.96
    runner.set(r*sin(angle),0,r*cos(angle))
   }
   drillRadius=Math.hypot(runner.x,runner.z)
   loseShield()
  }
  barrage(dt,runner)
  const count=ringsCleared(drillRadius,rankCount)
  if(count!==rankCount){
   rankCount=count;points+=outward?200:100
   score.play('drum',.44,1.2);score.play('horn',.14,outward?1.28:1)
  }
  if(!outward&&drillRadius<=5){
   outward=true;turnTime=2.2;score.silence()
  }
  if(outward&&!rankCount){
   points+=Math.ceil(seconds)*10+shield*100
   finishDrill('Escaped')
  }else if(!shield||!seconds)finishDrill(shield?'Time expired':'Surrounded')
 }
 runner.set(drillRadius*sin(angle),0,drillRadius*cos(angle))
 const facing=angle+(outward?pi*smoothstep01(turnTime/2.2):pi)
 hero.rotation.y=facing
 const forward=V(sin(facing),0,cos(facing))
 const eye=runner.clone().addScaledVector(forward,-4.2)
 eye.y=6.85+.23*stun*sin(71*clock)
 view(eye,runner.clone().addScaledVector(forward,1.85))
 if(result)return '<aside><h3>'+result+'</h3><p>'+points+' points · Session best '+best+'</p>'+button('Retry','retryDrill')+button('Pavilion','studyExit')+'</aside>'
 drillCue=turnTime?'Break out':stun?'Hit':fall>0?'Volley · Move!':guardNear?'Shield wall':rankCount===7&&!outward?'Reach the centre':outward?'Escape':'Find a breach'
 return '<div class="drill"><div class="tally"></div>'+button('Leave','studyExit')+
 '<div class="bearing"></div><div class="steer"><button data-run="a">←</button><button data-run="d">→</button></div><button data-run="strike">Strike</button><button data-run="w">'+(mobile()?'Advance':'W · Advance')+'</button></div>'
}
function drillHUD(){
 const tally=ui.querySelector('.tally')
 if(!tally)return
 const blade=ui.querySelector('[data-run="strike"]')
 blade.textContent=strikeTime?'Recovery':mobile()?'Strike':'Space · Strike'
 tally.textContent=(outward?'Out '+(7-rankCount):'In '+rankCount)+'/7 · '+Math.ceil(seconds)+'s · '+points+' pts · Best '+best
 ui.querySelector('.bearing').textContent='◆'.repeat(shield)+'  '+drillCue
}
function startPractice(){journey.returning=false;go(13,0,50);walk(0);practiceBrief()}
function practiceBrief(){
 talk('Invented training','This exercise imagines seven turning rings and a way back. Watch the flags and time your run.',
 ['Read the gaps',()=>talk('Seven moving gaps','Move sideways to meet an opening. Sprint through its leading half. If pushed back, release and try again.',
 ['Try alone',close],['Assisted practice',()=>{close();followGap=true}],['Study from above',()=>{close();high=true}])],['Try alone',close])
}
function crossCenter(){
 // At the heart, returning stays false until the player chooses a way out.
 // A reload before that choice re-enters this lesson through walk().
 found.add('Heart of the formation')
 talk('The answering drums fall silent','His allies were cut off. Abhimanyu never returned. In this practice you can try. The files quicken and the gaps narrow.',
 ['Find the way out',departCenter],['Look from above',()=>departCenter(true)])
}
function departCenter(above=false,follow=followGap){
 if(!journey.returning)yaw=Math.atan2(pos.x,pos.z)+pi
 journey.returning=true
 followGap=follow
 high=above
 close();nearby();save()
}
function resumeCrossing(){
 if(crossingStage==='question')return debrief()
 if(crossingStage==='promise'){
  frameExit()
  promiseTo(journey.promise)
 }
}
function frameExit(){
 yaw=Math.atan2(pos.x,pos.z);pitch=.2
 view(V(pos.x*1.12,4.4,pos.z*1.12),V(pos.x*.89,1.1,pos.z*.89))
}
function debrief(){
 crossingStage='question';followGap=false;journey.returning=false
 frameExit()
 found.add('The return crossing')
 const echo=journey.teaching==='balance'?'You found your footing after each missed opening. ':journey.teaching==='duty'?'You chose one step at a time without knowing the next opening. ':'You made it back. '
 talk('Beyond the shields',echo+'Abhimanyu was left alone. What will you do for the next rider?',
 ['Wait and guide them',()=>promiseTo('guide')],['Ride beside them',()=>promiseTo('ride')],['Practise again',startPractice])
}
function promiseTo(promise){
 crossingStage='promise'
 journey.promise=promise
 meetRider()
 view(V(pos.x+3.5*sin(yaw),2.47,pos.z+3.5*cos(yaw)),pos.clone().lerp(waiting.position,.56).add(V(0,1.48,0)))
 talk('The promise',promise==='ride'?'Stay to ride with them to the blue standard. Match their pace.':'Stay to guide them to the blue standard. Wait when they hesitate.',
 ['Return to Krishna',returnToKrishna],['Stay here',()=>{crossingStage='done';close();meetRider();nearby();save()}])
}
let showControls=false
function go(n=0,x=0,z=n===13?50:n?7:47,passage=null,previous=0,stage:CrossingStage='',resuming=false,roofSave=false,escortSave=undefined,breachTime=undefined){
 if(witnessing)traveller.userData.gesture=0
 witnessing=n===13&&(arguments.length===1||Number.isFinite(breachTime))
 if(witnessing)breachScene.reset(breachTime)
 escort=null
 releaseLook();stopReading()
 turns=[]
 bowOfferAt=lessonViewAt=-10
 closingLine=false;transfer=null;parkMare();leavingPool=false;resetMotion();followGap=false;crossingStage=stage
 if(n===13){
  repelled=false;flankUntil=0
  if(witnessing)journey.returning=false
 }
 cleared=n===13?ringsCleared(Math.hypot(x,z),previous):0
 showControls=false
 west.inside=false
 marketTurn=null;score.leave()
 if(day!==n)bloomStart=-1
 prev=performance.now()
 const arrival=moments[n]
 if(arrival&&arguments.length<2){
  const {angle,range}=arrival
  x=range*sin(angle)-1.18*cos(angle)
  z=range*cos(angle)+1.18*sin(angle)
 }
 if(mode!=='play')hush()
 framing=null;dock();stargazing=aligning=false;lift=0;day=n;practice.reset();charge=0;shot=9;hit=false
 onRoof=!day&&roofSave&&aboard(x,z)
 if(!day&&Math.abs(x-8.5)<2.24&&Math.abs(z+19.6)<5.92&&(!solved||Math.abs(x-8.65)>.935)){x=8.65;z=-12.2}
 if(!day)for(const [X,Z,w,d] of displays)if(abs(x-X)<w&&abs(z-Z)<d){x=X;z=Z+d+.76}
 if(!day&&!onRoof&&x>5.6&&x<21.43&&abs(z-32.6)<2.65&&!onStair(x,z)){x=5.5;z=32.6}
 // A save from the old shared edge can now lie inside two counters.
 if(!day&&!onRoof&&stallBounds.some(([a,b,w,d])=>abs(x-a)<w&&abs(z-b)<d))x=Math.sign(x)*4.58
 if(!day&&marketWalls.some(([a,b,w,d])=>abs(x-a)<w&&abs(z-b)<d))x=5.34
 // Recover saves made inside the pedestal or on the old throne row.
 if(!day)for(const [X,Z,w,d] of [dais,seats]){
  if(abs(x-X)<w&&abs(z-Z)<d)z=Z+d+.08
 }
 // Older saves could place the traveller inside a guardian or door relief.
 if(!day&&gateWalls.some(([X,Z,w,d])=>abs(x-X)<w&&abs(z-Z)<d))z=47.85
 if(!day&&!onRoof)for(const [X,Z,r] of gardenTrunks)if(Math.hypot(x-X,z-Z)<r)x=X-.8
 if(!day&&z>51.9&&(abs(x)>6.65||z>southEdge))z=51.85
 if(!day&&yardWalls.some(rect=>rect!==horseBounds&&abs(x-rect[0])<rect[2]&&abs(z-rect[1])<rect[3])){x=yardEntry.x;z=yardEntry.z}
 pos.set(x,ground(x,z),z);mode='play';elapsed=0;panel='';riding=high=aim=first=false;pitch=n===19?.073:.13;yaw=0;vy=0;hidden=false;until=0
 beaconTime=-100
 for(const g of walkers){g.userData.walkTime=clock;g.userData.previousX=undefined}
 riverLine=x>30
 if(resuming&&!day&&journey.river!==undefined&&x>=20&&x<=45){
  friend.position.set(journey.river,ground(journey.river,riverZ(journey.river)),riverZ(journey.river))
  yaw=-pi/2
 }else{
  journey.river=undefined
  friend.position.set(26,.9,8)
 }
 if(!day&&x===yardEntry.x&&z===yardEntry.z){yaw=C.aspect<.8?.91:1.08;pitch=.15}
 if(!day&&onStair(x,z)){yaw=x<16?-pi/2:.54;pitch=x<16?.13:.058}
 if(!day&&passage){west.inside=true;pos.set(passage[0],1.5,passage[1]);yaw=pi/2}
 if(onRoof){pos.y=roofHeight(z);pitch=.36}
 else if(!day&&dist(axis,10.6)<.48)yaw=.9
 if(journey.homecoming){
  if(day||dist(3,-18)>3.6)journey.homecoming=false
  else yaw=Math.atan2(pos.x-3,pos.z+18)
 }
 if(day===13&&crossingStage==='done')meetRider(escortSave)
 else if(day===13)yaw=Math.atan2(x,z)+(journey.returning?pi:0)
 if(arrival){yaw=arrival.angle;pitch=arrival.pitch}
 if(!day&&x>=36&&abs(z-4)<13){yaw=-pi/2+(x<48?.081:0);pitch=x<48?.187:.12}
 nearby()
 save()
}
let closingLine=false
function sunrise(){
 dispatchState.peace=true
 cityHour=0;dawn=clock;go(0,21.18,8)
 const ending=journey.promise||'direct'
 closingLine=!free&&journey.sunrise!==ending
 if(closingLine){journey.sunrise=ending;save()}
}
let returnClock=0
function sequence(s){
 releaseLook()
 transfer=null;parkMare();resetMotion();if(panel==='talk'){close();if(day===1)save()}
 west.inside=false
 marketTurn=null
 prev=performance.now()
 if(mode==='tour')clock=returnClock
 if(s==='vision'){searchRanks.reset();flightDirection=0;visionTime=0}
 if(s==='tour'){returnClock=clock;track('game_start',{mode:'tour'})}
 ride(0,false,clock,0,false);riding=false;stride=0;phase=0;traveller.userData.gesture=0
 dock();hush();score.resetTour(mode==='tour');practice.reset();charge=0;stargazing=aligning=false;mode=s;shot=9;elapsed=0;panel='';paused=false;hidden=false;aim=false;if(s==='conch')conch()}
function button(label,action=label){return '<button data-a="'+action+'">'+label+'</button>'}
function menu(title,body){return '<aside>✧<h3>'+title+'</h3>'+body+button('Back')+'</aside>'}
const shortLandscape=matchMedia('(orientation:landscape) and (max-height:560px)')
const title='<h1>Indraprastha</h1><h2>Mahabharata · Before the Conch</h2>'
function timeControl(){
 if(day&&mode!=='intro')return ''
 return '<label>Time of day<select data-k="day">'+['Dawn','Day','Sunset','Night'].map((title,i)=>'<option value="'+i+'" '+(i===cityHour?'selected':'')+'>'+title+'</option>').join('')+'</select></label>'
}
function slider(name,key,value,lo=0,hi=1){return '<label>'+name+'<input data-k="'+key+'" type=range min="'+lo+'" max="'+hi+'" step=".01" value="'+value+'"></label>'}
const confirmingStart=()=>panel==='Begin Journey'||panel==='Free Exploration'
function startJourney(choice){
 lead=0;setTrack(null);dispatchState=restoreDispatch()
 free=choice==='Free Exploration'
 if(free)dispatchState=restoreDispatch({stage:'delivered',peace:true})
 track('game_start',{mode:free?'exploration':'journey'})
 visited.clear();found.clear();flower=0;lit=solved=false
 journey={step:free?6:0};go();showControls=true;if(!free)courier()
}
let soundReturn=''
function soundStatus(){
 const state=score.status()
 if(panel!=='Sound check')return 'Sound check · '+state
 if(state==='Muted')return 'Both muted. Raise a level to test.'
 if(state==='Music muted')return 'Music muted. Raise Music to test the pluck.'
 if(state==='Effects muted')return 'Effects muted. Raise Effects to test the drum.'
 if(state==='Off')return 'Choose a preview to start audio.'
 if(state==='Ready')return 'Audio engine running. Choose a preview.'
 return state+' · Tap a preview to try again.'
}
function previewButtons(){
 if(panel!=='Sound check')return
 ui.querySelector<HTMLButtonElement>('[data-a="Pluck"]').disabled=!music
 ui.querySelector<HTMLButtonElement>('[data-a="Drum"]').disabled=!sound
}
let beforePhoto=null
function drawPanel(){
 followTravel=null
 releaseLook()
 if(panel==='talk')return
 if(panel==='photo'&&!beforePhoto){
  beforePhoto={yaw,pitch,cityHour}
  cameraTools.focus=Math.max(.5,Math.min(240,C.position.distanceTo(pos.clone().add(V(0,1.5,0)))||3.65))
  if(first||aim)cameraTools.focus=3
  yaw=C.rotation.y;pitch=-C.rotation.x
 }
 const soundCheck=button(soundStatus(),'Sound check')
 let body=''
 if(panel==='memory')body='<section class="memory"><p>'+moments[day].line+'</p>'+button('Return','Back')+'</section>'
 if(panel==='menu'){
  const saved=readJourney()
  const warning=sessionOnly?sessionNotice:saved===null?'Your save cannot be read. Starting anew will ask before replacing it.':''
  body=menu('Indraprastha',(warning?'<p>'+warning+'</p>':'')+
   (saved?button('Continue','Continue Journey'):'')+button('Explore the city','Free Exploration')+button('Settings')+soundCheck)
 }
 if(confirmingStart())body='<aside role="alertdialog" aria-labelledby="startTitle" aria-describedby="startWarning">✧<h3 id="startTitle">'+panel+'?</h3><p id="startWarning">Starting '+(panel==='Begin Journey'?'a new guided journey':'free exploration')+' will replace your saved journey progress and journal.</p>'+button('Cancel')+button('Replace save and start')+'</aside>'
 if(panel==='pause'&&!trial)body=menu('Journey paused',button('Save &amp; quit','Main menu')+(!free&&!day?button('Journey guide'):'')+soundCheck+(mobile()?'<p>Drag to look around. Push the stick to its edge to run.</p>':'<p>Click the world for mouse look · Esc releases and pauses<br>Arrow keys look around · Drag also works<br>WASD to move · Shift to run · Space to jump · E to interact · F to ride<br>V view · M map · J journal'+(day?' · T timeline':'')+'<br>P photo · H hide · Esc pause</p>')+['Map','Journal',...(day?['Timeline']:[]),'photo','Settings','Reset position'].map(x=>button(x==='photo'?'Photo mode':x,x)).join(''))
 if(panel==='pause'&&trial)body='<aside><h3>Mounted archery</h3><p>Imagined exercise · Hit two different targets.<br>Hold to draw. Release when the ring turns green.</p>'+button('Resume','Back')+button('Leave range')+button('Save &amp; quit','Main menu')+'</aside>'
 if(panel==='Settings')body=menu(panel,soundCheck+timeControl()+'<label>Follow turns<select data-k="follow"><option value="1" '+(followTurns?'selected':'')+'>On</option><option value="0" '+(!followTurns?'selected':'')+'>Off</option></select></label>'+slider('Music','music',music)+slider('Effects','sound',sound)+['Low','Medium','High','Ultra'].map((x,i)=>button((i===quality?'✧ ':'')+x,x)).join(''))
 if(panel==='Sound check')body='<aside class="soundCheck"><h3>Sound check</h3><div role="status">'+soundStatus()+'</div>'+
  '<div>'+slider('Music','music',music)+button('Play pluck','Pluck')+'</div><div>'+slider('Effects','sound',sound)+button('Play drum','Drum')+'</div><p>No sound? Check media volume, Silent Mode and Bluetooth output.</p>'+button('Back')+'</aside>'
 if(panel==='pavilion')body=menu('Pavilion','<p>Feint past shields or strike up close. Dodge red circles. Three hits or 60 seconds end the drill. Hold '+(mobile()?'the arrows':'A / D')+' to steer and '+(mobile()?'Advance':'W')+' to run.</p>'+button('Chakravyuha practice','studyRanks')+button('Vishwaroop','studyStars'))
 if(panel==='Journal')body=journal(found,lore,dispatchState.stage)
 if(panel==='Map'){
  body=atlas(landmarks,visited,free,pos,yaw,day,storyGoal(),day||free?undefined:riderMarker(),tracked)
 }
 if(panel==='Timeline'){
  const stops=Object.keys(days).map((n,i)=>
   '<button style="--x:'+(50+33*sin(i*pi/3))+'%;--y:'+(50-34*cos(i*pi/3))+'%" data-a="day'+n+'">'+(n==='19'?'':n+' · ')+days[n]+'</button>')
  body='<aside class="timeline">✧<h3>The eighteen days</h3><div class="wheel">'+stops.join('')+'</div><div class="exits">'+button('Return to city')+button('Back')+'</div></aside>'
 }
 if(panel==='photo'){
  const tools=cameraTools.supported?
   '<label>Focus <output>'+cameraTools.focus.toFixed(1)+' m</output><input data-k="focus" type="range" min="-1" max="8" step=".01" value="'+Math.log2(cameraTools.focus)+'"></label>'+
   slider('Blur','blur',cameraTools.blur):''
  body='<aside class="cameraTools">'+slider('Flight','speed',speed,1,55)+slider('Lens','lens',C.fov,24,95)+timeControl()+tools+
   '<div>'+button(freeze?'Resume time':'Freeze time','Freeze')+button(bars?'Remove bars':'Letterbox','Letterbox')+'</div>'+
   button('Capture PNG','Capture')+'<small>Q / E descend / rise · H hide<br>C capture · P exit</small></aside>'
 }
 ui.innerHTML=body
 previewButtons()
 if(confirmingStart()||panel==='Sound check')ui.querySelector('button:not(:disabled)').focus()
}
ui.oninput=e=>{let v=+e.target.value;switch(e.target.dataset.k){case'follow':followTurns=!!v;try{localStorage.conchFollowTurns=String(v)}catch{}break;case'focus':cameraTools.focus=2**v;e.target.previousElementSibling.textContent=cameraTools.focus.toFixed(1)+' m';break;case'blur':cameraTools.blur=v;break;case'day':cityHour=v;break;case'music':music=v;score.levels(music,sound);previewButtons();break;case'sound':sound=v;score.levels(music,sound);previewButtons();break;case'speed':speed=v;break;case'lens':C.fov=v;C.updateProjectionMatrix()}}
function close(){stopReading();score.stopTest();if(beforePhoto){yaw=beforePhoto.yaw;pitch=beforePhoto.pitch;cityHour=beforePhoto.cityHour;beforePhoto=null}last="";if(panel==='photo'){cameraTools.dispose();freeze=bars=false;C.fov=C.aspect<.8?72:58;C.updateProjectionMatrix()}panel='';hidden=false;ui.innerHTML=''}
ui.onclick=e=>{
 let a=e.target.closest('[data-a]')?.dataset.a;if(!a)return
 if(mode==='vision'&&!paused)startAudio()
 if(a==='studyRanks'||a==='studyStars'){enterStudy(a==='studyStars');return}
 if(a==='studyExit'){leaveStudy();return}
 if(a==='retryDrill'){restartDrill();return}
 if(a==='centreSky'){centreSky();return}
 if(a==='forwardSky'&&studyVision){if(!paused)flightDirection=5;return}
 if(a==='recede'&&studyVision){if(!paused)flightDirection=-5;return}
 if(a==='recede'){if(!paused){flightDirection=-1}return}
 if(a==='seek-1'||a==='seek1'){if(!paused)searchRanks.head(a==='seek1'?1:-1);return}
 if(a==='fly'){if(!paused)flightDirection=flightDirection?0:1;return}
 if(a==='turnBack'){if(studyVision&&!paused){leaveStudy();return}if(!paused){elapsed=96;flightDirection=0}return}
 if(a==='lowerBow'){press('e');return}
 if(a==='holdVision'||a==='exitVision'){press(a==='holdVision'?' ':'escape');return}
 if(panel==='talk'&&a!=='Main menu'){
  if(a!=='Read')stopReading()
  if(a==='Leave')leaveTalk()
  else if(a.startsWith('reply'))replies[+a.slice(5)]?.()
  return
 }
 if(a==='Journey guide'){setTrack(null);save();guideMenu();return}
 if(a==='Lane'&&inYard()){laneMode(true);return}
 if(a==='Leave range'){close();laneMode(false);return}
 if(a==='Pause'){press('escape');return}
 if(a==='Warn'){carryWord();return}
 if(a==='Help'){helpChild();return}
 if(a==='Escort'){guideRider();return}
 if(a==='Leave escort'){riderChoices();return}
 if(a==='Aerial'){high=true;nearby();return}
 if(a==='Gap'){followGap=!followGap;return}
 if(a==='Leave treasury'){onward(6);return}
 if(a==='Face'){if(tracked===null&&atArjuna())press('f');else faceRoute();return}
 if(a==='Sound check'){
  if(panel!=='Sound check')soundReturn=panel
  score.openCheck();panel='Sound check';drawPanel();return
 }
 if(panel==='Sound check'&&(a==='Pluck'||a==='Drum')){score.test(a==='Pluck'?'music':'effects');return}
 if(panel==='Sound check'){score.stopTest();panel=soundReturn;drawPanel();ui.querySelector('[data-a="Sound check"]')?.focus();return}
 startAudio()
 if(a==='Main menu'){if(trial)laneMode(false);stopReading();save()}
 if(a==='Enter Indraprastha'&&readJourney()===undefined)startJourney('Free Exploration')
 else if(a==='Enter Indraprastha'||a==='Main menu')panel='menu'
 else if(a==='Back'){if(panel==='Settings')panel=mode==='intro'?'menu':'pause';else close()}
 else if(a==='Begin Journey'||a==='Free Exploration'){
  if(readJourney()!==undefined)panel=a
  else startJourney(a)
 }
 else if(a==='Cancel'&&confirmingStart())panel='menu'
 else if(a==='Replace save and start'&&confirmingStart())startJourney(panel)
 else if(a==='Continue Journey'){
  const s=readJourney()
  if(!s){drawPanel();return}
  track('game_resume',{mode:s.free?'exploration':'journey'})
  setTrack(Number.isInteger(s.tracked)&&landmarks[s.tracked]?s.tracked:null)
  lead=0;poolVisit=s.poolVisit===true&&tracked===null&&!s.day
  dispatchState=restoreDispatch(s.dispatch);journey=restoreJourney(s.journey);found=new Set(s.found);visited=new Set(s.visited)
  flower=s.flower||0;lit=!!s.lit;solved=s.solved===true;free=s.free
  if(journey.step===5&&solved&&found.has('Treasury'))journey.step=6
  // A mounted pre-range save may be inside the mare's clearance margin.
  const inScreen=!s.day&&s.mounted&&abs(s.x+16.45)<2&&abs(s.z-25.98)<8.15
  // The first direct escorts used an unfinished crossing and no origin flag.
  const direct=s.day===13&&s.crossingStage==='done'&&!s.finished&&s.escort
  go(s.day,inScreen?yardEntry.x:s.x,inScreen?yardEntry.z:s.z,s.passage,s.cleared,savedCrossing(s),true,s.roof===true&&!s.mounted,direct?{...s.escort,fromBreach:true}:s.escort,s.breachTime)
  if(day===1&&s.chariot&&dist(0,0)<9)resumeChariot(s.chariot)
  else if(witnessing&&typeof s.briefReturn==='string'&&!breachScene.state.time)witnessBrief(s.briefReturn)
  else if(witnessing&&s.breachMemory===true&&breachScene.state.time>=9.8)rememberBreach()
  else if(crossingStage==='question'||crossingStage==='promise'){
   walk(0)
   resumeCrossing()
  }
  if(!day){
   const m=s.mare
   if(Array.isArray(m)&&m.length===3&&m.every(Number.isFinite)&&abs(m[0])<=52&&abs(m[1])<80)parkMare(m[0],m[1],m[2])
   // Older saves lack the departure flag. Only infer it at the winning shot,
   // never on a map visit or when the player explicitly returned to the bow.
   const wonHere=s.leavingPool===undefined&&journey.step===4&&journey.shot&&
    found.has('Golden fish')&&pos.x===-29&&pos.z===17
   leavingPool=!free&&!poolVisit&&!s.mounted&&dist(-29,17)<4&&(s.leavingPool===true||wonHere)
   const guided=storyGoal()&&!poolVisit&&(leavingPool||!action)&&dist(axis,10.6)>=.48&&
    !(pos.x>=36&&abs(pos.z-4)<13)&&!(pos.x===yardEntry.x&&pos.z===yardEntry.z)
   if(s.mounted&&!west.inside){riding=true;horseYaw=yaw=stableHorse.rotation.y}
   // Replan after restoring the mare, which can block the footpath.
   else if((tracked!==null||guided)&&canSteer()&&!west.inside&&!onRoof&&!onStair(pos.x,pos.z)&&
    !journey.homecoming&&journey.river===undefined&&(s.journey||!canJoinCourier()))faceRoute()
   nearby();save()
   if(!s.journey&&canJoinCourier()){walk(0);offerCourier()}
  }
 }
 else if(a==='Cinematic Tour')sequence('tour')
 else if(a==='Reset position'){if(day===13&&!witnessing)startPractice();else go(day)}
 else if(a==='Return to city')returnToCity()
 else if(a.startsWith('day')){
  if(+a.slice(3)===13)startWitness()
  else go(+a.slice(3))
 }
 else if(a==='untrack'||/^track[0-7]$/.test(a)){
  setTrack(a==='untrack'?null:+a.slice(5))
  close();until=0;save()
  if(tracked!==null&&!day&&!west.inside&&!afloat&&!aim&&!aligning)faceRoute()
  return
 }
 else if(/^map[0-7]$/.test(a)){
  const i=+a.slice(3),[name]=landmarks[i]
  if(free||visited.has(name)||storyGoal()?.place===i){
   const dest=tripEnd(i)
   setTrack(null);go(0,dest.x,dest.z)
   if(i===3||i===0||i===2)yaw=-pi/2
   if(i===1&&dispatchState.stage!=='waiting'||i===6)yaw=pi/2
   if(i===4||i===7)yaw=0
   nearby()
   arrive(i)
  }
 }
 else if(a==='Freeze')freeze=!freeze
 else if(a==='Letterbox'){bars=!bars;cameraTools.render(S,C,bars)}
 else if(a==='Capture'){cameraTools.capture();return}
 else if(['Low','Medium','High','Ultra'].includes(a)){quality=['Low','Medium','High','Ultra'].indexOf(a);cityDetail(quality===0);renderScale=1;resize()}
 else panel=a
 drawPanel()
}
const dist=(x,z)=>Math.hypot(pos.x-x,pos.z-z)
let leavingPool=false,action,prompt='',aligning=false,stargazing=false
const aligned=()=>C.getWorldDirection(V()).dot(reflection.clone().sub(alignPoint).normalize())>.9994
// An interrupted climb resumes at the last solid footing. Crossing the gap
// uses the same step integration, jump velocity and gravity as the street.
let onRoof=false,climb=null
const roofHeight=(z:number)=>roofGap(z)?net:deck
const grip=traveller.userData.climbing=new T.Vector2()
// Look down through the opening when a lip would hide the traveller.
function netView(){
 const blend=smoothstep01((deck+.12-pos.y)/1.23)
 if(!blend)return
 C.position.lerp(V(pos.x,pos.y+5.14,(nearLip+farLip)/2),blend)
 C.rotation.set(T.MathUtils.lerp(C.rotation.x,-pi/2,blend),yaw,0,'YXZ')
}
function climbRoof(kind:'up'|'back'|'retry'|'street'){
 if(climb||vy!==0)return
 const retry=kind==='retry',street=kind==='street',up=kind==='up'||retry
 const out=street?12.56:retry?23.32:30.94
 const end=street?V(axis,0,10.6):up?V(axis,deck,retry?27.15:29.16):V(axis,7,32.52)
 const lower=street?0:retry?net:7
 const from=pos.clone()
 const start=V(axis,from.y,out),finish=V(axis,end.y,out)
 const approach=max(.37,start.distanceTo(from)/3.6)
 const pull=(deck-lower)/2.58+.2,exit=max(.39,finish.distanceTo(end)/3.6)
 climb={kind,from,start,finish,end,age:0,approach,pull,exit,heading:yaw}
 until=0;signalAt=-10;framing=followTravel=null;keys.clear();vy=0
 if(kind==='up')setTrack(null)
 action=null;prompt=''
 score.play('silk',.19,.82)
}
function climbFrame(dt:number){
 const a=climb
 a.age+=dt
 const u=smoothstep01(a.age/a.approach),v=T.MathUtils.clamp((a.age-a.approach)/a.pull,0,1)
 const w=smoothstep01((a.age-a.approach-a.pull)/a.exit)
 const reverse=a.kind==='street'||a.kind==='retry'
 const gripWeight=smoothstep01((u-.37)/.63)*(1-smoothstep01(w*2.5))
 const old=pos.y
 pos.lerpVectors(a.from,a.start,u).lerp(a.finish,v).lerp(a.end,w)
 const progress=abs(pos.y-a.start.y)
 if(Math.floor(progress/.62)!==Math.floor(abs(old-a.start.y)/.62))score.play('grit',.24,1.22)
 grip.set(gripWeight,(pos.y-a.start.y)*pi/.31)
 stride=1-gripWeight;phase+=dt*9
 flight.set(0,0,0,0)
 hero.position.copy(pos)
 hero.rotation.y=a.kind==='street'?(pi+.9)*smoothstep01(w*2):reverse?0:pi
 yaw=a.heading+Math.atan2(-sin(a.heading),cos(a.heading))*u
 pitch=.33
 const street=a.kind==='street',retry=a.kind==='retry'
 C.position.copy(pos).add(V(street?2.1:-1.18,retry?4.35:2.64,street?-3.46:3.46))
 C.lookAt(axis,pos.y+1.05,pos.z)
 if(retry)netView()
 if(w===1){
  onRoof=a.end.y===deck
  climb=null;grip.set(0,0);stride=0;pace=0
  yaw=a.kind==='back'?pi/2:a.kind==='street'?.9:0;pitch=onRoof?.36:.16
  nearby();save()
 }
}
function roofStep(x:number,z:number){
 if(!aboard(x,z)||Math.hypot(x-16.25,z-15.38)<.66)return false
 if(pos.y<deck-.012&&roofGap(pos.z))return z>=min(pos.z,farLip+.29)&&z<=max(pos.z,nearLip-.29)
 return true
}
const roofMark='The palace bearing',starMark='Celestial observatory'
const dialEye=V(16.25,deck+1.24,15.38)
const spire=V(0,34,-24).sub(dialEye).normalize()
const astronomer=court.get('Sahadeva').role,study=astronomer.position.clone()
const wand=group(city)
root=wand
put('c',0,.5,0,.017,1,.017,gold)
put('o',0,1,0,.038,.036,.038,0xffffaa)
root=city
function readDial(){
 found.add('The rooftop sundial')
 aligning=true;pitch=-.33;yaw=.15;until=0
 save()
}
function joinChart(){
 pos.set(sight.x,1.5,sight.z);stargazing=aligning=true;pitch=0;yaw=0;vy=0;until=0
 if(found.has(roofMark)){
  found.add('Sahadeva')
  say(found.has(starMark)?'Sahadeva · “There. The light you carried to the roofs.”':'Sahadeva · “Follow my hand. Mark this light on your dial.”',3,'chart')
  save()
 }
}
function starLesson(dt){
 const set=mode==='play'&&found.has(roofMark)
 const aiming=onRoof&&aligning&&!set
 dial.sight.rotation.y=aiming?yaw:set?Math.atan2(-spire.x,-spire.z):0
 dial.tube.rotation.x=aiming?-pitch:set?Math.asin(spire.y):.18
 dial.stars.visible=set&&found.has(starMark)
 const p=astronomer.position
 if(set)p.set(14.98,1.5,-27.36)
 else p.copy(study)
 const point=set&&dist(13.5,-26)<4.9&&(stargazing||speakingPrompt==='chart'&&clock<until)
 const pose=astronomer.userData
 pose.gift=point?T.MathUtils.damp(pose.gift||0,1,6,dt):0
 wand.visible=point&&pose.gift>.75
 if(!point)return
 astronomer.rotation.y=-2.48
 pose.regard.set(.09,-.24,0)
 const hand=astronomer.localToWorld(V(.31,1.44,.426))
 const tip=V(13.98,3.82,-28.44)
 tip.y-=.63*(1-pose.gift)
 wand.position.copy(hand)
 wand.scale.y=tip.distanceTo(hand)
 wand.quaternion.setFromUnitVectors(V(0,1,0),tip.sub(hand).normalize())
}
function nearby(){
 action=null;prompt=''
 function offer(s,f){prompt='E  ·  '+s;action=f}
 if(onRoof&&aligning){
  if(found.has(roofMark)){
   offer('Leave the dial',()=>{aligning=false;pitch=.36;yaw=0})
   return
  }
  const centered=C.getWorldDirection(V()).dot(spire)>.998
  if(centered)offer('Set the sight',()=>{
   found.add(roofMark);aligning=false;pitch=.36;yaw=0
   say(found.has(starMark)?'Your star lights the dial. Meet Sahadeva at the chart.':'Find Sahadeva at the star chart in the east hall.',5,'dial')
   save()
  })
  else prompt='Drag or use arrows · Frame the tallest gold spire · Esc to leave'
  return
 }
 if(stargazing){
  const centered=C.getWorldDirection(V()).dot(beacon)>.9966
  if(!centered){prompt='Drag or use arrows · Frame the brightest star · Esc to leave';return}
  until=0
  offer('Record the star',()=>{
   stargazing=aligning=false;pitch=.13;yaw=0
   found.add(starMark)
   say(found.has(roofMark)?'Sahadeva · “The star you marked now shines on the roof.”':'Try the sight above the bazaar. Climb beside the watch gong.',5,'chart');save()
  })
  return
 }
 if(climb)return
 if(onRoof){
  if(vy!==0)return
  if(roofGap(pos.z))offer('Climb back',()=>climbRoof('retry'))
  else if(pos.z>28.32)offer('Back to terrace',()=>climbRoof('back'))
  else if(pos.z<14.9){if(speakingPrompt==='dial')until=0;offer('Down the ladder',()=>climbRoof('street'))}
  else if(pos.z<17.9&&!found.has(roofMark))offer(found.has('The rooftop sundial')?'Sight the spire':'Read the sundial',readDial)
  else if(pos.z<17.9&&found.has(starMark))offer('Inspect the star',()=>{aligning=true;pitch=1.25;yaw=0;until=0})
  return
 }
 if(!day&&!riding&&onStair(pos.x,pos.z)&&pos.x>16.3){
  if(speakingPrompt==='arrival')until=0
  if(pos.x<18.19&&pos.z<33.14&&vy===0){offer('Climb to roofs',()=>climbRoof('up'));return}
  offer('Sound the watch gong',()=>{
   if(speakingPrompt==='watch'&&clock<until)return
   watchRelay.signal(clock);signalAt=clock
   score.play('bronze',.64,.53)
   score.play('horn',.32,1,.77,false,.82)
   score.play('horn',.24,.78,-.66,false,2.12)
   score.play('drum',.36,.68,-.3,false,3.46)
   found.add('The watch fires')
   say('The watch answers across the city.',4,'watch')
   save()
  })
  return
 }
 if(afloat){offer('Return to the steps  ·  W/S row  ·  A/D steer',()=>go(0,50.7,4));return}
 if(!day&&dist(51,4)<3.4&&!riding&&!(flower===1&&pos.z>6&&dist(50.4,7.26)<2.8))offer('Row on the Yamuna',()=>{
  if(!found.has(lampStory))say(mobile()?'Row close to the three pink lotuses.':'Row close to the three pink lotuses · W/S row · A/D steer',3)
  track('boat_board')
  afloat=true;vy=0;first=false;yaw=heading;pitch=.244;pos.copy(boats[0].position);save()
 })
 if(day){
 if(day===1&&dist(0,0)<9)offer(journey.promise?'Speak with Krishna':'See through Arjuna’s eyes',journey.promise?chariotLesson:()=>sequence('vision'))
 if(day===13){
  if(witnessing){
   if(high)offer('Descend',()=>high=false)
   else if(breachScene.state.time>=9.8)offer('Beyond the breach',witnessEnd)
   else if(breachScene.state.time===3.3)offer('Signal the Pandavas',()=>{breachScene.signal();save();nearby()})
   else if(!breachScene.state.time)offer('The Pandavas’ promise',witnessBrief)
   else offer('Rise above the formation',()=>high=true)
  }
  else if(crossingStage==='question'||crossingStage==='promise')offer('Continue the conversation',resumeCrossing)
  else if(!high&&escort?.state.fromBreach){
   if(escort.state.arrived)offer('Speak to the rider',riderChoices)
   else offer(pos.distanceTo(escort.end)<4&&!escort.blocked?'Face the rider':'Face the blue flag',guideRider)
  }
  else if(!high&&crossingStage==='done')offer('Return to Krishna',returnToKrishna)
  else if(!high&&journey.returning&&dist(0,0)<7&&!followGap)offer('Review the way out',crossCenter)
  else offer(high?'Descend':'Rise above the formation',()=>high=!high)
 }
 if(day===19)offer('Equip '+weapons[(weapon+1)%4],()=>weapon=(weapon+1)%4)
 if(moments[day]&&dist(0,0)<8)offer('Reflect',reflect)
 return}
 for(let [n,x,z] of landmarks)if(dist(x,z)<9&&!visited.has(n)){visited.add(n);save()}
 if(bowOfferAt>=0&&(riding||dist(-25,16)>3.65))bowOfferAt=-10
 if(riding)return
 if(journey.river!==undefined){
  if(!journey.ferry&&dist(42.55,7.44)<1.65){
   if(speakingPrompt==='river')until=0
   offer('Light ferry lamp',lightFerry)
  }
  else offer('Leave walk',leaveRiver)
  return
 }
 if(journey.homecoming){
  if(dist(3,-18)>3.6){journey.homecoming=false;save()}
  else{offer('Tell Draupadi',reportHome);return}
 }
 if(tracked===null&&atFamily()){offer('Help the girl',helpChild);return}
 if(dispatchState.stage==='warn'&&dist(0,-2)<5){offer('Warn the guards',warnWatch);return}
 if(lookingBack||dispatchState.stage==='warned'&&dispatchState.age<4&&speakingPrompt==='watchHorn'&&clock<until&&dist(0,-2)<5){
  offer(lookingBack?'Return to watch':'Look back',lookBack);return
 }
 if(!nearHorse()&&dist(homeHitch.x,homeHitch.z)<3.25&&hitch.distanceTo(homeHitch)>3.25){
  offer('Call the mare back',()=>{parkMare();nearby();save()});return
 }
 if(care)return
 if(!aim&&!aligning&&!west.inside&&hitch.distanceTo(homeHitch)<.1&&pos.x> -21.59&&dist(-21.54,26.74)<3.55){
  if(!free&&journey.step===0){offer('Greet the mare',stableLesson);return}
  if(!journey.tended){offer('Offer fodder',feedMare);return}
 }
 if(!free&&!aligning&&!aim&&!west.inside){
  if(journey.step===1&&nearHorse())return
  if(journey.step===2&&dist(-25,16)<3.8&&dist(-29,17)>2.8){offer('Speak with Arjuna',archeryLesson);return}
  if(journey.step===4&&dist(3,-18)<3.6){offer('Answer Draupadi',queenLesson);return}
 }
 if(west.inside){
  if(pos.x< -26.1)offer('Touch the sun wheel',()=>{
   found.add('Hall of Mirrors')
   const view=first
   go(0,-12.59,-15.04);first=view;yaw=view?.34:0;dawn=clock-.45;say('A hundred pillars, a single step. The Chakra awaits.',2.4)
  })
  else if(pos.x> -10.7&&sin(yaw)<.6||pos.x> -8.25)offer('Leave the glass',()=>go(0,-8,-17.5))
  return
 }
 if(dist(-8,-17.5)<2.26&&pos.x> -9.77){
  if(west.centered(pos,yaw,pitch))offer('Enter the mirrored hall',()=>{
   west.inside=true;framing=null;yaw=pi/2;pitch=.082;pos.set(-9,1.5,-17.5);vy=0
   dawn=clock-1.09;say('Walk towards the sun wheel.',2.1);save()
  })
  else offer('Face west from the sun inlay',()=>{
   pos.set(-8,1.5,-17.5);vy=0;yaw=pi/2;pitch=.08;framing=null;until=0;score.play('chime',.18,1.28)
  })
  return
 }
 if(dist(-7.78,24)<4.15&&pos.x> -9.25){
  if(marketTurn)prompt='Bamboo flute  ·  Hand drum'
  else if(score.playing())prompt=score.cue()
  else offer(score.cue(),joinRecital)
  return
 }
 if(!flower&&dist(6.93,11.22)<3.18&&pos.x<7.4){
  offer('Receive marigolds',receiveFlowers)
  return
 }
 if(flower===1&&dist(50.4,7.26)<2.8&&!action){
  offer('Float the garland',()=>{
   flower=2;flowers.release(clock);say('The Yamuna carries your flowers downstream.',4)
   score.play('splash',.26,1.36);save()
  })
  return
 }
 let closest=3.1
 if(dist(friend.position.x,friend.position.z)<(lit?5.3:3.25)&&pos.x<30&&tracked===null){
  if(speakingPrompt==='arrival'&&pos.x>22.65)until=0
  offer('Walk with Krishna',joinRiver);return
 }
 for(let [n,line,x,z] of lore){
  if(n==='Krishna'||n==='Sahadeva'&&found.has(roofMark))continue
  // Measure the lectern from its near edge. A speaker behind the reader
  // must not claim the interaction when the manuscript is in front.
  const d=n==='Manuscripts'?Math.hypot(max(0,abs(pos.x-x)-.71),max(0,abs(pos.z-z)-.38)):dist(x,z)
  if(d>=closest||n==='Treasury'&&!solved)continue
  const speaker=court.get(n)
  const ahead=(pos.x-x)*sin(yaw)+(pos.z-z)*cos(yaw)
  if(speaker){
   const across=abs((pos.x-x)*cos(yaw)-(pos.z-z)*sin(yaw))
   const halfWidth=ahead*C.aspect*Math.tan(C.fov*pi/360)
   if(first?ahead<=0||across>halfWidth+.23:ahead<-.34*d)continue
  }else if(n==='Manuscripts'&&ahead<0)continue
  closest=d
  if(n==='Treasury'&&!free&&journey.step>=5){
   if(!found.has(n)&&!(journey.step===6&&pos.z> -25.5))offer('Discover the treasury',()=>{
    found.add(n)
    journey.step=6
    talk('The treasury',line+' Carry that thought back across the bridge. Turn towards the central aisle at the lotus seal.',
     ['Return across the bridge',faceRoute])
   })
   continue
  }
  if(n==='Chakravyuha'){offer('Use the pavilion table',openTable);continue}
  if(free&&n==='Arjuna'){offer(n,watchArjuna);continue}
  offer(n,()=>{
   if(free&&n==='Nakula')mareHello=clock
   if(speaker)speaker.greeted=clock
   found.add(n);say(n+'  ·  '+line,6,speaker?prompt:'');save()
  })
 }
 if(dist(13.5,-28.65)<4.1&&pos.z< -24.6&&pos.z> -28.6&&abs(pos.x-13.5)<2.5){
  offer(found.has(roofMark)?'Join Sahadeva':'Sight a star',joinChart)
 }
 if(dist(-29,17)>=4)leavingPool=false
 
 if(aim||bowOfferAt>=0||poolVisit&&dist(-29,17)<4.4||!leavingPool&&dist(-29,17)<min(4,closest===3.1?4:closest))offer(aim?'Leave archery':'Take the bow',toggleBow)
 if(dist(0,-30)<(closest===3.1?(pos.z< -30?3.1:5):closest))offer('Sound the conch',()=>{found.add('Panchajanya');save();if(free)conch();else sequence('conch')})
 if(!solved&&dist(8.65,-12.2)<2.6){
  if(!aligning)offer('Stand on the lotus seal',()=>{pos.copy(alignPoint);pos.y=1.5;vy=0;riding=false;aligning=true;pitch=.14;yaw=0;until=0})
  else offer(aligned()?'Join the two lights':'Drag to frame the reflected lotus in the gold ring · Esc to leave',()=>{
   if(!aligned())return
   solved=true;aligning=false;pitch=.14;yaw=0;guide.visible=false;say('The reflection holds your weight. Cross to the treasury.');save()
  })
 }
 if(!lit&&(dist(2,43)<4||dist(23,8)<min(4,closest===3.1?4:closest)||dist(44,4)<4))offer('Light the diyas',()=>{
  lit=true;lamplight.kindle(pos.x,pos.z,clock)
  const light=journey.sunrise||found.has('Panchajanya')?'One flame becomes a hundred in the water.':
   solved?'The lamps shine on the path you opened.':'Follow their light across the water in Maya Sabha.'
  if(speakingPrompt==='sunrise'&&clock<until)say(msg+'<br>'+light,max(4,until-clock),'sunrise')
  else say(light)
  save()
 })
}
function nearHorse(){return !onRoof&&!climb&&!day&&!aim&&!aligning&&!afloat&&!west.inside&&dist(hitch.x,hitch.z)<3.13}

// Keep just one mare in play. The standing model also carries its own shadow.
let transfer=null,mareHello=-10
function yardShot(){
 if(!free||first||!canSteer()||day||hitch.distanceTo(homeHitch)>.1)return false
 if(transfer)return transfer.yard&&!transfer.manual
 if(care)return !care.manual
 return !riding&&clock-mareHello<2.75
}
function parkMare(x=homeHitch.x,z=homeHitch.z,angle=0){
 hitch.set(x,ground(x,z),z)
 stableHorse.rotation.y=angle
}
function besideMare(x,z){
 const dx=x-hitch.x,dz=z-hitch.z,a=stableHorse.rotation.y
 return Math.abs(dx*cos(a)-dz*sin(a))<.75&&Math.abs(dx*sin(a)+dz*cos(a)+.15)<1.86
}
function changeSaddle(){
 if(transfer||vy!==0)return
 if(speakingPrompt==='arrival'&&pos.x>22.65)until=0
 const from=pos.clone(),startYaw=yaw,mounting=!riding
 const clearFooting=(x,z,y)=>!blocked(x,z)&&abs(ground(x,z)-y)<=.39&&
  !streetBodies.some(n=>Math.hypot(x-n.position.x,z-n.position.z)<(n===messenger?1.6:.83))
 const arriving=riding&&!free&&journey.step===2&&dist(-25,16)<3.8
 if(riding){
  parkMare(pos.x,pos.z,horseYaw)
  riding=false
  let best=Infinity
  for(const side of [1,-1])for(const along of [0,-.55,.55,-1,1]){
   const x=from.x+1.19*side*cos(horseYaw)+along*sin(horseYaw)
   const z=from.z-1.19*side*sin(horseYaw)+along*cos(horseYaw)
   if(!clearFooting(x,z,from.y))continue
   let rank=abs(along)*.4
   if(arriving){
    // Keep the conversation reachable, then favor room behind the rider
    // for the follow camera as it turns toward Arjuna.
    const d=Math.hypot(x+25,z-16)
    const room=clearPath(x,z,(x+25)*3.65/d,(z-16)*3.65/d)
    rank+=d+(d>=3.8||Math.hypot(x+29,z-17)<=2.8?8:0)+(first?0:3*(1-room))
   }else if(side*sin(startYaw-horseYaw)<-.2)rank+=.1
   if(rank<best){best=rank;pos.set(x,ground(x,z),z)}
  }
  if(!Number.isFinite(best)){riding=true;say('Move into open space to dismount.');return}
  if(arriving)yaw=Math.atan2(pos.x+25,pos.z-16)
 }else{
  if(speakingPrompt==='mareReady'||speakingPrompt==='E  ·  Nakula')until=0
  track('horse_mount')
  horseYaw=yaw=stableHorse.rotation.y
  pos.copy(hitch)
  if(!free&&journey.step===1)journey.step=2
 }
 resetMotion();framing=null;pitch=.14
 mareHello=-10
 const yard=free&&!first&&hitch.distanceTo(homeHitch)<.1
 // Keep the collision-tested foot position in the mare's local frame.
 const foot=mounting?from:pos,c=cos(horseYaw),s=sin(horseYaw)
 const dx=foot.x-hitch.x,dz=foot.z-hitch.z
 const across=dx*c-dz*s,along=dx*s+dz*c
 const approach=yard&&mounting&&abs(along)>1.56
 // Nakula stands on the east side. Leave him room on a head-on approach.
 const clearance=approach&&along<0&&!journey.tended?.72:0
 let side=across<clearance?-1:1
 if(mounting&&abs(across)<.75&&!yard){
  // At the head or tail either flank is reachable. Prefer the clear one.
  const clear=sign=>clearFooting(hitch.x+sign*1.06*c,hitch.z-sign*1.06*s,hitch.y)
  if(!clear(side)&&clear(-side))side=-side
 }
 riding=mounting
 transfer={from,startYaw,yard,side,approach,arriving,across,along,c,s,footY:foot.y,elapsed:0,
  arc:Math.atan2(sin(yaw-startYaw),cos(yaw-startYaw)),age:0}
 action=null;prompt='';save()
}
function key(k){return +keys.has(k)}
onkeydown=e=>{
 if(panel&&e.target instanceof HTMLButtonElement&&(e.key==='Enter'||e.key===' ')){
  if(e.repeat)e.preventDefault()
  return
 }
 if(e.repeat||e.target instanceof HTMLSelectElement&&['ArrowUp','ArrowDown','Enter',' '].includes(e.key))return
 if(e.key===' '&&aim&&!panel)e.preventDefault()
 const k=e.key.toLowerCase();keys.add(k);press(k)
}
let rankDrag:{id:number,x:number,y:number}|null=null
R.domElement.addEventListener('pointerdown',e=>{
 if(mode!=='vision'||paused||(elapsed!==8&&!studyVision)||!e.isPrimary)return
 rankDrag={id:e.pointerId,x:e.clientX,y:e.clientY}
 if(e.isTrusted)R.domElement.setPointerCapture(e.pointerId)
})
R.domElement.addEventListener('lostpointercapture',()=>rankDrag=null)
R.domElement.addEventListener('pointermove',e=>{
 if(mode!=='vision'||paused||!e.buttons)return
 if(elapsed===8&&rankDrag?.id===e.pointerId){
  searchRanks.drag((e.clientX-rankDrag.x)/innerWidth,(e.clientY-rankDrag.y)/innerHeight)
  rankDrag.x=e.clientX;rankDrag.y=e.clientY
 }
 if(studyVision&&rankDrag?.id===e.pointerId){
  skyYaw+=(e.clientX-rankDrag.x)*4/innerWidth
  skyPitch=T.MathUtils.clamp(skyPitch+(e.clientY-rankDrag.y)*3/innerHeight,-1.45,1.45)
  rankDrag.x=e.clientX;rankDrag.y=e.clientY
 }else if(day===-1)plumeFlight.point(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight)
})
R.domElement.addEventListener('wheel',e=>{
 if(!studyVision||paused)return
 e.preventDefault();flightDirection=0
 skyTime=T.MathUtils.clamp(skyTime-e.deltaY*.035,0,164.9)
},{passive:false})
function press(k){
 if(mode==='drill'){
  if(k==='escape')leaveStudy()
  if(result&&k==='r')restartDrill()
  return
 }
 if(mode==='vision'){
  if(!paused)startAudio()
  if(!paused&&elapsed>=68&&elapsed<=95&&k==='e'){
   if(studyVision)flightDirection=flightDirection?0:1
   else if(elapsed===95)elapsed=96
   else flightDirection=flightDirection?0:1
   return
  }
  if(!paused&&elapsed===8&&k==='e'&&searchRanks.ready()){elapsed=33;score.play('silk',.3);return}
  if(k===' '){paused=!paused;prev=performance.now();score.haltScore(paused,false)}
  if(k==='escape')afterVision()
  return
 }
 if(trial&&!panel&&k!=='escape'&&k!=='h'){
  if(k==='e')laneMode(false)
  if(k==='r')laneMode(true)
  if(k==='w'&&!trial.ended)trial.pace()
  if(k===' ')beginDraw('space')
  return
 }
 if(!panel&&!trial&&k==='e'&&mode==='play'&&inYard()){laneMode(true);return}
 if(panel==='talk'){
  if(['escape','e','enter',' '].includes(k)||replies[+k-1])stopReading()
  if(k==='escape')leaveTalk()
  else if(k==='e'||k==='enter'||k===' ')replies[0]?.()
  else if(+k>0)replies[+k-1]?.()
  return
 }
 if(k==='l'&&day===13&&mode==='play'&&!panel){riderChoices();return}
 if(k==='r'&&day===13&&mode==='play'&&!panel){guideRider();return}
 if(k==='g'&&day===13&&mode==='play'&&!panel){if(witnessing||crossingStage==='done'){high=!high;nearby()}else followGap=!followGap;return}
 if(k==='g'&&poolVisit&&!panel&&!aim&&!transfer){yaw=Math.atan2(pos.x+28.05,pos.z-10);pitch=-.075;poolTurn=null;return}
 if(!transfer&&!climb&&!onRoof&&k==='g'&&(!free||tracked!==null||journey.river!==undefined)&&!day&&mode==='play'&&!panel&&!aim&&!aligning&&!west.inside&&!afloat){faceRoute();return}
 if(panel==='Sound check'){
  if(k==='escape')ui.querySelector('[data-a="Back"]').click()
  return
 }
 if(mode==='tour'){
  if(k===' '){paused=!paused;prev=performance.now();score.haltScore(paused,true)}
  if(k==='r')sequence('tour')
  if(k==='escape'){sequence('intro');day=0}
  return
 }
 startAudio()
 if(confirmingStart()){
  if(k==='escape'||k==='enter'||k===' '){panel='menu';drawPanel()}
  return
 }
 if(mode==='intro'){if(k==='escape')close();if(k===' '||k==='enter')ui.querySelector('[data-a="Enter Indraprastha"]')?.click();return}
 if(mode!=='play'){if(k==='escape')go(1);return}
 if(panel==='memory'){
  if(['escape','e',' ','enter','t','m','p'].includes(k)){
   close()
   if(['t','m','p'].includes(k))press(k)
  }
  return
 }
 if(aligning&&!panel&&k==='escape'){stargazing=aligning=false;pitch=onRoof?.36:.13;yaw=0;until=0;nearby();return}
 if(k==='c'&&panel==='photo'){cameraTools.capture();return}
 if(k==='h'){hidden=!hidden;ui.style.visibility=hidden?'hidden':'';return}
 if(panel){if(['escape','m','j','p','t'].includes(k))close();return}
 panel=({escape:'pause',m:'Map',j:'Journal',p:'photo',t:day?'Timeline':''})[k]||''
 if(panel){marketTurn=null;charge=0;drawPanel();return}
 if(transfer||climb)return
 if(k==='r'&&atFamily())carryWord()
 if(k==='e'){action?.();if(!canSteer())releaseLook()}
 if(k==='v'&&!aligning&&!high){finishMarketTurn();first=!first}
 if(k==='f'&&(riding||nearHorse())){changeSaddle();return}
 if(aim&&k===' '){beginDraw('space');return}
 if(!afloat&&!aligning&&!high&&k===' '&&vy===0)vy=6
}
onkeyup=e=>{keys.delete(e.key.toLowerCase());if(e.key===' '&&(trial||aim))releaseDraw(true,'space')}
const world=R.domElement
let clickStart=null,lookRequested=false,lookLocked=false,lookBlocked=false
function canSteer(){
 return mode==='play'&&!trial&&!panel&&!aim&&!aligning&&!afloat&&!high&&day!==19
}
function releaseLook(){
 clickStart=null
 lookRequested=lookLocked=false
 if(document.pointerLockElement===world)document.exitPointerLock()
}
function lockDenied(){
 if(!lookRequested)return
 lookBlocked=true;lookRequested=false
}
document.addEventListener('pointerlockerror',lockDenied)
document.addEventListener('pointerlockchange',()=>{
 if(document.pointerLockElement===world){
  if(!lookRequested||!canSteer()||document.hidden){releaseLook();return}
  lookLocked=true;lookBlocked=false
 }else if(lookLocked){
  // Browsers may consume Escape themselves. Only a user unlock pauses play.
  releaseLook();keys.clear()
  if(canSteer()){panel='pause';drawPanel()}
 }
})
world.addEventListener('click',e=>{
 const start=clickStart
 clickStart=null
 if(!start||!canSteer()||lookRequested||Math.hypot(e.clientX-start.x,e.clientY-start.y)>5)return
 lookRequested=true
 try{world.requestPointerLock()?.catch(lockDenied)}catch{lockDenied()}
})
onblur=()=>{keys.clear();charge=0;releaseLook()}
onmousemove=e=>{
 if(trial||(e.target!==world&&e.target!==window)||e.sourceCapabilities?.firesTouchEvents||mode!=='play'||panel&&panel!=='photo')return
 if(!e.buttons&&!aim&&day!==19&&!lookLocked||aim&&shot<volleyEnd&&!panel)return
 if(!e.movementX&&!e.movementY)return
 if(clickStart&&Math.hypot(e.clientX-clickStart.x,e.clientY-clickStart.y)>5)clickStart=null
 finishMarketTurn();followGap=false
 manualLook(-e.movementX*.004)
 if(!high||panel==='photo')pitch=max(-1.4,min(panel==='photo'?pi/2:1.48,pitch+e.movementY*.004))
}
const birds=[],gateLamp=group(city),portal=group(city)
root=gateLamp
for(let [x,z] of [[2,43],[23,8]]){put('p',x,z===8?.84:0,z,.28,.36,.28,gold);o(x,z===8?1.16:.33,z,.32,.079,.32,0x8a481b)}
root=city
for(let a of [-1,1]){
 b(8.65+a*2.31,3.56,-28.9,.27,4.14,6.61,sand)
 for(let i=0;i<9;i++)b(8.65+a*2.14,3.56,-26-i*.73,.07,4.15,.062,gold)
}
b(8.65,3.56,-30.89,4.86,4.14,.28,blue)
b(8.65,5.71,-28.9,4.96,.24,6.78,gold)
for(let k=0;k<3;k++)ring(8.65,3.71,-30.68,1+k*.31,1+k*.31,.35,gold)
for(let a of [-1,1])put('p',8.65+1.94*a,1.5,-25.64,.46,4.1,.46,ivory)
root=portal
for(let j=0;j<2;j++){
 b(7.92+j*1.57,3.63,-25.7,1.55,4.21,.31,0x422522)
 for(let k=0;k<5;k++)b(7.29+j*1.57+k*.305,3.65,-25.53,.045,4.11,.07,gold)
 ring(7.92+j*1.57,3.58,-25.44,.62,.62,.62,gold)
}
for(let i=0;i<24;i++){
 root=group(city)
 let wings=[]
 for(let j of [-1,1]){let wing=group(root);wings.push(wing);root=wing;o(.35*j,0,0,.38,.032,.13,ink);root=wing.parent}
 birds.push([root,wings])
}
const arrow=group(),burst=group()
root=arrow
b(0,0,-.71,.041,.041,1.42,0x6a3014)
put('k',0,0,-.07,.064,.212,.065,0xffffaa,0,0,pi/2)
for(let j=0;j<3;j++)b(0,0,-.16-.08*j,.053,.053,.036,gold)
for(let s of [-1,1])o(0,s*.047,-1.228,.017,.062,.174,s<0?red:ivory)
for(let i=0;i<8;i++)b(0,0,-1.036-i*.016,.051,.051,.01,gold)
const impact=group()
const pulse=new T.MeshBasicMaterial({color:0xffdf7d,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
for(let i=0;i<2;i++){
 const rim=new T.Mesh(geo.r,pulse)
 rim.scale.setScalar(i?.8:1);impact.add(rim)
}
for(let i=0;i<24;i++){
 const ray=new T.Mesh(geo.o,pulse),a=i*pi/12
 ray.position.set(sin(a),cos(a),0);ray.scale.set(.014,i%3?.13:.39,.014);ray.rotation.z=-a
 impact.add(ray)
}

root=city
// A lotus lamp crowns the landing. Its answering flame rides with the ferry.
const ferryLamp=group(city,42.55,bankHeight(42),7.44)
root=ferryLamp
put('shaft',0,0,0,.23,1.08,.23,gold)
put('k',0,1.13,0,.31,.15,.31,0x923c24,0,pi)
for(let i=0;i<12;i++)o(.26*sin(i*pi/6),1.17,.26*cos(i*pi/6),.078,.14,.048,gold,i*pi/6,0,.52)
const ferryFire=group(ferryLamp,0,1.28,0),boatFire=group(boats[0],0,1.33,3.47)
for(const lamp of [ferryFire,boatFire]){
 root=lamp
 o(0,.085,0,.112,.218,.112,0xffffaa)
 o(.028,.265,0,.052,.147,.05,0xffffaa,0,-.23)
}
const taper=group(city)
root=taper
o(0,.057,0,.047,.092,.047,0xffffaa)
root=city
const lamplight=evening(city,put,offerings,bankHeight(44)+.22)
o(44,bankHeight(44)+.065,4,.25,.078,.25,gold)
for(let i=0;i<16;i++)o(i%2?2:-2,1.62,-10-i,.25,.11,.25,gold)
flush()
const interval=.12,flightTime=.85,volleyEnd=flightTime+4*interval
const releaseAt=3.08,strikeAt=releaseAt+volleyEnd
const shotArc=.08,fishSpeed=.92
function shotPoint(point,start,end,t){
 point.lerpVectors(start,end,t)
 point.y+=shotArc*sin(pi*t)
 return point
}
// Arjuna's demonstration has its own clock and projectile. Joining the
// challenge cancels it without awarding a hit or sharing the player's draw.
function poolLesson(){
 const teacher=court.get('Arjuna').role,weapon=teacher.userData.bow
 const grip=teacher.userData.bowGrip=new T.Vector4(0,0,0,0)
 const fingers=teacher.userData.drawGrip=V()
 const cords=[-1,1].map(()=>{
  const strand=new T.Mesh(geo.c,new T.MeshBasicMaterial({color:0xfed491}))
  teacher.add(strand)
  return strand
 })
 const shaft=arrow.clone()
 city.add(shaft)
 shaft.visible=false;shaft.scale.setScalar(.68)
 const ray=V(),source=V(),goal=V(),nock=V(),tip=V(),up=V(0,1,0),sight=V()
 const still=V(.248,.925,.258),raised=V(.11,1.73,.49)
 const heading=Math.atan2(-4,-9),elevation=Math.atan2(4.49,Math.hypot(4,9))
 const gate=V()
 let age=-1,home=0,watching=false
 function pose(lift:number,pull:number,elevation:number){
  weapon.position.lerpVectors(still,raised,lift)
  weapon.rotation.set(-elevation*lift,(pi/2+.32)*lift,0,'XYZ')
  grip.set(weapon.position.x,weapon.position.y,weapon.position.z,lift)
  nock.set(0,.034,-.224-.40*pull).applyQuaternion(weapon.quaternion).add(weapon.position)
  fingers.copy(nock)
  for(let i=0;i<2;i++){
   const strand=cords[i]
   tip.set(.224*cos(-.32),i?.746:-.746,.224*sin(.32)).applyQuaternion(weapon.quaternion).add(weapon.position)
   const tail=ray.set(.224*cos(-.32),.034,.224*sin(.32)).applyQuaternion(weapon.quaternion).add(weapon.position)
   tail.lerp(nock,lift)
   strand.position.lerpVectors(tail,tip,.5)
   strand.scale.set(.0045,tip.distanceTo(tail),.0045)
   strand.quaternion.setFromUnitVectors(up,tip.sub(tail).normalize())
  }
 }
 pose(0,0,0)
 return (dt:number)=>{
  const near=dist(-25,16)<10
  const eligible=mode==='play'&&!day&&!aim&&!aligning&&!west.inside&&near
  const requested=lessonViewAt>=0&&(!free||clock-lessonViewAt<5.65)
  if(!eligible||panel==='talk'||watching&&!requested){
   if(age>=0){pose(0,0,0);shaft.visible=false;age=-1;teacher.rotation.y=home}
   watching=false
   return
  }
  if(panel||!dt)return
  if(age<0||requested&&!watching){
   if(!requested&&(bowOfferAt>=0||journey.demo||found.has('Golden fish')||tracked!==null||poolTurn||riding||transfer))return
   C.updateMatrixWorld()
   sight.copy(teacher.position);sight.y+=1.4;sight.project(C)
   if(lessonViewAt<0&&(abs(sight.x)>.92||abs(sight.y)>.8||sight.z>1))return
   // The ambient lesson waits for the natural pass. Show me starts at
   // the matching phase so every replay has the same release window.
   const phase=target.rotation.y+(strikeAt-2*interval)*fishSpeed-pi/2
   const late=Math.atan2(sin(phase),cos(phase))/fishSpeed
   if(!requested&&(late<0||late>dt))return
   if(age<0)home=teacher.rotation.y
   watching=requested
   age=requested?clock-lessonViewAt:late
   goal.set(-29,6,7)
   // Find the actual arrowhead at full draw, then hang the opening
   // where this lane's trajectory crosses the plane of the crossbar.
   teacher.rotation.y=heading
   pose(1,1,elevation)
   source.copy(nock).multiplyScalar(teacher.scale.x).applyQuaternion(teacher.quaternion).add(teacher.position)
   source.addScaledVector(ray.subVectors(goal,source).normalize(),.966)
   shotPoint(gate,source,goal,(12-source.z)/(goal.z-source.z))
   age-=dt
   score.play('draw',.18,.8)
  }
  const last=age
  age+=dt
  aperture.visible=true
  aperture.position.copy(gate)
  target.rotation.y=pi/2+(min(age,strikeAt)-strikeAt+2*interval)*fishSpeed
  const raise=smoothstep01((age-.34)/1.03)*(1-smoothstep01((age-strikeAt)/.98))
  const pull=smoothstep01((age-1.64)/1.22)*(1-smoothstep01((age-releaseAt)/.08))
  const turn=smoothstep01(age/1.16)*(1-smoothstep01((age-strikeAt-.21)/1.07))
  teacher.rotation.y=home+Math.atan2(sin(heading-home),cos(heading-home))*turn
  teacher.userData.regard.set(0,.34*turn-.8*raise,0)
  pose(raise,pull,elevation)
  for(let i=0;i<5;i++){
   const launch=releaseAt+i*interval
   if(last<launch&&age>=launch)score.play('string',i?.17:.32,1+.034*i)
   if(!i)continue
   const u=(age-launch)/flightTime,copy=followers[i-1]
   if(u<0||u>=1)continue
   copy.visible=true
   shotPoint(copy.position,source,goal,u)
   ray.subVectors(goal,source);ray.y+=shotArc*pi*cos(pi*u)
   copy.lookAt(ray.add(copy.position))
  }
  const t=max(0,min(1,(age-releaseAt)/flightTime))
  shaft.visible=age>1.35&&age<releaseAt+flightTime
  if(age<releaseAt){
   shaft.position.copy(nock).multiplyScalar(teacher.scale.x).applyQuaternion(teacher.quaternion).add(teacher.position)
   ray.subVectors(goal,shaft.position).normalize()
   shaft.position.addScaledVector(ray,.966)
  }else{
   shotPoint(shaft.position,source,goal,t)
   ray.subVectors(goal,source);ray.y+=shotArc*pi*cos(pi*t)
  }
  shaft.lookAt(ray.add(shaft.position))
  if(last<strikeAt&&age>=strikeAt){
   journey.demo=true;save()
   score.play('chime',.22,1.32)
  }
  if(last<strikeAt+1.08&&age>=strikeAt+1.08)score.play('splash',.22)
  if(age>=strikeAt+1.08)wakeAtFish(age-strikeAt-1.08,true,source,goal)
  const contact=age-strikeAt
  if(age>=5.65){shaft.visible=false;age=-1;watching=false}
  return contact
 }
}
const demonstrate=poolLesson()
const sparks=particles(burst,330,.064,2,0xffd454)
let shot=9,hit=false,lessonShot=false,from=V(),to=V()
function fishImage(){
 return V(2*cos(target.rotation.y)-29,2*pool.position.y-target.position.y,9-2*sin(target.rotation.y))
}
// Practice variant. The far pass takes the fish behind the brass opening.
// Sample the same arc for the opening and the visible projectile.
const aperture=group(city,-29,3.8,12)
const brass=new T.MeshStandardMaterial({color:0xffbe41,metalness:.26,roughness:.44})
for(const r of [.54,.62]){
 const rim=new T.Mesh(new T.TorusGeometry(r,.039,8,48),brass)
 aperture.add(rim)
}
for(const sign of [-1,1]){
 const support=new T.Mesh(new T.CylinderGeometry(.024,.024,2.8,8),brass)
 support.position.set(sign*.52,1.71,0);aperture.add(support)
}
const frameWood=new T.MeshStandardMaterial({color:0x782c1b})
function crossbeam(x,y,w,h,material=frameWood){
 const m=new T.Mesh(new T.BoxGeometry(w,h,.19),material)
 m.position.set(x,y,0);aperture.add(m)
}
crossbeam(0,3.11,13.2,.17)
crossbeam(0,3.23,13.5,.07,brass)
for(const sign of [-1,1]){
 crossbeam(6.19*sign,-.32,.26,6.96)
 for(const y of [-3.42,2.74,2.9])crossbeam(6.19*sign,y,.36,.11,brass)
}
// The TTD retelling describes a rapid succession. One release commits the
// entire flight, with a separate intersection for each passing shaft.
const followers=Array.from({length:4},()=>{
 const shaft=arrow.clone()
 shaft.visible=false;shaft.scale.setScalar(.68);S.add(shaft)
 return shaft
})
let missReason='',blockedShot=false,landed=0,strung=false
function resetFish(){strung=false;yaw=-.09;pitch=-.49;hit=false;shot=9;charge=0;until=0;missReason=''}
function looseArrow(){
 const power=charge>=.85
 from.set(-29,1.6,17)
 to.set(-29-10*Math.tan(yaw),1.6-10*Math.tan(pitch)/cos(yaw)-(power?0:2.5*(1-charge)),7)
 const gate=shotPoint(V(),from,to,.5)
 const distance=gate.distanceTo(aperture.position)
 blockedShot=distance>.49&&distance<.68
 if(blockedShot)to.copy(gate)
 const dy=to.y-6
 const phase=target.rotation.y+flightTime*fishSpeed
 landed=0
 if(power&&distance<=.49)for(let i=0;i<5;i++){
  const a=phase+i*interval*fishSpeed
  if(sin(a)>.91&&Math.hypot((to.x+29-2*cos(a))/.76,dy/.36)<=1)landed++
 }
 hit=landed===5
 const middle=phase+2*interval*fishSpeed
 missReason=!power?'Short draw · Hold for full tension':distance>.49?'Outside the opening · Center the ring':abs(dy)>.27?'Adjust your height':sin(middle)<.35?'Wait for the far pass':to.x+29>2*cos(middle)?'Too late · Release earlier':'Too early · Wait a beat'
}
function fire(auto=false){
 releasePoint.copy(nock);recoil=1
 if(day===19){practice.launch(weapon,charge,mode==='tour');charge=0;return}
 shot=0
 if(auto){from.set(-29,1.6,17);to.copy(fishImage());to.y=target.position.y;hit=true;blockedShot=false}
 else{looseArrow();until=0}
 score.play('string',.39);charge=0
}
function advanceShot(dt){
 if(!aim||panel||shot>=9)return
 const before=shot
 shot+=dt
 for(let i=1;i<=4;i++)if(before<i*interval&&shot>=i*interval)score.play('string',.22,1+.034*i)
 if(hit&&before<volleyEnd+1.08&&shot>=volleyEnd+1.08)score.play('splash',.24)
 if(before>=volleyEnd||shot<volleyEnd)return
 speakingPrompt=''
 track('fish_shot',{result:hit?'hit':'miss'})
 if(hit){
  found.add('Golden fish')
  lessonShot=!free&&(journey.step===2||journey.step===3)
  if(lessonShot){journey.step=4;journey.shot=true}
  save()
  msg='Golden fish  ·  A star is yours.'
  score.play('chime',.36,1.32)
 }else{
  msg=missReason
 }
 until=clock+(hit?3.2:2.3)
 if(blockedShot)score.play('bronze',.18,.72)
}
R.domElement.addEventListener('pointerdown',e=>{
 clickStart=e.pointerType==='mouse'&&e.button===0&&canSteer()&&!lookRequested?{x:e.clientX,y:e.clientY}:null
 if((mode==='tour'||mode==='vision')&&!paused&&e.button===0)startAudio()
})
R.domElement.onmousedown=e=>{if(e.button===0)beginDraw('mouse')}
type DrawInput='mouse'|'space'|'touch'
let drawInput:DrawInput
function beginDraw(input:DrawInput='touch'){
 if(charge||panel||mode!=='play')return
 drawInput=input
 if(trial){
  if(trial.ended||trial.flying)return
  trial.start();charge=.01;score.play('draw',.32);return
 }
 if(!(aim||day===19)||aim&&shot<(hit?2.95:volleyEnd))return
 // A fresh draw clears the previous wake so it cannot move the next sight picture.
 if(aim){shot=9;hit=false;until=0;missReason=''}
 charge=.01;score.play('draw',.32)
}
function releaseDraw(ok,input:DrawInput='touch'){
 if(input!==drawInput)return
 if(ok&&charge&&!panel&&!trial?.ended){
  if(trial){
   releasePoint.copy(nock);recoil=1
   trial.release(charge,C.localToWorld(V(.12,-.07,-.69)));score.play('string',.39)
  }else if(aim&&!strung){
   strung=charge>=.85
   missReason=strung?'Bow strung · Draw to shoot':'Hold longer to string the bow'
   until=clock+2
   score.play(strung?'bronze':'draw',.24,.86)
  }else if(aim||day===19)fire()
 }
 charge=0
}
onmouseup=e=>{if(e.button===0)releaseDraw(true,'mouse')}
const touch=controls(R.domElement,press,(x,y)=>{
 if(trial||aim&&shot<volleyEnd&&!panel)return
 const s=(aim||aligning||day===19?.0029:.0055)
 if(x||y){finishMarketTurn();followGap=false}
 if(x||y)manualLook(-x*s);if(!high||panel==='photo')pitch=max(-1.4,min(panel==='photo'?pi/2:1.48,pitch+y*s))
},beginDraw,releaseDraw,startAudio)
function ground(x,z){
 if(west.inside)return 1.5
 if(day)return 0
 if(z>53.5&&abs(x)<7)return southHeight(z)
 if(onStair(x,z))return gateRise(x)
 if(x>=36&&abs(z-4)<13)return bankHeight(x)
 if(solved&&Math.abs(x-8.65)<1.02&&z<-13.7&&z>-25.5)return 1.64
 if(abs(x)<21.5&&z<-8&&z>-42)return 1.5
 if(abs(x)<13.5&&z<-3.5&&z>=-8)return (-3.5-z)/3
 if(abs(z-8)<1.7&&abs(x-25)<8)return .9-(x-25)**2*.012
 return 0
}
function inLotusPool(x,z,margin=0){
 return abs(x-25)<6+margin&&abs(z-8)<14+margin&&abs(z-8)>1.65-margin
}
function blocked(x,z,camera=false){
 if(west.inside)return abs(z+17.5)>1.01||x> -8||x< -28.64
 if(!day&&x>=36&&abs(z-4)<12.7)return !camera&&(x>51.25||Math.hypot(x-42.55,z-7.44)<.52)
 if(!day&&x>(riding?4.95:5.6)&&x<21.43&&abs(z-32.6)<2.65){
  if(camera||riding||abs(z-32.6)>1.75||x>20.55||(x>18.85&&z<31.97))return true
 }
 if(!day&&z>51.9&&!camera){
  const margin=riding?1.45:0
  if(abs(x)>southSteps.width/2-.4-margin||z>southEdge-margin)return true
 }
 if(!camera&&!day&&x>15&&x<20&&gardenTrunks.some(([X,Z,r])=>(x-X)**2+(z-Z)**2<r*r))return true
 if(!camera&&!day&&inLotusPool(x,z))return true
 if(day===13&&witnessing&&!camera&&breachScene.blocked(x,z))return true
 if(day===13&&escort&&!camera){
  const {horse,pole}=escort
  const near=(p,r)=>Math.hypot(x-p.x,z-p.z)<min(r,Math.hypot(pos.x-p.x,pos.z-p.z))
  if(near(pole,escortMounted()?1.82:.91)||near(horse,escortMounted()?2.47:1.7))return true
 }
 if(!camera&&day===10&&abs(x)<.73&&abs(z)<1.27)return true
 if(!camera&&day===17&&((abs(x+1.05)<1.71&&abs(z)<1.38)||Math.hypot(x-1.14,z-.46)<.55))return true
 if(!camera&&day===18&&(Math.hypot(x,z)<.87||wrecks.some(([X,Z])=>Math.hypot(X-x,Z-z)<1.42)))return true
 if(day===19&&!camera)return Math.hypot(x,z+6)>21.4||targets.some(g=>Math.hypot(x-g.position.x,z-g.position.z)<1.24)||[5,-2,-9,-16].some(a=>Math.hypot(abs(x)-12.3,z-a)<1.1)
 if(!camera&&day===1){
  if(abs(x)<1.61&&abs(z)<1.36)return true
  if(abs(x)<2.29&&z< -1.36&&z> -5.02)return true
 }
 if(!day&&!camera){
  if(Math.abs(z+29.9)<.72&&Math.abs(x-8.65)<.71)return true
  if(Math.abs(z+28)<1.04&&Math.abs(Math.abs(x-8.65)-1.41)<.61)return true
  if(Math.abs(z+28.9)<3.3&&Math.abs(Math.abs(x-8.65)-2.31)<.39)return true
  if(Math.abs(z+30.89)<.38&&Math.abs(x-8.65)<2.54)return true
  if(abs(x-8.5)<2.23&&abs(z+19.6)<5.9&&(!solved||abs(x-8.65)>.935))return true
  if(!solved&&Math.abs(x-8.65)<2.3&&Math.abs(z+25.7)<.43)return true
 }

 return day?abs(x)>95||abs(z)>95:abs(x)>49||z< -53||walls.some(rect=>{
  if(rect===horseBounds)return !riding&&!camera&&besideMare(x,z)
  const [a,b,w,d]=rect,pad=riding&&!camera&&(yardWalls.includes(rect)||gateWalls.includes(rect))?1.22:0
  return abs(a-x)<w+pad&&abs(b-z)<d+pad
 })
}
function view(p,q){C.position.copy(p);C.lookAt(q)}
// Fraction of a horizontal camera segment before the first wall. The same
// test covers the diagonal boom and the sightline from a speaker's chest.
function clearPath(x,z,dx,dz,overYard=false){
 let limit=1
 const ix=1/(dx||1e-8),iz=1/(dz||1e-8)
 for(const wall of walls){
  if(overYard&&(wall===waterTrough||wall===yardCart))continue
  if(wall===horseBounds){
   const a=stableHorse.rotation.y,c=cos(a),s=sin(a)
   const u=(x-hitch.x)*c-(z-hitch.z)*s,v=(x-hitch.x)*s+(z-hitch.z)*c+.15
   const du=dx*c-dz*s||1e-8,dv=dx*s+dz*c||1e-8
   const l=(-.68-u)/du,r=(.68-u)/du,b=(-1.72-v)/dv,f=(1.72-v)/dv
   const enter=max(0,min(l,r),min(b,f))
   if(enter<=min(max(l,r),max(b,f)))limit=min(limit,enter)
   continue
  }
  const [X,Z,w,d]=wall===dais?haloBounds:wall===seats?chairBacks:wall
  const ax=(X-w-x)*ix,bx=(X+w-x)*ix,az=(Z-d-z)*iz,bz=(Z+d-z)*iz
  const entry=max(0,min(ax,bx),min(az,bz))
  if(entry<limit&&entry<=min(max(ax,bx),max(az,bz)))limit=entry
 }
 return limit
}
let marketTurn=null
function marketAngle(target){
 const bearing=Math.atan2(pos.x-target.x,pos.z-target.z)-yaw
 return Math.atan2(sin(bearing),cos(bearing))
}
function faceMarket(target){
 if(first||marketTurn)return false
 const arc=marketAngle(target)
 if(abs(arc)<.21&&abs(pitch-.13)<.23)return false
 marketTurn={target,from:yaw,tilt:pitch,arc,progress:0}
 return true
}
function joinRecital(){
 if(!marketTurn&&(score.answering()||!faceMarket(recital)))score.join()
}
function finishMarketTurn(){
 if(marketTurn?.target===recital)score.join()
 marketTurn=null
}
function receiveFlowers(){
 if(flower)return
 faceMarket(flowers.seller.position)
 flowers.give(clock,pos)
 flower=1;say('Float the garland beside the boats at the Royal Ghats.',5)
 score.play('chime',.19,1.12);save()
}
// Only fixed silhouettes constrain the bazaar camera. The passing crowd
// and animated limbs never change the length of a stationary boom.
// Keep a fixed envelope around the garden fan so idle movement cannot tug the camera.
const standards=marketPosts.filter(([x,,r])=>abs(x)===5&&r===.29)
const marketObstacles=marketPosts.concat(gardenTrunks,[[gardenBird[0],gardenBird[1]-.24,1.27]],street.map(npc=>[
 npc.position.x,npc.position.z,npc===players.pipe||npc===players.drum?.68:.57
]))
function marketClearance(eye,boom,limit,passingStandard){
 const length=Math.hypot(boom.x,boom.z)
 if(length<.001)return limit
 const ux=boom.x/length,uz=boom.z/length
 for(const [x,z,r] of marketObstacles){
  if(passingStandard&&abs(x)===5&&r===.29&&abs(x-eye.x-boom.x)>.55)continue
  const dx=x-eye.x,dz=z-eye.z
  if(abs(dx)>5||abs(dz)>5)continue
  const along=dx*ux+dz*uz
  if(along<=0||along>length*limit+r)continue
  const across=abs(dx*uz-dz*ux)
  if(across>=r+.43)continue
  const hit=max(0,along-Math.sqrt(max(0,r*r-across*across)))/length
  // Ease into a grazing pass before the centre line reaches the silhouette.
  limit=min(limit,hit+(1-hit)*smoothstep01((across-r)/.43))
 }
 return limit
}
let framing=null
function conversationCamera(eye,dir,dt){
 const right=V(cos(yaw),0,-sin(yaw))
 let nearest=4.8,subject=null,across=0,ahead=0
 for(const {role} of speakers){
  const x=role.position.x-eye.x,z=role.position.z-eye.z,d=Math.hypot(x,z)
  const forward=-x*sin(yaw)-z*cos(yaw)
  if(d>=nearest||forward<d*.28)continue
  nearest=d;subject=role.position;across=x*right.x+z*right.z;ahead=forward
 }
 // Let the shell share the frame with the traveller on the final approach.
 const distance=dist(0,-30)
 const forward=eye.x*sin(yaw)+(eye.z+30)*cos(yaw)
 if(distance<nearest&&forward>distance*.28){
  nearest=distance;subject=shell.position;across=-eye.x*right.x-(eye.z+30)*right.z;ahead=forward
 }
 const portrait=C.aspect<.82
 const width=subject===shell.position?(portrait?1.53:1.94):subject===recital?1.92:portrait?1.46:1.72
 const depth=subject===shell.position?(portrait?2.65:2.35):subject===recital&&portrait?2.52:portrait?2.01:1.72
 const amount=smoothstep01((4.8-nearest)/(subject===recital?.77:1.6))*smoothstep01((ahead/nearest-.28)/.54)*(1-smoothstep01((abs(pitch)-.4)/.55))
 let side=framing?.side||1
 if(subject&&amount>.001){
  const space=s=>{
   const x=dir.x*depth+s*width*right.x,z=dir.z*depth+s*width*right.z
   return min(clearPath(eye.x,eye.z,x,z),subject===shell.position?1:clearPath(subject.x,subject.z,eye.x+x-subject.x,eye.z+z-subject.z))
  }
  if(!framing?.active)side=across<-.23?-1:1
  const room=space(side)
  if(room<.98&&space(-side)>room+.09)side=-side
 }
 const rate=framing?1-Math.exp(-dt*8):1
 const blend=(old,next)=>old+(next-old)*rate
 // Look past the standards at the mouth of the bazaar. An axial boom
 // otherwise collapses against a pole just as the runner clears it.
 let sidestep=0
 if(abs(abs(eye.x)-5)<1.75&&cos(yaw)>.68){
  for(const [x,z] of standards){
   const dx=eye.x-x,dz=eye.z-z
   if(abs(dx)>=1.75||dz<=-4.6||dz>=1.8)continue
   sidestep=-Math.sign(x)*1.65*smoothstep01((1.75-abs(dx))/1.13)
    *smoothstep01((4.6+dz)/1.25)*smoothstep01((1.8-dz)/1.2)
    *smoothstep01((cos(yaw)-.68)/.23)*(1-amount)
  }
 }
 const offset=blend(framing?.offset||0,side*width*amount+sidestep)
 const back=blend(framing?.back||3.65,3.65-(3.65-depth)*amount)
 const boom=dir.clone().multiplyScalar(back).addScaledVector(right,offset)
 // The camera can see over the low cart and water trough at the yard entrance.
 const yardLift=smoothstep01((4.8-dist(-24.3,34.5))/2)*smoothstep01((pitch+.32)/.34)
 let fraction=clearPath(eye.x,eye.z,boom.x,boom.z,yardLift>.1)
 const byGarden=eye.x>12&&eye.x<24&&eye.z> -1&&eye.z<11
 const inMarket=(dist(hitch.x,hitch.z)<5||byGarden||eye.z>2&&eye.z<38&&abs(eye.x)>1&&abs(eye.x)<30)&&eye.y<4
 if(inMarket)fraction=marketClearance(eye,boom,fraction,abs(sidestep)>1.1&&abs(offset)>.92)
 if(eye.x>1&&eye.x<26&&eye.z>26&&eye.z<39){
  for(let t=.025;t<fraction;t+=.025){
   const x=eye.x+boom.x*t,z=eye.z+boom.z*t
   if(x>5.8&&x<21.32&&abs(z-32.6)<2.45&&eye.y+boom.y*t<gateRise(x)+1.39){fraction=t;break}
  }
 }
 const allowed=fraction<1?max(0,fraction-.1/boom.length()):1
 const travel=min(allowed,blend(framing?.travel??1,allowed))
 // Use the current camera position for both angles. Applying a second
 // time filter to the yaw makes the hero leave the frame on narrow screens.
 const aimX=blend(framing?.aimX||0,across*amount)
 const aimZ=blend(framing?.aimZ||0,ahead*amount)
 const actorAngle=Math.atan2(offset,back*cos(pitch))
 const partnerAngle=Math.atan2(offset-.65*aimX,back*cos(pitch)+aimZ)
 const angle=subject===recital?.19*actorAngle+.81*partnerAngle:.46*actorAngle+.54*partnerAngle
 framing={side,offset,back,travel,aimX,aimZ,active:amount>.001,marketClose:inMarket&&travel*boom.length()<(framing?.marketClose?1.44:1.18)}
 // Near the counter, ease out the conversation shoulder offset before it
 // can aim the close view into a corner post instead of the performers.
 const shoulder=inMarket?smoothstep01((travel*boom.length()-.84)/.93):1
 C.position.copy(eye).addScaledVector(boom,travel*(inMarket?smoothstep01((travel*boom.length()-.34)/.84):1))
 C.rotation.set(-pitch,yaw+angle*shoulder,0,'YXZ')
 // A short, low boom can leave only the traveller's back in view.
 if(inMarket&&!framing.marketClose&&pitch<.15){
  const raise=(.15-pitch)*smoothstep01((3.28-boom.length()*travel)/2)
  C.position.y+=raise
  C.rotation.x-=Math.atan2(raise,boom.length()*travel)
 }
 if(yardLift){
  const rise=1.48*yardLift*smoothstep01((.99-sin(yaw))/.56)
  C.position.y+=rise
  C.rotation.x-=Math.atan2(rise,boom.length()*travel+.6)
 }
 // Lift a shortened camera above the player's shoulders in the narrow aisle.
 if(eye.z< -25&&eye.z> -38&&abs(eye.x)<10&&travel<.76){
  const lift=2.5*smoothstep01(1-travel/.76)
  C.position.y+=lift
  C.rotation.x-=Math.atan2(lift,boom.length()*travel+.65)
 }
}
let followTurns=true
try{followTurns=localStorage.conchFollowTurns!=='0'}catch{}
let followTravel:{base:number,angle:number,time:number,stick:typeof touch.state.stick}|null=null
let lookUntil=-1
function manualLook(delta:number){
 lookingBack=false
 signalAt=lessonViewAt=mareHello=-10
 if(transfer?.yard&&!transfer.manual){transfer.manual=true;yaw=transfer.startYaw+transfer.arc}
 if(care)care.manual=true
 poolTurn=null
 yaw+=delta
 // Manual steering rotates the travel frame too. Never feed the automatic
 // camera movement back into a held stick or the path becomes a spiral.
 if(followTravel)followTravel.base+=delta
 lookUntil=clock+1.35
}
function walk(dt){
 if(climb&&panel!=='photo'){climbFrame(dt);return}
 if(canSteer()&&(!transfer||transfer.yard)){
  const turn=key('arrowleft')-key('arrowright'),tilt=key('arrowdown')-key('arrowup')
  if(turn||tilt){
   finishMarketTurn();followGap=false
   manualLook(turn*dt*1.94)
   pitch=max(-1.4,min(1.48,pitch+tilt*dt*1.16))
  }
 }
 if(high&&!panel)yaw+=(key('arrowleft')-key('arrowright'))*dt*1.7
 if(day===13&&followGap&&!high&&!panel&&lift<.05){
  const gap=nextOpening(pos,rings,cleared,journey.returning)
  const a=marketAngle(gap)
  yaw+=a*(1-Math.exp(-12*dt))
  pitch=T.MathUtils.damp(pitch,.18,7,dt)
 }
 const run=key('shift')||touch.state.run
 const follow=followTurns&&canSteer()&&!first&&!transfer&&!marketTurn&&day!==13&&!west.inside
 const stick=follow?touch.state.stick:null
 const input=stick??touch.state
 const f=key('w')-key('s')+input.y,l=key('d')-key('a')+input.x
 const magnitude=Math.hypot(l,f)
 if(magnitude||panel||vy!==0||first)mareHello=-10
 if(care&&(magnitude||!canSteer()||vy!==0))leaveCare()
 pace=T.MathUtils.damp(pace,magnitude>0?1:0,17,dt)
 const inputAngle=Math.atan2(-l,f)
 // Each stick contact owns one world reference, even when sweeping through
 // neutral or reverse. A change of keyboard direction is a new command.
 if(!follow||!stick&&(!magnitude||f<0))followTravel=null
 else if(!followTravel||stick!==followTravel.stick||!stick&&inputAngle!==followTravel.angle){
  followTravel={base:yaw,angle:inputAngle,time:0,stick}
 }
 const travelYaw=followTravel?.base??yaw
 let move=V(l,0,-f).multiplyScalar(1/max(1,magnitude)).applyAxisAngle(V(0,1,0),travelYaw).multiplyScalar(dt*(panel==='photo'?1:pace)*(riding?(run?11.5:3.85):run?9:5))
 if(panel==='photo'){C.position.addScaledVector(move,speed/5);C.position.y+=dt*speed*(key('e')-key('q')+touch.state.lift);C.rotation.set(-pitch,yaw,0,'YXZ');return}
 if(onRoof&&aligning&&!found.has(roofMark)){
  yaw=max(-.12,min(.81,yaw+(key('arrowleft')-key('arrowright'))*dt*.46))
  pitch=max(-.89,min(-.09,pitch+(key('arrowdown')-key('arrowup'))*dt*.46))
 }
 if(stargazing){
  yaw=max(-.39,min(.32,yaw+(key('arrowleft')-key('arrowright'))*dt*.46))
  pitch=max(-.45,min(.15,pitch+(key('arrowdown')-key('arrowup'))*dt*.46))
 }
 if(afloat){
  const hull=boats[0],turn=-l*dt*1.34
  heading+=turn;yaw+=turn
  boatSpeed=T.MathUtils.damp(boatSpeed,f*(f>0?run?11:7:4),2.9,dt)
  const x=hull.position.x-sin(heading)*boatSpeed*dt,z=hull.position.z-cos(heading)*boatSpeed*dt
  if(x>=55&&x<88&&abs(z)<48&&!(x<62&&abs(abs(z-4)-9.3)<3.65)&&!(x<60&&abs(z+12)<7))hull.position.set(x,hull.position.y,z)
  else boatSpeed=0
  hull.rotation.y=heading
  pos.copy(hull.position)
  stride=0
  const dir=V(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch))
  C.position.copy(pos).add(V(0,first?1.21:1.39,0)).addScaledVector(dir,first?0:6.44)
  C.position.y=max(.26,C.position.y);C.rotation.set(-pitch,yaw,0,'YXZ')
  nearby();return
 }
 const ox=pos.x,oz=pos.z
 if(day===13&&repelled){
  // A held stick cannot brute-force the next opening. Let the player
  // recover immediately by releasing it, turning or stepping sideways.
  if(!magnitude||followGap||cos(yaw+inputAngle-retryYaw)<.96)repelled=false
  else move.set(0,0,0)
 }
 if(!transfer&&!aligning&&!aim&&!high&&lift<.05){
 // Short steps keep a sprint from skipping across a person's centre.
 const steps=day?1:Math.max(1,Math.ceil(move.length()/.22))
 for(let i=0;i<steps;i++){
  const x0=pos.x,z0=pos.z
  // The flared mouth guides a slightly off-centre stick approach between the newels.
  if(!day&&!riding&&x0>4.75&&x0<5.6&&move.x>abs(move.z)&&abs(z0-32.6)<2.39){
   pos.z+=Math.sign(32.6-z0)*min(abs(z0-32.6),move.x/steps*.82)
  }
  // Slide around the trough's outside corner when turning in from the cart.
  if(!day&&!riding&&move.z < -abs(move.x)&&z0>=waterTrough[1]+waterTrough[3]&&z0<yardCart[1]-yardCart[3]){
   const edge=waterTrough[0]+waterTrough[2]
   if(x0<edge+.1&&x0>waterTrough[0]-waterTrough[2]){
    const x=min(edge+.1,x0-move.z/steps)
    if(!blocked(x,z0))pos.x=x
   }
  }
  if(onRoof){
   if(roofStep(pos.x+move.x/steps,pos.z))pos.x+=move.x/steps
   if(roofStep(pos.x,pos.z+move.z/steps))pos.z+=move.z/steps
   continue
  }
  if(!blocked(pos.x+move.x/steps,pos.z))pos.x+=move.x/steps
  if(!blocked(pos.x,pos.z+move.z/steps))pos.z+=move.z/steps
  if(!day&&!west.inside&&move.lengthSq()>0)for(const npc of streetBodies){
   const dx=pos.x-npc.position.x,dz=pos.z-npc.position.z
   const radius=npc===messenger?1.13:npc===players.pipe||npc===players.drum?.86:npc.userData.named?.69:.55
   if(dx*dx+dz*dz>=radius*radius)continue
   // A legacy save may already be inside. Always allow a step out.
   const before=Math.hypot(x0-npc.position.x,z0-npc.position.z),r=Math.hypot(dx,dz)
   if(r>=before)continue
   if(before<radius-.001||r<.001){pos.x=x0;pos.z=z0;continue}
   const x=npc.position.x+dx*radius/r,z=npc.position.z+dz*radius/r
   if(!blocked(x,z)){pos.x=x;pos.z=z}
   else{pos.x=x0;pos.z=z0}
  }
 }
 }
 if(day===13&&witnessing){
  breachScene.step(pos,dt)
  traveller.userData.gesture=1.96*sin(pi*T.MathUtils.smoothstep(breachScene.state.time,3.3,4.32))
 }
 else if(day===13){
  const hitFile=threadGap(pos,rings,cleared)
  if(hitFile&&!crossingStage){
   repelled=!followGap&&!!magnitude
   retryYaw=yaw+inputAngle
   flankUntil=clock+1.02
   score.play('drum',.58,.54)
  }
  const last=cleared
  cleared=ringsCleared(dist(0,0),cleared)
  if(!crossingStage&&last!==cleared){
   flankUntil=0
   score.play('drum',.4,1.1,-.42)
   if(!journey.returning)score.play('drum',.32,.89,.54,false,.23)
  }
 }
 else if([1,10,17].includes(day))separateRanks(pos,false)
 // Use the short arc once. A drag or a view change releases the camera.
 if(poolTurn){
  const r=poolTurn
  if(first||aim||transfer||marketTurn||!canSteer())poolTurn=null
  else{
   r.time+=dt
   const t=smoothstep01(r.time/.58)
   yaw=r.from+r.arc*t
   pitch=r.tilt*(1-t)-.075*t
   if(t===1)poolTurn=null
  }
 }
 if(marketTurn){
  const r=marketTurn
  r.progress+=dt/(.35+.19*abs(r.arc))
  const f=smoothstep01(r.progress)
  yaw=r.from+r.arc*f;pitch=r.tilt+(.13-r.tilt)*f
  if(dist(r.target.x,r.target.z)>=4.15||r.target===recital&&pos.x<=-9.25)marketTurn=null
  else if(r.progress>=1)finishMarketTurn()
 }
 let y=onRoof?roofHeight(pos.z):ground(pos.x,pos.z)
 if(!day&&!onRoof&&vy===0&&(onStair(ox,oz)||oz>53.4||pos.z>53.4)&&abs(pos.y-ground(ox,oz))<.001)pos.y=y
 const impact=vy
 vy-=16*dt;pos.y+=vy*dt
 landing+=dt
 if(pos.y<=y){
  if(impact< -3.5){landing=0;score.play(riding?'hoof':'grit',riding?.55:.37,.73)}
  pos.y=y;vy=0
 }
 const liftOff=smoothstep01((pos.y-y)/.47),air=riding?0:liftOff
 const compress=landing<.32?sin(pi*Math.sqrt(landing/.32)):0
 flight.set(air,riding?0:compress,T.MathUtils.damp(flight.z,run&&!riding&&move.lengthSq()>.001?1:0,12,dt)*(1-air),smoothstep01(-vy/5))
 let travel=Math.hypot(pos.x-ox,pos.z-oz)
 let moving=move.length()>0&&travel>.0001
 const oldPhase=phase
 if(care&&care.age<care.duration){moving=true;travel=dt*2.3}
 if(moving)phase+=min(travel*2.52,dt*16)*(1-air)
 if(followTravel&&!poolTurn&&moving&&f>=-1e-6&&magnitude>.12){
  followTravel.time+=dt
  if(followTravel.time>.18&&clock>=lookUntil){
   const gap=travelYaw+inputAngle-yaw
   yaw+=Math.atan2(sin(gap),cos(gap))*(1-Math.exp(-dt*4.4))
  }
 }
 const seated=riding||escortMounted()
 if(day===13&&escort&&!panel&&!high)escortStep(dt,travel)
 if(seated&&moving){
  const turn=travelYaw+inputAngle
  horseYaw+=Math.atan2(sin(turn-horseYaw),cos(turn-horseYaw))*(1-Math.exp(-dt*15))
 }
 mount.position.copy(transfer?hitch:pos);mount.rotation.y=horseYaw
 // Bend from the hips while the hand targets stay fixed on the reins.
 const falling=smoothstep01(-vy/5)
 stroke.w=riding?liftOff*(.29-.17*falling)+.13*compress:0
 const bob=ride(seated?travel:0,seated&&run,clock,dt,seated,null,liftOff,vy,compress)
 stride=T.MathUtils.damp(stride,moving?1:0,14,dt)
 let seat=seated?1:0
 hero.position.copy(pos)
 if(transfer){
  const duration=transfer.yard?.98:.64
  const approach=transfer.approach?.62:0
  transfer.elapsed+=dt
  const t=transfer.age=max(0,min(1,(transfer.elapsed-approach)/duration))
  const weight=transfer.arriving?smoothstep01((t-.49)/.51):smoothstep01(t)
  seat=smoothstep01(riding?(t-.29)*1.5:(.71-t)*1.5)
  const {side,across,along,c,s,footY}=transfer
  let lateral,axial
  if(approach&&t===0){
   // Approach the saddle from the flank, clear of the mare's neck.
   const progress=smoothstep01(transfer.elapsed/approach)
   axial=along*(1-smoothstep01((transfer.elapsed-.14)/(approach-.14)))
   lateral=T.MathUtils.lerp(across,side*1.06,smoothstep01(transfer.elapsed/.29))
   hero.position.y=T.MathUtils.lerp(footY,hitch.y,progress)
   stride=.86*sin(pi*progress);phase+=dt*11
  }else{
   // Reverse the same step, push and settle when returning to the ground.
   const u=riding?t:1-t
   const step=smoothstep01(u/.32),lift=smoothstep01((u-.28)/.38)
   const settle=smoothstep01((u-.68)/.32)
   const endOn=!approach&&riding&&abs(along)>1.56
   const start=approach?side*1.06:endOn?T.MathUtils.lerp(across,side*1.06,smoothstep01(u/.15)):across
   lateral=(1-step)*start+step*side*(.64-.38*lift-.26*settle)
   axial=approach?0:along*(1-(endOn?smoothstep01((u-.12)/.22):step))
   hero.position.y=T.MathUtils.lerp(approach?hitch.y:footY,hitch.y,step)+.893*lift-.167*settle
   flight.y=.74*sin(pi*smoothstep01((u-.09)/.37))
   stride=.87*sin(pi*step);phase+=dt*13
  }
  hero.position.x=hitch.x+lateral*c+axial*s
  hero.position.z=hitch.z-lateral*s+axial*c
  if(!transfer.manual)yaw=transfer.startYaw+transfer.arc*weight
  if(t===1){transfer=null;pace=0;score.play('silk',.18,1.08)}
 }else if(seated)hero.position.y+=.726+bob
 const approaching=transfer?.approach&&transfer.age===0
 const greeting=yardShot()&&!transfer&&!care
 const facing=greeting?Math.atan2(nakula.position.x-pos.x,nakula.position.z-pos.z)
  :approaching?Math.atan2(hitch.x-hero.position.x,hitch.z-hero.position.z)
  :transfer||seated?horseYaw+pi:(followTravel&&magnitude?travelYaw:yaw)+pi+inputAngle
 const turn=facing-hero.rotation.y
 hero.rotation.y+=Math.atan2(sin(turn),cos(turn))*(dt&&!riding?1-Math.exp(-17*dt):1)
 if(care)tendMare(dt)
 if(!seated&&moving&&pos.y-y<.05&&Math.floor(phase/pi+.5)!==Math.floor(oldPhase/pi+.5)){
  score.play('grit',day?.31:.23,.97+.11*cos(phase),cos(phase)*.11)
  if(!day)score.play('silk',.036,1.37)
 }
 // Look along the flight, easing back to level on the viewing platform.
 const approach=!first&&sin(yaw)>0?2:0
 const slope=!day&&!riding?smoothstep01((2.55-abs(pos.z-32.6))/.8)*smoothstep01((pos.x-4.5+approach)/2)*smoothstep01((17.45-pos.x)/2):0
 const railLift=first||day||riding?0:.155*smoothstep01((pos.x-14)/2)*smoothstep01((abs(pos.z-32.6)-.33)/1.33)*smoothstep01((2.5-abs(pos.z-32.6))/.75)*smoothstep01((21.5-pos.x)/.9)
 const lookPitch=max(-1.44,min(1.48,pitch+railLift+slope*sin(yaw)*(sin(yaw)>0?.53:first?.39:.2)))
 let eye=(transfer?hero.position:pos).clone().add(V(0,(aim?4.5:1.65)+seat*((first?.86:.31)-(transfer?.726:0)),0)),dir=V(sin(yaw)*cos(lookPitch),sin(lookPitch),cos(yaw)*cos(lookPitch))
 if(!first&&!riding&&!aim&&!aligning)eye.y-=.39*min(1.2,max(0,pos.y-y))
 let back=aligning||first||aim||day===19?0:3.65+seat*1.9
 if(riding&&back){
  // Let the mare rise in frame and keep the lens below the west avenue foliage.
  const shade=smoothstep01((9-dist(-21,28))/4)*smoothstep01((sin(yaw)-.18)/.58)
  eye.y-=(.38+.48*shade)*max(0,pos.y-y)
  back-=.48*shade
 }
 if(day===13&&back&&!escort)back=witnessing?7.45:4.55
 if(day===13&&escort&&back){
  eye.y+=escort.state.started?.56:.39
  back=escort.state.started?(C.aspect<.8?8.1:6.42):4.8
  if(escort.state.started&&cos(yaw-escort.facing)>.75){
   eye.addScaledVector(V(cos(escort.state.angle),0,-sin(escort.state.angle)),escort.side*(C.aspect<.8?1.22:.65))
  }
 }
 if(onRoof&&aligning){
  if(found.has(roofMark)){
   C.position.copy(dialEye).add(V(.13,1.29,.59))
   C.lookAt(dialEye)
  }else{
   C.rotation.set(-pitch,yaw,0,'YXZ')
   C.position.copy(dialEye).addScaledVector(C.getWorldDirection(V()),-.35)
  }
 }else if(onRoof){
  framing=null
  const angle=first?pitch:max(.04,pitch)
  const reach=first?0:3.67
  C.position.set(pos.x+sin(yaw)*reach*cos(angle),pos.y+1.56+reach*sin(angle),pos.z+cos(yaw)*reach*cos(angle))
  C.rotation.set(-angle,yaw,0,'YXZ')
  if(!first)netView()
 }else if(west.inside){
  framing=null
  for(let i=.05;i<back;i+=.05)if(abs(eye.z+dir.z*i+17.5)>1.02||eye.x+dir.x*i< -29.56){back=i-.05;break}
  C.position.copy(eye).addScaledVector(dir,back);C.rotation.set(-pitch,yaw,0,'YXZ')
 }else if(!day&&back>0&&!riding&&!transfer){
  conversationCamera(eye,dir,dt)
 }else{
 framing=null
 if(moments[day]&&back>0){
  const shoulder=1-smoothstep01((dist(0,0)-4)/3)
  back-=1.27*shoulder
  const shift=C.aspect<.8?.96:1.18
  eye.x+=shift*cos(yaw)*shoulder;eye.z-=shift*sin(yaw)*shoulder
 }
 for(let i=.2;i<back;i+=.2)if(blocked(eye.x+dir.x*i,eye.z+dir.z*i,true)){back=i-.2;break}
 C.position.copy(eye).addScaledVector(dir,back);C.rotation.set(-pitch,yaw,0,'YXZ')
 if(riding&&!first&&back<2.7&&(dist(-23,30)<12||!day&&abs(pos.z-42)<9&&abs(pos.x)<22)){
  const raise=2.7-back
  C.position.y+=raise
  C.rotation.x-=Math.atan2(raise,back+1.34)
 }
 }
 // Keep both shoulders of the opening visible above the previous file.
 if(day===13&&witnessing&&!first){
  const t=breachScene.state.time
  const volley=T.MathUtils.smoothstep(t,.65,1.4)*(1-T.MathUtils.smoothstep(t,3.3,4.32))
  C.position.y+=2.31+volley*1.42
  C.position.x+=cos(yaw)*volley*4.52
  C.position.z-=sin(yaw)*volley*4.52
  C.lookAt(eye.clone().addScaledVector(dir,-7.1-4*volley))
 }else if(day===13&&!escort&&!first){
  C.position.y+=3.66
  C.lookAt(eye.clone().addScaledVector(dir,-1.83))
 }
 // Lift the chase camera above the rotating outer file while leaving it.
 if(day===13&&escort&&!first&&dist(0,0)>46.4){
  const r=Math.hypot(C.position.x,C.position.z)
  const rider=escort.horse
  const along=T.MathUtils.clamp((rider.x-eye.x)*dir.x+(rider.z-eye.z)*dir.z,0,back)
  const clearance=Math.hypot(eye.x+dir.x*along-rider.x,eye.z+dir.z*along-rider.z)
  const liftAbove=max(1-smoothstep01((r-46.86)/1.43),1-smoothstep01((clearance-1.68)/1.68))
  if(liftAbove>0){
   C.position.y+=liftAbove*max(0,7.46-C.position.y)
   C.lookAt(eye.clone().addScaledVector(dir,-1.71))
  }
 }
 if(slope||railLift)C.rotation.x=-lookPitch
 if(!day&&first&&!panel&&dist(0,-30)<3.5){
  const range=dist(0,-30),facing=(pos.x*sin(yaw)+(pos.z+30)*cos(yaw))/range
  C.rotation.x+=.39*smoothstep01((3.5-range)/1.9)*smoothstep01((facing-.62)/.36)*(1-smoothstep01(abs(pitch-.13)/.81))
 }
 // Rise over the lamp finials and shrubs when looking along the river steps.
 if(!day&&!first&&pos.z>49&&abs(pos.x)<8){
  const side=smoothstep01((abs(C.position.x)-6.65)/1.74)*smoothstep01((pos.z-49)/2)
  const rail=smoothstep01((C.position.z-50.4)/1.65)*(1-smoothstep01((C.position.z-54.2)/2.9))
  const raise=side*max(0,1.34+2.39*rail-C.position.y)
  const horizontal=Math.hypot(C.position.x-pos.x,C.position.z-pos.z)
  C.position.y+=raise
  C.rotation.x-=Math.atan2(raise,horizontal+1.05)
 }
 C.position.y=max(.32+y,C.position.y)
 lift=T.MathUtils.damp(lift,high?1:0,2.6,dt)
 if(lift>.001)birdView(C,pos,lift,yaw)
 if(aim&&!panel){
  pitch=max(-.72,min(-.18,pitch));yaw=max(-.42,min(.42,yaw))
  const raised=!strung||hit&&shot<9?1:shot<1.7?1:shot<2.15?1-smoothstep01((shot-1.7)/.45):smoothstep01(charge/.43)
  C.position.set(-29,4.5-2.9*raised,17)
  C.rotation.set(-(.88+(pitch-.88)*raised),yaw,0,'YXZ')
  if(shot<2.15&&!(hit&&shot>=volleyEnd)){
   const u=smoothstep01(shot/.56)*raised
   C.position.add(V(C.aspect<.8?1.1:2.8,1.05,1.4).multiplyScalar(u))
   C.rotation.set(C.rotation.x+u*(.235+pitch),yaw+u*(Math.atan2(C.aspect<.8?1.1:2.8,9.4)-yaw),0,"YXZ")
  }
 }
 if(!transfer)nearby()
 if(day===13&&!witnessing&&!panel&&!crossingStage){
  if(!journey.returning&&dist(0,0)<7)crossCenter()
  else if(journey.returning&&!cleared)debrief()
 }
}
const cuts=[
[0,null,null,null,0],[12],[58,[-29,5,17],[-29,4,16],[-29,-5.76,9],0],[65.22,null,null,null,0],[72,[3,4,-25],[0,3.6,-27],[0,3.3,-30],0],[82,[0,3,8],[0,31,47],[0,1,0],1],[96,[-5,3.4,13],[-4,2.3,2],[0,1.52,-1],1],[102,[5,2.2,-6],[2.8,2.1,-3.4],[0,1.94,-.6],1],[108,[4,2,5],[-2,2,3],[0,1,0],10],[113,[-5,2,5],[3,2,4],[1,1,0],17],[117,[0,3,12],[1,4,8],[0,1,-9],19],[122,[2,1,3],[1,1,2],[0,.45,0],18],[125,[0,3,51],[0,4,23],[0,1,0],13],[131,[0,4,23],null,[0,0,0],13],[142,[0,0,110],[0,0,7],[0,0,-16],-1],[160,[24,11,23],[15,15,29],[0,10,-17],0],[165]]
// The tour moves the same meshes as free play. Never move the saved player position.
function tourCity(t,old,dt){
 const narrow=C.aspect<.8
 function onFoot(x,y,z,meters){
  hero.position.set(x,y,z);hero.rotation.y=pi
  const step=meters*2.52
  if(!paused&&Math.floor(step/pi)!==Math.floor(phase/pi))score.play('grit',.24,1+.06*cos(step))
  stride=.79;phase=step
 }
 if(t<20){
  const u=(t-12)/8,z=46-16*u
  onFoot(0,0,z,46-z)
  const blend=smoothstep01(u*1.84)
  view(V(-.63*sin(u*pi),5.54-3.24*blend,z+6.65-2.71*blend),V(0,2.76-1.12*blend,z-2.32))
 }else if(t<25){
  const u=(t-20)/5,z=30-29*u
  mount.position.set(0,0,z);mount.rotation.y=0
  const bob=ride(max(0,t-max(20,old))*5.8,true,t,dt,true,29*u)
  hero.position.set(0,.726+bob,z);hero.rotation.y=pi;stride=0
  const arc=.19+(narrow?.58:.87)*sin(u*pi)
  view(V(4.8*sin(arc),2.05+.83*u,z+4.8*cos(arc)),V(0,1.62,z-(narrow?.33:.81)))
 }else if(t<29){
  const u=(t-25)/4,x=57.4+20*u
  afloat=true;boatSpeed=5;heading=-pi/2
  boats[0].position.set(x,-.544+.038*sin(t*1.75),4);boats[0].rotation.y=heading
  stride=0
  const a=(narrow?.46:1.15)*(1-smoothstep01(u))+.17*smoothstep01(u)
  view(V(x-(narrow?7.54:6.6)*cos(a),1.44+1.27*u,4+6.6*sin(a)),V(x+(narrow?0:.62),.54,4))
 }else if(t<35){
  const u=smoothstep01((t-29)/6)
  view(V(22.62+2.38*u,4-2*u,22-22*u),V(22,2,-9))
 }else if(t<40){
  const u=t-35
  const x=20.4+1.76*smoothstep01(u/1.46)
  hero.position.set(x,ground(x,8),8);hero.rotation.y=pi/2
  phase=(x-20.4)*2.52;stride=.78*sin(pi*min(1,u/1.46))
  traveller.userData.gesture=1.28*sin(pi*smoothstep01((u-.72)/1.62))
  if(old<36.51&&t>=36.51)score.play('chime',.27,1.3)
  const s=smoothstep01(u/5)
  view(V(19.7+3.77*s,2.41+1.38*s,11.35-2.45*s),V(narrow?21.6+1.52*sin(pi*s)+.56*s:22.09+1.72*s,1.52-1.13*s,7.63-5.09*s))
 }else if(t<49){
  const u=(t-40)/9,z=1-20*u
  onFoot(0,ground(0,z),z,1-z)
  view(V(1.54*sin(u*pi),2.6+ground(0,z)+.32*sin(pi*u),z+5.17),V(0,2.12+ground(0,z),z-5.33))
 }else if(t<53){
  const u=smoothstep01((t-49.12)/2.76)
  view(alignPoint,reflection.clone().add(V(2.32,2.45,0).multiplyScalar(1-u)))
  if(old<52.24&&t>=52.24)score.play('bronze',.26,1.31)
 }else{
  const u=(t-53)/5,z=-12.21-13.54*u
  onFoot(8.65,z< -13.7?1.64:1.5,z,-12.21-z)
  view(V(8.65+.61*sin(pi*u),4.36-.83*u,z+3.64),V(8.65,2.32,z-3))
 }
}
function cinematic(t,old=0,dt=0){
 if(t>=12&&t<58){day=0;tourCity(t,old,dt);return}
 let i=cuts.findIndex(a=>a[0]>t)-1;if(i<0)return
 let [start,p,q,look,n]=cuts[i],u=(t-start)/(cuts[i+1][0]-start);day=n
 if(moments[n]){intimate(n,u);return}
 if(start===131){
  // Fit the full rotating envelope with room for elephants and standards.
  // Finish two seconds before the fade, leaving the ranks in motion.
  const limit=Math.tan(C.fov*pi/360)*min(1,C.aspect)
  const height=5+(rankRadius(6)+3)*1.07/limit
  const lift=T.MathUtils.smootherstep(t,start,139)
  view(V(...p).lerp(V(0,height,.001),lift),V(...look))
  return
 }
 if(start===58){
  const raise=smoothstep01((t-61.9)/1.65)
  view(V(-29,5-3.4*raise,17),V(-29, -5.76,9).lerp(V(-30.96,6,9),raise))
  return
 }
 if(start===65.22){
  const approach=smoothstep01((t-start)/2.37),drift=smoothstep01((t-67.13)/4.87)
  const distance=(C.aspect<.8?1.27:1)*(1-.38*approach+.52*drift)
  const center=V(-30.96,6,9).lerp(V(-29.6,6.4,12),1-approach)
  view(center.clone().add(V(6.4-3.8*approach-4.31*drift,1.22-2.48*drift,2.63+2.71*approach).multiplyScalar(distance)),center)
  return
 }
 if(i===0){
  const v=u*u*(3-2*u)
  view(V(87-87*v,30+4*sin(pi*v)-21*v,55+32*sin(pi*v)+3*v),V(28-28*v,5+2*v,-6-v*9))
  return
 }
 view(V(...p).lerp(V(...q),u*u*(3-2*u)),V(...look))
}
const originalReflect=floor.onBeforeRender
floor.onBeforeRender=function(...args){
 const memory=mode==='conch'&&elapsed>1.1&&elapsed<4||mode==='tour'&&elapsed>78&&elapsed<82
 if(memory){city.visible=false;war.visible=armies.visible=day1.visible=true;war.position.set(-12,1.5,-34)}
 originalReflect.apply(this,args)
 if(memory){city.visible=true;war.visible=false;war.position.set(0,0,0)}
}
let dawn=-10,prev=performance.now(),last='',visibleMirror=null
window.addEventListener('pagehide',()=>{if(!panel)save()})
document.addEventListener('visibilitychange',()=>{prev=performance.now();keys.clear();charge=0;releaseLook()})
const smoothstep01=x=>T.MathUtils.smoothstep(x,0,1)
function bearingTo(x,z){
 // Camera forward is (-sin(yaw), -cos(yaw)). Quantize to eight bearings
 // so small camera movements don't continually rebuild the HUD.
 const angle=yaw-Math.atan2(pos.x-x,pos.z-z)
 const bearing=(Math.round(angle*8/tau)%8+8)%8
 const arrow=['↑','↗','→','↘','↓','↙','←','↖'][bearing]
 const direction=['Ahead','Ahead right','Right','Back right','Turn around','Back left','Left','Ahead left'][bearing]
 return {arrow,direction}
}
function atArjuna(){return riding&&dist(-25,16)<3.8&&journey.step===2}
function palaceGuide(){
 if(tracked===null&&journey.step===5&&solved&&dist(9,-28)<3.1&&!found.has('Treasury'))return button('Skip · Return across bridge','Leave treasury')
 const [name,x,z]=route()
 const {arrow,direction}=bearingTo(x,z)
 if(tracked===null&&journey.step===1&&nearHorse())return mobile()?'Use Mount beside Jump':'F · Mount the horse'
 if(tracked===null&&atArjuna())return button('Dismount by Arjuna','Face')
 const goal=name
 let remaining=dist(x,z)
 if(tracked!==null)for(let i=1;i<turns.length;i++){
  remaining+=Math.hypot(turns[i].x-turns[i-1].x,turns[i].z-turns[i-1].z)
 }
 return '<button class="facePath" data-a="Face" aria-label="Face '+goal+' · '+direction+'"><b>'+arrow+'</b> '+goal+' · '+Math.round(remaining)+' m</button>'
}
function frame(now){
 requestAnimationFrame(frame)
 // An input event can arrive after the browser stamps this frame.
 if(now<prev)return
 const gap=now-prev
 prev=now
 if(document.hidden)return
 // A suspended tab may resume without a visibility event. Keep the last shot.
 let delta=gap>1000?0:gap/1000
 const waitingForSound=mode==='tour'&&!paused&&score.holdTour(delta)
 if(waitingForSound)delta=0
 let dt=paused||panel&&panel!=='photo'&&panel!=='memory'&&panel!=='talk'?0:min(.08,delta),old=elapsed
 const cameraDt=dt
 if(freeze)dt=0
 if(!paused&&!panel)elapsed+=delta
 // The camera waits for discovery at 8 and for free flight at 68–95.
 // The skipped intervals separate shots and never play their sound cues.
 if(mode==='vision'){
  if(old>=66&&old<98)visionTime+=dt
  if(studyVision){
   const travel=key('s')?-5:key('w')?5:flightDirection
   skyTime=max(0,skyTime+travel*(paused?0:delta))
   if(skyTime>=165){
    leaveStudy();go(0,23.7,8);yaw=-pi/2;dawn=clock;save();return
   }
   if(!skyTime&&flightDirection<0)flightDirection=0
   elapsed=68+min(26.9,skyTime*.92)
   if(skyTime>144){skyYaw*=Math.exp(-dt*2);skyPitch*=Math.exp(-dt*2)}
  }else if(old<=8)elapsed=min(elapsed,8)
  if(!studyVision&&old>=68&&old<=95){
   const direction=key('s')?-1:key('w')?1:flightDirection
   elapsed=T.MathUtils.clamp(old+direction*dt*2.6,68,95)
   if(elapsed===95||elapsed===68)flightDirection=0
  }else if(!studyVision&&old<68&&elapsed>=68)elapsed=68
  if(elapsed>=42&&old<42)elapsed=60
 }
 if(!freeze)clock+=dt
 rotateRanks(rings,mode==='tour'?elapsed:clock,dt,mode==='drill'?outward:mode==='play'&&day===13&&(journey.returning||!!crossingStage),mode==='drill'?drillPhase:undefined)
 if(mode==='play'&&Math.floor(elapsed/5)!==Math.floor(old/5))save()
 // Shift the palace left without turning the camera or tilting the skyline.
 const sideTitle=mode==='intro'&&mobile()&&shortLandscape.matches
 const offset=sideTitle ? .28*C.getFilmWidth()*C.aspect*Math.tan(C.fov*pi/360):0
 if(C.filmOffset!==offset){C.filmOffset=offset;C.updateProjectionMatrix()}
 streetEvent(dt)
 if(lookingBack&&(!canSteer()||dispatchState.stage!=='warned'||dispatchState.age>=7.5||key('w')||key('s')||key('a')||key('d')||key(' ')||touch.state.stick))lookingBack=false
 if(!day)watchRelay.update(clock,mode==='play'&&found.has('The watch fires'))
 roadStar.visible=false
 let t=elapsed,html='',flash=0
 if(mode==='intro'){
 cinematic(min(11.99,t));flash=max(0,.64-t*.33)
 html='<section class="prologue">'+title+'<p>Ride through the city, practise archery<br>or row along the Yamuna.</p>'+button('Enter Indraprastha')+'</section>'
 }else if(mode==='tour'){
 if(t>=165){track('tour_complete');sequence('intro');return}
 clock=t
 if(afloat&&(t<25||t>=29))dock()
 if(t<20||t>=25)ride(0,false,t,0,false)
 traveller.userData.gesture=0
 cinematic(t,old,dt)
 if(old<64.9&&t>=64.9&&t<72){target.rotation.y=64.9*.92;fire(true)}
 if(old<67.13&&t>=67.13&&t<72)score.play('chime',.36,1.32)
 if(old<78&&t>=78&&t<82)conch()
 if(old<118&&t>=118&&day===19)practice.launch(3,1,true)
 if(old<72&&t>=72)shot=9
 flash=0
 if(t>160)html='<section>'+title+'</section>'

 else if(t>83&&t<89)html='<section><h2>Kurukshetra</h2>The Field of Dharma</section>'
 if(paused)html='<header>Space resume · R restart · Esc exit</header>'
 }else if(mode==='drill'){
  html=drillFrame(dt)
 }else if(mode==='conch'){
 flash=0
 if(t<4)view(V(1.2-t*.28,3.8+t*.34,-26-t*.29),V(0,3.5-t*.22,-30))
 else {day=1;view(V(0,3+(t-4)*5,9+(t-4)*6),V());html='<section><h1>Kurukshetra</h1><h2>The Field of Dharma</h2></section>'}
 if(t>11){go(1);walk(0)}
 }else if(mode==='vision'){
 if(t>=121){afterVision();return}
 day=t>=66&&t<98?-1:1
 const sideways=key('d')-key('a')+key('arrowright')-key('arrowleft')
 const ahead=key('w')-key('s')+key('arrowup')-key('arrowdown')
 html=(studyVision?'':t<=8?searchRanks.explore(t,dt,sideways,ahead):chariotShot(t,C))+'<div class="bowTools">'+(studyVision?button('Centre','centreSky'):'')+button(paused?'Resume':'Pause','holdVision')+button(studyVision?'Leave':replayVision?'Exit':'Skip','exitVision')+'</div>'
 if(studyVision){
  html+='<div class="ranksView">'+(skyTime<4?'<span>Drag to look around</span>':'')+'<div>'+button('Back','recede')+button(flightDirection?'Hover':'Fly','fly')+button('Forward','forwardSky')+'</div></div>'
  flash=max(0,1-abs(skyTime-55)/1.4,smoothstep01((skyTime-162)/3))
 }else if(t>=68&&t<=95)html+='<div class="ranksView">'+(t===68?'<span>Drag to look around'+(studyVision&&!mobile()?' · Scroll to fly':'')+'</span>':'')+'<div>'+(t>69&&!flightDirection?button('Fly back','recede'):'')+(t===95?button(studyVision?'Back to pavilion':'Return to Arjuna','turnBack'):button(flightDirection?'Hover':'Fly closer','fly'))+'</div></div>'
 const x=key('arrowright')-key('arrowleft')+key('d')-key('a'),y=key('arrowup')-key('arrowdown')
 if(studyVision){
  skyYaw-=dt*x*1.65;skyPitch=T.MathUtils.clamp(skyPitch+y*dt,-1.45,1.45)
 }else if(!paused&&t>8&&(x||y))plumeFlight.point(x,y)
 if(!studyVision)flash=1-smoothstep01(t/2)+smoothstep01((t-119)/2)+(t>=33?1-smoothstep01((t-33)/.8):0)
 }else{
 advanceShot(dt)
 if(!panel&&aim&&hit&&shot>=2.95&&shot<9&&lessonShot){
  aim=false;shot=9;pitch=.13
  fishLesson()
 }
 if(panel||day||key('w')||key('s')||key('a')||key('d')||touch.state.stick||mode!=='play'||aim||transfer||free&&vy!==0)signalAt=lessonViewAt=-10
 if(clock-lessonViewAt>(free?7.18:5.65))lessonViewAt=-10
 if(trial){if(!panel)ridingFrame(dt)}else if(!panel||panel==='photo')walk(cameraDt)
 trackFrame()
 if(closingLine&&!panel&&!hidden&&clock>=until&&clock-dawn>1.8&&!aim){
  closingLine=false
  speakingPrompt='sunrise'
  msg=courierEnding(journey)+'<br><em>Your journey is complete. Explore freely.</em>'
  until=clock+9
 }
 let caption=west.inside?'Hall of Mirrors':stargazing?'Celestial observatory':day?days[day]:landmarks.slice().sort((a,b)=>dist(a[1],a[2])-dist(b[1],b[2]))[0][0]
 if(afloat&&!panel)caption=rowLanterns()
 if(action===reportHome)caption='Welcome home · Imagined'
 if(!day&&(journey.river!==undefined||speakingPrompt==='river'&&clock<until))caption=mobile()?'Imagined walk':'An imagined walk · Krishna'
 if(day===13&&witnessing){
  const t=breachScene.state.time
  caption=t===0?'Follow the tree standard':t<1?'Follow · Drona ahead':t<2?'Lakshmana’s red banners':t<3.3?'Abhimanyu fires':t===3.3?'The opening · Imagined signal':t<4.32?'The Pandavas answer':t<6.3?'Follow Sumitra’s chariot':t<7.49?'Jayadratha rallies the line':'The Pandavas are cut off'
 }
 else if(day===13&&!high&&lift<.05&&!crossingStage){
  const out=journey.returning
  caption='Drill · '+(out?'Out · '+(7-cleared):'In · '+cleared)+'/7'
 }
 const cameraHint=lookLocked?'Mouse look · Esc to release and pause':lookBlocked||!world.requestPointerLock?'Drag or use arrow keys to look':'Click the world for mouse look · Arrows to turn · Esc to pause'
 let hint=(riding?'F  ·  Dismount  ·  Shift to gallop':prompt)||(nearHorse()?'F  ·  Mount horse':day?'T  ·  The eighteen days':'M  ·  Map')
 if(!mobile()&&canSteer()&&!action&&(riding||!nearHorse())&&(t<10||lookBlocked))hint+=' · '+cameraHint
 if(!mobile()&&nearHorse()&&action)hint+='  ·  F  ·  Mount horse'
 if(west.inside&&!action)hint='Walk towards the sun wheel'
 if(action===joinRecital&&!score.answering()&&abs(marketAngle(recital))>.71){
  caption=marketAngle(recital)>0?'←  Musicians':'Musicians  →'
 }
 if(action===receiveFlowers&&abs(marketAngle(flowers.seller.position))>.71)caption=marketAngle(flowers.seller.position)>0?'←  Flowers':'Flowers  →'
 if(!day&&flower===1&&!afloat&&!action&&dist(46,6)<6)caption='Garland  ·  South of the boat'
 if(!day&&!afloat&&!action&&!riding&&pos.x>46&&abs(pos.z-4)<9)caption=bearingTo(51,4).arrow+' Rowboat · '+Math.round(dist(51,4))+' m'
 if(!day&&onStair(pos.x,pos.z))caption=pos.x<16?'East stair':'Roofs · Watch gong'
 if(onRoof){
  const jumping=pos.y>=deck-.01&&((pos.z>=nearLip&&pos.z<nearLip+3.4&&cos(yaw)>.4)||(pos.z<=farLip&&pos.z>farLip-2.2&&cos(yaw)<-.4))
  caption=jumping?(mobile()?'Jump on the blue band':'Space on the blue band'):pos.y<deck-.01?'Silk net':'Bazaar roofs'
  if(!action)hint=jumping?'Move forward and jump':found.has('The rooftop sundial')?'Ladder · North edge':'Sundial · North roof'
 }
 if(onRoof&&aligning){caption=found.has(roofMark)?'The star on the dial':'Roof sight · Imagined';hint=prompt}
 if(onRoof&&!aligning&&pos.z>=14.9&&pos.z<17.9&&found.has(roofMark)&&!found.has(starMark)){
  caption='Star chart · East hall'
  hint='Descend at the north edge · Find Sahadeva in Maya Sabha'
 }

 if(climb){caption='Bazaar roofs';hint=''}
 const terrace=!day&&!action&&dist(3,32.6)<4.3&&pos.x<6&&(free||pos.x>1.25||sin(yaw)<-.6)
 if(terrace){
  const route=riding?'Dismount for stairs':'Gate terrace · East stair'
  if(mobile())caption=route
  else hint=route
 }
 const outside=!(abs(pos.x)<21.5&&pos.z<=-8&&pos.z>-42)
 const clear=!onRoof&&!climb&&!panel&&!day&&!action&&!riding&&!aim&&!afloat&&!aligning&&!west.inside&&!nearHorse()&&clock>=until&&!terrace&&!onStair(pos.x,pos.z)
 const primary=action&&(action===reportHome||action===joinChart||action===joinRiver||action===lightFerry||action===stableLesson||action===archeryLesson||action===queenLesson||journey.step===3&&dist(-29,17)<4||journey.step===5&&!solved&&dist(8.65,-12.2)<2.6||dist(0,-30)<5)
 const gateWarning=!free&&journey.step===0&&tracked===null&&clock<until&&speakingPrompt==='gateWarning'
 const guide=action!==reportHome&&!onRoof&&!climb&&!onStair(pos.x,pos.z)&&!care&&!transfer&&!panel&&!day&&!aim&&!afloat&&!aligning&&!west.inside&&(clock>=until||gateWarning)&&
  (journey.river!==undefined&&action!==lightFerry||tracked!==null||!poolVisit&&!primary&&!free&&!journey.sunrise&&!found.has('Panchajanya'))
 const teach=tracked===null&&clear&&(showControls||!mobile())&&t<7
 const lesson=mobile()?(guide&&journey.step===0?'Move with the stick · Tap the arrow to turn':'Move with the stick · Drag to look'):'WASD to move · '+cameraHint
 const showDispatch=tracked===null&&!panel&&!day&&!aim&&!aligning&&!afloat&&!west.inside&&!transfer
 const childCue=showDispatch&&dispatchState.stage==='waiting'&&dist(0,22)<13&&abs(pos.x)<5&&clock>=until
  ?riding?'Dismount near the rider':'A child calls for help · Bazaar':''
 html=(guide&&caption==='Maya Sabha'?'':(day===1?'<header class="dilemmaTitle">':'<header>')+caption+'</header>')
 if(guide||teach){
  html+='<footer class="guidance"><span>'+(guide?palaceGuide():'')+(childCue?'<em>'+childCue+'</em>':gateWarning?'<em>'+(mobile()?'':'G · Face path　')+msg+'</em>':teach?'<em>'+lesson+'</em>':guide&&!mobile()?'<em>'+(tracked!==null?'G · Face route':action?hint:riding?'F · Dismount · Shift to gallop':'G · Face path · '+cameraHint)+'</em>':'')+'</span></footer>'
 }else if(!mobile()||clock<until)html+='<footer><span>'+(clock<until?msg:hint)+'</span></footer>'
 if(showDispatch){
  const {stage}=dispatchState
  if(atFamily()){
   html='<div class="rankGoal reunion family"><em>“I can’t find Mother!”</em>'+button((mobile()?'':'E · ')+'Help the girl','Help')+button((mobile()?'':'R · ')+'Carry warning','Warn')+'</div>'
  }else if(childCue&&!guide&&!teach){
   html+='<div class="rankGoal">'+childCue+'</div>'
  }else if(stage==='warn'&&clock>=until&&(!action||action===warnWatch)&&abs(pos.x)<7&&pos.z> -7&&pos.z<32){
   html='<header>Palace watch</header><footer><span>'+(action===warnWatch?(mobile()?'The guards await':hint):dist(0,-2)<5&&riding?'Dismount to warn the guards':bearingTo(0,-2).arrow+' Palace guards · '+Math.round(dist(0,-2))+' m')+'</span></footer>'
  }
 }
 if(lookingBack)html=mobile()?'':'<footer><span>'+prompt+'</span></footer>'
 else if(action===lookBack&&!mobile()&&!panel)html='<footer><span>'+msg+'<br>'+prompt+'</span></footer>'
 if(day===13){
  if(high)html=(mobile()?'':'<footer class="descend"><span>E · Descend</span></footer>')+(lift>.91&&!hidden?marker(C,pos,yaw):'')
  else if(!witnessing&&!crossingStage){
   const gap=nextOpening(pos,rings,cleared,journey.returning)
   const {arrow}=bearingTo(gap.x,gap.z)
   const cue=repelled?'Flank closed · Release or turn':clock<flankUntil?'Driven back':
    followGap?arrow+' '+(gap.closing?'Closing':gap.open?'Cross':'Align'):arrow+' Next gap'
   html+='<button class="rankGoal gap" data-a="Gap">'+cue+' · '+(mobile()?'':'G · ')+(followGap?'Assisted':'Assist')+'</button>'
  }
  else if(crossingStage==='done')html=html.replace(/<header>.*?<\/header>/,'')+escortControls()
  else if(!witnessing)html+='<div class="rankGoal">The return crossing</div>'
 }
 if(day===1&&!action)html+='<div class="rankGoal dilemma">'+bearingTo(0,0).arrow+' The chariot · '+Math.round(dist(0,0))+' m'+'</div>'
 if(lessonViewAt>=0&&!free){
  const t=clock-lessonViewAt
  const cue=t<1.35?'Arjuna · Imagined practice':t<2.56?'Read the reflection':t<releaseAt?'Far pass · Right to left':t<strikeAt?'Release ahead of the fish':'Through the ring'
  html='<header style="width:max-content;max-width:94%;font-size:clamp(10px,1.35vw,13px)">'+cue+'</header>'
 }
 if(aim&&shot<volleyEnd)html='<header>Five arrows in flight</header>'+(mobile()?'':'<footer><span>E · Leave archery</span></footer>')
 else if(aim&&shot<(hit?2.95:2.75))html='<header>'+(hit?'Golden fish':missReason)+'</header><footer><span>'+(hit?'A star shines in your journal.':landed+' of 5 hits · Draw to retry')+'</span></footer>'
 else if(day===19)html='<footer><span>'+ (clock<until?msg:hint)+'</span></footer>'+'<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:28px;text-shadow:0 0 2px #210e04,0 0 4px #210e04">⊙</div><header style="width:max-content;max-width:95%;font-size:clamp(10px,1.6vw,13px);letter-spacing:.13em">'+weapons[weapon]+' · Hold and release '+(charge?'✧'.repeat(Math.ceil(charge*5)):'')+'</header>'
 }
 if(aim&&!panel&&shot>=(hit?2.95:2.75)){
  const hold=mobile()?'Hold Draw':'Hold Space or left mouse'
  const cue=!charge&&clock<until&&shot===9&&missReason?missReason:!strung?(!charge?hold+' to string the bow':charge<.85?'Keep bending…':'Release to fit the string'):!charge?'Read the water · '+hold+' to raise':charge<.85?'Center the ring · Keep drawing':'Release five as it turns left'
  html='<header style="max-width:96%;font-size:clamp(10px,1.45vw,13px)">'+cue+'</header>'+(strung&&charge>=.43?'<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:23px;text-shadow:0 1px 3px #231">⊙</div>':'')+(mobile()?'':'<footer><span>E · Leave archery</span></footer>')
 }
 if(mode==='play'&&!mobile()&&!panel&&!aim&&!aligning&&day!==19)html+='<button class="pausePlay" data-a="Pause">Esc · Menu</button>'+(!day?'<button class="pausePlay cityActivities" data-a="Map">M · Activities</button>':'')
 let touchAction=action===helpChild?null:action
 if(mobile()&&mode==='play'){
  if(score.playing()&&prompt)html+='<section>'+prompt+'</section>'
  if(clock>=until&&(aim||day===19))html=html.replace(/<footer>.*?<\/footer>/,'')
  else if(speakingPrompt&&clock<until&&!panel){
   if(prompt===speakingPrompt)touchAction=null
   html=html.replace('<footer>',touchAction?'<footer class="dialogue withAction">':'<footer class="dialogue">')
  }else if(action&&!panel)html=html.replace('<footer>','<footer class="spoken">')
  if(aligning&&onRoof&&found.has(roofMark))touchAction=null
  else if(aligning&&onRoof&&!action)html+='<footer><span>Drag to frame the tallest gold spire.</span></footer>'
  else if(aligning&&prompt.includes('Drag')&&clock>=until)html+=stargazing?'<footer><span>Drag to frame the brightest star.</span></footer>':'<section>Frame the reflected lotus in the gold ring.</section>'
 }
 if(inYard()&&!trial&&!panel)html+='<div class="rankGoal reunion">'+button((mobile()?'':'E · ')+'Mounted archery','Lane')+'</div>'
 if(trial)html='<div class="laneHUD">'+trial.hud(charge,mobile())+'</div>'+(mobile()?'':'<button class="pausePlay" data-a="Pause">Esc · Menu</button>')
 if(mobile()&&mode==='tour'&&paused)html=''
 touch.update({trial,mode:mode==='drill'?'intro':mode,panel,hidden,paused,day,riding,changing:!!transfer,inFlight:aim&&shot<(hit?2.95:volleyEnd),nearHorse:nearHorse(),aim,aligning,stargazing,afloat,action:touchAction,prompt,high})
 const cosmic=mode==='vision'&&day===-1?(t-66)*.418:mode==='tour'&&t>=142&&t<160?t-142:-1
 const shift=mode==='conch'?t:mode==='tour'?t-78:-1
 const dark=mode==='tour'&&t>=141&&t<161
 if(cosmic>13.5&&!paused)html='<section style="padding:0;bottom:12%;background:none;opacity:'+min(smoothstep01((cosmic-13.7)*1.5),smoothstep01((18-cosmic)*1.63))+';font:italic clamp(19px,3.4vh,38px)/1.55 Georgia;color:#ffe9b8">In every beginning, an ending.<br>In every ending, another beginning.</section>'
 if(waitingForSound==='prompt')html='<footer>Tap to restore sound · Tour continues shortly</footer>'
 if(shift>=0&&shift<7.9)flash=.11*smoothstep01((shift-3.25)/.75)*(1-smoothstep01((shift-4)/1.34))
 if(mode==='play'&&!day&&clock-dawn<1.45)flash=1-smoothstep01((clock-dawn)/1.45)
 if(day===1&&mode==='play'&&clock-returnLight<.78)flash=.78*(1-smoothstep01((clock-returnLight)/.78))
 waiting.visible=mode==='play'&&day===13&&(crossingStage==='done'||crossingStage==='promise')
 blueStandard.visible=waiting.visible
 if(!waiting.visible)escortGait(0,false,clock,0,false)
 if(dark)flash=cosmic>=0?max(1-smoothstep01(cosmic/1.3),1-abs(cosmic-13.62)*1.22,smoothstep01((cosmic-17.26)/.74)):1-abs(t-(t<142?142:160))
 veil.style.background=mode==='vision'||dark||clock-dawn<1.45?'#060319':shift>=0&&shift<7.9?'#d28750':''
 if(!panel&&(html!==last||!ui.innerHTML&&html)){ui.innerHTML=html;last=html}else if(panel)last=''
 if(mode==='drill')drillHUD()
 ui.style.visibility=hidden?'hidden':'';ui.className=panel==='photo'?'shooting':'';veil.style.opacity=panel==='photo'?'0':String(flash)
 city.visible=!day;war.visible=day>0;space.visible=day===-1;sky.visible=!space.visible;sky.position.copy(C.position)
 plumeFlight.update(!studyVision&&mode==='vision'?(t<66?t-53:t<98?13+(t-66)/2:t-69):-1,dt,visionTime)
 divine(cosmic,mode==='vision'?visionTime:cosmic,studyVision?skyTime:-1)
 if(mode==='vision'&&day===-1){
  if(studyVision){
   C.rotateY(skyYaw);C.rotateX(skyPitch)
  }else{
   const drift=plumeFlight.drift
   C.position.x+=drift.x*5
   C.position.y+=drift.y*3
   C.lookAt(drift.x*11,.44+drift.y*7,-12)
  }
 }
 transition(shift);clouds(mode==='tour'||mode==='intro'?t:-1)
 rising.visible=dark&&cosmic<1.9&&t<145
 if(rising.visible){
  const w=t-142
  rising.position.set(0,-4+2.7*(w+1.4),-3+w*1.5)
  rising.material.opacity=min(1,1.9-w)
 }
 breachScene.field.visible=day===13&&mode==='play'&&witnessing
 armies.visible=[1,10,17].includes(day);mandala.visible=day===13&&!breachScene.field.visible;day1.visible=day===1;day10.visible=day===10;day17.visible=day===17;day18.visible=day===18
 fieldTime(t)
 teachers.visible=mode==='vision'&&t<=8
 stageChariot()
 const touring=mode==='tour',gallop=touring&&t>=20&&t<25
 const featured=touring&&(t>=12&&t<29||t>=35&&t<49||t>=53&&t<58)
 waySigns.visible=mode==='play'
 stableTime.value=clock
 const atGate=!day&&!riding&&abs(pos.z-42)<9&&abs(pos.x)<22&&framing?.travel<.34
 const closeToWall=atGate||(!day&&!riding&&framing?.marketClose)||(!day&&!riding&&dist(-23,30)<11&&framing?.travel<.37)||(!day&&pos.x< -4&&pos.z< -8&&Math.hypot(C.position.x-pos.x,C.position.z-pos.z,C.position.y-pos.y-1.65)<.77)||!day&&pos.x>3&&pos.x<23&&abs(pos.z-32.6)<4&&!riding&&framing?.travel<.39
 hero.visible=mode==='drill'||featured||trial?.wide||!trial&&!closeToWall&&mode==='play'&&panel!=='memory'&&(!first||!!climb)&&!aligning&&!aim&&day!==19&&!high;mount.visible=gallop||!!escortMounted()||(riding||!!transfer)&&mode==='play';stableHorse.visible=!mount.visible
 gardenTime(clock);if(!day){riverTime(clock,delta);courtTime(clock);relics(C,clock,found.has('Celestial observatory'))}
 for(const speaker of court.values()){
  const {role,home,original,greeted}=speaker
  const look=role.userData.regard
  if(role===friend&&(journey.river!==undefined||role.position.x!==26||role.position.z!==8)&&!day&&mode==='play')continue
  if(role===nakula){
   const ready=!care&&!journey.tended&&!riding&&!day&&mode==='play'&&clock-greeted>8&&cos(home-role.rotation.y)>.992
   role.userData.gift=T.MathUtils.damp(role.userData.gift??1,ready?1:0,8,dt)
   if(fodder.parent===nakula)fodder.visible=role.userData.gift>.92
   role.userData.gesture=.32
  }
  if(mode!=='play'||day){speaker.greeted=-Infinity;role.rotation.y=original;look.set(0,0,0);continue}
  const dx=pos.x-role.position.x,dz=pos.z-role.position.z,d=Math.hypot(dx,dz)
  if(d>3.9)speaker.greeted=-Infinity
  const age=clock-speaker.greeted
  const speaking=age<8&&d>.19
  const delta=(a,b)=>Math.atan2(sin(a-b),cos(a-b))
  const target=speaking?Math.atan2(dx,dz):home
  const error=delta(target,role.rotation.y)
  const rate=speaking?3.65:2.16
  role.rotation.y+=max(-rate*dt,min(rate*dt,error*(1-Math.exp(-rate*dt))))
  const nod=speaking?sin(pi*smoothstep01((age-.38)/.81)):0
  const inclination=speaking?Math.atan2(role.position.y+role.scale.y*1.68-pos.y-1.65,d):0
  look.x=T.MathUtils.damp(look.x,speaking?max(-.46,min(.46,error)):0,8,dt)
  look.y=T.MathUtils.damp(look.y,.127*nod+max(-.12,min(.19,inclination)),7,dt)
  const welcome=journey.homecoming&&speaker===court.get('Draupadi')&&age<3
  const lift=welcome?1.98-.28*cos(age*9):.83
  look.z=T.MathUtils.damp(look.z,speaking?lift*sin(pi*smoothstep01((age-.23)/2.54)):0,5,dt)
 }
 starLesson(dt)
 riverWalk(dt)
 leadMare(panel?0:dt)
 for(const {seller,a,i,heading,blind} of vendors){
  if(blind){
   // Lower the blind just as the nearest watch finishes marching into place.
   const drop=dispatch.visible&&watch.visible?smoothstep01((dispatchState.age-blind.position.z*.059-1.61)/1.6):0
   blind.visible=drop>0
   blind.scale.y=(blind.position.y-1)*drop
  }
  const inspect=smoothstep01(.45+.59*sin(clock*(.88+.04*i)+i*1.92+a*.8))
  const alert=alarmAt(seller.position.z)*(i===5&&a===-1?smoothstep01((dist(-9.5,12.46)-2.4)/2):1)
  seller.rotation.y=heading-a*2.47*alert
  seller.userData.regard.set(-a*.41*alert,.09*alert,0)
  seller.userData.bend=(.028+.206*inspect)*(1-alert)
  seller.userData.reach=inspect*(1-alert)
  seller.userData.gesture=.31+.22*inspect+alert*(.66+.24*sin(clock*2+i))
  if(a===-1&&i===5&&!day&&dt){
   const dx=pos.x-merchant.position.x,dz=pos.z-merchant.position.z
   const range=Math.hypot(dx,dz)
   if(mode!=='play'||range>4.6||dx<1)welcomed=-Infinity
   else if(range<4&&welcomed===-Infinity)welcomed=clock
   // Answer the shopper's reach with an open hand. Briefly break eye contact
   // to welcome a new arrival, then look back down at the brocade.
   const age=clock-welcomed
   const greet=1-smoothstep01((age-1.7)/.72)
   const nod=.23*sin(pi*smoothstep01((age-.3)/.73))
   const offer=smoothstep01(.45+.59*sin(clock*1.08+8.8-.72))
   const pose=merchant.userData,look=pose.regard
   const toward=T.MathUtils.clamp(-Math.atan2(dz,dx)-.17,-.73,.73)
   look.x=T.MathUtils.damp(look.x,T.MathUtils.lerp(.26-.51*inspect,toward,greet),6,dt)
   look.y=T.MathUtils.damp(look.y,(.025+.35*inspect)*(1-greet)+nod,9,dt)
   look.z=.7+.46*offer
   pose.gesture=.64+.42*offer
   pose.gift=offer*(1-alert)
   pose.bend=(.024+.089*inspect*(1-greet))*(1-alert)
   merchant.rotation.y=pi/2+.17+.83*alert
  }
 }
 const opened=touring?t>=52.24:solved
 lens.visible=touring?t>=49&&!opened:aligning&&mode==='play'&&!panel&&!onRoof
 guide.visible=portal.visible=!opened
 birds.forEach(([body,wings],i)=>{
 let flight=clock*(mode==='conch'?9:3.6)
 body.position.set((flight+i*3.2)%94-47,19+i%5+sin(i+clock),22+i%7*4)
 wings.forEach((wing,j)=>wing.rotation.z=(j?1:-1)*.68*sin(clock*6+i))
 })
 vault.visible=opened
 const rows=touring?min(14,max(0,Math.ceil((t-52.24)*5.67))):14
 for(const mesh of crossingTiles.children)mesh.count=mesh.instanceMatrix.count*rows/14
 // Use the same pass on both shores. Select by player position, so orbiting
 // over the last tread never swaps the river out mid-turn.
 const shoreView=panel==='photo'?C.position:pos
 const southBank=mode==='play'&&!day&&shoreView.z>38&&abs(shoreView.x)<18&&
  (shoreView.z>50||panel==='photo'||cos(yaw)*cos(pitch)<.95)
 let active=afloat||southBank?water:aim||mode==='play'&&dist(-29,9)<13||mode==='tour'&&t>=58&&t<72?pool:touring&&t>=40&&t<58||C.position.z< -6&&abs(C.position.x)<19?floor:C.position.x>16&&C.position.x<35?pond:water
 if(west.update(!day&&mode==='play'&&panel!=='photo',pos,yaw,pitch,C,clock))active=null
 for(let m of [pond,pool,water,floor])m.visible=m===active&&(m!==water||southBank||C.position.y>8||abs(C.position.x)>36)
 const reveal=mode==='conch'&&t>1.1&&t<4||mode==='tour'&&t>78&&t<82
 if(reveal){floor.visible=true;floor.material.uniforms.color.value.set(0xd28a41)}else floor.material.uniforms.color.value.set(0x84cbdd)
 if(!water.visible){if(!visibleMirror){visibleMirror=new T.Mesh(new T.PlaneGeometry(380,380),new T.MeshStandardMaterial({color:blue}));visibleMirror.rotation.x=-pi/2;visibleMirror.position.y=-.57;city.add(visibleMirror)}visibleMirror.visible=true}else if(visibleMirror)visibleMirror.visible=false
 const waterfront=day?0:smoothstep01((C.position.x-31)/10)*(1-smoothstep01((C.position.y-7)/10))
 const hour=day||mode==='conch'?1:touring?t>=160?0:t>=35&&t<40?2:1:cityHour
 const night=hour===3;water.material.uniforms.moon.value=night?1:0
 const direction=sky.material.uniforms.sunView.value
 direction.set([-.56,.43,.65,.48][hour]*(1-waterfront)+waterfront,[.112,.22,.094,.39][hour]+[.097,-.025,.096,-.105][hour]*waterfront,-1+[.78,1.098,1.19,1.098][hour]*waterfront)
 horizon.time.value=clock;outerHills.visible=day!==1
 sky.material.uniforms.field.value=day
 if(day===17)direction.set(-1,.15,1.19)
 if(day===10)direction.set(-1,.35,.16)
 sky.material.uniforms.war.value=war.visible?1:0;sky.material.uniforms.phase.value=hour;sky.material.uniforms.time.value=clock
 lamplight.update(clock,night?1:hour===2?.54:hour===0?.26:0,touring?t>=36.51:lit,touring?t-36.51:null)
 sun.position.set(...[[-58,27,-24],[-45,54,31],[58,22,15],[29,48,42]][hour])
 pearlLight.value=night?1:0;halo.intensity=night?21:13
 sun.color.set([0xffbc89,0xffdfac,0xff9850,0x96b9ff][hour])
 sun.intensity=day===17?1:[1.85,2.1,2.02,.72][hour]
 ambient.color.set([0xffdfef,0xfff4e6,0xffd3dc,0x8398e2][hour])
 ambient.groundColor.set([0xedaba6,0xffc0a5,0xe28a67,0x9c86bb][hour])
 ambient.intensity=[1.45,1.68,1.21,.77][hour]
 S.background=new T.Color(0x08051e);S.fog=day===-1?null:new T.FogExp2(day?0xd77c4b:[0xffb997,0xffdda7,0xf68d60,0x303572][hour],day===13?.0025:day?.011:night?.011:.007)
 // Preserve ring contrast at the extra altitude required in portrait.
 const ringShot=touring&&day===13
 if(ringShot)S.fog.density=min(.0025,.25/max(1,C.position.y))
 // Keep the horizon outside the overhead frame on tall and ultrawide displays.
 const horizonScale=ringShot?max(1,.83*max(C.aspect,1/C.aspect)):1
 outerHills.scale.set(horizonScale,1,horizonScale)
 if(day===10){
  sun.position.set(-32,43,8);sun.intensity=1.84;sun.color.set(0xffeeae)
  ambient.color.set(0xffefd8);ambient.groundColor.set(0xb99a83)
  S.fog.color.set(0xffdb97);S.fog.density=.037
 }else if(day===17){
  sun.position.set(-44,19,58);sun.color.set(0xffbf68);sun.intensity=4.35
  ambient.color.set(0xb9ccef);ambient.groundColor.set(0xbe9488);ambient.intensity=1.29
  S.fog.color.set(0xa06f57);S.fog.density=.019
 }else if(day===18){
  sun.position.set(-52,19,-15);sun.color.set(0xffbf7c);ambient.groundColor.set(0xc4a695)
  S.fog.color.set(0xf6bb97);S.fog.density=.021
 }
 dust.visible=day!==-1;dust.position.copy(C.position);dust.rotation.y=clock*.023
 galaxy.rotation.z=clock*.07;if(touring)target.rotation.y=min(t,64.9)*.92;else if(!(hit&&shot>=volleyEnd&&shot<2.95)&&!freeze&&!(aim&&panel))target.rotation.y+=dt*fishSpeed;shell.rotation.y=.4*sin(clock*.65);shell.position.y=3.66+.12*sin(clock*2)
 
 walkers.forEach((g,i)=>{
  // Those who hear the call take a last step to the side, then hold.
  // Keep the cinematic on its original independent clock.
  const walkTime=dispatch.visible?g.userData.walkTime??clock:clock
  const u=walkTime*.142+i
  const pass=touring?smoothstep01((t-17)/2)*(1-smoothstep01((t-25)/2)):0
  if(i===0){
   g.position.set((5.26*sin(walkTime*.31)-.48)*(1-pass)-4.56*pass,-.005,32.88)
   g.rotation.y=pi/2+pi*smoothstep01(.5-4*cos(walkTime*.31))
   g.userData.pace=.61*abs(cos(walkTime*.31))*(1-pass)
  }else{
   const lane=lanes[i],z=19.5+11.86*sin(u)
   // Only walkers alongside the passing chariot camera need to step aside.
   const yieldToLens=pass*smoothstep01((7-abs(z-C.position.z))/4)
   g.position.set(lane+(lane>0?(3.96+.11*i-lane)*yieldToLens:0),-.005,z)
   // Pass behind the audience when the west alcove is occupied.
   if(lane<0&&!day&&mode==='play'){
    const clear=smoothstep01((7-dist(-7.78,24))/2.4)*smoothstep01((6-abs(z-24))/3.2)
    g.position.x+=clear*(1.68-lane*.52)
   }
   if(lane>0&&!day&&mode==='play'){
    const clear=smoothstep01((7-dist(7.5,13.7))/2.5)*smoothstep01((7-abs(z-13.7))/3.3)
    g.position.x-=clear*(1.85+lane*.48)
   }
   g.rotation.y=pi*smoothstep01(.5-4*cos(u))
   g.userData.pace=.64*abs(cos(u))
  }
  function avoid(other,radius){
   const dx=g.position.x-other.x,dz=g.position.z-other.z,d=Math.hypot(dx,dz)
   if(d<radius&&d>.0001){
    g.position.x+=dx*(radius/d-1)
    g.position.z+=dz*(radius/d-1)
   }
  }
  if(dispatch.visible){
   const alert=alarmAt(g.position.z)
   g.userData.walkTime=walkTime+dt*(1-alert)
   if(alert){
    const side=i?Math.sign(lanes[i]):-1
    const shoulder=side*(4.59+.24*sin(i*2.7))
    const across=g.position.x+alert*(shoulder-g.position.x)
    const pace=min(1,abs(across-(g.userData.previousX??across))/max(.001,dt)*.31)
    g.userData.previousX=across
    g.position.x=across
    const turn=-side*1.12-g.rotation.y
    g.rotation.y+=alert*Math.atan2(sin(turn),cos(turn))
    g.userData.pace=max(pace,g.userData.pace*(1-alert))
   }
   for(const guard of watchLine)avoid(guard.position,.93)
   // Open a sight line from the gate to the child.
   if(g.position.x<0){
    const yieldToFamily=smoothstep01((8-abs(g.position.z-23))/3)
    g.position.x-=max(0,g.position.x+3.34)*yieldToFamily
   }
   avoid(messenger.position,1.65);avoid(girl.position,.78);avoid(mother.position,.82)
   avoid(pos,riding?1.17:.83)
  }
  for(let j=0;j<i;j++)avoid(walkers[j].position,.85)
  for(const npc of street)avoid(npc.position,.83)
  if(g.position.z>30&&g.position.z<35)g.position.x=min(5.48,g.position.x)
 })
 const palaceWalk=hero.position.z< -8&&hero.position.z> -38&&abs(hero.position.x)<19&&abs(hero.position.y-1.5)<.04
 hero.userData.noContact=!hero.visible||!!climb||!onRoof&&!(onStair(hero.position.x,hero.position.z)&&hero.position.y===7)&&!palaceWalk&&(hero.position.y>.06||hero.position.z<4||hero.position.z>38||abs(hero.position.x)>8)
 hero.userData.step=.465*stride*sin(phase)
 if(!day)contactShadows(C)
 if(day===1)waveStandard(clock)
 let attr=geo.f.attributes.position;for(let i=0;i<attr.count;i++)attr.setZ(i,.4*sin(clock*3+attr.getX(i)*7)*(attr.getX(i)+.5));attr.needsUpdate=true
 arena.visible=day===19
 if(day===19)practice.update(freeze?0:dt,clock,charge,mode==='play'&&!panel,weapon)
 else if(arena.userData.active)practice.reset()
 arena.userData.active=arena.visible
 aperture.visible=aim&&!day&&mode==='play'
 aperture.position.set(-29,3.8,12)
 if(charge){
  if(charge<1&&charge+dt>=1)score.play('bronze',.08,day===19?[1.1,1.5,1.3,.76][weapon]:1)
  charge=min(1,charge+dt)
 }
 recoil*=Math.exp(-dt*10)
 const tourDraw=touring&&t>=63.5&&t<64.9
 drawBow(tourDraw?smoothstep01(t-63.5):charge,tourDraw||mode==='play'&&!panel&&(trial?!trial.wide:aim&&(!strung||charge>=.4)||day===19),day===19?weapon:4)
 const staged=touring&&t>=64.9&&t<72
 if(staged)shot=.85*(t-64.9)/2.23

 const flight=min(1,shot/flightTime)
 arrow.scale.setScalar(staged?1:.68)
 arrow.visible=!day&&(staged?t>=65.22:shot>.14)&&shot<(staged?1.47:.85)
 arrow.position.lerpVectors(from,to,flight)
 const arc=staged?1.6:blockedShot?.02:shotArc
 arrow.position.y+=sin(flight*pi)*arc
 const tangent=to.clone().sub(from)
 tangent.y+=cos(flight*pi)*arc*pi
 arrow.lookAt(tangent.add(arrow.position))
 for(let i=0;i<followers.length;i++){
  const shaft=followers[i],u=(shot-(i+1)*interval)/flightTime
  shaft.visible=aim&&!day&&mode==='play'&&u>.1&&u<1
  if(!shaft.visible)continue
  shaft.position.lerpVectors(from,to,u)
  shaft.position.y+=sin(u*pi)*arc
  tangent.subVectors(to,from);tangent.y+=cos(u*pi)*arc*pi
  shaft.lookAt(tangent.add(shaft.position))
 }
 const age=staged?t-67.13:shot-volleyEnd
 wakeAtFish(staged?age:aim&&hit?age-1.08:-1,hit,from,to)
 const demoImpactAge=demonstrate(dt)??-1
 if(free&&lessonViewAt>=0)hero.visible=false
 if(bowOfferAt>=0&&clock-bowOfferAt>=5.65&&!panel&&!day&&clock-bowOfferAt<8){
  // Turn toward the shooting mark and offer it with the unarmed hand.
  const age=clock-bowOfferAt-5.65
  const reach=smoothstep01(age/.53)*(1-smoothstep01((age-1.55)/.8))
  const teacher=court.get('Arjuna').role
  teacher.rotation.y=T.MathUtils.lerp(.51,Math.atan2(-4,1),reach)
  teacher.userData.regard.z=1.27*reach
 }
 const contact=demoImpactAge>=0?demoImpactAge:age
 const drop=demoImpactAge>=0||aim&&hit&&age>=0&&shot<9?min(1,contact/1.08):0
 swivel.position.y=-5.76*drop*drop
 swivel.rotation.z=drop*3.6
 if(drop>0&&aim)C.lookAt(-29,5.1-4.7*drop*drop,7)
 impact.visible=burst.visible=!day&&(demoImpactAge>=0||age>=0&&age<2.85&&hit)
 if(impact.visible){
  if(demoImpactAge>=0){
   impact.position.set(-29,6,7)
   impact.lookAt(-23,3,11)
  }else{
   impact.position.copy(to);impact.quaternion.copy(C.quaternion);if(aim)impact.lookAt(C.position)
  }
  impact.scale.setScalar(.19+1.61*(1-Math.exp(-contact*2.8)))
  pulse.opacity=1-smoothstep01(contact/1.64)
  burst.position.copy(impact.position);burst.position.y-=.126*contact*contact
  burst.scale.setScalar(.1+1.47*contact);burst.rotation.y=contact*.43
  sparks.material.opacity=.96*(1-smoothstep01(contact/2.85))
 }
 if(panel==='Sound check'||panel==='Settings'||panel==='pause'||panel==='menu'){
  const checking=panel==='Sound check'
  const status=ui.querySelector(checking?'[role=status]':'[data-a="Sound check"]'),text=soundStatus()
  if(status&&status.textContent!==text)status.textContent=text
 }
 const musicPos=mode==='drill'?hero.position:mode==='tour'||mode==='intro'?C.position:pos
 score.frame({day,height:C.position.y,frozen:freeze,x:musicPos.x,z:musicPos.z,yaw:mode==='play'?yaw:C.rotation.y,mode:mode==='drill'?'play':mode,t,halt:paused||mode==='drill'&&turnTime>.28||day===1&&panel==='talk'||!!panel&&!['Settings','Sound check','photo','menu','memory','talk'].includes(panel)})
 if(mode==='vision'&&!studyVision&&!paused)for(const [at,...note] of bowCues)if(old<at&&t>=at&&t-at<1)score.play(...note)
 if(!day){
  // Hold the last complete pose while the score continues on its own clock.
  if(!freeze)players.update(score.movement())
  flowers.update(clock,C,flower===2&&!touring,flower===1&&!touring)
 }
 inFormation.value=mandala.visible
 renderUnits(C,mandala.visible,day>0||reveal)
 stirrup.set(0,0);saddleHand.w=0
 let saddle=riding||escortMounted()||afloat||gallop?1:0
 if(transfer){
  const u=riding?transfer.age:1-transfer.age,side=transfer.side
  if(u>0)stirrup.set(side,u)
  saddle=smoothstep01((u-.22)/.66)
  const grip=smoothstep01((u-.1)/.2)*(1-smoothstep01((u-.73)/.19))
  const lift=smoothstep01((u-.29)/.42)
  stroke.w=.265*smoothstep01((u-.13)/.28)*(1-smoothstep01((u-.69)/.26))
  const reach=side*(.52-.41*lift),height=1.479-.55*lift
  saddleHand.set(reach+.15,height,.29+.17*lift,grip)
  reinHand.set(reach-.15,height,.29+.17*lift)
 }
 animatePeople(C,hero,walkers,clock,stride,saddle,day>0||reveal,mandala.visible,phase,stroke)
 if(!day&&R.shadowMap.enabled)trimShadows(C,sun.position,mode==='play'&&active!==null&&panel!=='photo')
 if(mobile()&&panel!=='photo'&&dt>0&&delta<.15){
  avg=avg*.95+delta*50
  if(++samples>=100){
   samples=0
   const next=avg>33?max(.64,renderScale-.12):avg<20?min(1,renderScale+.06):renderScale
   if(next!==renderScale){renderScale=next;resize()}
  }
 }
 if(panel==='photo'){
  const supported=cameraTools.supported
  cameraTools.render(S,C,bars)
  if(supported&&!cameraTools.supported)drawPanel()
 }else if(panel==='Map'&&!day){
  const overhead=survey(ui.querySelector('.worldMap')!,landmarks,pos,yaw,free?undefined:riderMarker(),delta,i=>afloat||west.inside?[]:streetPath(pos,tripEnd(i),streetBlocked))
  S.fog.density=.0024
  R.render(S,overhead)
 }else if(lookingBack){
  // Cut on the mother's approach. Both views are still and follow live time.
  signalView.copy(C,false)
  if(dispatchState.age<3.78){
   signalView.position.set(-1.33,2.34,11.9)
   signalView.lookAt(-1.25,1.36,20.66)
   signalView.fov=2*Math.atan(Math.max(.254,.486/C.aspect))*180/pi
  }else{
   signalView.position.set(-1.62,1.38,16.4)
   signalView.lookAt(-2.14,C.aspect>1?.84:.94,20.44)
   signalView.fov=2*Math.atan(Math.max(.328,.31/C.aspect))*180/pi
  }
  signalView.updateProjectionMatrix()
  R.render(S,signalView)
 }else if(yardShot()){
  // A fixed cut from the open side of the yard keeps the saddle in view
  // even when the player has backed up to the horse.
  signalView.copy(C,false)
  if(care||!transfer&&journey.tended&&pos.x>hitch.x){
   signalView.position.set(-20.36,2.24,23.08)
   signalView.lookAt(-21.94,1.25,26.91)
  }else if(!transfer){
   signalView.position.set(-23.65,2.63,22.7)
   signalView.lookAt(-22.72,1.23,27.4)
  }else if(transfer.side===-1&&transfer.from.z<hitch.z-1){
   signalView.position.set(-24,3.42,22.84)
   signalView.lookAt(-22.4,1.28,27.4)
  }else if(transfer?.side===-1){
   signalView.position.set(-20.83,3.42,34.2)
   signalView.lookAt(-22.82,1.21,28.12)
  }else{
   signalView.position.set(-17.46,3.24,25.61)
   signalView.lookAt(-22.3,1.21,journey.tended?27.48:27.9)
  }
  signalView.fov=C.aspect<.8?83:45
  signalView.updateProjectionMatrix()
  hero.visible=true
  R.render(S,signalView)
 }else if(lessonViewAt>=0){
  const t=clock-lessonViewAt
  signalView.copy(C,false)
  if(free){
   const still=matchMedia('(prefers-reduced-motion: reduce)').matches
   if(t>=5.65){
    signalView.position.set(-27.76,3.02,22.46)
    signalView.lookAt(-27.18,.89,16.58)
    signalView.fov=C.aspect<.8?88:38
   }else if(t<1.76){
    signalView.position.set(-21.25-.29*(still?1.5:t),2.1,14.68)
    signalView.lookAt(-25.21,1.46,15.65)
    signalView.fov=C.aspect<.8?65:46
   }else if(t<3.04){
    // Hold the view steady so the reflected pass reads from right to left.
    signalView.position.set(-32.4,3.4,16.16)
    signalView.lookAt(-27.25,2*pool.position.y-target.position.y,9)
    signalView.fov=C.aspect<.8?47:31
   }else if(still){
    signalView.position.set(-31.2,1.93,14.8)
    signalView.lookAt(-28.5,3.7,7.6)
    signalView.fov=C.aspect<.8?68:61
   }else{
    const follow=smoothstep01((t-releaseAt)/volleyEnd)
    signalView.position.set(-31.2,1.93,14.8)
    signalView.position.lerp(V(-31.55,3.24,10.74),follow)
    signalAim.copy(fishImage())
    signalAim.y=target.position.y+swivel.position.y
    signalAim.x+=.58*follow-.38
    signalView.lookAt(signalAim)
    signalView.fov=(C.aspect<.8?64:42)-follow*10
   }
   signalView.updateProjectionMatrix()
  }else if(t<1.35){
   signalView.position.set(-21.4-t*.38,2.15,14.1)
   signalView.lookAt(-25.24,1.38,15.53)
  }else{
   const lift=smoothstep01((t-2.28)/.71)
   const follow=smoothstep01((t-releaseAt)/volleyEnd)
   signalView.position.set(-24.36,2.1,15.38)
   signalView.position.lerp(V(-23.06,3.47,11.19),follow)
   signalAim.copy(fishImage()).lerp(aperture.position,lift)
   signalAim.lerp(V(-29,6+swivel.position.y,7),follow)
   signalView.lookAt(signalAim)
   signalView.fov=(C.aspect<.8?67:42)-follow*13
   signalView.updateProjectionMatrix()
  }
  R.render(S,signalView)
 }else if(!day&&mode==='play'&&!panel&&clock-signalAt<5.7&&onStair(pos.x,pos.z)&&pos.x>16&&
           !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const t=clock-signalAt
  const blend=smoothstep01(t/1.65)*smoothstep01((5.7-t)/1.6)
  signalView.copy(C,false)
  signalEye.set(13-t*2.3,27,33)
  signalAim.set(43-t*6,6,-9)
  signalView.position.lerp(signalEye,blend)
  signalView.lookAt(signalAim)
  signalView.quaternion.slerp(C.quaternion,1-blend)
  R.render(S,signalView)
 }else R.render(S,C)
}
frame(performance.now())

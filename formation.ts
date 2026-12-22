import * as T from 'three'
const {PI,sin,cos,atan2,hypot,abs,max,min}=Math
const sector=PI/3
export const radius=i=>9+i*6
export const start=.17,span=.79,spacing=1.12

// In an opening, remember which side the player entered from. Reversing
// only changes the count after the whole depth of the file is behind us.
const depth=1.53
export function ringsCleared(r,previous=0){
 for(let i=6;i>=0;i--){
  const mid=radius(i),outside=6-i
  if(r>=mid+depth-.0001)return outside
  if(r>mid-depth+.0001)return min(outside+1,max(outside,previous))
 }
 return 7
}

// The rearguard occupies the tail of each sector on the way back.
// Mesh placement, collision, guidance and the aerial tracks share this count.
export const reserves=[0,0,1,2,3,5,6]
export const lastFile=i=>Math.floor(span*radius(i)/spacing)
export const extraFiles={value:false}
export function opening(i,angle,rings){
 const mid=radius(i)
 const width=(lastFile(i)+(extraFiles.value?reserves[i]:0))*spacing/mid
 const center=rings[i].rotation.y+start+(width-sector)/2
 const nearest=center+sector*Math.round((angle-center)/sector)
 const half=(sector-width)/2-(i===6?1.48:i>2?.96:.74)/mid
 return {nearest,half}
}

// A file can overtake a runner even beyond its centre. Resolve to the
// entry side from the last complete crossing, never from the current radius.
export function threadGap(pos,rings,cleared){
 const r=hypot(pos.x,pos.z)
 for(let i=0;i<7;i++){
  const mid=radius(i)
  if(abs(r-mid)>=depth-.0001)continue
  const angle=atan2(pos.x,pos.z)
  const {nearest,half}=opening(i,angle,rings)
  if(abs(angle-nearest)<half)return
  const side=cleared<=6-i?1:-1
  const retreat=mid+side*2.96
  pos.x=retreat*sin(angle);pos.z=retreat*cos(angle)
  return i+1
 }
}

// A fixed north-up orientation keeps a drag on the ground heading legible.
// Fit the flags as well as the player, including a player outside the ranks.
export function birdView(camera,pos,lift,yaw){
 const v=Math.tan(camera.fov*PI/360)
 const scale=max(1.12,1/(1-min(.35,47/min(innerWidth,innerHeight))))
 const h=scale*max(48,abs(pos.z),max(48,abs(pos.x))/camera.aspect)/v+3
 const origin=camera.position.clone()
 const aim=origin.clone().addScaledVector(camera.getWorldDirection(new T.Vector3()),6)
 camera.position.lerp(new T.Vector3(0,h,0),lift)
 const bearing=atan2(sin(yaw),cos(yaw))
 const angle=bearing*(1-T.MathUtils.smoothstep(lift,.36,.94))
 const reach=Math.hypot(aim.x-origin.x,aim.z-origin.z)*(1-lift)
 camera.rotation.set(-atan2(camera.position.y-aim.y*(1-lift),reach),angle,0,'YXZ')
}

export function marker(camera,pos,yaw){
 camera.updateMatrixWorld()
 const p=pos.clone().project(camera)
 const tip=pos.clone().add(new T.Vector3(-sin(yaw),0,-cos(yaw))).project(camera)
 const a=atan2((tip.x-p.x)*camera.aspect,tip.y-p.y)
 return `<svg aria-label="Your position and heading" viewBox="-18 -18 36 36" width="36" height="36" style="position:absolute;left:${(50+p.x*50).toFixed(2)}%;top:${(50-p.y*50).toFixed(2)}%;transform:translate(-50%,-50%) rotate(${a.toFixed(3)}rad);filter:drop-shadow(0 1px 3px #140c16)">
 <circle r="9" stroke="#fff1bc" stroke-width="1.5" fill="#11152d" fill-opacity=".88"/>
 <path d="M0 -17L6 -6L0 -8L-6 -6Z" fill="#fff7d1" stroke="#43240e"/>
 <circle r="4" fill="#66f7e7" stroke="#fffded"/></svg>`
}

// The tread and the scuffed soil sample the same angles as the moving files.
// This keeps the planted foot still through pauses, camera changes and replay.
export const direction=i=>i%2?1:-1
export const turns=new Float32Array(7)
const offset=new Float64Array(7)
const velocity=new Float64Array(7)
export function rotateRanks(rings,time,dt=0,returning=false,phase?:Float64Array){
 extraFiles.value=returning
 rings.forEach((g,i)=>{
  const rate=direction(i)*(.09-i*.007)
  // Keep angular phase continuous when the files quicken or the player
  // opens the aerial view. The tour retains its original choreography.
  const surge=returning?.62+.26*sin(time*1.43+i*2.71):0
  if(returning)offset[i]+=dt*rate*surge
  else offset[i]=0
  velocity[i]=rate*(1+surge)
  g.rotation.y=time*rate+offset[i]+(phase?.[i]??0)
  if(g.userData.reserve){
   g.userData.reserve.rotation.y=g.rotation.y
   g.userData.reserve.visible=returning
  }
  turns[i]=g.rotation.y
 })
}

export const tracks=`
 if(inFormation){
  float r=length(q);
  int file=int(clamp(floor((r-6.)/6.),0.,6.));
  float mid=9.+6.*float(file);
  float end=.17+floor(.79*mid/1.12)*1.12/mid;
  if(extraFiles)end+=float(int[7](${reserves.join(',')})[file])*1.12/mid;
  // Wrap around the middle of the gap, including files beyond 60 degrees.
  float seam=(.17+end-1.04719755)*.5;
  float a=seam+mod(atan(q.x,-q.y)-turns[file]-seam,1.04719755);
  float edge=min(1.53-abs(r-mid),min(a-.17,end-a)*mid+.57);
  float high=smoothstep(6.,36.,cameraPosition.y);
  float dust=(grit-.5)*.24+.13*sin(q.y*7.+sin(q.x*4.))+.08*sin(q.x*10.);
  float mask=smoothstep(-.21,.94,edge+dust+high*.4);
  vec3 pigment=file%2==0?vec3(.004,.020,.077):vec3(.177,.006,.004);
  diffuseColor.rgb=mix(diffuseColor.rgb,pigment,mask*mix(.21+.09*grit,.995,high));
 }
`

// Point toward the middle of the moving passage, with half a crossing
// of lead. Only assisted practice turns the camera toward this bearing.
export function nextOpening(pos,rings,cleared,outward){
 const i=outward?7-cleared:6-cleared
 if(i<0||i>6)return {x:0,z:0,open:true,closing:false}
 const mid=radius(i),angle=atan2(pos.x,pos.z)
 const {nearest,half}=opening(i,angle,rings)
 const sign=outward?1:-1
 const remaining=max(0,depth+(mid-hypot(pos.x,pos.z))*sign)
 const lead=velocity[i]*min(.34,remaining/10)
 const open=abs(nearest-angle)<half
 const closing=open&&abs(nearest+2*lead-angle)>half
 const r=mid+sign*(open?2.5:-2.03)
 return {x:r*sin(nearest+lead),z:r*cos(nearest+lead),open,closing}
}

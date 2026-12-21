import * as T from 'three'
import {model} from './procession'

const {sin,cos,abs,PI}=Math
const smooth=(n,a,b)=>T.MathUtils.smoothstep(n,a,b)

// Leg pairs give the rotation at the shoulder or hip and the fold at the
// carpus or hock. The last value sets clearance under the hoof.
const strides=[
 [[.47,-1.11,.28],[-.26,0,0],[-.19,.12,0],[.35,.44,.18]],
 [[-.32,-.04,0],[.58,-.21,.12],[.34,.43,.16],[-.19,.05,0]],
 [[.49,-.95,.41],[.87,-1.45,.67],[-.05,.14,0],[-.29,.18,0]],
 [[-.34,-.08,.085],[.44,-.129,0],[.17,.17,0],[-.37,.16,.06]]
]
export function team(parent,put){
 const gold=0xfabc4d,walnut=0x582519
 const ball=(x,y,z,r,col)=>put('o',x,y,z,r,r,r,col)
 function trace(a,b,r,col){
  const [x,y,z]=b.map((n,i)=>n-a[i]),l=Math.hypot(x,y,z)
  put('c',a[0]+x/2,a[1]+y/2,a[2]+z/2,r,l+.003,r,col,Math.atan2(x,z),0,Math.acos(y/l))
 }
 function strap(knots,r,col,sag=0){
  for(let j=1;j<knots.length;j++){
   let a=knots[j-1],b=knots[j],last=a
   const n=sag?6:1
   for(let i=1;i<=n;i++){
    const t=i/n,p=a.map((v,k)=>v+(b[k]-v)*t)
    p[1]-=4*t*(1-t)*sag*Math.abs(a[2]-b[2])
    trace(last,p,r,col);last=p
   }
  }
 }
 const contacts=[],grit=[]
 let seed=752
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function dust(x,z,r){
  contacts.push([x,z,r])
  for(let j=0;j<49;j++){
   const t=rand()
   grit.push(x+(rand()-.5)*(.19+t*.41),.025+t*rand()*.35,z+t*.77+rand()*.1)
  }
 }
 for(const s of [-1,1]){
  dust(s*1.139,0,.29)
  strap([[s*.55,.87,-.56],[s*.54,.842,-1.62],[s*.56,1.284,-3.49]],.046,walnut)
  ball(s*.56,1.284,-3.49,.069,gold)
 }
 trace([-2.14,1.284,-3.49],[2.14,1.284,-3.49],.038,walnut)
 for(let i=0;i<4;i++){
  const X=(i-1.5)*1.126,Z=[-3.1,-3.43,-3.23,-3.32][i]
  const horse=model(parent,'Steed',X,0,Z)
  const g=horse.geometry=horse.geometry.clone(),p=g.attributes.position
  const rise=[.018,-.046,.209,.057][i],nod=[-.135,.086,.058,-.06][i]
  // Transform the bit with the head and attach each rein to that very point.
  function pose(x,y,z){
   const neck=smooth(y,1.41,1.88)*smooth(-z,.35,1.01)
   const nodAngle=nod*neck
   const dy=y-1.53,dz=z+.56
   y=1.53+dy*cos(nodAngle)-dz*sin(nodAngle)
   z=-.56+dy*sin(nodAngle)+dz*cos(nodAngle)
   x+=[-.118,.058,-.043,.155][i]*neck
   const tilt=rise*smooth(y,.01,.88)
   const a=y-1.19,b=z-.59
   return [x,1.19+a*cos(tilt)-b*sin(tilt),.59+a*sin(tilt)+b*cos(tilt)]
  }
  const legs=[[],[],[],[]]
  for(let v=0;v<p.count;v++){
   let x=p.getX(v),y=p.getY(v),z=p.getZ(v)
   const back=z>0
   if(z>.986&&y<1.54){
    const flow=smooth(1.54-y,0,1.15)
    x+=flow*(.18*sin(i*4)+.083*sin(y*7))
    z+=flow*(.44+.12*i);y+=flow*(.27+.048*i)
   }else if(y<1.165&&abs(x)>.04&&(back?z>.31:z<-.256)){
    const j=(back?2:0)+(x>0?1:0),[swing,fold]=strides[i][j]
    const k=back?.828:-.536,h=back?.59:-.507
    const f=fold*(1-smooth(y,.47,.7)),u=y-.578,w=z-k
    const a=.578+u*cos(f)-w*sin(f)-1.165,b=k+u*sin(f)+w*cos(f)-h
    const r=swing*(1-smooth(y,.72,1.165))
    const weight=1-smooth(y,.15,.957)
    const height=1.165+a*cos(r)-b*sin(r)
    z=h+a*sin(r)+b*cos(r)
    legs[j].push([v,weight,y]);y=height
   }
   p.setXYZ(v,...pose(x,y,z))
  }
  legs.forEach((vertices,j)=>{
   let low=3,hoof=0
   for(const [v] of vertices)if(p.getY(v)<low){low=p.getY(v);hoof=v}
   const clearance=strides[i][j][2]
   // Keep the bearing surface level even when the cannon bone is angled.
   for(const [v,w,rest] of vertices){
    const y=p.getY(v)+(.003+clearance-low)*w
    p.setY(v,clearance?y:T.MathUtils.lerp(rest,y,smooth(rest,.09,.32)))
   }
   if(clearance<.09)dust(X+p.getX(hoof),Z+p.getZ(hoof)+.045,.18)
  })
  g.computeVertexNormals();g.computeBoundingSphere()
  for(const s of [-1,1]){
   const [x,y,z]=pose(s*.123,1.742,-1.475)
   const bit=[X+x,y,Z+z],side=i<2?-1:1
   const grip=[-.337+side*.248,2.205-side*.052,-.497]
   const guide=[X+s*.403,1.69+rise*1.24,Z-.422]
   const cheek=[X+s*.285+x*.42,y-.018,Z-.947]
   strap([bit,cheek,guide,grip],.009,0x391c18,.021)
   const anchor=pose(s*.302,1.544,-.373)
   trace([X+anchor[0],anchor[1],Z+anchor[2]],guide,.017,gold)
   ball(bit[0],bit[1],bit[2],.029,gold)
   ball(guide[0],guide[1],guide[2],.032,gold)
   const buckle=[X+s*.436,1.284,-3.49]
   strap([[X+s*.317,1.282+rise,Z-.672],buckle,[X+s*.422,1.155,Z+.84],[side*.78,.94,-.805]],.019,walnut)
   const hip=pose(s*.355,1.27,.446)
   trace([X+hip[0],hip[1],Z+hip[2]],[X+s*.424,1.187,Z+.463],.025,walnut)
   ball(X+s*.424,1.187,Z+.463,.033,gold)
   ball(buckle[0],buckle[1],buckle[2],.058,gold)
  }
 }
 const cloud=new T.BufferGeometry()
 cloud.setAttribute('position',new T.Float32BufferAttribute(grit,3))
 parent.add(new T.Points(cloud,new T.PointsMaterial({size:.02,color:0xffcb8e,transparent:true,depthWrite:false,opacity:.39})))
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=512
 const ctx=canvas.getContext('2d')
 ctx.scale(80,80);ctx.translate(3.2,5.1)
 for(const [x,z,r] of contacts){
  for(const [offset,size,color] of [[0,r,'#200b08fa'],[.28,.45,'#fac8783d']] as const){
   const grad=ctx.createRadialGradient(x,z+offset,0,x,z+offset,size)
   grad.addColorStop(0,color);grad.addColorStop(1,'transparent')
   ctx.fillStyle=grad;ctx.fillRect(x-size,z+offset-size,2*size,2*size)
  }
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const shadows=new T.Mesh(new T.PlaneGeometry(6.4,6.4),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
 shadows.rotation.x=-PI/2;shadows.position.set(0,.004,-1.9);parent.add(shadows)
}

// Arjuna's standard. All of the goldwork shares the cloth's UVs, including on the reverse.
export function standard(parent){
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=640
 const g=canvas.getContext('2d')!
 const red='#78142a',shade='#ae471b',light='#fff1ae'
 const silk=g.createLinearGradient(0,0,0,640)
 silk.addColorStop(0,'#94152a');silk.addColorStop(.52,'#be2425');silk.addColorStop(1,'#841325')
 g.fillStyle=silk;g.fillRect(0,0,1024,640)
 const gold=g.createLinearGradient(0,80,0,560)
 gold.addColorStop(0,'#ffd969');gold.addColorStop(.37,'#fff2ae');gold.addColorStop(.8,'#ffc443');gold.addColorStop(1,'#ffdf7d')
 g.lineJoin='round';g.lineCap='round'
 function draw(path:string,fill:string|CanvasGradient|null=gold,stroke:string|CanvasGradient=red,width=6){
  const p=new Path2D(path)
  if(fill){g.fillStyle=fill;g.fill(p)}
  g.strokeStyle=stroke;g.lineWidth=width;g.stroke(p)
 }
 for(const n of [9,19,43,51]){
  g.lineWidth=n===19?7:3;g.strokeStyle=gold;g.strokeRect(n,n,1024-2*n,640-2*n)
 }
 for(let k=0;k<2;k++){
  for(let i=0;i<30;i++){
   const x=32+32*i
   draw('M'+x+' 33l16 -8 16 8 -16 8Z',gold,shade,1)
  }
  for(let i=0;i<18;i++){
   const y=32+32*i
   draw('M33 '+y+'l8 16 -8 16 -8 -16Z',gold,shade,1)
  }
  g.translate(1024,640);g.rotate(PI)
 }
 // Returning tail and the fluted head of the gada.
 draw('M598 494 C900 560 921 98 751 95 C647 93 630 233 716 238 C792 244 791 152 734 161 C775 171 753 222 719 208 C673 188 710 110 773 139 C888 195 761 474 622 428Z')
 draw('M646 469 C826 461 903 173 775 119',null,shade,5)
 g.save();g.translate(244,196);g.rotate(-.29)
 draw('M-15 52H15V374H-15Z')
 draw('M0 -121 L18 -87 Q124 -14 33 66 L28 87 H-28 L-33 66 Q-124 -14 -18 -87Z')
 draw('M-55 -8H55 M-33 65H33 M-18 -78H18 M0 -76Q-51 -10 -8 59 M0 -76Q51 -10 8 59',null,shade,9)
 g.restore()
 // Crest, cheek, projecting muzzle, ear and jaw in left profile.
 draw('M448 224 Q414 255 409 284 L385 302 L401 322 Q357 344 378 362 L392 367 Q380 402 434 404 L452 400 L438 447 L635 475 Q594 412 607 361 L648 384 Q646 337 613 303 L637 304 Q622 259 581 235Z')
 draw('M415 292 Q450 266 485 292 Q451 282 433 306Z',red,red,4)
 draw('M426 302 Q441 295 460 298 Q443 317 426 302 M405 346 Q447 331 458 360 Q433 346 405 346 M386 365 Q427 374 448 359',null,red,6)
 draw('M501 296 C511 232 594 259 564 313 Q551 339 525 322 C555 306 548 279 521 288Z',shade,red,5)
 draw('M483 316 Q493 369 447 390 Q496 389 508 347 L525 373 L539 348 L574 374 L568 333 Q558 353 531 339Z',shade,shade,3)
 draw('M547 322a19 19 0 1 1 -1 0',gold,red,6)
 draw('M425 241 Q433 188 455 171 L462 145 L493 134 L514 77 L540 135 L568 146 L576 171 Q611 190 617 242Z')
 draw('M432 209Q515 170 609 211 M451 176Q514 151 579 175 M421 245Q518 207 622 244',null,shade,10)
 draw('M514 179l27 36 -27 39 -27 -39Z',red,gold,6)
 draw('M514 201l10 14 -10 14 -10 -14Z',light,light,2)
 // Mantle, armlet and hand clasped about the shaft.
 draw('M451 399 Q498 458 585 380 C656 376 709 445 731 527 Q605 590 411 545 L398 497 Q351 535 304 501 L269 426 Q264 389 302 390 L334 404 L355 443 Q405 387 451 399Z')
 draw('M417 411 Q513 575 615 387 M400 431 Q518 620 641 403 M385 457 Q419 450 406 512 M571 532 Q628 440 683 474',null,red,11)
 draw('M289 412l37 -8 M295 433l39 -9 M311 473l49 -21 M588 533Q640 459 697 498',null,shade,7)
 for(let i=0;i<640;i+=3){g.fillStyle='#2c0b1715';g.fillRect(0,i,1024,1)}
 for(let i=0;i<1024;i+=4){g.fillStyle='#ffdd9010';g.fillRect(i,0,1,640)}
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const material=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.82,emissiveMap:map,emissive:0x765337})
 const cloth=new T.PlaneGeometry(1.78,1.1,28,8)
 const mesh=new T.Mesh(cloth,material)
 mesh.position.set(.897+.89,3.82,.572)
 mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh)
 const p=cloth.attributes.position,uv=cloth.attributes.uv
 return (time:number)=>{
  for(let i=0;i<p.count;i++){
   const u=uv.getX(i),v=uv.getY(i),t=time*.63-7*u+v*.44
   p.setXYZ(i,1.78*(u-.5),1.1*(v-.5)+u*(.044*sin(t)-.065),u*(.23+.112*sin(t)))
  }
  p.needsUpdate=true;cloth.computeVertexNormals()
 }
}

import * as T from 'three'

const {sin,cos,PI,abs,pow}=Math,tau=PI*2
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const colour=n=>new T.Color(n)
const smooth=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)

// A single indexed surface per finish. Curved fields share their boundaries
// with the edging, even across the dent in the back of the circlet.
function surface(){
 const xyz=[],rgb=[],indices=[]
 function patch(cols,rows,point,shade){
  const start=xyz.length/3
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
   const u=i/cols,v=j/rows,p=point(u,v),c=shade(u,v,p)
   xyz.push(p.x,p.y,p.z);rgb.push(c.r,c.g,c.b)
   if(i&&j){
    const k=start+j*(cols+1)+i
    indices.push(k-cols-2,k-cols-1,k,k-cols-2,k,k-1)
   }
  }
 }
 function geometry(){
  const g=new T.BufferGeometry()
  g.setIndex(indices)
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  g.computeVertexNormals()
  return g
 }
 function attach(parent,metalness=0,roughness=.68){
  const mesh=new T.Mesh(geometry(),new T.MeshStandardMaterial({vertexColors:true,metalness,roughness,side:T.DoubleSide}))
  mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh)
  return mesh
 }
 return {patch,geometry,attach}
}

function circlet(parent){
 const work=surface()
 const gild=colour(0xffcf64),bronze=colour(0x85401c),rim=colour(0xffdd86)
 function at(a,y,offset=0){
  const dent=.035*Math.exp(-((a%tau-2.53)**2)/.045)
  const r=.336+.037*y+.005*sin(a*3)-dent+offset
  return V(r*sin(a),y+.004*cos(5*a)-dent*.69,r*cos(a))
 }
 const profile=[
  [.001,-.024,0x5a2618],[.001,.009,0xb97430],[.013,.016,0xfbd063],
  [.025,.009,0x8c401e],[.032,.014,0xffdb7c],[.039,.004,0xd48b34],
  [.043,0,0x701822],[.111,0,0xa12d29],[.114,.009,0xc77a2b],
  [.122,.016,0xffdf71],[.132,.011,0xb56a23],[.139,.016,0xffd677],
  [.146,.009,0xffdd82],[.146,-.018,0xefa946],[.137,-.024,0x6c341e],
  [.126,-.024,0xb77530],[.116,-.023,0x602821],[.041,-.023,0x48191a],
  [.029,-.024,0xa05927],[.001,-.024,0x5a2618]
 ]
 for(let j=1;j<profile.length;j++){
  const [y,r,c]=profile[j-1],[Y,R,C]=profile[j]
  work.patch(144,1,(u,v)=>at(u*tau,v?Y:y,v?R:r),(u,v)=>colour(v?C:c).multiplyScalar(.89+.1*sin(93*u)+.075*cos(377*u)))
 }
 function wire(curve,r,n=24){
  work.patch(n,6,(u,v)=>{
   const p=curve(u),axis=curve(Math.min(1,u+.001)).sub(curve(Math.max(0,u-.001))).normalize()
   const across=axis.clone().cross(V(p.x,0,p.z)).normalize()
   return p.addScaledVector(across,r*cos(v*tau)).addScaledVector(axis.cross(across),r*sin(v*tau))
  },(u,v)=>bronze.clone().lerp(rim,.6+.38*cos(v*tau)))
 }
 function stone(a,y,offset,w,h,d,c){
  work.patch(w<.01?6:14,w<.01?4:8,(u,v)=>{
   const t=(v-.5)*PI,dx=w*cos(t)*sin(u*tau)
   return at(a+dx/.343,y+h*sin(t),offset+d*cos(t)*cos(u*tau))
  },(u,v)=>colour(c).multiplyScalar(.59+.65*v).lerp(colour(0xfff6dc),.67*Math.exp(-((u-.86)**2+(v-.68)**2)*115)))
 }
 for(let i=0;i<12;i++){
  const a=i*tau/12+.11
  const hero=i===0,h=hero?.212:i%2?.095:.142
  const gem=i%2?0xac2031:0x007a79
  // A fluted lotus and two open scrolls rise from each stone setting.
  for(let k=-1;k<=1;k++){
   const tall=k?h*.69:h,base=.129
   const outline=(u,v)=>{
    const w=.118*pow(Math.max(0,sin(PI*u)),.79)*(1-.29*u)
    return at(a+k*.174*pow(u,1.28)+v*w*(k?.72:1),base+tall*u,
     .008+.026*sin(PI*u)*(1-.76*abs(v))+.018*u*u-(k?.009:0))
   }
   work.patch(6,12,(v,u)=>outline(u,2*v-1),(v,u)=>bronze.clone().lerp(gild,.22+.68*abs(cos(v*PI*2))+.09*u))
   wire(u=>outline(u,0),.0034,12)
   for(const s of [-1,1])wire(u=>outline(u,s),.0035,14)
  }
  for(const s of [-1,1]){
   wire(u=>at(a+s*(.087+.151*u),.078+.027*sin(u*PI),.013),.004,10)
   wire(u=>at(a+s*(.087+.151*u),.078-.027*sin(u*PI),.013),.004,10)
   wire(u=>at(a+s*(.176+.069*cos(-1.57+u*5.5)*(1-.61*u)),.176+.046*sin(-1.57+u*5.5)*(1-.61*u),.017),.005,19)
  }
  for(let k=0;k<8;k++)stone(a+k*tau/96,.031,.014,.005,.005,.005,0xffce66)
  stone(a,.079,.009,.047,.047,.014,0x733215)
  stone(a,.079,.016,.043,.043,.016,0xffce60)
  stone(a,.079,.026,.033,.033,.015,gem)
  stone(a+PI/12,.079,.011,.012,.014,.011,0xffe1a3)
  if(i%2===0){
   stone(a,.133+h*.35,.033,.025,.039,.012,0xffdc76)
   stone(a,.133+h*.35,.044,.018,.031,.011,hero?0x087e88:0x931b31)
  }
 }
 const crown=work.attach(parent,.29,.37)
 crown.position.set(-.195,.043,0)
 crown.rotation.set(.188,-.09,-.103)
}

function flower(parent){
 const plant=surface()
 const stem=u=>V(.475-.067*sin(u*PI)+.024*sin(u*tau),-.012+.516*u,.043*sin(PI*u)-.021)
 plant.patch(10,26,(v,u)=>stem(u).add(V(cos(v*tau),0,sin(v*tau)).multiplyScalar(.013-.005*u)),
  (v,u)=>colour(0x385521).lerp(colour(0xa1b650),.31+.26*cos(v*tau)+.12*u))
 function leaf(start,a,length,width,rise){
  plant.patch(10,18,(v,u)=>{
   const s=2*v-1,w=width*s*pow(sin(PI*u),.86)
   return V(w,rise*u+length*.22*sin(PI*u)-abs(w)*.44+.007*sin(u*8)*s,length*u).applyAxisAngle(V(0,1,0),a).add(start)
  },(v,u)=>colour(0x205537).lerp(colour(0xa7bd49),v===.5?.87:.09+.32*u+.1*sin(21*u+abs(v-.5)*4)))
 }
 leaf(stem(.28),-1.99,.197,.053,.078)
 leaf(stem(.43),1.17,.232,.063,.114)
 leaf(stem(.61),2.88,.141,.042,.086)
 const base=stem(1)
 for(let i=0;i<8;i++)leaf(base.clone().add(V(0,-.034,0)),i*PI/4,.081,.022,.078)
 plant.patch(32,12,(v,u)=>base.clone().add(V(.056*sin(PI*u)*cos(v*tau),.033-.054*cos(PI*u),.056*sin(PI*u)*sin(v*tau))),
  (v,u)=>colour(0xc34613).lerp(colour(0xffde56),u))
 for(let i=0;i<31;i++){
  const a=i*2.4,r=.052*Math.sqrt((i+.5)/31),h=.104-.023*r/.052
  plant.patch(5,2,(v,u)=>base.clone().add(V(r*cos(a)*(.7+.3*u)+.002*cos(tau*v),.032+(h-.046)*u,r*sin(a)*(.7+.3*u)+.002*sin(tau*v))),
   (v,u)=>colour(0xf9aa34))
  plant.patch(7,6,(v,u)=>base.clone().add(V(r*cos(a)+.009*cos(tau*v)*sin(PI*u),h-.024*(1-u),r*sin(a)+.009*sin(tau*v)*sin(PI*u))),
   (v,u)=>colour(0xffaa25).lerp(colour(0xffef92),u))
 }
 plant.attach(parent)
 const blade=surface()
 blade.patch(12,20,(v,u)=>{
  const s=2*v-1,t=sin(PI*u)
  return V(.078*s*pow(t,.74)*(.72+.38*u),u*.236,
    .022+.071*t+.009*u-.026*s*s*t+.004*cos(s*PI*3)*t+.018*u**7)
 },(v,u)=>colour(0xa30842).lerp(colour(0xff658a),smooth(u,0,.57)).lerp(colour(0xffdbbc),smooth(u,.52,1)*.85)
   .multiplyScalar(.95+.049*cos(v*6*PI)+.04*sin(v*PI)))
 const petals=new T.InstancedMesh(blade.geometry(),new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.79}),27)
 petals.position.copy(base);petals.castShadow=petals.receiveShadow=true
 petals.boundingSphere=new T.Sphere(V(),.34);parent.add(petals)
 const pivot=new T.Object3D()
 return (growth,clock)=>{
  let i=0
  for(let row=0;row<3;row++)for(let k=0;k<11-2*row;k++){
   const a=k*tau/(11-2*row)+row*.92
   const opening=smooth(growth*1.28-.14*row+.027*sin(a*4),0,1)
   const scale=1-row*.177+.043*sin(i*3.61)
   pivot.scale.set(scale,scale,scale)
   pivot.rotation.set(.08+opening*(1.25-.32*row)+.044*cos(i*4)+.023*sin(clock*1.9+i),a,.043*sin(i),'YXZ')
   pivot.updateMatrix();petals.setMatrixAt(i++,pivot.matrix)
  }
  petals.instanceMatrix.needsUpdate=true
 }
}


export function silence(parent,put){
 circlet(parent)
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512
 const g=canvas.getContext('2d')!
 function contact(x,z,r,a){
  const u=(x+1)*256,v=(z+1)*256
  const shade=g.createRadialGradient(u,v,0,u,v,r*256)
  shade.addColorStop(0,'rgba(38,10,4,'+a+')');shade.addColorStop(1,'rgba(41,13,6,0)')
  g.fillStyle=shade;g.fillRect(0,0,512,512)
 }
 contact(-.154,.017,.57,.86);contact(.475,-.021,.155,.73)
 for(let i=0;i<64;i++){
  const a=i*tau/64
  contact(-.195+.321*sin(a),.321*cos(a),.135,.27+.068*cos(a))
 }
 for(let i=0;i<42;i++){
  const a=i*2.4,r=.034+.053*abs(cos(i*2.31)),s=.005+.012*abs(sin(i*3.42))
  put('l',.476+r*sin(a),-.008,-.021+r*cos(a),s*1.51,s*.64,s,i%2?0xa65529:0xa96232,a)
 }
 for(let i=0;i<260;i++){
  const a=i*2.4,r=.345+.155*sin(i*7.14)*abs(cos(i*2.53)),x=-.195+r*sin(a),z=r*cos(a)
  if(z+.46*(x+.195)>.07||i%4===0){
   const s=.006+.02*abs(cos(i))**3
   put('l',x,-.008,z,s*1.72,s*.66,s,[0x8a4423,0x9a5631,0xbd7543][i%3],a)
   contact(x,z,s*2.7,.42)
  }
 }
 const stain=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false}))
 stain.position.y=-.008;stain.rotation.x=-PI/2;parent.add(stain)
 return flower(parent)
}

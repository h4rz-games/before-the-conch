import * as T from 'three'

const {sin,cos,PI}=Math
// Local +X runs from the nock to the cutting point.
export function arrow(plume:number){
 const xyz:number[]=[],colors:number[]=[],indices:number[]=[]
 const gilt=0xffbc4c,bone=0xffedbc,reed=0x874222,iron=0x293047
 function point(x:number,y:number,z:number,color:number){
  colors.push(...new T.Color(color).toArray())
  return xyz.push(x,y,z)/3-1
 }
 function quad(a,b,c,d){indices.push(a,b,c,c,d,a)}
 const profile=[
  [-.632,.011,bone],[-.612,.017,bone],[-.58,.015,plume],[-.561,.015,gilt],
  [-.554,.012,reed],[-.303,.012,reed],[-.3,.015,gilt],[-.279,.015,gilt],
  [-.274,.012,reed],[.323,.012,reed],[.33,.015,plume],[.383,.015,plume],
  [.385,.018,gilt],[.42,.018,gilt],[.451,.017,iron]
 ]
 for(const [j,[x,r,c]] of profile.entries()){
  for(let i=0;i<6;i++){
   const t=PI*i/3,k=point(x,r*cos(t),r*sin(t),c),l=i===5?k-5:k+1
   if(j)quad(k-6,l-6,l,k)
  }
 }
 // Barred, swept feathers with a cut shoulder and silk binding.
 for(let i=0;i<3;i++){
  const t=i*2*PI/3,tips=[[-.57,.062],[-.53,.071],[-.51,.069],[-.493,.065],[-.463,.06],[-.441,.055],[-.395,.044],[-.31,.013]]
  for(let j=1;j<tips.length;j++){
   const col=[plume,gilt,bone,plume,bone,plume,plume][j-1]
   for(const [x,r] of tips.slice(j-1,j+1)){
    point(x+(r-.013)*.65,.01*cos(t),.01*sin(t),col)
    point(x,r*cos(t),r*sin(t),col)
   }
   const k=xyz.length/3
   quad(k-4,k-3,k-1,k-2)
  }
 }
 // Two bevels per face and a central bronze ridge.
 for(const s of [-1,1])for(const f of [-1,1]){
  const a=point(.399,0,f*.014,gilt),b=point(.37,s*.068,0,iron)
  const c=point(.49,s*.049,0,0x7a8591),d=point(.494,0,f*.023,0x424254)
  const tip=point(.664,0,0,0x87909b)
  quad(a,b,c,d);indices.push(d,c,tip)
  const edge=point(.36,s*.081,0,bone),mid=point(.495,s*.057,0,bone)
  quad(b,edge,mid,c);indices.push(c,mid,tip)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(indices);g.computeVertexNormals()
 return g
}

export function volley(armies,day1,rnd){
 const arrows=[]
 const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.59})
 for(const side of [-1,1]){
  const g=arrow(side>0?0x00878f:0xd02224)
  const sky=new T.InstancedMesh(g,material,140),near=new T.InstancedMesh(g,material,4)
  armies.add(sky);day1.add(near);arrows.push(sky,near)
  const shaft=new T.Object3D()
  function place(mesh,index,x,y,z,slope,drift,roll,size){
   shaft.position.set(x,y,z)
   shaft.rotation.set(roll,Math.atan2(-drift,side),Math.atan2(slope,Math.hypot(1,drift)),'YZX')
   shaft.scale.setScalar(size);shaft.updateMatrix()
   mesh.setMatrixAt(index,shaft.matrix)
  }
  for(let i=0;i<140;i++){
   // Three draws per arrow preserve all subsequent seeded scenery.
   const x=rnd()*44-22,h=3.5+14*rnd(),z=rnd()*86-43
   const crest=7*sin(i*1.34+side),range=23+Math.abs(crest)+3*cos(i*.53)
   const u=(x-crest)/range
   const y=1.8+h*(1-u*u)
   const clear=y<4.6&&Math.abs(x)>9?4:0
   place(sky,i,x,y+clear,z,-2*side*h*u/range,.41*sin(i*5),i*2.4,.91+.17*cos(i*2))
  }
  // Low crossing shots flank the approach, outside the team and the centre lane.
  const pass=side>0?[
   [-2.09,2.71,3.55,.31,-.18],[3.34,1.61,1.35,-.23,.14],
   [1.58,2.6,-6.13,-.18,.16],[-4.23,2.9,-2.15,.41,.42]
  ]:[
   [2.37,2.39,3.28,-.26,.21],[-3.26,1.58,.13,-.33,.28],
   [-1.85,2.65,-5.94,.27,-.12],[4.08,3.71,-3.25,.37,-.39]
  ]
  pass.forEach(([x,y,z,slope,drift],j)=>place(near,j,x,y,z,slope,drift,j===2?-.36:.15+j*.86,1))
 }
 return arrows
}

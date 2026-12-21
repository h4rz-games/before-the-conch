import * as T from 'three'

// Camera-space hands use the prince's skin and fluted bracers. The saddle
// grip closes on thin reins. Here the finger arcs fit a 50 mm leather grip.
const skin=0xab603c,pad=0xbb7049,nail=0xd68e6b,gold=0xfabe4d,trim=0xffdd87,hide=0x331c1c
const {sin,cos,PI}=Math
const V=(...v:number[])=>new T.Vector3(...v)
export function archerHand(drawing=false){
 const vertices=[],colors=[],indices=[]
 function surface(n,m,section){
  const first=vertices.length/3
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const [p,tint,f]=section(i*2*PI/n,j)
   vertices.push(p.x*.001,p.y*.001,p.z*.001)
   colors.push(...new T.Color(tint).multiplyScalar(f).toArray())
   const k=first+j*n+i,l=first+j*n+(i+1)%n
   if(j)indices.push(k-n,l-n,l,k-n,l,k)
  }
 }
 function oval(x,y,z,w,h,d,col,angle=0){
  surface(16,11,(a,j)=>{
   const b=(j/10-.5)*PI,u=w*cos(b)*sin(a),v=h*sin(b)
   return [V(x+u*cos(angle)-v*sin(angle),y+u*sin(angle)+v*cos(angle),z+d*cos(a)*cos(b)),col,.85+.15*sin(b)]
  })
 }
 function finger(path){
  const points=path.map(([x,y,z])=>V(x,y,z))
  const curve=new T.CatmullRomCurve3(points)
  surface(14,3*(points.length-1)+1,(a,j)=>{
   const u=j/3,n=Math.min(path.length-2,Math.floor(u)),t=u-n
   const r=T.MathUtils.lerp(path[n][3],path[n+1][3],t)
   const tangent=curve.getTangent(u/(points.length-1))
   const x=V(0,1,0).cross(tangent).normalize(),y=tangent.clone().cross(x)
   const p=curve.getPoint(u/(points.length-1)).addScaledVector(x,r*cos(a)).addScaledVector(y,r*sin(a))
   return [p,u>points.length-3?pad:skin,.91+.09*sin(a)-.23*Math.pow(Math.abs(sin(a)),8)]
  })
 }
 function section(rows,col,flutes=0){
  surface(flutes?48:28,rows.length,(a,j)=>{
   const [x,y,z,w,h,shade=1]=rows[j]
   const ridge=flutes*Math.cos(12*a)
   return [V(x+(w+ridge)*cos(a),y+(h+ridge)*sin(a),z),col,shade*(.88+.12*sin(a)+.085*ridge)]
  })
 }
 if(!drawing){
  // Wrist to forearm. The final section runs well beyond the lower frustum.
  section([[-38,-30,-16,1,1],[-42,-31,-9,13,37],[-43,-31,5,18,45],[-42,-33,24,21,46],[-37,-36,39,29,45],[-38,-41,58,31,42],[-45,-48,79,30,35],[-50,-56,97,31,32],[-54,-64,112,32,33],[-65,-83,146,37,35],[-97,-145,239,48,49],[-102,-155,255,53,55],[-116,-209,322,53,56,.6],[-162,-349,461,64,68],[-190,-442,535,68,73]],skin)
  oval(-22,-20,44,25,33,23,pad,-.4)
  for(let i=0;i<4;i++){
   const y=2-i*21,r=[11.6,11.8,11,9.6][i],end=[22,28,27,22][i]
   finger([[-44,y-8,16,15],[-44,y,-3,r*1.24],[-31,y+1,-22,r*1.08],[-5,y,-34,r],[16,y,-31,r],[30,y,-17,r],[34,y,0,r*.98],[30,y+1,end,r*.95],[21,y+2,end+8,r*.93],[11,y+2,end+10,r*.81],[5,y+1,end+10,r*.57],[1,y,end+9,.3]])
   oval(12,y+2,end+18,6.7,5.8,1.6,nail,.09)
  }
  // Thumb crosses the near face and opposes the curled index and middle fingers.
  finger([[-38,-35,39,14],[-33,-26,41,18],[-21,-12,42,19],[-6,1,38,16],[8,7,34,14],[20,7,29,13],[30,4,24,11],[35,2,19,7],[37,1,16,.6]])
  oval(21,7,41,8,5.2,2.3,nail,-.34)
  const cuff=(z,r,shade=1)=>[-57-(z-120)*.333,-68-(z-120)*.64,z,r,r*1.08,shade]
  const width=z=>36+(z-120)*.146
  section([116,120,130,154,183,206,226,241,248].map(z=>cuff(z,width(z),z===116||z===248?.56:1)),hide,1.9)
  for(const z of [120,142,219,238]){
   const r=width(z)
   section([cuff(z-5,r-5,.64),cuff(z-3,r+4),cuff(z+2,r+5),cuff(z+5,r+3),cuff(z+7,r-1,.54),cuff(z+7,r-8,.54)],gold)
   section([cuff(z-1,r+5),cuff(z+1,r+5.5)],trim)
  }
  for(let i=0;i<12;i++){
   const a=i*PI/6,[x,y,z,r]=cuff(180,48)
   oval(x+r*cos(a),y+r*1.08*sin(a),z,4,4,12,gold)
   oval(x+(r+1)*cos(a),y+(r+1)*1.08*sin(a),z,3,3,5,0x03716b)
  }
 }else{
  // Drawing hand. The index sits above the nock, the other two below.
  section([[41,-18,-13,1,1],[40,-16,-8,17,38],[47,-16,6,25,46],[60,-19,22,28,46],[74,-23,37,29,43],[85,-27,54,31,38],[108,-34,83,33,35],[168,-58,159,43,45],[340,-148,316,58,61],[430,-210,394,67,69]],skin)
  oval(57,-39,18,25,26,21,skin)
  oval(59,1,23,27,24,19,skin,-.3)
  const band=(t,r)=>[108+t*.79,-34-t*.316,83+t,r+t*.132,r+2+t*.132]
  for(const t of [6,24])section([band(t,30),band(t+3,38),band(t+8,39),band(t+11,30)],gold)
  for(let i=0;i<4;i++){
   const y=[16,-14,-34,-52][i],r=11.7-i*.59,x=[-2,-10,-6,7][i],z=[-3,-7,-3,5][i]
   finger([[68,y*.65-9,26,5],[52,y*.88-4,12,15],[37+x*.4,y,1,13],[22+x,y,z-7,r],[9+x,y,z-12,r],[-6+x,y,z-9,r],[-11+x,y,z+2,r*.94],[-6+x,y,z+12,r*.87],[2+x,y,z+16,r*.72],[7+x,y,z+16,r*.5],[10+x,y,z+16,.1]])
   oval(x,y,z+24,6,5.2,1.7,nail)
  }
  finger([[83,-17,46,8],[69,-9,42,20],[50,-1,39,16],[34,4,33,13],[24,9,28,12],[17,12,25,10],[11,14,22,6],[8,14,21,.7]])
  oval(22,11,39,7.7,5.7,1.7,nail,-.35)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(indices);g.computeVertexNormals()
 return new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.64,side:T.DoubleSide}))
}

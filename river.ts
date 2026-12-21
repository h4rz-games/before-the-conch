import * as T from 'three'

const {sin,cos,PI,abs}=Math
// Build the strakes along the same rising keel so the painted rails follow the bow.
export function hull(parent){
 const wood=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.72})
 const vertices=[],colors=[],indices=[]
 function vertex(x,y,z,hex){
  vertices.push(x,y,z);colors.push(...new T.Color(hex).toArray())
 }
 function quad(i){
  indices.push(i,i+1,i+2,i+2,i+1,i+3)
 }
 for(const sign of [-1,1]){
  const sections=[[.01,-.3],[.52,-.16],[.77,.024],[.94,.162],[1,.25],[1,.36],[1,.39],[1,.48],[.88,.48],[.86,.27],[.56,.08],[0,.068]]
  const paint=[0x412018,0x63301c,0x99461b,0xbd7c31,0x184b4b,0xffc34d,0x6c291d,0xffbf57,0x612818,0x8b4927,0x733417]
  for(let j=0;j<sections.length-1;j++){
   for(let k=0;k<=44;k++){
    const u=k/22-1,w=.89*(1-abs(u)**2.12)+.018
    if(k<44)quad(vertices.length/3)
    for(let v of [j,j+1]){
     const [r,h]=sections[v]
     vertex(sign*w*r,h+(.52+.22*h)*u**4,3.27*u,paint[j])
    }
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(indices);geo.computeVertexNormals()
 const m=new T.Mesh(geo,wood);m.castShadow=m.receiveShadow=true;parent.add(m)
}
export const falls=[[97,-18,16,10],[95,-28,10,5],[98,32,12,7],[41,55,7,9]]
export function cascades(city){
 const flow={value:0}
 const water=new T.ShaderMaterial({
  uniforms:{flow},transparent:true,side:T.DoubleSide,
  vertexShader:`varying vec2 p;
  void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 p;uniform float flow;
   void main(){
    float v=p.y+flow*.5,x=p.x+.012*sin(v*13.+p.x*16.);
    float streak=sin(x*93.+sin(63.*x)+2.*sin(v*7.))*.12+sin(280.*x+v*16.)*.09;
    streak+=.078*sin(720.*x+4.*sin(v*23.))+.054*sin(v*85.+x*79.);
    float foam=pow(abs(p.y-.53)*1.86,4.);
    vec3 c=mix(vec3(.3,.67,.71),vec3(1.,.99,.92),.43+foam+streak);
    gl_FragColor=vec4(c,smoothstep(.0,.11,min(p.x,1.-p.x))*(.84+streak+.085*sin(x*72.)));
   }`
 })
 // Soft plumes and a broken, widening collar of white water at the foot of each fall.
 const spray=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{flow},
  vertexShader:`varying vec2 p;varying float phase;
   void main(){
    p=uv*2.-1.;phase=instanceMatrix[3].z*2.31;
    vec4 eye=modelViewMatrix*instanceMatrix[3];
    eye.xy+=p*instanceMatrix[0].x*vec2(1.28,.97);
    gl_Position=projectionMatrix*eye;
   }`,
  fragmentShader:`varying vec2 p;varying float phase;uniform float flow;
   void main(){
    float m=sin(p.x*9.+phase+flow*1.2)*cos(p.y*13.-flow*2.);
    float a=max(0.,1.-dot(p,p));
    gl_FragColor=vec4(.87,.98,.95,.225*a*a*(1.+m*.47));
   }`
 })
 const foam=new T.InstancedMesh(new T.PlaneGeometry(),spray,240)
 foam.frustumCulled=false;foam.renderOrder=2;city.add(foam)
 const froth=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{flow},side:T.DoubleSide,
  vertexShader:`varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 p;uniform float flow;
   void main(){
    vec2 q=p*2.-1.;
    float d=length(q)+.041*sin(21.*q.x+flow)*sin(q.y*24.-flow)+.018*sin(53.*q.x+14.*q.y);
    float current=d*32.-flow*4.7;
    float wave=sin(current+.6*sin(54.*q.x-flow*3.))*.5+.5;
    float lace=sin(q.x*167.+cos(q.y*56.))*sin(q.y*135.+flow*5.);
    float a=(1.-smoothstep(.21,.98,d))*(.37+.47*wave+.34*lace);
    gl_FragColor=vec4(.82,.99,.95,a);
   }`
 })
 const temp=new T.Object3D()

 for(const [x,z,h,w] of falls){
  const bank=x>80
  const g=new T.PlaneGeometry(w,h+1,bank?20:56,32),p=g.attributes.position
  for(let i=0;i<p.count;i++){
   const u=p.getX(i)/w,v=.5-p.getY(i)/(h+1)
   const crest=bank?0:Math.exp(-v*18)
   const lip=.12*sin(23*u)+.05*sin(63*u)
   p.setXYZ(i,u*w*(1+.16*v*v),p.getY(i)+crest*(.4+lip),3.1*Math.sqrt(v)+.26*sin(39*u)-crest*1.36)
  }
  const m=new T.Mesh(g,water);m.position.set(x,h*.5-.35,z)
  if(bank)m.rotation.y=-PI/2
  city.add(m)
  if(!bank){
   // A soft line of spray hides the seam between ledge and falling water.
   const veil=new T.InstancedMesh(new T.PlaneGeometry(),spray,42)
   for(let j=0;j<42;j++){
    const u=j/41-.5
    temp.position.set(x+u*w,h+.16+.16*sin(u*23),z+.88+.73*sin(j*3))
    temp.scale.setScalar(.84+.44*sin(j*1.28));temp.updateMatrix()
    veil.setMatrixAt(j,temp.matrix)
   }
   veil.renderOrder=2;city.add(veil)
  }
  const ring=new T.Mesh(new T.PlaneGeometry(w*1.64,8.2),froth)
  ring.position.set(x-(bank?3.44:0),-.52,z+(bank?0:3.44))
  ring.rotation.set(-PI/2,0,bank?PI/2:0)
  ring.renderOrder=1;city.add(ring)
 }
 return t=>{
  flow.value=t
  for(let i=0;i<240;i++){
   const [x,z,h,w]=falls[i%4],a=i*2.399,b=(i*.723+t*.7)%1
   const offset=.55*w*sin(i*1.73),d=3.21+1.8*b+sin(a*2)*.65
   temp.position.set(x+(x>80?-d:offset),-.5+sin(PI*b)*(1.13+.78*sin(i*3)),z+(x>80?offset:d))
   temp.scale.setScalar((.49+1.47*b)*(1-b*b));temp.updateMatrix()
   foam.setMatrixAt(i,temp.matrix)
  }
  foam.instanceMatrix.needsUpdate=true
 }
}

// Overlapping ridges avoid a line of identical individual peaks on the horizon.
export function highlands(city){
 for(let j=0;j<3;j++){
  const geo=new T.PlaneGeometry(1,1,312,25)
  const p=geo.attributes.position,col=[]
  const low=new T.Color([0x4b735d,0x86695d,0xb68672][j]),high=new T.Color([0x7e7355,0x986568,0xffe8ba][j])
  for(let i=0;i<p.count;i++){
   const a=(p.getX(i)+.5)*2*PI,v=p.getY(i)+.5
   const k=a+j*1.43
   const h=13+j*12+sin(k*5)*5+7*sin(k*9)+5*cos(14*k)+3*sin(27*k)+1.33*sin(k*82)
   const edge=sin(k*16+v*4)*5+cos(k*37-v*5)*2.4+sin(k*94+v*11)*1.1
   const r=116+j*34+31*v+edge+5*cos(k*7)
   p.setXYZ(i,r*sin(a),-3+h*v+sin(v*19+k*25)*.75,r*cos(a))
   const c=low.clone().lerp(high,v**3).multiplyScalar(.76+.19*sin(k*33-v*3)+.04*sin(k*75+v*4))
   col.push(c.r,c.g,c.b)
  }
  geo.computeVertexNormals();geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
  city.add(new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true})))
 }
}

export function morningMist(camera){
 const c=document.createElement('canvas');c.width=768;c.height=384
 const g=c.getContext('2d')!
 for(let i=0;i<430;i++){
  const x=385+285*sin(i*48.131),y=248+52*cos(i*19.38)+33*sin(x*.018),r=18+63*abs(sin(i*39))
  const a=g.createRadialGradient(x,y,0,x,y,r)
  a.addColorStop(0,'#fffaf243');a.addColorStop(1,'#ffe6cb00')
  g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r)
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 const mat=new T.MeshBasicMaterial({map,transparent:true,depthTest:false,depthWrite:false,fog:false})
 const layers=[-1,1].map(sign=>{
  const layer=new T.Mesh(new T.PlaneGeometry(3.4,1.7),mat)
  layer.rotation.y=sign===1?0:PI;layer.material.side=T.DoubleSide
  layer.renderOrder=8;camera.add(layer)
  return layer
 })
 return t=>{
  mat.opacity=.64*(1-t/5)
  layers.forEach((q,i)=>{
   q.visible=t>=0&&t<5
   q.position.set((i?1:-1)*(.87+t*.36),.31-.17*t-.2*i,-1)
  })
 }
}

import * as T from 'three'
const {sin,sqrt,PI}=Math
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)

export function wheelScene(parent,body,cart,put){
 let seed=214
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 // Two points on the outer hoop in axle coordinates, transformed into the
 // prince's rest space as the cart rocks. Keep fingers curled over the wood.
 const left=V(),right=V(),axle=V(),centre=V()
 const compile=body.material.onBeforeCompile
 body.material.customProgramCacheKey=()=>'wheel'
 body.material.onBeforeCompile=(s,r)=>{
  compile(s,r)
  s.uniforms.axle={value:axle};s.uniforms.wheelCentre={value:centre}
  s.uniforms.leftRim={value:left};s.uniforms.rightRim={value:right}
  s.vertexShader='uniform vec3 leftRim,rightRim,axle,wheelCentre;\n'+s.vertexShader.replace('// Wheel grip',`
   if(uv.x>.5&&y<1.48){
    vec3 hub=side>0.?rightRim:leftRim;
    vec3 normalRim=normalize(hub-wheelCentre);
    vec3 across=cross(axle,normalRim);
    vec3 wrist=hub+axle*.083;
    vec3 top=vec3(side*.214,shoulder-vec2(.244*strain,0.));
    vec3 line=wrist-top;
    vec3 pole=vec3(side*.62,-1.,-.27);
    vec3 outDir=normalize(pole-line*dot(line,pole)/dot(line,line));
    vec3 mid=(top+wrist)*.5+outDir*sqrt(max(.002,.073-dot(line,line)*.25));
    vec3 sleeve=sleeveTo(rest,p,vec3(side*.21,1.425,.02),mid,wrist,true);
    sleeve+=(top-vec3(side*.21,1.425,.02))*smoothstep(1.151,1.425,y)*(1.-smoothstep(1.345,1.467,y));
    float a=clamp((.895-y)*16.,0.,3.04);
    vec3 palm=hub+axle*.075*cos(a)+normalRim*(.059*sin(a)+.007+side*(rest.x-side*.245)*.54);
    palm+=across*(rest.z-.107)*.86;
    p=mix(sleeve,palm,1.-smoothstep(.864,.915,y));
   }
   `)
 }
 // Recurved limbs, laminated dark horn, gilt bands and taut silk string.
 const bow=(u,v,h=.034)=>V(1.46+.46*u+.888*v,h,-.56+.888*u-.46*v)
 function line(a,b,r,col){
  const m=a.clone().lerp(b,.5),d=b.clone().sub(a),l=d.length()
  put('c',m.x,m.y,m.z,r,l+.002,r,col,Math.atan2(d.x,d.z),0,Math.acos(d.y/l))
 }
 for(const side of [-1,1]){
  const arc=new T.CatmullRomCurve3([[0,0],[.15,0],[.27,-.05],[.46,-.013],[.71,.161],[.89,.23],[.96,.199]].map(([u,v])=>bow(side*u,v)))
  let a=arc.getPoint(0)
  for(let i=1;i<=46;i++){
   const b=arc.getPoint(i/46),r=i<=8?.033:.035-i*.00041
   line(a,b,r,[1,6,8,9,13,15,34,36,37,40,41,45,46].includes(i)?0xffcd55:i<=8?0x4a1916:0x812812)
   if(i>9)line(a.clone().add(V(0,r,0)),b.clone().add(V(0,r,0)),.006,0xffcc59)
   put('b',(a.x+b.x)/2,.003,(a.z+b.z)/2,r*2.35,.004,a.distanceTo(b)+.007,0x583023,Math.atan2(b.x-a.x,b.z-a.z))
   a=b
  }
 }
 line(bow(-.91,.226),bow(.91,.226),.005,0xffecb5)

 // Ragged ridges alongside the deep rut. The wheel leans outward with height.
 const tint=[0x995333,0x854328,0xae6741,0x6a3624,0x713921]
 function clod(x,y,z,r,h,w,col){
  put('l',x,y,z,r,h,w,col,rand()*PI,rand()*.72-.36,rand()*.63-.315)
 }
 for(let j=0;j<92;j++){
  const z=j*.045-.99,x=.145+.12*sin(z*1.53)*Math.min(1,Math.abs(z)),depth=Math.max(0,1-Math.abs(z)*.63)
  clod(x,-.014,z,.099+depth*.09,.029,.108,0x522a20)
  for(const s of [-1,1]){
   const h=.023+depth*.108+.15*Math.exp(-((Math.abs(z)-.73)**2)/.022)
   clod(x+s*(.108+rand()*.064),-.015,z,.104+h*.39,h*(.9+rand()*.5),.17,tint[j%5])
   for(let k=0;k<6;k++){
    const r=(.02+.093*rand())*(.41+depth)
    clod(x+s*(.17+rand()*.36),-.01,z+.11*rand(),r,r*(.36+rand()*.53),r*.86,tint[Math.floor(rand()*5)])
   }
  }
 }
 // Streamers of fine grit travel across the field, with denser eddies near the ground.
 const grain=new T.BufferGeometry(),points=new Float32Array(1800*3)
 for(let i=0;i<points.length;i+=6){
  for(let j=i;j<i+3;j++)points[j]=points[j+3]=rand()
 }
 grain.setAttribute('position',new T.BufferAttribute(points,3))
 const time={value:0}
 const wind=new T.LineSegments(grain,new T.ShaderMaterial({
  uniforms:{time},transparent:true,depthWrite:false,
  vertexShader:`
   uniform float time; varying float light;
   void main(){
    float i=floor(float(gl_VertexID)*.5);
    float end=mod(float(gl_VertexID),2.);
    float speed=position.x,z=position.y*16.-2.;
    float x=fract(i*.31171+time*(.134+.21*speed))*22.-11.;
    float h=position.z;
    float y=.023+h*h*h*(1.45+.81*sin(x*.67+z+time));
    light=(.14+.33*speed)*(1.-smoothstep(7.,11.,abs(x)))*(1.-smoothstep(4.,14.,z));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(x+end*(.025+.109*speed),y+.021*end*sin(time*2.+i),z+.22*x,1.);
   }`,
  fragmentShader:`varying float light;void main(){gl_FragColor=vec4(1.,.76,.43,light);}`
 }))
 grain.boundingSphere=new T.Sphere(V(0,1,6),15);parent.add(wind)
 const transform=new T.Matrix4()
 return clock=>{
  time.value=clock
  body.updateMatrix();cart.updateMatrix()
  transform.copy(body.matrix).invert().multiply(cart.matrix)
  axle.set(1,0,0).transformDirection(transform)
  centre.set(1.139,.833,0).applyMatrix4(transform)
  left.set(1.139,.833+sqrt(.776**2-.195**2),-.195).applyMatrix4(transform)
  right.set(1.139,.833+sqrt(.776**2-.467**2),.467).applyMatrix4(transform)
 }
}

// Built in chariot coordinates so the caked clay lifts with the rim.
export function rimClay(put){
 for(const side of [-1,1])for(let i=0;i<117;i++){
  const t=i/116,y=t*t*.54-.401,r=.023+.038*(1-t)+.009*sin(8*i)
  const x=1.139+.055*sin(i*2.718),z=side*sqrt((.772+.037*sin(i*3.9))**2-y*y)
  put('l',x,.833+y,z,r,r*.9,r*1.15,[0x6a3624,0x79391e,0x914926][i%3],i*.21,i*.76)
 }
}

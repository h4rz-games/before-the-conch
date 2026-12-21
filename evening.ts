import * as T from 'three'

const twilight={value:0},time={value:0},wave={value:-1},source={value:new T.Vector2()}
const uniforms={twilight,time,wave,source}

// Evaluate the closest brazier in each row instead of adding dozens of point lights.
export function gild(shader){
 Object.assign(shader.uniforms,{twilight})
 shader.vertexShader='varying vec3 lampSpace;\n'+shader.vertexShader.replace('#include <project_vertex>',`
 #include <project_vertex>
 vec4 localLamp=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 localLamp=instanceMatrix*localLamp;
 #endif
 lampSpace=(modelMatrix*localLamp).xyz;`)
 shader.fragmentShader='uniform float twilight;varying vec3 lampSpace;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
 if(twilight>.001){
  vec3 p=lampSpace;p.x=abs(p.x);
  vec3 v=p-vec3(7.28,1.73,clamp(floor((p.z+2.)*.25)*4.,8.,32.));
  if(lampSpace.x>0.&&abs(p.z-14.)<4.)v.x-=4.34;
  if(lampSpace.x<0.&&abs(p.z-24.)<2.)v=p-vec3(11.05,1.73,24.);
  if(lampSpace.x>0.&&p.z>30.)v=p-vec3(23.55,1.73,32.);
  if(p.z>35.)v=p-vec3(3.08,1.7,42.4);
  if(p.z<0.)v=p-vec3(4.,3.,clamp(floor((p.z+2.5)*.2)*5.,-35.,-10.));
  float warmth=max(0.,1.-dot(v,v)*.056);
  outgoingLight+=twilight*warmth*warmth*vec3(1.88,.61,.14)*(p.z<0.?(.105+.17*max(0.,normal.y)):1.)*(diffuseColor.rgb+.048);
 }
 #include <opaque_fragment>`)
}

const windows=[]
export function windowAt(x,y,z,r,h,a){
 windows.push([x+Math.sin(a)*.094,y+h*.58,z+Math.cos(a)*.094,r*.29,h*.48+r*.45,a])
}

export function evening(city,put,offerings,bankLamp){
 const panes=new T.InstancedMesh(new T.PlaneGeometry(),new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,
  vertexShader:`varying vec2 p;varying float lightLevel;
  void main(){p=uv;lightLevel=.52+.48*sin(dot(instanceMatrix[3].xz,vec2(6.,12.)));
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float twilight;varying vec2 p;varying float lightLevel;
  void main(){
   vec2 q=vec2(p.x-.5,p.y-.8);
   if(p.y<.08||(q.y>0.&&length(q*vec2(2.,5.))>1.))discard;
   float lattice=smoothstep(.045,.085,min(abs(fract(p.x*4.)-.5),abs(fract(p.y*11.)-.5)));
   float lit=(.24+.76*lattice)*(.25+.75*lightLevel);
   gl_FragColor=vec4(mix(vec3(1.,.18,.012),vec3(1.,.79,.25),p.y)*lit,twilight);
   #include <colorspace_fragment>
  }`
 }),windows.length)
 const tmp=new T.Object3D()
 windows.forEach(([x,y,z,w,h,a],i)=>{
  tmp.position.set(x,y,z);tmp.rotation.y=a;tmp.scale.set(w,h,1);tmp.updateMatrix();panes.setMatrixAt(i,tmp.matrix)
 })
 city.add(panes)
 const points=[...offerings]
 function lantern(x,y,z,size=1,ritual=false,water=false){
  points.push([x,y,z,size,ritual])
  if(water){
   put('k',x,y-.186,z,.21,.123,.21,0x9c3920,0,Math.PI)
   put('c',x,y-.125,z,.222,.025,.222,0xdaa143)
  }else if(!ritual){
   put('k',x,y-.16,z,.22*size,.11,.22*size,0xb17522,0,Math.PI)
   put('c',x,y-.105,z,.235*size,.027,.235*size,0xf4ae46)
  }
 }
 for(const s of [-1,1]){
  for(let i=0;i<7;i++){
   const x=s===1&&(i===1||i===2)?11.89:s===1&&i===6?23.55:s<0&&i===4?-11.05:s*7.55,z=8+4*i
   put('c',x,2.45,z,.017,.57,.017,0xc98f31)
   lantern(x,2.04,z)
  }
  for(let i=0;i<6;i++){
   const z=-10-i*5
   put('b',s*4.21,3.69,z,1.06,.12,.28,0xc48422)
   lantern(s*3.86,3.93,z,1.45)
  }
  for(let i=0;i<7;i++)lantern(s*3.12,1.1+i*.69,42.15,.77)
  for(let i=0;i<5;i++)points.push([37.6+i*3.04,4.13,4+13.6*s,1.22,false,false])
  for(let i=0;i<16;i++){
   const d=2.3+(i%8)*1.34
   lantern(25+s*(i<8?4.98:2.6+.76*Math.sin(i)),.32,8+(i<8?-1:1)*d,.95,true,true)
  }
  for(let i=0;i<10;i++)lantern(61.6+i*.93,-.36,4+s*(2.6+Math.sin(i*.54)*1.43+.31*i),1.12,true,true)
 }
 for(const [x,y,z] of [[2,.6,43],[23,1.43,8],[44,bankLamp,4]])lantern(x,y,z,1.3,true)
 for(let i=0;i<16;i++)lantern(i%2?2:-2,1.79,-10-i,1,true)
 const flare=new T.InstancedMesh(new T.PlaneGeometry(),new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`uniform float twilight,time,wave;uniform vec2 source;
  varying vec2 p;varying float power;
  void main(){
   vec3 c=instanceMatrix[3].xyz;
   float seed=c.x*13.+c.z;
   bool ritual=instanceMatrix[1].y>1.5;
   float delay=sqrt(max(0.,distance(c.xz,source)-1.3))*.63;
   power=ritual?smoothstep(delay,delay+.32,wave):twilight;
   power*=.92+.08*sin(time*9.+seed)*cos(time*5.+seed);
   vec4 v=modelViewMatrix*vec4(c,1.);
   p=position.xy*2.;
   v.xy+=position.xy*instanceMatrix[0].x*2.15;
   gl_Position=projectionMatrix*v;
  }`,
  fragmentShader:`varying vec2 p;varying float power;
  void main(){
   float r=length(p);if(r>1.||power<.001)discard;
   float wick=length(vec2(p.x*(1.+p.y*2.),p.y*.45));
   float flame=(1.-smoothstep(.034,.069,wick))*(1.-smoothstep(.13,.18,abs(p.y)));
   vec3 c=vec3(1.,.42,.084)*(.86*exp(-5.4*r)+.21*exp(-2.4*r))+vec3(1.,.94,.62)*flame;
   gl_FragColor=vec4(c,power*(1.-r*r));
  }`
 }),points.length)
 tmp.rotation.set(0,0,0)
 points.forEach(([x,y,z,size,ritual],i)=>{
  tmp.position.set(x,y,z);tmp.scale.set(size,ritual?2:1,1);tmp.updateMatrix();flare.setMatrixAt(i,tmp.matrix)
 })
 city.add(flare)
 let start=-100
 const origin=new T.Vector2()
 return {
  kindle(x,z,clock){start=clock;origin.set(x,z)},
  update(clock,strength,lit,tourAge){
   if(tourAge===null)source.value.copy(origin);else source.value.set(23,8)
   twilight.value=strength;time.value=clock;wave.value=lit?(tourAge??(clock-start)):-1
   panes.visible=strength>0;flare.visible=lit||strength>0
  }
 }
}


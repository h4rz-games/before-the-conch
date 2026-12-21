import * as T from 'three'

const {sin,cos,PI,min,max}=Math,tau=2*PI
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const clamp=x=>min(1,max(0,x))
const tones=[0xff5d13,0x48eaff,0xf8df97,0xb477ff,0xffde6c]
const cores=[0xffe242,0xeaffff,0xfff7e7,0xffdf88,0xfff1b0]
const f=i=>Math.abs(sin(i*431.41+13.7)*154.37)%1

// Shared dynamic pools. Each shot keeps its own element, path and footprint.
export function range(scene,camera,targets,effect){
 const field=new T.Group()
 scene.add(field)
 const transform=new T.Object3D(),color=new T.Color()
 function pool(shape,material,count){
  const mesh=new T.InstancedMesh(shape,material,count)
  mesh.setColorAt(0,color);mesh.frustumCulled=false;field.add(mesh);mesh.count=0
  return mesh
 }
 const particles=pool(new T.SphereGeometry(1,7,5),new T.MeshBasicMaterial(),5600)
 const stone=pool(new T.IcosahedronGeometry(1),new T.MeshStandardMaterial(),900)
 const glow=pool(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`varying vec3 tint; varying vec2 p;
  void main(){p=uv*2.-1.;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 tint; varying vec2 p;
  void main(){float a=max(0.,1.-length(p));gl_FragColor=vec4(tint,a*a*.42);}`
 }),1100)
 const time={value:0}
 const water=pool(new T.PlaneGeometry(1,1,184,20),new T.ShaderMaterial({
  uniforms:{time},transparent:true,side:T.DoubleSide,depthWrite:false,
  vertexShader:`varying vec2 p;uniform float time;
  void main(){
   float a=uv.x*6.2831853,v=uv.y;
   float q=length(instanceMatrix[0].xyz);
   float h=length(instanceMatrix[1].xyz);
   float t=instanceColor.r;
   float wave=1.8+.41*sin(9.*a+t*7.)+.27*cos(13.*a)+.12*sin(51.*a+time*6.);
   float r=q+.74*sin(3.1*v)+.13*cos(11.*a-2.*t);
   vec3 pos=vec3(sin(a)*r,h*wave*v,cos(a)*r);
   p=vec2(a,v);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(instanceMatrix[3].xyz+pos,1.);
  }`,
  fragmentShader:`varying vec2 p;uniform float time;
  void main(){
   float x=p.x,y=p.y;
   float swash=sin(x*51.+4.*sin(y*4.+x*7.-time*3.))*.5+.5;
   float tide=sin(y*39.-time*12.+swash*4.+3.*sin(x*19.+time*3.));
   float foam=smoothstep(.77,.99,y+.06*tide+.045*sin(x*99.));
   vec3 col=mix(vec3(.008,.19,.36),vec3(.05,.83,.91),.13+y*.7+.18*swash+.09*tide);
   gl_FragColor=vec4(mix(col,vec3(.93,1.,1.),foam+.21*pow(max(0.,tide),7.)),.59+.3*foam);
  }`
 }),8)
 const flame=pool(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{time},
  vertexShader:`varying vec2 p;varying float seed;
  void main(){p=uv;seed=instanceMatrix[3].x*11.+instanceMatrix[3].z*17.;
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float time;varying vec2 p;varying float seed;
  void main(){
   float y=p.y,x=p.x*2.-1.,t=seed-time*7.;
   x+=y*(.32*sin(7.*y+t)+.13*sin(19.*y-t*1.7));
   float burn=1.-abs(x)-pow(y,1.45)+.12*sin(13.*x+9.*y+t)+.09*cos(27.*x+16.*y+2.*t);
   float a=smoothstep(.0,.27,burn)*smoothstep(0.,.18,y);
   vec3 c=mix(vec3(.99,.16,.01),vec3(1.,.62,.016),smoothstep(.0,.59,burn));
   gl_FragColor=vec4(mix(c,vec3(1.,.98,.62),smoothstep(.55,.93,burn)),a);
  }`
 }),740)
 const pools=[particles,stone,glow,water,flame]
 function dot(x,y,z,w,h,d,c,roll=0,m=particles){
  if(m.count>=m.instanceMatrix.count)return
  transform.position.set(x,y,z);transform.scale.set(w,h,d)
  if(m===glow||m===flame)transform.quaternion.copy(camera.quaternion)
  else transform.rotation.set(0,0,roll)
  transform.updateMatrix();m.setMatrixAt(m.count,transform.matrix);m.setColorAt(m.count++,color.set(c))
 }
 function halo(x,y,z,r,c){dot(x,y,z,r,r,1,c,0,glow)}
 const shots=[],dest=V(),dir=V(),p=V()
 function aim(charge){
  camera.getWorldDirection(dir)
  const reach=14+charge*23
  dest.copy(camera.position).addScaledVector(dir,min(reach,camera.position.y/max(.001,-dir.y)))
  dest.y=.15
  for(const g of targets){
   const delta=g.position.clone().sub(camera.position)
   const t=delta.dot(dir)
   if(t>0&&t<reach+1&&delta.lengthSq()-t*t<1.65){
    dest.copy(g.position);break
   }
  }
 }
 function launch(k,charge,auto=false){
  aim(charge)
  if(auto)dest.set(0,1.65,-6)
  if(shots.length>=8)shots.shift()
  shots.push({k,charge,from:V(.1,-.09,-.68).applyQuaternion(camera.quaternion).add(camera.position),
   to:dest.clone(),age:0,flight:.46+.012*dest.distanceTo(camera.position),burn:new Set(),struck:false})
  effect(k,false)
 }
 function reset(){
  shots.length=0;field.visible=false
  for(const g of targets)g.rotation.x=0
 }
 function update(dt,clock,charge,playing,element){
  time.value=clock;field.visible=true
  for(const m of pools)m.count=0
  for(const g of targets)g.rotation.x*=Math.exp(-dt*3)
  if(playing){
   aim(charge)
   if(charge){
    const start=V(.088,-.071,-1.05).applyQuaternion(camera.quaternion).add(camera.position)
    for(let i=0;i<30;i++){
     const u=(i+.5)/30
     p.lerpVectors(start,dest,u);p.y+=sin(PI*u)*1.34
     dot(p.x,p.y,p.z,.013,.013,.013,cores[element])
    }
   }
   for(let j=0;j<24;j++){
    const a=j*tau/24
    dot(dest.x+.34*sin(a),dest.y+.34*cos(a)*(dest.y>1?1:0),dest.z+.34*cos(a)*(dest.y>1?0:1),.029,.03,.03,0xffed9d)
   }
  }
  for(let n=shots.length-1;n>=0;n--){
   const s=shots[n],{k,to,from,flight}=s
   s.age+=dt
   const t=s.age-flight,{x,y,z}=to,c=tones[k],core=cores[k],scale=.85+.28*s.charge
   if(t>[16,2.35,4,4][k]){shots.splice(n,1);continue}
   if(t<.48){
    for(let i=0;i<80;i++){
     const u=(s.age-i*.006)/flight
     if(u<0||u>1)continue
     p.lerpVectors(from,to,u);p.y+=sin(PI*u)*1.34
     const r=(1-i/81)*(.112+.053*(k===3?1:0)),a=i*.39+clock*16
     dot(p.x,p.y,p.z,r,r,r,i<9?core:c)
     if(i%4===0)halo(p.x,p.y,p.z,r*5,c)
     const spread=[.003,.006,.009,.005][k]*i
     dot(p.x+sin(a)*spread,p.y+(k===0?spread:cos(a)*spread),p.z,.026,k===1?.087:.044,.025,core,a)
     if(k===3)dot(p.x-sin(a)*spread,p.y-cos(a)*spread,p.z,.026,.036,.025,c,a)
    }
   }
   if(t<0)continue
   if(!s.struck){
    s.struck=true
    for(const g of targets)if(g.position.distanceTo(to)<2.5)g.rotation.x=-.69
    effect(k,true)
   }
   if(k===0){
    for(let i=0;i<88;i++){
     const a=i*2.4,r=Math.sqrt(i/88)*4*scale,age=t-r*.22
     if(age<0||s.burn.has(i))continue
     const X=x+sin(a)*r,Z=z+cos(a)*r
     for(const w of shots)if(w.k===1&&w.age>w.flight&&Math.hypot(w.to.x-X,w.to.z-Z)<min(6.55,(w.age-w.flight)*6)*(.85+.28*w.charge)&&w.age<s.age)s.burn.add(i)
     const h=(.52+f(i)*1.2+1.55*Math.exp(-age*4))*(.82+.18*sin(i+clock*14))*min(1,16-t)
     dot(X,.025,Z,.51,.03,.51,0x4c211a,0,stone)
     halo(X,h*.51,Z,h*1.15,0xff4203)
     dot(X,h*.69,Z,.59,h*.78,1,core,0,flame)
     const u=(t*.8+f(i))%1
     dot(X+u*u,1.3*h*u+u,Z,.022,.07,.022,core,-.3)
    }
   }else if(k===1){
    const r=min(6.55,t*6)*scale,h=sin(PI*min(1,t/2.35))**.6
    dot(x,.04,z,r,h,1,color.setRGB(t,0,0),0,water)
    for(let i=0;i<140;i++){
     const a=i*tau/140,X=sin(a),Z=cos(a),H=h*(1.9+.41*sin(9*a+t*7)+.27*cos(13*a))
     const b=(f(i)+t*1.4)%1
     dot(x+(r+b)*X,H*(1+1.06*sin(PI*b)),z+(r+b)*Z,.05,.12,.05,core,a)
     if(i%4===0)halo(x+r*X,H*.8,z+r*Z,1,c)
    }
   }else if(k===2){
    const size=min(1,t*2,4-t)*scale
    for(let i=0;i<760;i++){
     const u=i/760,a=clock*6+u*17+(i%3)*tau/3,r=(.6+u*u*3+.36*sin(7*u+clock))*size
     const X=x+sin(a)*r+u*u,Z=z+cos(a)*r,H=6.5*u*size
     dot(X,H,Z,.064,.048,.064,i%3?0xffdfae:0xfffed9,-.5)
     if(i%5===0){
      dot(X+sin(i)*.62,H,Z+cos(i)*.6,.135,.065,.094,i%2?0x884325:0x755521,i+clock*7,stone)
      halo(X,H,Z,1.48,0x87532a)
     }
    }
   }else{
    const h=1.92+min(1,t)*1.32,r=(.3+1.87*clamp((t-.55)*2.1)**.5)*min(1,4-t)
    halo(x,h,z,3*r,0x7400ff)
    dot(x,h,z,r*.67,r*.67,r*.67,0x35116e)
    halo(x,h,z+r*.75,r*.83,0xffb36f)
    for(let j=0;j<24;j++){
     const a=j*PI/12+clock*.57
     for(let i=0;i<19;i++){
      const d=i/19*r*.67
      dot(x+sin(a)*d,h+cos(a)*d,z+r*.74,.016,.018,.02,core)
     }
    }
    for(let i=0;i<920;i++){
     const a=i*tau/920,b=12*a+t*3,R=r*(1+.59*sin(b)**2)
     dot(x+R*sin(a),h+R*cos(a),z+.27*sin(b),.047,.047,.05,core)
     const d=a+t*1.9
     if(i%4===0){
      dot(x+r*sin(d)*.88,h+r*cos(d)*.88,z,.056,.056,.046,0xefd6ff)
      const rad=clamp((t-.61)*.9)*10*f(i)
      dot(x+rad*sin(a),.09+sin(rad*.26)*f(i)*2,z+rad*cos(a),.035,.16,.035,i%8?core:c)
     }
     if(i%12===0)halo(x+R*sin(a),h+R*cos(a),z,.84,c)
     if(i%3===0){
      const u=(clock*.67+f(i))%1,A=u*8+i,D=(1-u)*r*.93
      dot(x+sin(A)*D,h+cos(A)*D,z+r,.022,.038,.032,core,A)
     }
    }
    for(let i=0;i<100;i++){
     const Y=i*.22
     halo(x,Y,z,.62*r,0x5621a4)
     dot(x,Y,z,.065*r,.14,.065*r,0xfff1cb)
    }
   }
  }
  for(const m of pools){
   m.instanceMatrix.needsUpdate=true
   if(m.instanceColor)m.instanceColor.needsUpdate=true
  }
 }
 return {launch,reset,update}
}

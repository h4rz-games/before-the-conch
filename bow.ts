import * as T from 'three'

const {sin,cos,PI,min,max}=Math
const ease=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)

// A curved shaft and individual filaments. The ocellus is woven across the
// barbs, so its rings break up as the vane turns edge-on.
function plume(){
 const xyz:number[]=[],rgb:number[]=[],c=new T.Color()
 const point=(x,y,z,colour,light)=>{
  xyz.push(x,y,z)
  c.setHex(colour).multiplyScalar(light)
  rgb.push(c.r,c.g,c.b)
 }
 const stem=(h)=>.044*sin(h*4.6)
 for(let i=0;i<100;i++)for(const edge of [-.003,0,.003])for(let k=0;k<2;k++){
  const h=(i+k)/100
  point(stem(h)+edge,h-.5,.04*sin(h*PI),0xffdb88,1)
 }
 for(const sign of [-1,1])for(let i=0;i<420;i++){
  const h=.14+.78*i/420
  const w=(.049+.114*ease(h,.24,.65))*Math.sqrt(1-ease(h,.72,.924))*(1+.071*sin(i*1.73))
  for(let j=0;j<12;j++)for(let k=0;k<2;k++){
   const v=(j+k)/12,x=v*w,y=h+(.16-.089*ease(h,.66,.92))*v**1.65+.009*v*sin(.24*i)
   const r=Math.hypot(x/.143,(y-.763)/.183)
   const colour=r<.39?0x12083f:r<.56?0x3172ff:r<.66?0x40f5ef:r<.82?0xffb540:r<.91?0xfef297:r<1.12?0x08ccb3:i%3?0x129c91:0x91f4bf
   point(stem(y)+x*sign,y-.5,.04*sin(y*PI)-x*v*.47,colour,.82+.19*cos(34*v+i*.34))
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 return new T.LineSegments(geo,new T.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,depthTest:false,fog:false}))
}

// Three currents of light converge on the feather. Depth comes from the
// camera's own perspective, including when the screen rotates mid-flight.
export function bowFlight(camera:T.PerspectiveCamera){
 const quill=plume()
 const stars=new T.BufferGeometry(),seed=new Float32Array(13500*3)
 for(let i=0;i<seed.length;i++)seed[i]=(i*.618033989+sin(i*12.145)*35.31+36)%1
 stars.setAttribute('position',new T.BufferAttribute(seed,3))
 const u={time:{value:0},flow:{value:0},tip:{value:new T.Vector2()}}
 const light=new T.Points(stars,new T.ShaderMaterial({
  uniforms:u,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,
  vertexShader:`uniform float time,flow;uniform vec2 tip;
  varying vec3 dye;
  void main(){
   float lane=floor(position.y*3.);
   float z=fract(position.x+time*.083);
   float d=1.+38.*(1.-z);
   float a=lane*2.0944+z*6.1-time*.42+position.z*.42;
   float radius=(.09+.29*(1.-z)+.29*pow(fract(position.y*3.),5.))*sin(3.14159*z);
   vec2 p=radius*vec2(cos(a),sin(a))+.036*vec2(sin(position.x*817.),cos(position.y*991.));
   p+=tip*smoothstep(.08,.98,z);
   gl_Position=projectionMatrix*vec4(p*d,-d,1.);
   gl_PointSize=clamp(1.+(1.+12.*pow(position.z,9.))/sqrt(d),1.,12.);
   dye=mix(vec3(.12,.68,1.),vec3(1.,.52,.13),step(1.,lane))*flow*sin(3.14159*z)*(.29+position.z*.68);
  }`,
  fragmentShader:`varying vec3 dye;
  void main(){float v=max(0.,1.-2.*length(gl_PointCoord-.5));gl_FragColor=vec4(dye,v*v);}`
 }))
 light.frustumCulled=false;light.renderOrder=7;quill.renderOrder=8
 const wash=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  transparent:true,depthTest:false,depthWrite:false,uniforms:{time:{value:0}},
  vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(v,0.,1.);}',
  fragmentShader:`varying vec2 v;uniform float time;
  void main(){
   float cut=min(abs(time-13.),abs(time-29.));
   float r=length(v);
   vec3 col=mix(vec3(.014,.029,.1),vec3(.03,.38,.42),exp(-r*2.5));
   gl_FragColor=vec4(col,1.-smoothstep(.035,1.25,cut*(.67+r*.32)));
  }`
 }))
 wash.frustumCulled=false;wash.renderOrder=6
 camera.add(quill,light,wash)
 const aim=new T.Vector2(),drift=new T.Vector2()
 function point(x,y){aim.set(x,y).clampLength(0,1)}
 function update(t,dt,motion){
  wash.visible=t>10.4&&t<31
  quill.visible=light.visible=wash.visible
  if(!quill.visible){aim.set(0,0);drift.set(0,0);return}
  drift.lerp(aim,1-Math.exp(-dt*3.8))
  const h=Math.tan(camera.fov*PI/360),w=h*camera.aspect
  wash.material.uniforms.time.value=t
  const flight=ease(t,11,14)*(1-ease(t,25,29))
  const pass=ease(t,10.4,13)
  const x=(.49*ease(t,23,27)-.12*(1-pass)+flight*(.24*sin(motion*1.03)+drift.x*.55))*w
  const y=(.35*(1-pass)+flight*(-.25+.16*cos(motion*1.27)+drift.y*.48))*h
  const span=min(w,h)*(.5-.27*ease(t,20,26))
  quill.position.set(x,y,-1)
  quill.scale.setScalar(span)
  quill.rotation.set(.22*sin(2*motion),.54*sin(motion*1.74),-.31+.35*sin(motion*1.25)-drift.x*.52)
  quill.material.opacity=ease(t,12.9,13.6)*(1-ease(t,28.1,29))
  u.time.value=motion;u.tip.value.set(x,y);u.flow.value=ease(t,11.4,14)*(1-ease(t,22,25.6))
 }
 update(-1,0,0)
 return {point,update,drift}
}

// The space between the armies is explored from the chariot side.
// Tap a direction to glide there, or move freely with the keys.
export function seekTeachers(camera:T.PerspectiveCamera,recognize:(side:number)=>void){
 let x=2,z=0,target=0,seen=0
 function reset(){x=2;z=0;target=0;seen=0}
 function head(side:number){target=side}
 function drag(dx,dy){
  target=0
  z=T.MathUtils.clamp(z+dx*14,-8,8)
  x=T.MathUtils.clamp(x-dy*10,2,7)
 }
 function explore(t,dt,right,forward){
  if(right||forward)target=0
  const speed=dt*4.6
  const step=n=>T.MathUtils.clamp(n,-speed,speed)
  x=T.MathUtils.clamp(x+(target?step(7-x):forward*speed),2,7)
  z=T.MathUtils.clamp(z+(target?step(target*5-z):right*speed),-8,8)
  const u=ease(t,0,8),near=Math.abs(z)>3.6&&Math.abs(z)<6.4&&x>5.7
  camera.position.set(x-18*(1-u),1.66+13*(1-u)+3*sin(PI*u),z+13*(1-u))
  camera.lookAt(9*u,1.39,Math.abs(z)>3?z+(Math.sign(z)*5-z)*ease(Math.abs(z),3,5):z)
  if(t<8)return ''
  const side=Math.sign(z)
  const mark=side<0?1:2
  if(near&&!(seen&mark)){
   seen|=mark
   recognize(side)
  }
  const name=near?(side<0?'Bhishma · Grandfather':'Drona · Teacher'):'Drag to explore'
  const marker=(sign,name)=>'<button data-a="seek'+sign+'">'+name+'</button>'
  return '<div class="ranksView"><span>'+name+'</span><div>'+
   (near&&side<0?'':marker(-1,'← Bhishma'))+
   (near&&side>0?'':marker(1,'Drona →'))+
   (seen===3?'<button data-a="lowerBow">Lower Gandiva</button>':'')+'</div></div>'
 }
 return {reset,head,drag,explore,ready:()=>seen===3}
}
const lines:[number,number,string,string][]=[
 [36,41,'Arjuna','How can I shoot at them?'],
 [61,65,'Arjuna','Krishna, show me your true form.'],

 [101,106,'Krishna','The choice is yours, Arjuna.']
]
export function chariotShot(t:number,camera:T.PerspectiveCamera){
 const turn=ease(t,39,42),lift=ease(t,61,66)
 const end=ease(t,99,112),away=ease(t,112,121)
 const side=-.76+1.54*(turn-end)
 const portrait=max(0,.83/camera.aspect-1)
 const distance=1.35+.48*portrait+(.5+.42*portrait)*(1-ease(t,25,36))+5*away
 camera.position.set(side-2*away,2.64+.13*sin(t*.29)+1.4*away,-distance)
 camera.lookAt(-side*.42,2.37+.24*lift-.29*end-.54*away,0)
 const line=lines.find(([a,b])=>t>=a&&t<b)
 return line?'<div class="bowLine"><small>'+line[2]+'</small>'+line[3]+'</div>':''
}

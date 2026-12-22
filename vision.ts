import {innerSky} from './infinity'
import * as T from 'three'

const {PI,sin,cos,abs,min,max}=Math,tau=2*PI
const smooth=(n,a=0,b=1)=>T.MathUtils.smoothstep(n,a,b)
function painting(size,paint){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=size
 const g=canvas.getContext('2d')!
 g.translate(size/2,size/2);g.scale(size/2,size/2)
 paint(g)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 return map
}
function panel(parent,map,size,z){
 const m=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,fog:false}))
 m.position.z=z;parent.add(m)
 return m
}
function glow(g,x,y,r,color){
 const gradient=g.createRadialGradient(x,y,0,x,y,r)
 gradient.addColorStop(0,color);gradient.addColorStop(1,color.slice(0,7)+'00')
 g.fillStyle=gradient;g.fillRect(x-r,y-r,r*2,r*2)
}
function circle(g,r){
 g.beginPath();g.arc(0,0,r,0,tau);g.stroke()
}
function lotus(g,n,inner,outer,width,shade){
 const d=outer-inner
 for(let j=0;j<n;j++){
  g.rotate(tau/n)
  for(let i=0;i<4;i++){
   g.beginPath();g.moveTo(0,-inner)
   const w=width*(1-i*.19),h=d*(1-i*.089)
   g.bezierCurveTo(w,-inner-.26*h,w*.42,-inner-.58*h,0,-inner-h)
   g.bezierCurveTo(-w*.42,-inner-.58*h,-w,-inner-.26*h,0,-inner)
   g.fillStyle=shade
   if(!i)g.fill()
   g.strokeStyle=['#ffe285','#ac613f','#ffb84b','#fae7aa90'][i]
   g.lineWidth=i?.0012:.003;g.stroke()
  }
  g.fillStyle='#fff3aa';g.beginPath();g.arc(0,-outer,.0045,0,tau);g.fill()
 }
}
function ornament(g){
 glow(g,0,0,1,'#b2399155')
 for(let j=0;j<144;j++){
  g.rotate(PI/72);g.strokeStyle=j%3?'#d5b0ff55':'#ffba5fb0';g.lineWidth=.001
  g.beginPath();g.moveTo(0,-.32);g.lineTo(0,-(.82+.14*cos(j*PI/6)));g.stroke()
 }
 lotus(g,36,.4,.87,.092,'#311645be')
 g.rotate(PI/24);lotus(g,24,.28,.68,.118,'#4b1944fa')
 g.strokeStyle='#ffc36b';circle(g,.48);circle(g,.487)
 for(let j=0;j<108;j++){
  g.rotate(tau/108);g.fillStyle=j%3?'#ffb27e':'#fffcce'
  g.fillRect(-.004,-.505,.008,.011)
 }
 lotus(g,18,.16,.46,.099,'#170b30')
}
function featherArt(g){
 g.scale(.84,.91)
 const colors=['#2cbfb1','#7cba76','#0d958c','#dcc074','#306fb8']
 for(let s of [-1,1])for(let i=0;i<220;i++){
  const t=i/220,y=.69-1.34*t,x=.093*cos(t*3)
  const w=(.17+.25*t)*(.55+.45*sin(PI*t))+.032*sin(i*1.3)
  g.strokeStyle=colors[(i+2)%5];g.lineWidth=.004
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+w*s*.92,y-.05,x+w*s,y-.21-.12*t);g.stroke()
 }
 g.strokeStyle='#ffd684';g.lineWidth=.012
 g.beginPath();g.moveTo(.03,1);g.quadraticCurveTo(.21,.33,-.083,-.57);g.stroke()
 for(const [i,c] of ['#d1ad42','#43bea3','#004395','#45d3ff','#101154'].entries()){
  g.fillStyle=c;g.beginPath();g.ellipse(-.067,-.57,.305-i*.044,.368-i*.052,-.15,0,tau);g.fill()
 }
 glow(g,-.11,-.65,.16,'#5b5dffaa')
}

export function vision(space,camera,source){
 let seed=271
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 const nebula=panel(space,painting(1536,g=>{
  g.globalCompositeOperation='lighter'
  for(let j=0;j<3300;j++){
   const x=random()*2-1,y=.37*x+.107*sin(9*x)+.08*sin(16*x)+(random()+random()-1)*.32
   glow(g,x,y,.012+random()**3*.17,['#67158411','#2542aa16','#a0316e09','#5a59cc0c'][j%4])
  }
  for(let j=0;j<11000;j++){
   const x=random()*2-1,y=random()*2-1,w=.0004+random()**8*.0017
   g.fillStyle=j%2?'#fff7dda0':'#a7c2ffbb';g.fillRect(x,y,w,w)
   if(j%38===0)glow(g,x,y,.008,'#739fff69')
  }
  // Feather the old forward vista into the sky as the viewer turns.
  g.globalCompositeOperation='destination-in'
  const edge=g.createRadialGradient(0,0,.55,0,0,.99)
  edge.addColorStop(0,'#fff');edge.addColorStop(1,'#fff0')
  g.fillStyle=edge;g.fillRect(-1,-1,2,2)
 }),640,-157)
 nebula.rotation.z=-.76
 const gold=panel(space,painting(1536,ornament),46,-20)
 gold.position.y=1.05
 const aura=panel(space,painting(1024,g=>{
  glow(g,0,0,1,'#ff78009a')
  for(let i=0;i<192;i++){
   g.rotate(PI/96);g.fillStyle='#ffc86799'
   g.fillRect(-.001,-.76-.11*cos(i*PI/8),.002,.57)
  }
  lotus(g,24,.24,.64,.103,'#c74b2399')
  glow(g,0,0,.49,'#ffdb5cff');glow(g,0,0,.36,'#fffcdfff')
 }),14,-14.6)
 aura.position.y=4.93
 // The body is a separate posed copy, leaving the chariot driver unchanged.
 const geom=source.geometry.clone(),p=geom.attributes.position
 for(let i=0;i<p.count;i++){
  if(geom.attributes.uv.getX(i)<.5)continue
  const sign=Math.sign(p.getX(i)),x=abs(p.getX(i)),y=p.getY(i),z=p.getZ(i)
  const elbow=(sign>0?.63:1.43)*(1-smooth(y,1.09,1.21))
  const u=.242+(x-.242)*cos(elbow)-(y-1.15)*sin(elbow)
  const v=1.15+(x-.242)*sin(elbow)+(y-1.15)*cos(elbow)
  const a=(sign>0?.78:.59)*(1-smooth(y,1.32,1.49))
  p.setXYZ(i,sign*(.19+(u-.19)*cos(a)-(v-1.43)*sin(a)),1.43+(u-.19)*sin(a)+(v-1.43)*cos(a),z+.092*(1-smooth(y,.86,1.37)))
 }
 geom.computeVertexNormals()
 const form=new T.Mesh(geom,new T.ShaderMaterial({
  side:T.DoubleSide,vertexColors:true,uniforms:{veil:{value:0},cosmos:{value:null}},
  vertexShader:`varying vec3 c,n;varying vec3 pos;
  void main(){pos=position;c=color.rgb;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D cosmos;uniform float veil;varying vec3 c,n,pos;
  void main(){
   vec3 N=normalize(n);
   float rim=pow(1.-abs(N.z),2.2);
   float key=.6+.4*dot(normalize(vec3(-.5,.62,.63)),N);
   vec3 tone=vec3(.11,.16,.42);
   if(c.r>.17&&c.r>c.g*1.45&&c.g>c.b*1.8)tone=vec3(.24,.29,.62);
   if(c.r>.54||c.g>.3&&c.r>.22)tone=mix(vec3(.93,.35,.04),vec3(1.,.94,.55),c.g);
   if(c.g>c.r&&c.g>c.b*.7)tone=vec3(.075,.41,.62);
   if(c.r<.04&&c.g<.04&&c.b<.04)tone=vec3(.035,.017,.086);
   float rays=pow(.5+.5*sin(pos.x*121.+pos.y*39.),14.);
   vec3 col=tone*(.23+.64*key)+pow(rim,.57)*vec3(1.,.72,.21);
   if(pos.y<1.54)col+=vec3(.1,.08,.04)*rays;
   if(pos.y>1.735&&c.r>.4)col+=vec3(.52,.4,.14);
   if(veil>0.){
    vec2 uv=(pos.xy-vec2(0.,1.29))*1.38+.5;
    vec2 tile=fract(uv);
    vec3 light=texture2D(cosmos,tile).rgb*(1.-smoothstep(.37,.5,length(tile-.5)));
    col=mix(col,vec3(.025,.013,.11)+light*1.65+vec3(.22,.37,.85)*rim,veil);
   }
   gl_FragColor=vec4(col,1.);
  }`
 }))
 form.scale.setScalar(8);form.position.set(0,-8.22,-12);space.add(form)
 // Share the posed vertices but draw only the indexed heads and arms.
 function part(accept:(i:number)=>boolean){
  const piece=new T.BufferGeometry()
  for(const [key,attr] of Object.entries(geom.attributes))piece.setAttribute(key,attr)
  const indices=[],src=geom.index.array
  for(let i=0;i<src.length;i+=3){
   if(accept(src[i])&&accept(src[i+1])&&accept(src[i+2]))indices.push(src[i],src[i+1],src[i+2])
  }
  piece.setIndex(indices)
  return piece
 }
 const metal=new T.MeshBasicMaterial({color:0xffc44a})
 const mantle=new T.Mesh(new T.SphereGeometry(1,64,24),form.material)
 // Use the figure's coloured shader so the folded mantle catches its rim light.
 const coords=mantle.geometry.attributes.position
 const shades=[]
 for(let i=0;i<coords.count;i++){
  const x=coords.getX(i),y=coords.getY(i),z=coords.getZ(i)
  const pleat=sin(x*58+y*4)
  coords.setXYZ(i,x*.71,1.48+y*.146+.105*sin(abs(x)*2.75),-.18+z*(.1+.013*pleat)-.116*x*x)
  shades.push(y>.42||pleat>.9?.88:.08,y>.42?.64:.25,.43)
 }
 mantle.geometry.setAttribute('color',new T.Float32BufferAttribute(shades,3))
 mantle.geometry.computeVertexNormals();form.add(mantle)
 const head=part(i=>p.getY(i)>1.536&&geom.attributes.uv.getX(i)<.5)
 const arms=[]
 for(const side of [-1,1]){
  const limb=part(i=>p.getX(i)*side>0&&geom.attributes.uv.getX(i)>.5)
  for(const tilt of [-.64,.56,1.06]){
   const pivot=new T.Group()
   pivot.position.set(side*.19,1.41,-.065);form.add(pivot)
   const arm=new T.Mesh(limb,form.material)
   arm.position.set(-side*.19,-1.41,0);pivot.add(arm)
   pivot.rotation.z=side*tilt
   arms.push({pivot,side,tilt})
  }
 }
 const cloth=new T.Mesh(new T.PlaneGeometry(1,1,112,42),new T.ShaderMaterial({
  side:T.DoubleSide,uniforms:{t:{value:0}},
  vertexShader:`uniform float t;varying vec2 p;varying float silk;
   void main(){
    p=uv;float u=p.x*2.-1.,v=1.-p.y;
    float a=u*3.14;
    silk=sin(18.*a+6.*v+sin(v*4.)+.44*v*sin(t))+cos(a*9.-v*2.)*.54;
    float r=.22+.063*v+.025*silk*v+.077*sin(3.14*v);
    vec3 q=vec3(sin(a)*r,1.033-v*(.905-.28*u*u-.087*abs(sin(a))+.022*silk),cos(a)*(.185+.019*silk+.074*v)+.015);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
   }`,
  fragmentShader:`varying vec2 p;varying float silk;
   void main(){
    float a=p.x*2.-1.,v=p.y;
    vec3 col=mix(vec3(.56,.12,.025),vec3(1.,.73,.14),.52+.32*silk);
    if(v<.125||abs(a)<.087)col*=vec3(.76,.29,.51);
    if(abs(v-.042)<.008||abs(v-.125)<.006||abs(abs(a)-.088)<.006||abs(v-.18)<.003||
      (v<.12&&cos(348.*a)+sin(87.*v)>1.1)||(abs(a)<.071&&cos(126.*a)+sin(69.*v)>1.33))
      col=vec3(1.,.87,.36);
    gl_FragColor=vec4(col,1.);
   }`}))
 cloth.frustumCulled=false;form.add(cloth)
 const jewels=painting(384,g=>{
  glow(g,0,0,1,'#ff78007c');glow(g,0,0,.65,'#ffb42298')
  lotus(g,12,.065,.59,.17,'#f58e3355')
  glow(g,0,0,.36,'#ffffffef')
  g.strokeStyle='#ffe081';g.lineWidth=.009;circle(g,.62);circle(g,.66)
 })
 // A fan of crowned aspects, with the two celestial lights at its edges.
 for(const side of [-1,1]){
  for(let j=1;j<=3;j++){
   const face=new T.Mesh(head,form.material)
   const x=side*j*.205,y=1.67+.138*sin(j*.91)
   face.position.set(x,y-1.68,-.11-j*.068);face.rotation.y=side*j*.32
   form.add(face)
   const halo=panel(form,jewels,.39,face.position.z-.035)
   halo.position.set(x,y,face.position.z-.035)
  }
  const eye=panel(space,painting(512,g=>{
   const sun=side<0
   glow(g,0,0,1,sun?'#ff9b2ace':'#6ecbffb0')
   g.fillStyle=sun?'#ffed99':'#d1f6ff'
   g.beginPath();g.arc(0,0,.33,0,tau);g.fill()
   if(!sun){
    g.globalCompositeOperation='destination-out'
    g.beginPath();g.arc(.125,-.074,.304,0,tau);g.fill()
   }else lotus(g,32,.31,.71,.026,'#ffbf5588')
  }),6,-12)
  eye.position.set(side*7.45,5.55,-12)
 }
 const mace=new T.Group()
 const staff=new T.Mesh(new T.CylinderGeometry(.067,.096,3.32,16),metal)
 const crown=new T.Mesh(new T.SphereGeometry(.51,24,16),metal)
 crown.position.y=1.42;staff.position.y=.35
 mace.add(staff,crown)
 for(let i=0;i<7;i++){
  const rib=new T.Mesh(new T.TorusGeometry(.52,.044,6,40),new T.MeshBasicMaterial({color:0xffe891}))
  rib.position.y=1.42;rib.rotation.y=i*PI/7;mace.add(rib)
 }
 mace.rotation.z=-.38;mace.position.set(6.39,1.58,-10.02);space.add(mace)
 const chakra=panel(space,painting(512,g=>{
  g.strokeStyle='#fff3a0';g.lineWidth=.045
  for(const r of [.17,.66,.76])circle(g,r)
  lotus(g,32,.72,.99,.06,'#ffbe2feb')
  for(let i=0;i<12;i++){g.rotate(PI/6);g.fillStyle='#ffe49e';g.fillRect(-.02,.17,.04,.49)}
 }),2.2,-10.23)
 chakra.position.set(-6.35,3.87,-10.23)
 const discs=[]
 for(const s of [-1,1]){
  const disc=panel(space,jewels,3.44,-10.65)
  disc.position.x=s*6.35;disc.position.y=s>0?1.58:3.35
  discs.push(disc)
 }
 const radiance=panel(space,painting(768,g=>{
  glow(g,0,0,1,'#ffb52f8c');glow(g,0,0,.58,'#ff71008c')
  for(let i=0;i<70;i++){g.rotate(PI/35);g.fillStyle='#ffc75b33';g.fillRect(-.004,0,.008,.75+.09*sin(i))}
 }),17,-13)
 radiance.position.y=-.4
 const scarves=[]
 for(const s of [-1,1]){
  const geo=new T.PlaneGeometry(1,1,72,10)
  const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{t:{value:0},sideSign:{value:s}},
   vertexShader:`uniform float t,sideSign;varying vec2 p;
    void main(){p=uv;float u=p.x,v=p.y-.5;float a=8.*u-t*1.45;
    vec3 q=vec3(sideSign*(.13+.92*u),1.39-1.17*u+.14*sin(a)*u+v*(.08+.16*u),-.12+.14*u*cos(10.*u+t)+.03*sin(8.*v+u));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,
   fragmentShader:`varying vec2 p;
    void main(){float edge=abs(p.y-.5);
    vec3 col=mix(vec3(.71,.1,.16),vec3(.99,.48,.09),.45+.4*sin(p.y*16.+p.x*6.));
    if(edge>.44||abs(edge-.38)<.013||sin(150.*p.x)*cos(22.*p.y)>.95)col=vec3(1.,.82,.32);
    gl_FragColor=vec4(col,1.);}`})
  const silk=new T.Mesh(geo,mat);silk.frustumCulled=false;form.add(silk);scarves.push(mat)
 }
 const planets=[]
 for(const [i,[x,y,z,r]] of [[-12,-6,91,9],[10,4,75,5],[-13,8,58,4],[13,-5,41,6],[-10,-4,29,3.5],[15,7,17,2.3],[-16,6,8,3]].entries()){
  const orb=new T.Mesh(new T.SphereGeometry(r,64,40),new T.ShaderMaterial({
   uniforms:{kind:{value:i}},vertexShader:`varying vec3 n,p;
   void main(){p=normal;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 n,p;uniform float kind;
   float hash(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.54);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}
   void main(){
    vec3 N=normalize(n);vec2 q=vec2(p.x+p.z*.63,p.y)*6.+kind*5.;
    float a=noise(q)+.54*noise(3.*q)+.27*noise(q*8.)+.15*noise(q*24.);
    float bands=.5+.5*sin(p.y*52.+3.*a);
    vec3 base=mix(vec3(.06,.15,.45),vec3(.24,.49,.34),smoothstep(.99,1.02,a));
    if(kind==1.||kind==5.)base=mix(vec3(.78,.26,.11),vec3(1.,.84,.58),bands*.56+a*.26);
    else if(kind==2.)base=mix(vec3(.07,.03,.14),vec3(.42,.87,.82),smoothstep(.5,1.55,a));
    else if(kind==3.)base=mix(vec3(.12,.04,.04),vec3(.92,.33,.08),pow(abs(cos(a*3.1)),12.));
    else if(kind==4.)base=mix(vec3(.13,.16,.23),vec3(.94,.76,.59),.52*a);
    else if(kind>1.)base=mix(vec3(.11,.035,.21),vec3(.64,.51,.91),a*.62);
    if(kind==0.)base=mix(base,vec3(.95,.98,1.),smoothstep(1.1,1.36,noise(q*4.)+.6*noise(q*13.)));
    float k=max(0.,dot(normalize(vec3(.79,.54,.12)),N));
    gl_FragColor=vec4(base*(.13+k)+pow(1.-abs(N.z),3.)*vec3(.23,.55,.93),1.);
   }`}))
  orb.position.set(x,y,z);orb.rotation.z=.43*i;space.add(orb);planets.push(orb)
 }
 // A wraparound star field gives the side and rear views their own landmarks.
 const panorama=painting(1536,g=>{
  g.fillStyle='#05051b';g.fillRect(-1,-1,2,2);g.globalCompositeOperation='lighter'
  for(let i=0;i<4200;i++){
   const u=random()*2-1,v=.31*sin(PI*u)+.06*cos(15*PI*u)+.35*(random()+random()-1)
   g.globalAlpha=smooth(1-abs(u),0,.21)
   const cool=.5+.5*sin(u*PI)
   glow(g,u,v,.012+.13*random()**4,random()<cool?'#127eac0e':'#ac49670b')
  }
  g.globalAlpha=1
  for(let i=0;i<9400;i++)glow(g,random()*2-1,random()*2-1,.001+random()**12*.004,'#d1e7ffdb')
 })
 const dome=new T.Mesh(new T.SphereGeometry(410,64,40),new T.MeshBasicMaterial({map:panorama,side:T.BackSide,fog:false}))
 space.add(dome)
 const spiral=painting(768,g=>{
  g.globalCompositeOperation='lighter'
  for(let i=0;i<6200;i++){
   const r=random()**1.6*.93,a=5*r+i%3*tau/3+.45*(random()+random()-1)
   glow(g,r*sin(a),r*cos(a),.003+random()**3*.063,i%4?'#639aff28':'#ff977e4c')
  }
  glow(g,0,0,.32,'#ffb569ff');glow(g,0,0,.13,'#ffefd4ff')
 })
 for(const [x,y,z,size] of [[-98,27,63,76],[106,-22,18,59],[28,16,169,94]]){
  const cloud=panel(space,spiral,size,z)
  cloud.position.set(x,y,z);cloud.lookAt(0,0,55);cloud.rotateZ(.46);cloud.scale.y=.54
 }
 for(const i of [1,4]){
  const planet=planets[i],r=planet.geometry.parameters.radius
  const belt=new T.Group();belt.position.copy(planet.position);belt.rotation.set(1.17,0,.38,'ZXY');space.add(belt)
  for(let j=0;j<24;j++){
   const band=r*(1.26+j*.031)
   if(j===13||j===14)continue
   belt.add(new T.Mesh(new T.RingGeometry(band,band+.027*r,128),new T.MeshBasicMaterial({side:T.DoubleSide,color:j%4?0xffdaa7:0xa1caff,transparent:true,opacity:.19+.53*random(),depthWrite:false})))
  }
 }
 // The same spiral visible in the sky turns within the chest.
 const heart=panel(form,spiral,.39,.192)
 heart.position.y=1.29;heart.position.z=.236
 const feather=panel(camera,painting(768,featherArt),.88,-1.66)
 feather.renderOrder=5
 form.material.uniforms.cosmos.value=spiral
 const figure=painting(256,g=>{
  glow(g,0,-.3,.66,'#ffdf8755')
  g.strokeStyle='#fff1bc';g.lineWidth=.025
  for(const r of [.29,.34]){
   g.beginPath();g.arc(0,-.32,r,0,tau);g.stroke()
  }
  g.fillStyle='#fff6c6'
  g.beginPath();g.ellipse(0,-.32,.11,.145,0,0,tau);g.fill()
  g.lineCap='round'
  for(const side of [-1,1]){
   g.scale(side,1)
   g.beginPath();g.moveTo(0,-.76);g.lineTo(.14,-.42);g.lineTo(0,-.44);g.fill()
   g.beginPath();g.moveTo(0,-.2);g.lineTo(.2,-.12);g.lineTo(.11,.16);g.lineTo(.31,.6);g.lineTo(0,.48);g.fill()
   for(const j of [-1,0,1]){
    g.lineWidth=.055;g.beginPath();g.moveTo(.14,-.08)
    g.lineTo(.38,j*.2-.08);g.lineTo(.55,j*.38-.15);g.stroke()
    glow(g,.55,j*.38-.15,.17,'#fff8aaff')
   }
   g.scale(side,1)
  }
  glow(g,0,.56,.41,'#ffe8a488')
 })
 let inside:ReturnType<typeof innerSky>

 function update(t,motion=t,journey=-1){
  form.material.uniforms.veil.value=.87*smooth(journey,44,54)
  if(journey>=55&&!inside)inside=innerSky(space.parent,camera,spiral,panorama,jewels,figure)
  inside?.(journey)
  if(journey>=55){space.visible=false;feather.visible=false;return}
  feather.visible=t>=13.42&&t<18
  if(t<0)return
  const u=smooth(t,0,11.75)
  camera.position.set(4.2*sin(t*.64)*(1-u),2.7*cos(t*.4)*(1-u),108-98*(1-(1-u)**1.31))
  camera.lookAt(0,.12+u*.42,-12)
  if(journey>29){
   const near=smooth(journey,29,45),through=smooth(journey,45,55)
   const y=.54+near*4.72-through*3.16
   camera.position.set(0,y,10-17.95*near-1.98*through)
   camera.lookAt(0,y,-12)
  }
  nebula.rotation.z=-.76+motion*.008;gold.rotation.z=motion*.028;aura.rotation.z=-motion*.031
  for(const [i,planet] of planets.entries())planet.rotation.y=motion*(.047+.012*i)
  form.position.y=-8.22+sin(motion*1.1)*.08
  chakra.rotation.z=motion*1.36
  heart.rotation.z=-motion*.22
  for(const {pivot,side,tilt} of arms)pivot.rotation.z=side*(tilt+.045*sin(motion*1.23+tilt*3))
  cloth.material.uniforms.t.value=motion;discs.forEach((d,i)=>d.rotation.z=(i?1:-1)*motion*.45)
  for(const mat of scarves)mat.uniforms.t.value=motion
  space.visible=t<13.62
  const f=(t-13.42)/4.58
  feather.position.set(.15*sin(f*5),.56-.74*f,-1.66)
  feather.rotation.z=-.42+.64*sin(f*4.3);feather.rotation.y=.36*sin(f*7)
  feather.material.opacity=smooth(f,0,.16)*(1-smooth(f,.81,1))
 }
 return update
}

// A pair of turbulent fronts pass the lens at different speeds. Screen-space
// coverage is complete at the cut, independent of the camera aspect or FOV.
function dustFront(camera){
 let seed=21
 const grain=new Uint8Array(256*256)
 for(let i=0;i<grain.length;i++)grain[i]=255*(seed=seed*16807%2147483647)/2147483647
 const map=new T.DataTexture(grain,256,256,T.RedFormat)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.minFilter=map.magFilter=T.LinearFilter;map.needsUpdate=true
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,depthTest:false,
  uniforms:{grain:{value:map},age:{value:0},aspect:{value:1}},
  vertexShader:`varying vec2 v;
   void main(){v=position.xy;gl_Position=vec4(v,0.,1.);}`,
  fragmentShader:`varying vec2 v;
   uniform sampler2D grain;
   uniform float age,aspect;
   float n(vec2 p){
    vec2 u=fract(p);u=u*u*(3.-2.*u);
    return texture2D(grain,(floor(p)+u+.5)/256.).r;
   }
   float mist(vec2 p){
    mat2 m=mat2(1.66,1.31,-1.31,1.66);
    float f=.52*n(p);p=m*p+3.2;
    f+=.26*n(p);p=m*p-17.;
    f+=.13*n(p);p=m*p+7.;
    return f+.065*n(p)+.032*n(m*p);
   }
   void main(){
    float t=age-4.;
    vec2 q=vec2(v.x*aspect,v.y);
    vec2 p=1.44*q-vec2(.83,1.03)*t;
    vec2 curl=vec2(mist(p*.82+.32*t),mist(p*.76-8.1-.51*t))-.5;
    float farBank=mist(p+1.68*curl);
    float nearBank=mist(2.1*q-vec2(3.3,1.41)*t+3.5*curl);
    float density=.56*farBank+.44*nearBank;
    float bias=.21*v.y+.15*v.x+.95*(.5-density);
    float front=smoothstep(-1.28,-.23,t-.39*bias);
    float back=1.-smoothstep(.03,2.18,t+.84*bias);
    float alpha=mix(front*back,1.,1.-smoothstep(.035,.32,abs(t)));
    vec3 deep=vec3(.47,.203,.102),sun=vec3(1.,.828,.534);
    float lit=clamp(.48+.96*(farBank-.5)-.79*(nearBank-.5)+.17*v.y+.073*v.x,0.,1.);
    vec3 dust=mix(deep,sun,lit)+vec3(.074,.015,.0);
    gl_FragColor=vec4(dust,alpha);
   }`
 })
 const fog=new T.Mesh(new T.PlaneGeometry(2,2),mat)
 fog.frustumCulled=false;fog.renderOrder=2;camera.add(fog)
 return t=>{
  fog.visible=t>2.4&&t<6.96
  mat.uniforms.age.value=t;mat.uniforms.aspect.value=camera.aspect
 }
}

// White doves bank outwards from the royal seats. Wing joints lag the
// shoulder stroke so that the primaries fold on the return beat.
function hallFlight(city,camera){
 const flock=new T.Group(),rig=new T.Group();city.add(flock)
 const down=0xfff8de,grey=0x536278,dark=0x29182a,amber=0xe99546
 const pieces=[]
 const sphere=new T.SphereGeometry(1,12,8)
 const birds=[]
 for(let i=0;i<6;i++){
  const bird=new T.Group();rig.add(bird)
  function oval(parent,x,y,z,w,h,d,mat=down){
   const part=new T.Object3D();pieces.push({part,mat})
   part.position.set(x,y,z);part.scale.set(w,h,d);parent.add(part)
   return part
  }
  oval(bird,0,0,0,.073,.077,.174).rotation.x=-.25
  oval(bird,0,.07,.124,.059,.069,.073)
  oval(bird,0,.078,.19,.022,.014,.046,amber).rotation.x=.19
  const wings=[]
  for(const s of [-1,1]){
   oval(bird,s*.052,.087,.148,.009,.009,.009,dark)
   for(let j=0;j<3;j++)oval(bird,s*j*.029,-.049,-.213,.032,.008,.115).rotation.y=-s*j*.154
   const wing=new T.Group(),tip=new T.Group()
   wing.position.set(s*.043,.023,0);bird.add(wing)
   tip.position.x=s*.173;wing.add(tip)
   oval(wing,s*.091,0,0,.129,.026,.095)
   for(let j=0;j<7;j++){
    const a=j/6
    oval(tip,s*(.112-.062*a),-.004*j,.052-.152*a,.141-.066*a,.011,.024,j===0?grey:down).rotation.y=s*(.13+.82*a)
   }
   wings.push({s,wing,tip})
  }
  birds.push({bird,wings})
 }
 const flockMesh=new T.InstancedMesh(sphere,new T.MeshStandardMaterial({roughness:.86}),pieces.length)
 flockMesh.frustumCulled=false;flock.add(flockMesh)
 pieces.forEach(({mat},i)=>flockMesh.setColorAt(i,new T.Color(mat)))
 return t=>{
  flock.visible=t>=0&&t<2.43
  if(!flock.visible)return
  birds.forEach(({bird,wings},i)=>{
   const side=i%2?1:-1,k=Math.floor(i/2)
   const u=Math.max(0,t-.08-.19*k-.087*(i%2))
   const beat=u*18.8+k*2.1
   const z=-32.14+.16*k+(1.34+.18*k)*u
   const narrow=1-smooth(camera.aspect,.6,1.22)
   const centre=camera.position.x*(z+30)/(camera.position.z+30)
   const spread=.99+.33*k+.26*u+.56*u*u
   const x=narrow*centre+side*T.MathUtils.lerp(spread,1.09+.215*k-.32*u+.16*u*u+.46*u**4,narrow)
   bird.position.set(x,2.68+.09*k+1.7*u+.84*u*u+.052*sin(beat),z)
   bird.rotation.set(-.53+.12*sin(beat),side*(.13+.56*u),-side*.26*u,'YXZ')
   for(const {s,wing,tip} of wings){
    wing.rotation.z=s*(.18+.92*sin(beat))
    tip.rotation.z=s*(-.27+.55*sin(beat-1.18))
    tip.rotation.y=s*(.17+.22*cos(beat))
   }
  })
  rig.updateMatrixWorld()
  pieces.forEach(({part},i)=>flockMesh.setMatrixAt(i,part.matrixWorld))
  flockMesh.instanceMatrix.needsUpdate=true
 }
}

export function crossing(camera,city){
 const petals=new T.InstancedMesh(new T.SphereGeometry(1,7,4),new T.MeshBasicMaterial({transparent:true,fog:false}),195)
 const obj=new T.Object3D(),color=new T.Color(),ember=new T.Color(0xff8024)
 camera.add(petals);petals.frustumCulled=false
 const haze=dustFront(camera),flight=hallFlight(city,camera)
 petals.renderOrder=3
 return t=>{
  haze(t);flight(t)
  petals.visible=t>=0&&t<7.9
  if(!petals.visible)return
  const hot=smooth(t,2.3,4.45)
  const time=min(t,1.57)+max(0,t-2.87)
  petals.material.opacity=smooth(t,0,.51)*(1-smooth(t,5.7,7.9))
  for(let i=0;i<petals.count;i++){
   const d=.54+(i*.8751)%3,w=.011+.019*(i*.374%1)
   const x=sin(i*45.43+.38*time)*d*1.16
   const y=cos(i*34.3+.69*time)*d*.68
   obj.position.set(x,y,-d)
   obj.rotation.set(time*1.9+i,time+i*2.43,time*1.4+i*.58)
   obj.scale.set(w*(1-hot*.77),w*.21,w*(1.64-hot*.77))
   obj.updateMatrix();petals.setMatrixAt(i,obj.matrix)
   color.set(i%2?0xff8c98:0xffe0a5).lerp(ember,hot)
   petals.setColorAt(i,color)
  }
  petals.instanceMatrix.needsUpdate=true;petals.instanceColor.needsUpdate=true
 }
}

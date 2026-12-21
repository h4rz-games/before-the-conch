import * as T from 'three'
const {sin,cos,PI,abs}=Math
const tau=2*PI
function artwork(w,h,draw){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 const g=c.getContext('2d')!
 draw(g)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshStandardMaterial({map,roughness:.77,side:T.DoubleSide})
}
function panel(parent,material,x,y,z,w,h,angle=0){
 const obj=new T.Mesh(new T.PlaneGeometry(w,h),material)
 obj.position.set(x,y,z);obj.rotation.y=angle;parent.add(obj);obj.receiveShadow=true
 return obj
}
function flower(g,x,y,r){
 g.save();g.translate(x,y)
 for(let i=0;i<12;i++){
  g.rotate(PI/6)
  g.fillStyle=i%2?'#ffe9a9':'#dc6f46'
  g.beginPath();g.ellipse(0,r*.57,r*.14,r*.46,0,0,tau);g.fill()
 }
 g.fillStyle='#f8b64b';g.beginPath();g.arc(0,0,r*.28,0,tau);g.fill()
 g.restore()
}
function painting(g){
 g.fillStyle='#08424a';g.fillRect(0,0,512,1024)
 g.fillStyle='#8b2a22';g.fillRect(21,21,470,982)
 for(const d of [9,13,31,46,52]){
  g.strokeStyle='#f9c975';g.lineWidth=d===46?6:2;g.strokeRect(d,d,512-2*d,1024-2*d)
 }
 for(let i=0;i<18;i++)for(const side of [37,475])flower(g,side,75+i*52,8)
 g.fillStyle='#143a41';g.fillRect(55,55,402,914)
 g.save();g.beginPath();g.rect(56,56,400,910);g.clip()
 g.fillStyle='#c3642a';g.beginPath();g.arc(254,306,182,0,tau);g.fill()
 g.fillStyle='#f4bc53';g.beginPath();g.arc(254,306,149,0,tau);g.fill()
 function limb(x,y,length,angle,n){
  const X=x+length*sin(angle),Y=y-length*cos(angle)
  g.strokeStyle='#70341d';g.lineWidth=3+n*3
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+X)*.5+9,(y+Y)*.5,X,Y);g.stroke()
  g.strokeStyle='#e69546';g.lineWidth=1.5;g.stroke()
  if(n>0){
   limb(X,Y,length*.74,angle-.54,n-1);limb(X,Y,length*.79,angle+.49,n-1)
  }else{
   for(let i=0;i<9;i++){
    g.fillStyle=i%2?'#6a952f':'#18745c'
    g.beginPath();g.ellipse(X+16*sin(i*.7),Y+16*cos(i*.7),6,15,-i*.7,0,tau);g.fill()
   }
   flower(g,X,Y,13)
  }
 }
 limb(235,725,166,0,5)
 for(let i=0;i<24;i++){
  g.strokeStyle=i%3?'#488e82':'#cfb671'
  g.beginPath()
  for(let x=0;x<=512;x++)g.lineTo(x,735+10*i+6*cos(.05*x+i))
  g.stroke()
 }
 for(let j=0;j<2;j++){
  g.save();g.translate(j?367:132,737);g.scale(j?-1:1,1)
  g.fillStyle='#ffedba';g.beginPath();g.ellipse(0,0,62,24,0,0,tau);g.fill()
  g.strokeStyle='#ffedba';g.lineWidth=15;g.beginPath();g.moveTo(34,-3);g.bezierCurveTo(97,-34,6,-67,67,-88);g.stroke()
  g.fillStyle='#ffedba';g.beginPath();g.ellipse(66,-87,19,11,0,0,tau);g.fill()
  g.fillStyle='#27182a';g.fillRect(69,-92,5,5)
  g.fillStyle='#ff7625';g.beginPath();g.moveTo(81,-92);g.lineTo(109,-80);g.lineTo(80,-82);g.fill()
  g.restore()
 }
 for(let i=0;i<6;i++)flower(g,84+i*69,860+40*sin(i*2),25)
 g.restore()
}
// A raised tapered vane with a gilt central ridge, batched into the wing mesh.
function wing(){
 const coords=[],colors=[],index=[]
 for(let layer=0;layer<3;layer++)for(let i=0;i<10;i++){
  const u=i/9,r=1-layer*.22,offset=coords.length/3
  for(let j=0;j<=16;j++){
   const v=j/16,w=.17*sin(v*PI)**.66*r
   const x=-.55+v*r*(1.69-.98*u)+.23*sin(v*PI)
   const y=-1.44+v*r*(.39+3.15*u)+.44*sin(PI*v)
   const t=Math.atan2(.41+3.26*u,1.75-.98*u)
   for(let k=-2;k<=2;k++){
    const d=k*w*.5
    coords.push(x-d*sin(t),y+d*cos(t),.05*layer+i*.008+w*(1-abs(k)*.5)*.48+.086*sin(v*PI))
    const col=k===0?0xffed9c:abs(k)===2?0x8a3818:layer===1?0xf08329:0xffbf54
    colors.push(...new T.Color(col).toArray())
    const at=offset+j*5+k+2
    if(j&&k>-2)index.push(at-6,at-5,at,at-6,at,at-1)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(index);g.computeVertexNormals()
 return g
}
export function galleries(city){
 const mural=artwork(512,1024,painting)
 const vanes=wing(),gilt=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.42,metalness:.29})
 for(let i=-2;i<=2;i++)panel(city,mural,3.4*i,7.11,-37.79,3.16,7.12)
 for(const side of [-1,1]){
  const relief=new T.Mesh(vanes,gilt)
  relief.scale.set(side,1,1);relief.position.set(side*4.44,3.07,41.94)
  relief.castShadow=true;city.add(relief)

  panel(city,mural,side*12.7,5.8,-37.5,4.1,8.48)
  for(let i=0;i<5;i++)panel(city,mural,side*18.4,5.72,-12.5-i*5,4,8,-side*PI/2)
 }
 const crystal=new T.MeshStandardMaterial({color:0x88daba,metalness:.21,roughness:.16,transparent:true,opacity:.75})
 const steps=new T.InstancedMesh(new T.BoxGeometry(),crystal,10),q=new T.Object3D()
 city.add(steps)
 for(let i=0;i<10;i++){
  q.position.set(0,i*.15+.152,-3.77-i*.52);q.scale.set(7.96,.029,.512);q.updateMatrix();steps.setMatrixAt(i,q.matrix)
 }
}

// The screen stands clear of its backing, so the lit recess shifts behind the fretwork.
export function gateCarving(){
 const screen=artwork(256,1024,g=>{
  g.fillStyle='#56281b';g.fillRect(0,0,256,1024)
  g.clearRect(14,14,228,996)
  for(let i=0;i<3;i++){
   g.lineWidth=[13,8,2][i];g.strokeStyle=['#341719','#995030','#e6a355'][i]
   g.beginPath()
   for(let n=-5;n<=20;n++)for(const s of [-1,1]){
    g.moveTo(0,n*64);g.lineTo(256,n*64+s*256)
   }
   g.stroke()
  }
  for(let row=0;row<32;row++)for(let k=0;k<4;k++){
   const x=k*64+(row%2)*32,y=row*32
   if((row+2*k)%4===1)flower(g,x,y,14)
   else {g.fillStyle='#eaa751';g.fillRect(x-3,y-3,6,6)}
  }
  for(const y of [132,892]){
   g.fillStyle='#441c17';g.beginPath();g.arc(128,y,86,0,tau);g.fill()
   for(const r of [83,76,62]){
    g.strokeStyle=r===62?'#d57b33':'#ffc66e';g.lineWidth=4
    g.beginPath();g.arc(128,y,r,0,tau);g.stroke()
   }
   flower(g,128,y,57)
  }
 })
 screen.alphaTest=.37
 const glow=artwork(128,512,g=>{
  g.fillStyle='#321620';g.fillRect(0,0,128,512)
  for(const y of [160,376]){
   const light=g.createRadialGradient(62,y,0,62,y,142)
   light.addColorStop(0,'#ffd282');light.addColorStop(.17,'#cf6835');light.addColorStop(1,'#40181a00')
   g.fillStyle=light;g.fillRect(0,0,128,512)
  }
 })
 glow.emissiveMap=glow.map;glow.emissive.set(0x976644)
 const frieze=artwork(1024,128,g=>{
  g.fillStyle='#88341e';g.fillRect(0,0,1024,128)
  for(const y of [4,15,111,122]){
   g.fillStyle='#ffc876';g.fillRect(0,y,1024,3)
  }
  for(let i=0;i<8;i++){
   const x=64+128*i
   for(const s of [-1,1]){
    g.strokeStyle='#ec9951';g.lineWidth=5
    g.beginPath();g.moveTo(x-64,64);g.quadraticCurveTo(x,64+s*87,x+64,64);g.stroke()
   }
   flower(g,x,64,37)
  }
 })
 const coffer=artwork(512,512,g=>{
  g.fillStyle='#6d261b';g.fillRect(0,0,512,512)
  for(const inset of [5,15,35,42]){
   g.strokeStyle='#f7b659';g.lineWidth=4
   g.strokeRect(inset,inset,512-2*inset,512-2*inset)
  }
  g.translate(256,256)
  for(let i=0;i<4;i++){
   g.rotate(PI/2)
   flower(g,153,153,48)
   for(let j=0;j<7;j++){
    g.fillStyle=j%2?'#cc682a':'#f5af56'
    g.beginPath();g.ellipse(-48-j*13,-143+j*3,7,55-j*4,-.17-j*.1,0,tau);g.fill()
   }
  }
  for(const r of [138,128,107]){
   g.fillStyle=r===128?'#144748':'#d58a41'
   g.beginPath();g.arc(0,0,r,0,tau);g.fill()
  }
  flower(g,0,0,99)
 })
 return {screen,glow,frieze,coffer}
}

// Enamel on gilded wood. The bow itself is the direction of travel.
export function westSigns(city,group,use,put){
 const signs=group(city)
 function enamel(fish:boolean){
  return artwork(960,352,(g:CanvasRenderingContext2D)=>{
   const ivory='#fff5d2',gold='#ffc74d',ink='#042536',red='#ed4820'
   function draw(d:string,fill:string,line='',w=0){
    const p=new Path2D(d)
    if(fill){g.fillStyle=fill;g.fill(p)}
    if(line){g.strokeStyle=line;g.lineWidth=w;g.stroke(p)}
   }
   const sky=g.createLinearGradient(0,0,0,352)
   sky.addColorStop(0,'#027474');sky.addColorStop(1,ink)
   g.fillStyle=sky;g.fillRect(0,0,960,352)
   for(const i of [6,18]){
    g.lineWidth=i===6?10:3;g.strokeStyle=gold;g.strokeRect(i,i,960-i*2,352-i*2)
   }
   for(const x of [40,920])for(const y of [40,312])flower(g,x,y,21)
   g.lineJoin='round';g.lineCap='round'
   draw('M436 58 L534 176 L436 294','',ivory,6)
   draw('M436 58 C353 43 345 140 293 159 L293 193 C345 212 353 309 436 294','',gold,21)
   draw('M425 58 Q392 61 370 89 M425 294 Q392 291 370 263','',ivory,6)
   draw('M105 176 H553','',ivory,16)
   draw('M65 176 L212 102 L177 176 L212 250Z M484 176 L535 129 H585 L536 176 L585 223 H535Z',gold,ivory,4)
   if(fish){
    draw('M612 172 Q702 64 815 154 L903 93 Q877 174 903 242 L815 194 Q704 279 612 172Z',gold,ivory,6)
    draw('M677 125 Q762 60 807 122 Q736 96 677 125 M687 224 Q742 266 797 217',red)
    draw('M678 124 Q720 175 678 221','',ink,8)
    for(let x=715;x<800;x+=24)draw('M'+x+' 150 q28 22 0 44','',red,6)
    g.fillStyle=ink;g.beginPath();g.arc(657,163,12,0,tau);g.fill()
   }else{
    draw('M724 90 Q843 44 878 156 L859 146 Q899 180 900 221 L876 204 L907 281 L839 267Z',gold)
    draw('M652 303 Q754 239 740 172 Q721 192 684 196 L640 228 Q613 235 600 198 L662 112 L653 69 L691 94 L716 43 L726 89 Q804 77 830 181 L870 304Z',ivory)
    draw('M737 97 Q811 121 807 260 M671 112 L737 172 M622 172 L648 217','',red,10)
    draw('M681 136 Q695 117 711 129 Q702 149 681 136 M609 197 l18 -11 -9 15Z',ink)
    draw('M684 282 Q789 213 843 213','',gold,14)
    flower(g,749,176,21);flower(g,809,238,24)
   }
  })
 }
 const horse=enamel(false),fish=enamel(true)
 function board(x,y,z,angle,width,material,right=false){
  const holder=group(signs,x,y,z)
  holder.rotation.y=angle;use(holder)
  const h=width*352/960
  put('wood',0,0,0,width+.07,h+.06,.12,0x643110)
  const face=panel(holder,material,0,0,.063,width,h)
  // Looking back from the pool, the return route leads to the mare.
  // Double-sided paint keeps the arrow pointing the same way in world space.
  const back=panel(holder,horse,0,0,-.063,width,h)
  if(right)face.scale.x=back.scale.x=-1
  for(const a of [-1,1]){
   put('b',0,a*h/2,0,width+.11,.048,.17,0xe6a030)
   put('c',a*width*.36,h/2+.15,0,.027,.31,.027,0xf5ac34)
   put('o',a*width*.36,-h/2-.086,0,.06,.103,.06,0xffab27)
  }
  put('wood',0,h/2+.31,0,width+.32,.095,.1,0x6e341d)
 }
 board(-3.17,4.02,34.21,0,3.56,horse)
 board(-24.35,2.56,34.21,PI/2,2.88,horse,true)
 board(-23.32,3.94,22.36,0,3.22,fish)
 use(signs)
 put('wood',-5,4.98,34.12,.14,.11,.36,0x773515)
 put('wood',-24.64,3.40,34.55,.83,.11,.11,0x773515)
 put('wood',-25,4.84,22.9,.13,.13,1.36,0x773515)
 put('wood',-25,4.18,23.44,.14,1.46,.14,0x773515)
 put('wood',-25,4.41,22.95,.1,1.13,.1,0x773515,0,0,-PI/4)
 // An inlaid border follows the narrow passage between the stall and tower.
 for(let i=0;i<16;i++){
  const x=-3.65-i
  put('b',x,.033,34.62,1,.018,.176,0x006761)
  put('b',x,.047,34.62,.16,.016,.16,0xffc04c,PI/4)
 }
 use(city)
 return signs
}

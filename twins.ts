import * as T from 'three'

const {sin,cos,PI}=Math
const gold=0xf4bc5d,cream=0xffe4a4,hair=0x2c1919,white=0xffffff
let atlas:T.CanvasTexture
function silk(){
 if(atlas)return atlas
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=512
 const c=canvas.getContext('2d')!
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function star(x,y,r){
  c.beginPath()
  for(let k=0;k<16;k++){
   const a=k*PI/8,s=k%2?r*.29:r*(k%4?.7:1)
   c.lineTo(x+s*sin(a),y+s*cos(a))
  }
  c.fillStyle='#ffe593';c.fill()
 }
 function braid(x,y,width,h){
  rect(x,y,width,h,'#4a1a18')
  for(const side of [1,-1])for(let i=0;i<width-8;i+=7){
   c.beginPath();c.moveTo(x+i,y+h*.5)
   c.lineTo(x+i+7,y+h*(.5+side*.43))
   c.strokeStyle=i%14?'#e59649':'#b06637';c.lineWidth=4;c.stroke()
  }
 }
 rect(0,0,512,512,'white')
 rect(0,0,158,512,'#302777')
 for(let j=0;j<10;j++){
  star(79,j*52+21,16)
  for(const x of [42,116])star(x,j*52+43,7)
 }
 for(const x of [6,12,23,132,143,149])rect(x,0,3,512,'#f7c674')
 rect(166,0,90,512,'#79341d')
 c.save();c.translate(256,0);c.rotate(PI/2)
 for(const y of [13,49])braid(0,y,512,28)
 c.restore()
 for(const x of [171,208,248])rect(x,0,3,512,'#ffcc79')
 for(const [y,tint] of [[0,'#084b3c'],[80,'#252456']] as const){
  rect(264,y,248,72,tint)
  for(const j of [4,11,58,65])rect(264,y+j,248,2,'#f5cc77')
  if(y)for(let i=0;i<15;i++)star(272+i*16,y+35,10)
  else braid(264,22,248,28)
 }
 atlas=new T.CanvasTexture(canvas)
 atlas.flipY=false;atlas.channel=1;atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=4
 return atlas
}

export function twin(body,rider:boolean){
 const g=body.geometry,{uv,position:p}=g.attributes
 const indices=[]
 // Keep the original sleeves, arms and coat. The old belt forms complete
 // strips between the two tunic rings at .93 and 1.14.
 for(let i=0;i<g.index.count;i+=3){
  const a=g.index.getX(i),b=g.index.getX(i+1),c=g.index.getX(i+2)
  if(uv.getY(a)!==0)continue
  if(!uv.getX(a)&&[a,b,c].every(k=>p.getY(k)>.94&&p.getY(k)<1.11))continue
  indices.push(a,b,c)
 }
 g.setIndex(indices)
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  if(y<1.55||y>1.72||z<.05)continue
  const jaw=1-T.MathUtils.smoothstep(y,1.585,1.661)
  p.setX(i,x*(1-(rider?.049:.082)*jaw))
  if(z>.143&&Math.abs(x)<.018&&y>1.63&&y<1.68)p.setZ(i,z+.29*(z-.143))
 }
 const pos=[],colors=[],faces=[],fabric=[]
 function panel(n,m,shade,at,box=[420,380,0,0]){
  const dye=new T.Color(shade)
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const u=i/n,t=j/m,k=pos.length/3
   pos.push(...at(u,t))
   colors.push(dye.r,dye.g,dye.b)
   fabric.push((box[0]+u*box[2])/512,(box[1]+t*box[3])/512)
   if(i&&j)faces.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
  }
 }
 function bead(x,y,z,w,h,d,color,slant=0){
  panel(10,6,color,(u,t)=>{
   const a=2*PI*u,b=(t-.5)*PI
   return [x+w*sin(a)*cos(b)+slant*sin(b),y+h*sin(b),z+d*cos(a)*cos(b)]
  })
 }
 const jewel=rider?0x0b856d:0x5574ca
 // The paired gilt stars also appear on each brother's forehead band.
 function clasp(x,y,z,r){
  bead(x,y,z,r,r,.008,gold)
  bead(x,y,z+.005,r*.87,r*.87,.007,jewel)
  for(const side of [-1,1]){
   const X=x+side*r*.354,Y=y+side*r*.125
   bead(X,Y,z+.012,.003,r*.42,.003,cream)
   bead(X,Y,z+.012,r*.29,.003,.003,cream)
  }
 }
 function band(y,w,d,h,col,slope=0){
  panel(40,3,col,(u,t)=>{
   const a=u*2*PI
   return [w*sin(a),y+h*(t-.5)+slope*sin(a),.047+d*cos(a)]
  })
 }
 // Swept locks and a low tie for the rider, longer hair and a star diadem for his twin.
 for(let i=0;i<16;i++){
  const a=(i+.5)*PI/16
  bead(.084*cos(a),rider?1.664:1.606,.031-.103*sin(a),.022,rider?.071:.111,.027,hair,.009*sin(4*a))
 }
 if(rider)bead(0,1.691,-.077,.067,.062,.064,hair)
 band(1.748,.104,.123,.037,rider?0x0d5641:0x302666,.009)
 for(const y of [1.729,1.767])band(y,.106,.125,.008,gold,.009)
 if(!rider)for(let i=-5;i<=5;i++){
  const a=i*.244
  bead(.098*sin(a),1.769+.009*sin(a),.047+.117*cos(a),.008,.01+.033*Math.exp(-i*i*.28),.008,i%2?cream:gold,.005*sin(a))
 }
 clasp(0,1.747,.171,.022)
 const beltY=rider?0:80
 panel(72,5,white,(u,t)=>{
  const a=(u-.5)*2*PI
  return [(.198-.023*t)*sin(a),.94+.106*t,.021+(.154-.018*t)*cos(a)]
 },[266,beltY+1,244,70])
 clasp(0,.99,.169,.039)
 // Both faces of the shoulder cloth follow the chest and meet over the shoulder.
 panel(76,3,white,(u,t)=>{
  const a=(u-.5)*2*PI,f=.005*sin(19*a+4.2)
  return [(.238+f-.007*t)*sin(a),.679+.043*t,.012+(.191+f-.005*t)*cos(a)]
 },[266,beltY+1,244,70])
 const path=[[1.02,-.101,.167,.125],[1.14,-.077,.156,.121],[1.25,-.014,.186,.133],
  [1.347,.048,.216,.156],[1.427,.11,.223,.129],[1.478,.137,.194,.111],[1.504,.15,.152,.084],[1.517,.16,.136,.014]]
 for(const side of [-1,1]){
  panel(16,35,white,(u,t)=>{
   const k=Math.min(6,Math.floor(t*7)),f=t*7-k
   const [y,center,w,d]=path[k].map((v,i)=>T.MathUtils.lerp(v,path[k+1][i],f))
   const v=u-.5,x=center+v*(rider?.079:.141)
   const depth=(d+.015)*Math.sqrt(Math.max(.15,1-(x/(w+.014))**2))
   const sleeve=.113*Math.sqrt(Math.max(0,1-((x-.208)/.092)**2))*T.MathUtils.smoothstep(y,1.34,1.41)*(1-T.MathUtils.smoothstep(y,1.448,1.504))
   const z=Math.max(depth,sleeve)+.003*sin(u*17+t*4)
   return [x,y,.018+side*z*(1-t**24)]
  },rider?[167,0,88,512]:[2,0,154,512])
 }
 const cloth=new T.BufferGeometry()
 cloth.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 cloth.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 cloth.setAttribute('uv1',new T.Float32BufferAttribute(fabric,2))
 cloth.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2),2))
 cloth.setIndex(faces);cloth.computeVertexNormals()
 return {cloth,map:silk()}
}
